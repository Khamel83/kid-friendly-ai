import { NextApiRequest, NextApiResponse } from 'next';
import { systemPrompt, cloudModeRestrictions } from '../../utils/aiPrompt';
import { getAskApiKey } from '../../utils/askApiKey';

// Define a type for the messages in the conversation history
interface HistoryMessage {
  speaker: 'user' | 'ai';
  text: string;
}

// Helper function to send SSE data
function sendSse(res: NextApiResponse, id: string | number, data: object) {
  res.write(`id: ${id}\n`);
  res.write(`data: ${JSON.stringify(data)}\n\n`);
}


export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST' && req.method !== 'GET') {
    res.setHeader('Allow', 'POST, GET');
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { question: input, conversationHistory } = req.body ?? {};
    const question = typeof input === 'string' ? input.trim() : '';
    if (!question) {
      return res.status(400).json({ error: 'Question is required' });
    }
    if (question.length > 1000) {
      return res.status(400).json({ error: 'Question is too long' });
    }

    const history = Array.isArray(conversationHistory) ? conversationHistory : [];
    const optimizedHistory = history
      .filter((msg): msg is HistoryMessage =>
        (msg?.speaker === 'user' || msg?.speaker === 'ai') && typeof msg.text === 'string')
      .slice(-6)
      .map(({ speaker, text }) => ({ speaker, text: text.slice(0, 1000) }));
    if (history.length > optimizedHistory.length) {
      console.log(`Trimmed conversation history from ${history.length} to ${optimizedHistory.length} messages`);
    }

    // --- Use OpenRouter API Key ---
    const openRouterAuth = getAskApiKey();
    if (!openRouterAuth) {
      console.error('OpenRouter API key is not configured');
      return res.status(500).json({ error: 'API key is not configured' });
    }
    // --- End Use OpenRouter API Key --- 

    res.setHeader('Content-Type', 'text/event-stream');
    res.setHeader('Cache-Control', 'no-cache, no-transform');
    res.setHeader('Connection', 'keep-alive');
    res.setHeader('X-Accel-Buffering', 'no');
    res.flushHeaders(); 

    let timeoutId: NodeJS.Timeout | undefined;
    
    // --- Main try block for fetch and stream processing ---
    try {
        const controller = new AbortController();
        timeoutId = setTimeout(() => controller.abort(), 15000); 

        // --- Format LLM messages with history ---
        const llmMessages: { role: 'system' | 'user' | 'assistant'; content: string }[] = [
          { role: 'system', content: systemPrompt + cloudModeRestrictions }
        ];

        for (const { speaker, text } of optimizedHistory) {
          llmMessages.push({ role: speaker === 'ai' ? 'assistant' : 'user', content: text });
        }

        // Add the current user question last
        llmMessages.push({ role: 'user', content: question });

        console.log('Messages being sent to AI:', llmMessages.length, 'messages');
        // --- End Format LLM messages ---

        const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              'Authorization': `Bearer ${openRouterAuth}`,
              'HTTP-Referer': process.env.NEXT_PUBLIC_SITE_URL || 'https://buddy.khamel.com',
              'X-Title': 'Kid-Friendly AI Assistant'
            },
            body: JSON.stringify({
              model: process.env.OPENROUTER_MODEL || 'openrouter/free',
              messages: llmMessages,
              temperature: 0.7,
              max_tokens: 500,
              stream: true,
            }),
            signal: controller.signal
        });

        clearTimeout(timeoutId);
        timeoutId = undefined; 

        if (!response.ok) {
            // Handle non-OK initial response (e.g., 401, 429)
            let errorMsg = `OpenRouter Error: ${response.status} ${response.statusText}`;
            try {
                const errorData = await response.json();
                errorMsg = errorData.error?.message || errorMsg;
            } catch (e) { /* Ignore JSON parse error */ }
            console.error('OpenRouter error:', response.status);
            // Send error via SSE if possible
            if (!res.headersSent) {
                res.status(response.status).json({ error: errorMsg });
            } else {
                sendSse(res, 'error', { type: 'error', content: errorMsg });
                res.end();
            }
            return; // Stop processing
        }

        if (!response.body) {
            throw new Error('OpenRouter response body is null');
        }

        // Process the stream from OpenRouter (assuming OpenAI compatible format)
        const reader = response.body.getReader();
        const decoder = new TextDecoder();
        let buffer = '';
        let messageId = 0;

        while (true) {
            const { done, value } = await reader.read();
            if (done) {
                console.log('OpenRouter stream finished.');
                break;
            }

            buffer += decoder.decode(value, { stream: true });

            // Process buffer line by line for SSE format
            const lines = buffer.split('\n');
            buffer = lines.pop() || ''; // Keep incomplete line in buffer

            for (const line of lines) {
                if (line.startsWith('data:')) {
                    const dataString = line.substring(5).trim();
                    if (dataString === '[DONE]') {
                        console.log('OpenRouter stream signaled [DONE]');
                        // We will send our own 'done' event after the loop
                        continue;
                    }
                    try {
                        const chunk = JSON.parse(dataString);
                        const content = chunk.choices[0]?.delta?.content || '';
                        if (content) {
                            sendSse(res, messageId++, { type: 'chunk', content });
                        }
                        if (chunk.choices[0]?.finish_reason) {
                           console.log('OpenRouter stream finish reason:', chunk.choices[0]?.finish_reason);
                        }
                    } catch {
                        console.warn('Could not parse OpenRouter stream data chunk');
                    }
                }
            }
        }

        sendSse(res, messageId, { type: 'done' });
        console.log('Finished sending SSE stream from /api/ask (OpenRouter)');

    // --- This is the catch block for the *inner* try (fetch/stream) ---
    } catch (innerError) {
      if (timeoutId) {
         clearTimeout(timeoutId);
      }
      // Re-throw the error to be caught by the outer catch block
      throw innerError; 
    }
    // --- End of inner try-catch ---
    
    
  // --- This is the catch block for the *outer* try (setup + inner block) ---
  } catch (error) {
    console.error('Error in /api/ask handler (OpenRouter)');
    let errorMessage = 'An error occurred while processing your request';

    if (error instanceof Error && error.name === 'AbortError') {
      errorMessage = 'The request to the AI provider timed out.';
      console.error('OpenRouter API call timed out.');
    } else if (error instanceof Error) {
        errorMessage = error.message;
    }
    
    // Error handling similar to before
    if (!res.headersSent) {
        res.status(500).json({ error: errorMessage });
    } else {
        try {
            sendSse(res, 'error', { type: 'error', content: errorMessage });
        } catch {
             console.error("Failed to send SSE error event");
        }
        if (!res.writableEnded) {
             res.end();
        }
    }
  }
  // --- End of outer try-catch ---
}

/**
 * @jest-environment node
 * @jest-environment-options {"window": {}}
 */
// The shared Jest setup installs matchMedia on window, even for Node tests.
import { afterEach, beforeEach, describe, expect, it, jest } from '@jest/globals';
import type { NextApiRequest, NextApiResponse } from 'next';
import { TextEncoder } from 'util';
import handler from './ask';

async function ask(body: unknown) {
  const req = { method: 'POST', body } as NextApiRequest;
  const res = {
    status: jest.fn().mockReturnThis(),
    json: jest.fn(),
    setHeader: jest.fn(),
    write: jest.fn(),
    end: jest.fn(),
    flushHeaders: jest.fn(),
  };
  await handler(req, res as unknown as NextApiResponse);
  return res;
}

function mockStream() {
  process.env.OPENROUTER_API_KEY = 'k';
  const data = new TextEncoder().encode('data: [DONE]\n');
  return jest.spyOn(global, 'fetch').mockResolvedValue(new Response(data));
}

describe('/api/ask', () => {
  const originalKey = process.env.OPENROUTER_API_KEY;

  beforeEach(() => {
    delete process.env.OPENROUTER_API_KEY;
    jest.clearAllMocks();
  });

  afterEach(() => {
    if (originalKey === undefined) delete process.env.OPENROUTER_API_KEY;
    else process.env.OPENROUTER_API_KEY = originalKey;
    jest.restoreAllMocks();
  });

  it.each([
    [undefined, 'Question is required'],
    [{ question: 42 }, 'Question is required'],
    [{ question: 'x'.repeat(1001) }, 'Question is too long'],
  ])('rejects invalid input before the API key check (case %#)', async (body, error) => {
    const res = await ask(body);
    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.json).toHaveBeenCalledWith({ error });
  });

  it('sends only the last six valid history messages in order', async () => {
    const fetchMock = mockStream();
    const conversationHistory = [
      { speaker: 'user', text: 'too old' },
      { speaker: 'ai', text: 'one' },
      { speaker: 'user', text: 'two' },
      null,
      { speaker: 'ai', text: 'three' },
      { speaker: 'system', text: 'invalid' },
      { speaker: 'user', text: 'four' },
      { speaker: 'ai', text: 5 },
      { speaker: 'ai', text: 'five' },
      { speaker: 'user', text: 'x'.repeat(1001) },
    ];
    await ask({ question: 'next', conversationHistory });
    expect(JSON.parse(fetchMock.mock.calls[0][1]?.body as string).messages).toEqual([
      { role: 'system', content: expect.any(String) },
      { role: 'assistant', content: 'one' },
      { role: 'user', content: 'two' },
      { role: 'assistant', content: 'three' },
      { role: 'user', content: 'four' },
      { role: 'assistant', content: 'five' },
      { role: 'user', content: 'x'.repeat(1000) },
      { role: 'user', content: 'next' },
    ]);
  });

  it('ignores non-array history and accepts 1000 characters after trimming', async () => {
    const fetchMock = mockStream();
    const question = 'q'.repeat(1000);
    await ask({ question: ' ' + question, conversationHistory: 'ignored' });
    expect(JSON.parse(fetchMock.mock.calls[0][1]?.body as string).messages).toEqual([
      { role: 'system', content: expect.any(String) },
      { role: 'user', content: question },
    ]);
  });

  it('keeps questions and history out of logs during a successful stream', async () => {
    mockStream();
    const logs = (['log', 'warn', 'error'] as const).map(method => jest.spyOn(console, method));
    const question = 'private question';
    const text = 'private history';
    const res = await ask({ question, conversationHistory: [{ speaker: 'user', text }] });
    expect(res.write).toHaveBeenCalledWith('data: {"type":"done"}\n\n');
    const output = JSON.stringify(logs.map(log => log.mock.calls));
    expect(output).not.toContain(question);
    expect(output).not.toContain(text);
  });
});

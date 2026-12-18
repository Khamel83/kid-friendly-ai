import { afterEach, expect, jest, test } from '@jest/globals';
import { act, fireEvent, render, screen } from '@testing-library/react';
import SimpleMemoryGame from '../../src/components/SimpleMemoryGame';

afterEach(() => {
  jest.restoreAllMocks();
  jest.useRealTimers();
});

test('matches the two dogs after the shuffle moves only the first dog', () => {
  jest.useFakeTimers();
  jest.spyOn(Math, 'random').mockReturnValueOnce(0).mockReturnValue(0.9);
  const { container } = render(<SimpleMemoryGame onClose={jest.fn()} />);
  const cards = container.querySelectorAll('.memory-card');
  expect(cards[1].textContent).toContain('🐶');
  expect(cards[6].textContent).toContain('🐶');

  fireEvent.click(cards[1]);
  fireEvent.click(cards[6]);
  act(() => { jest.advanceTimersByTime(1000); });

  expect(screen.getByText('1/6')).toBeTruthy();
  expect(cards[1].classList.contains('matched')).toBe(true);
  expect(cards[6].classList.contains('matched')).toBe(true);
});

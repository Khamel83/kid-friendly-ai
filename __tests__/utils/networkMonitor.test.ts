import { afterAll, expect, test } from '@jest/globals';
import { act, renderHook } from '@testing-library/react';
import { networkMonitor, useNetworkMonitor } from '../../src/utils/networkMonitor';

afterAll(() => networkMonitor.destroy());

test('reports online status and stability when the connection changes', () => {
  const { result } = renderHook(useNetworkMonitor);
  expect(result.current).toMatchObject({ isOnline: true, isStable: true });

  act(() => { window.dispatchEvent(new Event('offline')); });
  expect(result.current).toMatchObject({ isOnline: false, isStable: false });
});

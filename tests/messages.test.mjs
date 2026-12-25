import test from 'node:test';
import assert from 'node:assert/strict';
import { messageCategory, messagePools, pickMessage } from '../public/messages.js';

test('Category boundaries use the unrounded result; 0.9 and 1.2 are in the middle range', () => {
  for (const [risk, category] of [[0, 'below09'], [0.899999, 'below09'], [0.9, 'from09To12'], [1, 'from09To12'], [1.2, 'from09To12'], [1.200001, 'above12'], [16, 'above12']]) {
    assert.equal(messageCategory(risk), category);
  }
});

test('Random selection can reach every entry in the appropriate pool', () => {
  for (const risk of [0.5, 1, 2]) {
    const pool = messagePools[messageCategory(risk)];
    pool.forEach((message, index) => {
      assert.equal(pickMessage(risk, () => (index + 0.5) / pool.length), message);
    });
  }
});

test('An empty pool has a fallback instead of an undefined message', () => {
  const original = messagePools.below09;
  try {
    messagePools.below09 = ['', '   '];
    assert.equal(pickMessage(0.5), 'Kein Hinweistext hinterlegt.');
  } finally {
    messagePools.below09 = original;
  }
});

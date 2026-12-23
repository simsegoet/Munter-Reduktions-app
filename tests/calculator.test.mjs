import test from 'node:test';
import assert from 'node:assert/strict';
import { calculate, potentials } from '../public/calculator.js';

test('Gefahrenstufen entsprechen 2, 4, 8 und 16', () => {
  assert.deepEqual(potentials.slice(1), [2, 4, 8, 16]);
});
test('Referenz: 8 / (4 × 2) = 1', () => {
  assert.equal(calculate(3, 8, [3, 9], false).risk, 1);
});
test('Manuelle Erhöhung und Absenkung werden verwendet', () => {
  assert.equal(calculate(3, 10, [3, 9], false).risk, 1.25);
  assert.equal(calculate(2, 3.5, [3], false).risk, 0.875);
});
test('Ohne Faktoren ist der Divisor 1; Stufe 4 bleibt berechenbar', () => {
  assert.equal(calculate(1, 2, [], false).risk, 2);
  assert.equal(calculate(4, 16, [3, 9], false).risk, 2);
});
test('Erheblich erfordert auch bei abgesenktem Potential einen erstklassigen Faktor', () => {
  assert.equal(calculate(3, 4, [6, 9], false).risk, null);
});
test('Nasser Schnee schließt sämtliche zweitklassigen Faktoren aus', () => {
  for (const id of [4, 5, 6, 7]) assert.equal(calculate(2, 4, [id], true).risk, null);
  assert.equal(calculate(3, 8, [3, 9], true).risk, 1);
});
test('Alternativen dürfen nicht multipliziert werden', () => {
  for (const ids of [[1, 3], [4, 6], [8, 10]]) assert.equal(calculate(2, 4, ids, false).risk, null);
});
test('Nr. 7 ist unabhängig von den Alternativen 4 bis 6', () => {
  assert.equal(calculate(2, 4, [6, 7], false).risk, 0.5);
});
test('Ungültige Eingaben ergeben kein Ergebnis', () => {
  for (const value of [0, -1, NaN, Infinity]) assert.equal(calculate(2, value, [], false).risk, null);
  for (const level of [0, 5, 2.5]) assert.equal(calculate(level, 4, [], false).risk, null);
  assert.equal(calculate(2, 4, [99], false).risk, null);
});

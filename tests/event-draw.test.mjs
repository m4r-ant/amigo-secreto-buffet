import assert from 'node:assert/strict';
import { test } from 'node:test';
import { drawEvent } from '../components/event-draw.mjs';

test('one giver and recipient per person, with no self-assignments', () => {
  for (const size of [2, 3, 7, 30]) {
    const people = Array.from({ length: size }, (_, index) => `Invitado ${index}`);
    const { gifts } = drawEvent(people, ['Ensalada']);
    assert.deepEqual(gifts.map(({ giver }) => giver), people);
    assert.deepEqual(new Set(gifts.map(({ recipient }) => recipient)), new Set(people));
    assert.ok(gifts.every(({ giver, recipient }) => giver !== recipient));
  }
});

test('assigns all dishes and balances the number of contributions', () => {
  const { buffet } = drawEvent(['Ana', 'Luis'], ['Arroz', 'Puré', 'Ensalada']);
  assert.deepEqual(buffet, [
    { dish: 'Arroz', participant: 'Ana' },
    { dish: 'Puré', participant: 'Luis' },
    { dish: 'Ensalada', participant: 'Ana' },
  ]);
});

test('rejects repeated or insufficient participants', () => {
  assert.throws(() => drawEvent(['Ana'], ['Arroz']));
  assert.throws(() => drawEvent(['Ana', 'Ana'], ['Arroz']));
});

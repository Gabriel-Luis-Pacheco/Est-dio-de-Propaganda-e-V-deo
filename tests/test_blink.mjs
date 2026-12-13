// Piscada do reelkit: irregular, determinista, fora da capa e da emenda do loop.
// Rodar: node --test tests/test_blink.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { blinkTimes, isBlinking, BLINK_LEN } from '../conhecimento/reelkit/src/core/time.js';

test('determinista por personagem e diferente entre personagens de mesmo tamanho de nome', () => {
  assert.deepEqual(blinkTimes('caio', 30), blinkTimes('caio', 30));
  assert.notDeepEqual(blinkTimes('caio', 30), blinkTimes('vera', 30));
});

test('nunca pisca na capa nem na emenda do loop', () => {
  for (const id of ['caio', 'vera', 'tato', 'kenji', 'yasmin']) {
    for (const dur of [3, 11.2, 24, 34]) {
      const times = blinkTimes(id, dur);
      assert.ok(!isBlinking(times, 0), `${id} pisca no quadro 0`);
      for (let t = dur - 0.35; t <= dur; t += 1 / 30) assert.ok(!isBlinking(times, t), `${id} pisca no fim (${dur}s)`);
    }
  }
});

test('intervalo irregular e dentro da faixa', () => {
  const times = blinkTimes('caio', 60);
  const gaps = times.slice(1).map((t, i) => t - times[i]);
  assert.ok(gaps.every((g) => g >= 0.26 - 1e-9 && g <= 4.8 + 1e-9), JSON.stringify(gaps));
  assert.ok(new Set(gaps.map((g) => g.toFixed(2))).size > 3, 'piscadas em relógio');
  assert.ok(BLINK_LEN >= 3 / 30 && BLINK_LEN <= 5 / 30);
});

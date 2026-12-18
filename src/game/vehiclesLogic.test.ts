import test from 'node:test';
import assert from 'node:assert/strict';
import { VEHICLES_DATA } from '../data/vehicles';
import {
  getVehicleCount,
  getVehicleItemSpeech,
  getVehicleQuizPromptSpeech,
} from './vehiclesLogic';
import { cycleItemIndex, generateItemQuizRound } from './categoryLogic';

test('vehicles dataset includes all requested vehicles with bilingual names', () => {
  assert.equal(getVehicleCount(), 10);
  const ids = VEHICLES_DATA.map((v) => v.id);
  for (const required of [
    'car',
    'bicycle',
    'bus',
    'train',
    'airplane',
    'excavator',
    'ambulance',
    'garbage_truck',
  ]) {
    assert.ok(ids.includes(required as typeof ids[number]), `missing ${required}`);
  }
});

test('vehicle speech helpers return Arabic, English, or bilingual phrases', () => {
  const excavator = VEHICLES_DATA.find((v) => v.id === 'excavator')!;
  const garbageTruck = VEHICLES_DATA.find((v) => v.id === 'garbage_truck')!;
  assert.deepEqual(getVehicleItemSpeech(excavator, 'both'), [
    { text: 'حفارة', langCode: 'ar-SA' },
    { text: 'Excavator', langCode: 'en-US' },
  ]);
  assert.equal(
    getVehicleQuizPromptSpeech(garbageTruck, 'ar')[0].text,
    'أين شاحنة قمامة؟',
  );
  assert.equal(
    getVehicleQuizPromptSpeech(garbageTruck, 'en')[0].text,
    'Where is the Garbage Truck?',
  );
});

test('vehicles cycling and quiz generation work cleanly', () => {
  assert.equal(cycleItemIndex(0, -1, VEHICLES_DATA.length), 9);
  assert.equal(cycleItemIndex(9, 1, VEHICLES_DATA.length), 0);

  const seq = [0.1, 0.4, 0.7, 0.25, 0.55, 0.85];
  let i = 0;
  const round = generateItemQuizRound(VEHICLES_DATA.length, 0, () => seq[i++ % seq.length]);
  assert.notEqual(round.targetIndex, 0);
  assert.equal(round.choices.length, 4);
  assert.equal(new Set(round.choices).size, 4);
  assert.ok(round.choices.includes(round.targetIndex));
});

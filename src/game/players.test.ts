import assert from 'node:assert/strict';
import test from 'node:test';
import {
  QUIZ_PLAYERS,
  addPlayerToSettings,
  createDefaultPlayerSettings,
  formatPromptAr,
  formatPromptEn,
  getActivePlayer,
  getNextTurnIndex,
  getPlayerForTurn,
  getPraiseTextAr,
  getPraiseTextEn,
  getTryAgainTextAr,
  getTryAgainTextEn,
  getTurnLabelAr,
  getTurnLabelEn,
  removePlayerFromSettings,
  validatePlayerSettings,
} from './players.ts';
import { getPraisePhrases, getQuizPromptPhrases, getTryAgainPhrases } from './stateLogic.ts';
import { NUMBERS_DATA } from '../data/numbers.ts';
import { COLORS_DATA, SHAPES_DATA } from '../data/colorsAndShapes.ts';
import { VEHICLES_DATA } from '../data/vehicles.ts';
import { getColorQuizPromptSpeech, getShapeQuizPromptSpeech } from './categoryLogic.ts';
import { getVehicleQuizPromptSpeech } from './vehiclesLogic.ts';
import { getLetterQuizPromptPhrases } from './lettersLogic.ts';
import { ARABIC_LETTERS, ENGLISH_LETTERS } from '../data/letters.ts';

test('turns alternate starting with Sanad then Nour El-Yakin', () => {
  assert.equal(getPlayerForTurn(0).id, 'sanad');
  assert.equal(getPlayerForTurn(0).nameAr, 'سند');
  assert.equal(getPlayerForTurn(1).id, 'nour');
  assert.equal(getPlayerForTurn(1).nameAr, 'نور اليقين');
  assert.equal(getPlayerForTurn(2).id, 'sanad');
  assert.equal(getPlayerForTurn(3).id, 'nour');
  assert.equal(getNextTurnIndex(0), 1);
  assert.equal(getNextTurnIndex(1), 2);
});

test('personalized praise and retry phrases match gender cleanly in Arabic and English', () => {
  const [sanad, nour] = QUIZ_PLAYERS;

  assert.equal(getTurnLabelAr(sanad), 'دور سند');
  assert.equal(getTurnLabelAr(nour), 'دور نور اليقين');
  assert.equal(getTurnLabelEn(sanad), "Sanad's turn");
  assert.equal(getTurnLabelEn(nour), "Nour El-Yakin's turn");

  assert.equal(getPraiseTextAr(sanad), 'أحسنت يا سند!');
  assert.equal(getPraiseTextAr(nour), 'أحسنتِ يا نور اليقين!');
  assert.equal(getPraiseTextEn(sanad), 'Great job, Sanad!');
  assert.equal(getPraiseTextEn(nour), 'Great job, Nour El-Yakin!');

  assert.equal(getTryAgainTextAr(sanad), 'حاول مرة أخرى يا سند');
  assert.equal(getTryAgainTextAr(nour), 'حاولي مرة أخرى يا نور اليقين');
  assert.equal(getTryAgainTextEn(sanad), 'Try again, Sanad');
  assert.equal(getTryAgainTextEn(nour), 'Try again, Nour El-Yakin');

  assert.equal(formatPromptAr('أين اللون', 'الأزرق', sanad), 'أين اللون الأزرق يا سند؟');
  assert.equal(formatPromptEn('Where is', 'Blue', nour), 'Where is Blue, Nour El-Yakin?');
});

test('all five quiz speech builders include the active child name', () => {
  const [sanad, nour] = QUIZ_PLAYERS;

  assert.equal(
    getQuizPromptPhrases(NUMBERS_DATA[5], 'ar', sanad)[0].text,
    'أين الرقم خمسة يا سند؟',
  );
  assert.equal(
    getLetterQuizPromptPhrases(ARABIC_LETTERS[0], nour)[0].text,
    `أين حرف ${ARABIC_LETTERS[0].nameSpoken} يا نور اليقين؟`,
  );
  assert.equal(
    getLetterQuizPromptPhrases(ENGLISH_LETTERS[0], sanad)[0].text,
    `Where is letter ${ENGLISH_LETTERS[0].nameSpoken}, Sanad?`,
  );

  const blue = COLORS_DATA.find((c) => c.id === 'blue')!;
  assert.equal(
    getColorQuizPromptSpeech(blue, 'ar', sanad)[0].text,
    'أين اللون أزرق يا سند؟',
  );
  assert.equal(
    getShapeQuizPromptSpeech(SHAPES_DATA[0], 'ar', nour)[0].text,
    `أين الشكل ${SHAPES_DATA[0].nameArPlain} يا نور اليقين؟`,
  );
  assert.equal(
    getVehicleQuizPromptSpeech(VEHICLES_DATA[0], 'both', sanad)[0].text,
    `أين ${VEHICLES_DATA[0].nameArPlain} يا سند؟`,
  );
  assert.equal(
    getVehicleQuizPromptSpeech(VEHICLES_DATA[0], 'both', nour)[1].text,
    `Where is the ${VEHICLES_DATA[0].nameEn}, Nour El-Yakin?`,
  );

  assert.equal(getPraisePhrases('ar', sanad)[0].text, 'أحسنت يا سند!');
  assert.equal(getPraisePhrases('ar', nour)[0].text, 'أحسنتِ يا نور اليقين!');
  assert.equal(getTryAgainPhrases('ar', nour)[0].text, 'حاولي مرة أخرى يا نور اليقين');
});

test('custom player settings support adding, deleting, alternating, single child, and empty fallback', () => {
  const defaults = createDefaultPlayerSettings();
  assert.equal(defaults.players.length, 2);
  assert.equal(getActivePlayer(defaults, 0)?.id, 'sanad');
  assert.equal(getActivePlayer(defaults, 1)?.id, 'nour');

  // Add a 3rd child with Arabic name only (English falls back cleanly)
  const withThird = addPlayerToSettings(defaults, {
    nameAr: 'يوسف',
    gender: 'boy',
  });
  assert.equal(withThird.players.length, 3);
  assert.equal(withThird.players[2].nameAr, 'يوسف');
  assert.equal(withThird.players[2].nameEn, 'يوسف');
  assert.equal(getActivePlayer(withThird, 2)?.nameAr, 'يوسف');
  assert.equal(getActivePlayer(withThird, 3)?.nameAr, 'سند');

  // Single-child mode always picks the chosen child
  const singleNour = {
    ...withThird,
    turnMode: 'single' as const,
    selectedPlayerId: 'nour',
  };
  assert.equal(getActivePlayer(singleNour, 0)?.id, 'nour');
  assert.equal(getActivePlayer(singleNour, 1)?.id, 'nour');
  assert.equal(getActivePlayer(singleNour, 5)?.id, 'nour');

  // Removing selected child reassigns cleanly
  const afterRemoveNour = removePlayerFromSettings(singleNour, 'nour');
  assert.equal(afterRemoveNour.players.length, 2);
  assert.equal(afterRemoveNour.selectedPlayerId, 'sanad');
  assert.equal(getActivePlayer(afterRemoveNour, 0)?.id, 'sanad');

  // Removing everyone falls back gracefully to undefined (generic prompts)
  const afterRemoveSanad = removePlayerFromSettings(afterRemoveNour, 'sanad');
  const emptySettings = removePlayerFromSettings(
    afterRemoveSanad,
    afterRemoveSanad.players[0].id,
  );
  assert.equal(emptySettings.players.length, 0);
  assert.equal(getActivePlayer(emptySettings, 0), undefined);
  assert.equal(getPraiseTextAr(undefined), 'أحسنت!');
  assert.equal(formatPromptAr('أين اللون', 'أزرق', undefined), 'أين اللون أزرق؟');
});

test('validatePlayerSettings sanitizes corrupted storage data and preserves valid empty lists', () => {
  const fromGarbage = validatePlayerSettings('invalid');
  assert.equal(fromGarbage.players.length, 2);

  const fromEmpty = validatePlayerSettings({
    players: [],
    turnMode: 'single',
    selectedPlayerId: 'missing',
  });
  assert.equal(fromEmpty.players.length, 0);
  assert.equal(fromEmpty.selectedPlayerId, null);

  const fromMixed = validatePlayerSettings({
    players: [
      { id: 'p1', nameAr: ' آدم ', gender: 'boy' },
      { id: '', nameAr: 'تجاهل', gender: 'boy' },
      { id: 'p1', nameAr: 'مكرر', gender: 'boy' },
      { id: 'p2', nameAr: 'مريم', nameEn: 'Maryam', gender: 'girl' },
    ],
    turnMode: 'single',
    selectedPlayerId: 'p2',
  });
  assert.equal(fromMixed.players.length, 2);
  assert.equal(fromMixed.players[0].nameAr, 'آدم');
  assert.equal(fromMixed.players[0].nameEn, 'آدم');
  assert.equal(fromMixed.players[1].nameEn, 'Maryam');
  assert.equal(fromMixed.selectedPlayerId, 'p2');
});

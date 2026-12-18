import type { LanguageMode } from '../data/numbers';

export type PlayerGender = 'boy' | 'girl';
export type TurnMode = 'alternate' | 'single';

export interface PlayerProfile {
  id: string;
  nameAr: string;
  nameEn: string;
  gender: PlayerGender;
  accentHex: string;
  softBg: string;
  borderHex: string;
}

export interface PlayerSettings {
  players: PlayerProfile[];
  turnMode: TurnMode;
  selectedPlayerId: string | null;
}

const BOY_PALETTES = [
  { accentHex: '#2563EB', softBg: '#EFF6FF', borderHex: '#BFDBFE' },
  { accentHex: '#0D9488', softBg: '#F0FDFA', borderHex: '#99F6E4' },
  { accentHex: '#15803D', softBg: '#F0FDF4', borderHex: '#BBF7D0' },
];

const GIRL_PALETTES = [
  { accentHex: '#C0267D', softBg: '#FDF2F8', borderHex: '#FBCFE8' },
  { accentHex: '#7C3AED', softBg: '#F5F3FF', borderHex: '#DDD6FE' },
  { accentHex: '#C2410C', softBg: '#FFF7ED', borderHex: '#FED7AA' },
];

export const QUIZ_PLAYERS: readonly [PlayerProfile, PlayerProfile] = [
  {
    id: 'sanad',
    nameAr: 'سند',
    nameEn: 'Sanad',
    gender: 'boy',
    ...BOY_PALETTES[0],
  },
  {
    id: 'nour',
    nameAr: 'نور اليقين',
    nameEn: 'Nour El-Yakin',
    gender: 'girl',
    ...GIRL_PALETTES[0],
  },
];

export function createDefaultPlayerSettings(): PlayerSettings {
  return {
    players: QUIZ_PLAYERS.map((p) => ({ ...p })),
    turnMode: 'alternate',
    selectedPlayerId: QUIZ_PLAYERS[0].id,
  };
}

export function getPaletteForGender(
  gender: PlayerGender,
  index: number,
): Pick<PlayerProfile, 'accentHex' | 'softBg' | 'borderHex'> {
  const list = gender === 'girl' ? GIRL_PALETTES : BOY_PALETTES;
  return list[Math.abs(index) % list.length];
}

export function createPlayerProfile(
  input: {
    id?: string;
    nameAr: string;
    nameEn?: string;
    gender: PlayerGender;
  },
  existingPlayers: PlayerProfile[] = [],
): PlayerProfile {
  const cleanAr = input.nameAr.trim();
  const cleanEn = (input.nameEn ?? '').trim();
  const sameGenderCount = existingPlayers.filter(
    (p) => p.gender === input.gender,
  ).length;
  const palette = getPaletteForGender(input.gender, sameGenderCount);
  const generatedId =
    input.id ??
    `kid_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`;

  return {
    id: generatedId,
    nameAr: cleanAr,
    nameEn: cleanEn || cleanAr,
    gender: input.gender,
    ...palette,
  };
}

export function validatePlayerSettings(raw: unknown): PlayerSettings {
  const fallback = createDefaultPlayerSettings();
  if (!raw || typeof raw !== 'object') {
    return fallback;
  }

  const source = raw as Record<string, unknown>;
  if (!Array.isArray(source.players)) {
    return fallback;
  }

  const players: PlayerProfile[] = [];
  const seenIds = new Set<string>();

  for (const item of source.players) {
    if (!item || typeof item !== 'object') continue;
    const entry = item as Record<string, unknown>;
    const id = typeof entry.id === 'string' ? entry.id.trim() : '';
    const nameAr = typeof entry.nameAr === 'string' ? entry.nameAr.trim() : '';
    if (!id || !nameAr || seenIds.has(id)) continue;

    const gender: PlayerGender = entry.gender === 'girl' ? 'girl' : 'boy';
    const nameEn =
      typeof entry.nameEn === 'string' && entry.nameEn.trim()
        ? entry.nameEn.trim()
        : nameAr;
    const palette = getPaletteForGender(
      gender,
      players.filter((p) => p.gender === gender).length,
    );

    seenIds.add(id);
    players.push({
      id,
      nameAr,
      nameEn,
      gender,
      accentHex:
        typeof entry.accentHex === 'string' && /^#[0-9a-fA-F]{6}$/.test(entry.accentHex)
          ? entry.accentHex
          : palette.accentHex,
      softBg:
        typeof entry.softBg === 'string' && /^#[0-9a-fA-F]{6}$/.test(entry.softBg)
          ? entry.softBg
          : palette.softBg,
      borderHex:
        typeof entry.borderHex === 'string' && /^#[0-9a-fA-F]{6}$/.test(entry.borderHex)
          ? entry.borderHex
          : palette.borderHex,
    });
  }

  const turnMode: TurnMode = source.turnMode === 'single' ? 'single' : 'alternate';
  const rawSelected =
    typeof source.selectedPlayerId === 'string' ? source.selectedPlayerId : null;
  const selectedPlayerId =
    players.length === 0
      ? null
      : rawSelected && players.some((p) => p.id === rawSelected)
        ? rawSelected
        : players[0].id;

  return {
    players,
    turnMode,
    selectedPlayerId,
  };
}

export function addPlayerToSettings(
  settings: PlayerSettings,
  input: { nameAr: string; nameEn?: string; gender: PlayerGender },
): PlayerSettings {
  const cleanAr = input.nameAr.trim();
  if (!cleanAr) return settings;

  const created = createPlayerProfile(input, settings.players);
  const nextPlayers = [...settings.players, created];
  const selectedPlayerId = settings.selectedPlayerId ?? created.id;

  return {
    ...settings,
    players: nextPlayers,
    selectedPlayerId,
  };
}

export function removePlayerFromSettings(
  settings: PlayerSettings,
  playerId: string,
): PlayerSettings {
  const nextPlayers = settings.players.filter((p) => p.id !== playerId);
  const selectedPlayerId =
    nextPlayers.length === 0
      ? null
      : settings.selectedPlayerId === playerId
        ? nextPlayers[0].id
        : settings.selectedPlayerId;

  return {
    ...settings,
    players: nextPlayers,
    selectedPlayerId,
  };
}

export function getActivePlayer(
  settings: PlayerSettings,
  turnIndex: number,
): PlayerProfile | undefined {
  const { players, turnMode, selectedPlayerId } = settings;
  if (players.length === 0) {
    return undefined;
  }
  if (players.length === 1) {
    return players[0];
  }
  if (turnMode === 'single') {
    return players.find((p) => p.id === selectedPlayerId) ?? players[0];
  }
  const safeTurn = Math.abs(Math.floor(turnIndex));
  return players[safeTurn % players.length];
}

export function getPlayerForTurn(
  turnIndex: number,
  players: readonly PlayerProfile[] = QUIZ_PLAYERS,
): PlayerProfile {
  const safeTurn = Math.abs(Math.floor(turnIndex));
  return players[safeTurn % players.length];
}

export function getNextTurnIndex(turnIndex: number): number {
  return Math.max(0, Math.floor(turnIndex)) + 1;
}

export function getPlayerDisplayEn(player: PlayerProfile): string {
  const en = player.nameEn.trim();
  return en || player.nameAr;
}

export function getTurnLabelAr(player: PlayerProfile): string {
  return `دور ${player.nameAr}`;
}

export function getTurnLabelEn(player: PlayerProfile): string {
  return `${getPlayerDisplayEn(player)}'s turn`;
}

export function getPraiseTextAr(player?: PlayerProfile): string {
  if (!player) {
    return 'أحسنت!';
  }
  return player.gender === 'girl'
    ? `أحسنتِ يا ${player.nameAr}!`
    : `أحسنت يا ${player.nameAr}!`;
}

export function getPraiseTextEn(player?: PlayerProfile): string {
  if (!player) {
    return 'Great job!';
  }
  return `Great job, ${getPlayerDisplayEn(player)}!`;
}

export function getTryAgainTextAr(player?: PlayerProfile): string {
  if (!player) {
    return 'حاول مرة أخرى';
  }
  return player.gender === 'girl'
    ? `حاولي مرة أخرى يا ${player.nameAr}`
    : `حاول مرة أخرى يا ${player.nameAr}`;
}

export function getTryAgainTextEn(player?: PlayerProfile): string {
  if (!player) {
    return 'Try again';
  }
  return `Try again, ${getPlayerDisplayEn(player)}`;
}

export function formatPromptAr(
  lead: string,
  targetName: string,
  player?: PlayerProfile,
): string {
  if (!player) {
    return `${lead} ${targetName}؟`;
  }
  return `${lead} ${targetName} يا ${player.nameAr}؟`;
}

export function formatPromptEn(
  lead: string,
  targetName: string,
  player?: PlayerProfile,
): string {
  if (!player) {
    return `${lead} ${targetName}?`;
  }
  return `${lead} ${targetName}, ${getPlayerDisplayEn(player)}?`;
}

export function getPlayerLanguageOrder(
  lang: LanguageMode,
): Array<'ar-SA' | 'en-US'> {
  if (lang === 'ar') return ['ar-SA'];
  if (lang === 'en') return ['en-US'];
  return ['ar-SA', 'en-US'];
}

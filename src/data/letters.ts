import { NUMBER_COLORS } from './numbers';

export type AlphabetScript = 'ar' | 'en';

export interface LetterEntry {
  id: string;
  script: AlphabetScript;
  glyph: string;
  /** Companion lowercase glyph for English letters (e.g. 'a' for 'A') */
  secondaryGlyph?: string;
  /** Vocalized name shown visually (e.g. 'أَلِف' or 'A') */
  nameDisplay: string;
  /** Natural spoken name for TTS */
  nameSpoken: string;
  /** Example word in the letter's language */
  wordDisplay: string;
  wordSpoken: string;
  /** Translated example word for bilingual learners */
  wordTranslation: string;
  defaultColorId: string;
  chimeHz: number;
}

const PENTATONIC_SCALE = [
  261.63, // C4
  293.66, // D4
  329.63, // E4
  392.0, // G4
  440.0, // A4
  523.25, // C5
  587.33, // D5
  659.25, // E5
  783.99, // G5
  880.0, // A5
];

function colorAt(index: number): string {
  return NUMBER_COLORS[index % NUMBER_COLORS.length].id;
}

function hzAt(index: number): number {
  return PENTATONIC_SCALE[index % PENTATONIC_SCALE.length];
}

const RAW_ARABIC: Array<{
  glyph: string;
  nameDisplay: string;
  nameSpoken: string;
  wordDisplay: string;
  wordSpoken: string;
  wordTranslation: string;
}> = [
  { glyph: 'أ', nameDisplay: 'أَلِف', nameSpoken: 'ألف', wordDisplay: 'أَرْنَب', wordSpoken: 'أرنب', wordTranslation: 'Rabbit' },
  { glyph: 'ب', nameDisplay: 'بَاء', nameSpoken: 'باء', wordDisplay: 'بَطَّة', wordSpoken: 'بطة', wordTranslation: 'Duck' },
  { glyph: 'ت', nameDisplay: 'تَاء', nameSpoken: 'تاء', wordDisplay: 'تُفَّاح', wordSpoken: 'تفاح', wordTranslation: 'Apple' },
  { glyph: 'ث', nameDisplay: 'ثَاء', nameSpoken: 'ثاء', wordDisplay: 'ثَعْلَب', wordSpoken: 'ثعلب', wordTranslation: 'Fox' },
  { glyph: 'ج', nameDisplay: 'جِيم', nameSpoken: 'جيم', wordDisplay: 'جَمَل', wordSpoken: 'جمل', wordTranslation: 'Camel' },
  { glyph: 'ح', nameDisplay: 'حَاء', nameSpoken: 'حاء', wordDisplay: 'حِصَان', wordSpoken: 'حصان', wordTranslation: 'Horse' },
  { glyph: 'خ', nameDisplay: 'خَاء', nameSpoken: 'خاء', wordDisplay: 'خَرُوف', wordSpoken: 'خروف', wordTranslation: 'Sheep' },
  { glyph: 'د', nameDisplay: 'دَال', nameSpoken: 'دال', wordDisplay: 'دُبّ', wordSpoken: 'دب', wordTranslation: 'Bear' },
  { glyph: 'ذ', nameDisplay: 'ذَال', nameSpoken: 'ذال', wordDisplay: 'ذُرَة', wordSpoken: 'ذرة', wordTranslation: 'Corn' },
  { glyph: 'ر', nameDisplay: 'رَاء', nameSpoken: 'راء', wordDisplay: 'رُمَّان', wordSpoken: 'رمان', wordTranslation: 'Pomegranate' },
  { glyph: 'ز', nameDisplay: 'زَاي', nameSpoken: 'زاي', wordDisplay: 'زَرَافَة', wordSpoken: 'زرافة', wordTranslation: 'Giraffe' },
  { glyph: 'س', nameDisplay: 'سِين', nameSpoken: 'سين', wordDisplay: 'سَمَكَة', wordSpoken: 'سمكة', wordTranslation: 'Fish' },
  { glyph: 'ش', nameDisplay: 'شِين', nameSpoken: 'شين', wordDisplay: 'شَمْس', wordSpoken: 'شمس', wordTranslation: 'Sun' },
  { glyph: 'ص', nameDisplay: 'صَاد', nameSpoken: 'صاد', wordDisplay: 'صَقْر', wordSpoken: 'صقر', wordTranslation: 'Falcon' },
  { glyph: 'ض', nameDisplay: 'ضَاد', nameSpoken: 'ضاد', wordDisplay: 'ضِفْدَع', wordSpoken: 'ضفدع', wordTranslation: 'Frog' },
  { glyph: 'ط', nameDisplay: 'طَاء', nameSpoken: 'طاء', wordDisplay: 'طَائِرَة', wordSpoken: 'طائرة', wordTranslation: 'Airplane' },
  { glyph: 'ظ', nameDisplay: 'ظَاء', nameSpoken: 'ظاء', wordDisplay: 'ظَبْي', wordSpoken: 'ظبي', wordTranslation: 'Gazelle' },
  { glyph: 'ع', nameDisplay: 'عَيْن', nameSpoken: 'عين', wordDisplay: 'عُصْفُور', wordSpoken: 'عصفور', wordTranslation: 'Bird' },
  { glyph: 'غ', nameDisplay: 'غَيْن', nameSpoken: 'غين', wordDisplay: 'غَزَال', wordSpoken: 'غزال', wordTranslation: 'Deer' },
  { glyph: 'ف', nameDisplay: 'فَاء', nameSpoken: 'فاء', wordDisplay: 'فِيل', wordSpoken: 'فيل', wordTranslation: 'Elephant' },
  { glyph: 'ق', nameDisplay: 'قَاف', nameSpoken: 'قاف', wordDisplay: 'قَمَر', wordSpoken: 'قمر', wordTranslation: 'Moon' },
  { glyph: 'ك', nameDisplay: 'كَاف', nameSpoken: 'كاف', wordDisplay: 'كِتَاب', wordSpoken: 'كتاب', wordTranslation: 'Book' },
  { glyph: 'ل', nameDisplay: 'لَام', nameSpoken: 'لام', wordDisplay: 'لَيْمُون', wordSpoken: 'ليمون', wordTranslation: 'Lemon' },
  { glyph: 'م', nameDisplay: 'مِيم', nameSpoken: 'ميم', wordDisplay: 'مَوْز', wordSpoken: 'موز', wordTranslation: 'Banana' },
  { glyph: 'ن', nameDisplay: 'نُون', nameSpoken: 'نون', wordDisplay: 'نَجْمَة', wordSpoken: 'نجمة', wordTranslation: 'Star' },
  { glyph: 'ه', nameDisplay: 'هَاء', nameSpoken: 'هاء', wordDisplay: 'هِلَال', wordSpoken: 'هلال', wordTranslation: 'Crescent' },
  { glyph: 'و', nameDisplay: 'وَاو', nameSpoken: 'واو', wordDisplay: 'وَرْدَة', wordSpoken: 'وردة', wordTranslation: 'Flower' },
  { glyph: 'ي', nameDisplay: 'يَاء', nameSpoken: 'ياء', wordDisplay: 'يَد', wordSpoken: 'يد', wordTranslation: 'Hand' },
];

export const ARABIC_LETTERS: LetterEntry[] = RAW_ARABIC.map((item, idx) => ({
  id: `ar-${idx}`,
  script: 'ar',
  glyph: item.glyph,
  nameDisplay: item.nameDisplay,
  nameSpoken: item.nameSpoken,
  wordDisplay: item.wordDisplay,
  wordSpoken: item.wordSpoken,
  wordTranslation: item.wordTranslation,
  defaultColorId: colorAt(idx),
  chimeHz: hzAt(idx),
}));

const RAW_ENGLISH: Array<{
  glyph: string;
  wordDisplay: string;
  wordTranslation: string;
}> = [
  { glyph: 'A', wordDisplay: 'Apple', wordTranslation: 'تُفَّاحَة' },
  { glyph: 'B', wordDisplay: 'Ball', wordTranslation: 'كُرَة' },
  { glyph: 'C', wordDisplay: 'Cat', wordTranslation: 'قِطَّة' },
  { glyph: 'D', wordDisplay: 'Duck', wordTranslation: 'بَطَّة' },
  { glyph: 'E', wordDisplay: 'Elephant', wordTranslation: 'فِيل' },
  { glyph: 'F', wordDisplay: 'Fish', wordTranslation: 'سَمَكَة' },
  { glyph: 'G', wordDisplay: 'Grapes', wordTranslation: 'عِنَب' },
  { glyph: 'H', wordDisplay: 'Horse', wordTranslation: 'حِصَان' },
  { glyph: 'I', wordDisplay: 'Ice', wordTranslation: 'ثَلْج' },
  { glyph: 'J', wordDisplay: 'Juice', wordTranslation: 'عَصِير' },
  { glyph: 'K', wordDisplay: 'Kite', wordTranslation: 'طَائِرَة وَرَقِيَّة' },
  { glyph: 'L', wordDisplay: 'Lion', wordTranslation: 'أَسَد' },
  { glyph: 'M', wordDisplay: 'Moon', wordTranslation: 'قَمَر' },
  { glyph: 'N', wordDisplay: 'Nest', wordTranslation: 'عُشّ' },
  { glyph: 'O', wordDisplay: 'Orange', wordTranslation: 'بُرْتُقَالَة' },
  { glyph: 'P', wordDisplay: 'Panda', wordTranslation: 'بَانْدَا' },
  { glyph: 'Q', wordDisplay: 'Queen', wordTranslation: 'مَلِكَة' },
  { glyph: 'R', wordDisplay: 'Rabbit', wordTranslation: 'أَرْنَب' },
  { glyph: 'S', wordDisplay: 'Sun', wordTranslation: 'شَمْس' },
  { glyph: 'T', wordDisplay: 'Tree', wordTranslation: 'شَجَرَة' },
  { glyph: 'U', wordDisplay: 'Umbrella', wordTranslation: 'مِظَلَّة' },
  { glyph: 'V', wordDisplay: 'Violin', wordTranslation: 'كَمَان' },
  { glyph: 'W', wordDisplay: 'Whale', wordTranslation: 'حُوت' },
  { glyph: 'X', wordDisplay: 'Xylophone', wordTranslation: 'إِكْسِيلِيفُون' },
  { glyph: 'Y', wordDisplay: 'Yo-yo', wordTranslation: 'يُويُو' },
  { glyph: 'Z', wordDisplay: 'Zebra', wordTranslation: 'حِمَار وَحْشِي' },
];

export const ENGLISH_LETTERS: LetterEntry[] = RAW_ENGLISH.map((item, idx) => ({
  id: `en-${idx}`,
  script: 'en',
  glyph: item.glyph,
  secondaryGlyph: item.glyph.toLowerCase(),
  nameDisplay: item.glyph,
  nameSpoken: item.glyph,
  wordDisplay: item.wordDisplay,
  wordSpoken: item.wordDisplay,
  wordTranslation: item.wordTranslation,
  defaultColorId: colorAt(idx + 2),
  chimeHz: hzAt(idx),
}));

export function getLettersForScript(script: AlphabetScript): LetterEntry[] {
  return script === 'ar' ? ARABIC_LETTERS : ENGLISH_LETTERS;
}

export const LETTERS_UI_COPY = {
  categoryNumbersAr: 'أرقام',
  categoryNumbersEn: 'Numbers',
  categoryLettersAr: 'حروف',
  categoryLettersEn: 'Letters',
  startNumbersAr: 'الأرقام',
  startNumbersEn: 'Numbers 0–9',
  startLettersAr: 'الحروف',
  startLettersEn: 'Letters',
  arabicTabLabel: 'أ – ي',
  englishTabLabel: 'A – Z',
  subtitleBothAr: 'تعلّم الأرقام والحروف بالصوت والألوان',
  subtitleBothEn: 'Learn numbers and letters with voice and colors',
  tapLetterAr: 'اضغط على الحرف لسماع اسمه',
  tapLetterEn: 'Tap the letter to hear its name',
  quizPromptAr: 'أين الحرف',
  quizPromptEn: 'Where is letter',
  quizNextAr: 'الحرف التالي',
  quizNextEn: 'Next Letter',
  keyboardHintAr: 'اضغط الأسهم للتنقل أو المسافة للنطق',
  keyboardHintEn: 'Use arrows to explore or Space to hear',
};

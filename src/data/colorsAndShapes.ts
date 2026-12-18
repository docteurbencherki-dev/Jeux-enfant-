import type { LanguageMode } from './numbers';
import type { SpeechPhrase } from '../game/stateLogic';

export type GameCategory = 'numbers' | 'letters' | 'colors' | 'shapes' | 'vehicles';

export interface ColorEntry {
  id: string;
  hex: string;
  darkHex: string;
  softBg: string;
  nameAr: string;
  nameArPlain: string;
  nameEn: string;
  contrastText: string;
  chimeHz: number;
}

export type ShapeId =
  | 'circle'
  | 'square'
  | 'triangle'
  | 'rectangle'
  | 'star'
  | 'heart'
  | 'diamond'
  | 'oval';

export interface ShapeEntry {
  id: ShapeId;
  nameAr: string;
  nameArPlain: string;
  nameEn: string;
  hex: string;
  darkHex: string;
  softBg: string;
  chimeHz: number;
}

export const COLORS_DATA: ColorEntry[] = [
  { id: 'red', hex: '#E5484D', darkHex: '#B62D32', softBg: '#FDECEC', nameAr: 'أَحْمَر', nameArPlain: 'أحمر', nameEn: 'Red', contrastText: '#FFFFFF', chimeHz: 261.63 },
  { id: 'orange', hex: '#EA701A', darkHex: '#B9500C', softBg: '#FEF1E6', nameAr: 'بُرْتُقَالِي', nameArPlain: 'برتقالي', nameEn: 'Orange', contrastText: '#FFFFFF', chimeHz: 293.66 },
  { id: 'yellow', hex: '#D49A06', darkHex: '#A27302', softBg: '#FDF6DE', nameAr: 'أَصْفَر', nameArPlain: 'أصفر', nameEn: 'Yellow', contrastText: '#FFFFFF', chimeHz: 329.63 },
  { id: 'green', hex: '#269B56', darkHex: '#1B733E', softBg: '#E7F6EC', nameAr: 'أَخْضَر', nameArPlain: 'أخضر', nameEn: 'Green', contrastText: '#FFFFFF', chimeHz: 392.0 },
  { id: 'teal', hex: '#118FA0', darkHex: '#0B6875', softBg: '#E5F5F7', nameAr: 'فَيْرُوزِي', nameArPlain: 'فيروزي', nameEn: 'Teal', contrastText: '#FFFFFF', chimeHz: 440.0 },
  { id: 'blue', hex: '#2F6FDE', darkHex: '#1F4FB0', softBg: '#EAF1FC', nameAr: 'أَزْرَق', nameArPlain: 'أزرق', nameEn: 'Blue', contrastText: '#FFFFFF', chimeHz: 523.25 },
  { id: 'purple', hex: '#7C4DCE', darkHex: '#5933A1', softBg: '#F1ECFB', nameAr: 'بَنَفْسَجِي', nameArPlain: 'بنفسجي', nameEn: 'Purple', contrastText: '#FFFFFF', chimeHz: 587.33 },
  { id: 'pink', hex: '#D63D83', darkHex: '#A72863', softBg: '#FBEBF3', nameAr: 'وَرْدِي', nameArPlain: 'وردي', nameEn: 'Pink', contrastText: '#FFFFFF', chimeHz: 659.25 },
  { id: 'brown', hex: '#8B5A2B', darkHex: '#633E1B', softBg: '#F5EFE8', nameAr: 'بُنِّي', nameArPlain: 'بني', nameEn: 'Brown', contrastText: '#FFFFFF', chimeHz: 783.99 },
  { id: 'black', hex: '#30343A', darkHex: '#181A1E', softBg: '#ECEEF0', nameAr: 'أَسْوَد', nameArPlain: 'أسود', nameEn: 'Black', contrastText: '#FFFFFF', chimeHz: 880.0 },
];

export const SHAPES_DATA: ShapeEntry[] = [
  { id: 'circle', nameAr: 'دَائِرَة', nameArPlain: 'دائرة', nameEn: 'Circle', hex: '#E5484D', darkHex: '#B62D32', softBg: '#FDECEC', chimeHz: 261.63 },
  { id: 'square', nameAr: 'مُرَبَّع', nameArPlain: 'مربع', nameEn: 'Square', hex: '#2F6FDE', darkHex: '#1F4FB0', softBg: '#EAF1FC', chimeHz: 293.66 },
  { id: 'triangle', nameAr: 'مُثَلَّث', nameArPlain: 'مثلث', nameEn: 'Triangle', hex: '#269B56', darkHex: '#1B733E', softBg: '#E7F6EC', chimeHz: 329.63 },
  { id: 'rectangle', nameAr: 'مُسْتَطِيل', nameArPlain: 'مستطيل', nameEn: 'Rectangle', hex: '#EA701A', darkHex: '#B9500C', softBg: '#FEF1E6', chimeHz: 392.0 },
  { id: 'star', nameAr: 'نَجْمَة', nameArPlain: 'نجمة', nameEn: 'Star', hex: '#D49A06', darkHex: '#A27302', softBg: '#FDF6DE', chimeHz: 440.0 },
  { id: 'heart', nameAr: 'قَلْب', nameArPlain: 'قلب', nameEn: 'Heart', hex: '#D63D83', darkHex: '#A72863', softBg: '#FBEBF3', chimeHz: 523.25 },
  { id: 'diamond', nameAr: 'مَعِين', nameArPlain: 'معين', nameEn: 'Diamond', hex: '#7C4DCE', darkHex: '#5933A1', softBg: '#F1ECFB', chimeHz: 587.33 },
  { id: 'oval', nameAr: 'بَيْضَاوِي', nameArPlain: 'بيضاوي', nameEn: 'Oval', hex: '#118FA0', darkHex: '#0B6875', softBg: '#E5F5F7', chimeHz: 659.25 },
];

export const CATEGORY_UI_COPY = {
  numbersAr: 'الأرقام',
  numbersShortAr: 'أرقام',
  numbersEn: 'Numbers',
  lettersAr: 'الحروف',
  lettersShortAr: 'حروف',
  lettersEn: 'Letters',
  colorsAr: 'الألوان',
  colorsShortAr: 'ألوان',
  colorsEn: 'Colors',
  shapesAr: 'الأشكال',
  shapesShortAr: 'أشكال',
  shapesEn: 'Shapes',
  subtitleAr: 'تعلّم الأرقام والحروف والألوان والأشكال بالصوت',
  subtitleEn: 'Learn numbers, letters, colors and shapes with voice',
  tapColorAr: 'اضغط على اللون لسماع اسمه',
  tapColorEn: 'Tap the color to hear its name',
  tapShapeAr: 'اضغط على الشكل لسماع اسمه',
  tapShapeEn: 'Tap the shape to hear its name',
  quizColorPromptAr: 'أين اللون',
  quizColorPromptEn: 'Where is',
  quizShapePromptAr: 'أين الشكل',
  quizShapePromptEn: 'Where is the',
  quizColorNextAr: 'اللون التالي',
  quizColorNextEn: 'Next Color',
  quizShapeNextAr: 'الشكل التالي',
  quizShapeNextEn: 'Next Shape',
  findShortAr: 'أين؟',
  findShortEn: 'Find',
};

export function getBilingualPhrases(
  nameArPlain: string,
  nameEn: string,
  lang: LanguageMode,
): SpeechPhrase[] {
  if (lang === 'ar') return [{ text: nameArPlain, langCode: 'ar-SA' }];
  if (lang === 'en') return [{ text: nameEn, langCode: 'en-US' }];
  return [
    { text: nameArPlain, langCode: 'ar-SA' },
    { text: nameEn, langCode: 'en-US' },
  ];
}

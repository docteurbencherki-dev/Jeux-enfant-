export type LanguageMode = 'both' | 'ar' | 'en';
export type NumeralScript = 'western' | 'eastern';
export type GameMode = 'explore' | 'quiz';
export type ScreenState = 'title' | 'playing';

export interface NumberColor {
  id: string;
  hex: string;
  darkHex: string; // Tactile wooden bottom-lip / shadow color
  softBg: string; // Soft pastel card backdrop tint
  nameAr: string;
  nameArPlain: string;
  nameEn: string;
  contrastText: string; // High-contrast text on top of `hex` fill
}

export interface NumberEntry {
  digit: number;
  easternDigit: string;
  nameAr: string; // Vocalized Arabic with tashkeel for clarity
  nameArPlain: string; // Natural Arabic for TTS voices
  nameEn: string;
  phoneticEn: string; // Simple Latin hint for Arabic name
  defaultColorId: string;
  /** Gentle pentatonic marimba frequency (Hz) so 0-9 plays a joyful scale */
  chimeHz: number;
}

export const NUMBER_COLORS: NumberColor[] = [
  {
    id: 'coral',
    hex: '#E5484D',
    darkHex: '#B62D32',
    softBg: '#FDECEC',
    nameAr: 'أَحْمَر',
    nameArPlain: 'أحمر',
    nameEn: 'Red',
    contrastText: '#FFFFFF',
  },
  {
    id: 'orange',
    hex: '#EA701A',
    darkHex: '#B9500C',
    softBg: '#FEF1E6',
    nameAr: 'بُرْتُقَالِي',
    nameArPlain: 'برتقالي',
    nameEn: 'Orange',
    contrastText: '#FFFFFF',
  },
  {
    id: 'amber',
    hex: '#D49A06',
    darkHex: '#A27302',
    softBg: '#FDF6DE',
    nameAr: 'أَصْفَر',
    nameArPlain: 'أصفر',
    nameEn: 'Yellow',
    contrastText: '#FFFFFF',
  },
  {
    id: 'green',
    hex: '#269B56',
    darkHex: '#1B733E',
    softBg: '#E7F6EC',
    nameAr: 'أَخْضَر',
    nameArPlain: 'أخضر',
    nameEn: 'Green',
    contrastText: '#FFFFFF',
  },
  {
    id: 'teal',
    hex: '#118FA0',
    darkHex: '#0B6875',
    softBg: '#E5F5F7',
    nameAr: 'فَيْرُوزِي',
    nameArPlain: 'فيروزي',
    nameEn: 'Teal',
    contrastText: '#FFFFFF',
  },
  {
    id: 'blue',
    hex: '#2F6FDE',
    darkHex: '#1F4FB0',
    softBg: '#EAF1FC',
    nameAr: 'أَزْرَق',
    nameArPlain: 'أزرق',
    nameEn: 'Blue',
    contrastText: '#FFFFFF',
  },
  {
    id: 'purple',
    hex: '#7C4DCE',
    darkHex: '#5933A1',
    softBg: '#F1ECFB',
    nameAr: 'بَنَفْسَجِي',
    nameArPlain: 'بنفسجي',
    nameEn: 'Purple',
    contrastText: '#FFFFFF',
  },
  {
    id: 'pink',
    hex: '#D63D83',
    darkHex: '#A72863',
    softBg: '#FBEBF3',
    nameAr: 'وَرْدِي',
    nameArPlain: 'وردي',
    nameEn: 'Pink',
    contrastText: '#FFFFFF',
  },
];

export const COLOR_BY_ID: Record<string, NumberColor> = Object.fromEntries(
  NUMBER_COLORS.map((color) => [color.id, color]),
);

export const NUMBERS_DATA: NumberEntry[] = [
  {
    digit: 0,
    easternDigit: '٠',
    nameAr: 'صِفْر',
    nameArPlain: 'صفر',
    nameEn: 'Zero',
    phoneticEn: 'Sifr',
    defaultColorId: 'teal',
    chimeHz: 261.63, // C4
  },
  {
    digit: 1,
    easternDigit: '١',
    nameAr: 'وَاحِد',
    nameArPlain: 'واحد',
    nameEn: 'One',
    phoneticEn: 'Wahid',
    defaultColorId: 'coral',
    chimeHz: 293.66, // D4
  },
  {
    digit: 2,
    easternDigit: '٢',
    nameAr: 'اِثْنَان',
    nameArPlain: 'اثنان',
    nameEn: 'Two',
    phoneticEn: 'Ithnan',
    defaultColorId: 'orange',
    chimeHz: 329.63, // E4
  },
  {
    digit: 3,
    easternDigit: '٣',
    nameAr: 'ثَلَاثَة',
    nameArPlain: 'ثلاثة',
    nameEn: 'Three',
    phoneticEn: 'Thalatha',
    defaultColorId: 'amber',
    chimeHz: 392.0, // G4
  },
  {
    digit: 4,
    easternDigit: '٤',
    nameAr: 'أَرْبَعَة',
    nameArPlain: 'أربعة',
    nameEn: 'Four',
    phoneticEn: 'Arba‘a',
    defaultColorId: 'green',
    chimeHz: 440.0, // A4
  },
  {
    digit: 5,
    easternDigit: '٥',
    nameAr: 'خَمْسَة',
    nameArPlain: 'خمسة',
    nameEn: 'Five',
    phoneticEn: 'Khamsa',
    defaultColorId: 'blue',
    chimeHz: 523.25, // C5
  },
  {
    digit: 6,
    easternDigit: '٦',
    nameAr: 'سِتَّة',
    nameArPlain: 'ستة',
    nameEn: 'Six',
    phoneticEn: 'Sitta',
    defaultColorId: 'purple',
    chimeHz: 587.33, // D5
  },
  {
    digit: 7,
    easternDigit: '٧',
    nameAr: 'سَبْعَة',
    nameArPlain: 'سبعة',
    nameEn: 'Seven',
    phoneticEn: 'Sab‘a',
    defaultColorId: 'pink',
    chimeHz: 659.25, // E5
  },
  {
    digit: 8,
    easternDigit: '٨',
    nameAr: 'ثَمَانِيَة',
    nameArPlain: 'ثمانية',
    nameEn: 'Eight',
    phoneticEn: 'Thamaniya',
    defaultColorId: 'coral',
    chimeHz: 783.99, // G5
  },
  {
    digit: 9,
    easternDigit: '٩',
    nameAr: 'تِسْعَة',
    nameArPlain: 'تسعة',
    nameEn: 'Nine',
    phoneticEn: 'Tis‘a',
    defaultColorId: 'green',
    chimeHz: 880.0, // A5
  },
];

export const UI_COPY = {
  appNameAr: 'أرقامي',
  appNameEn: 'My Numbers',
  subtitleAr: 'تعلّم الأرقام من 0 إلى 9 بالصوت والألوان',
  subtitleEn: 'Learn numbers 0 to 9 with voice and colors',
  startAr: 'ابدأ اللعب',
  startEn: 'Start Playing',
  exploreAr: 'تعلّم',
  exploreEn: 'Learn',
  quizAr: 'أين الرقم؟',
  quizEn: 'Find It',
  tapToHearAr: 'اضغط على الرقم لسماع اسمه',
  tapToHearEn: 'Tap the number to hear its name',
  speakingAr: 'ينطق الآن...',
  speakingEn: 'Speaking...',
  changeColorAr: 'تغيير اللون',
  changeColorEn: 'Change Color',
  rainbowAllAr: 'ألوان عشوائية',
  rainbowAllEn: 'Mix Colors',
  resetColorsAr: 'إعادة الألوان',
  resetColorsEn: 'Reset Colors',
  prevAr: 'السابق',
  prevEn: 'Prev',
  nextAr: 'التالي',
  nextEn: 'Next',
  countHintAr: 'عدّ النجوم',
  countHintEn: 'Count the stars',
  zeroEmptyAr: 'لا توجد نجوم · صفر',
  zeroEmptyEn: 'No stars · Zero',
  hearArLabel: 'استمع بالعربية',
  hearEnLabel: 'Listen in English',
  homeLabel: 'الرئيسية · Home',
  muteLabel: 'كتم الصوت · Mute',
  unmuteLabel: 'تشغيل الصوت · Sound On',
  quizPromptAr: 'أين الرقم',
  quizPromptEn: 'Where is number',
  quizRepeatAr: 'أعد الصوت',
  quizRepeatEn: 'Repeat',
  quizGreatAr: 'أحسنت!',
  quizGreatEn: 'Great job!',
  quizTryAgainAr: 'حاول مرة أخرى',
  quizTryAgainEn: 'Try again',
  quizNextAr: 'السؤال التالي',
  quizNextEn: 'Next Number',
  starsLabelAr: 'النجوم',
  starsLabelEn: 'Stars',
  colorLabelAr: 'اللون',
  colorLabelEn: 'Color',
  keyboardHintAr: 'اضغط الأرقام 0–9 أو الأسهم للتنقل',
  keyboardHintEn: 'Press keys 0–9 or arrows to explore',
};

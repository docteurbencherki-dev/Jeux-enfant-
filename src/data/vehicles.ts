export type VehicleId =
  | 'car'
  | 'bicycle'
  | 'bus'
  | 'train'
  | 'airplane'
  | 'excavator'
  | 'ambulance'
  | 'garbage_truck'
  | 'fire_truck'
  | 'ship';

export interface VehicleEntry {
  id: VehicleId;
  nameAr: string;
  nameArPlain: string;
  nameEn: string;
  hex: string;
  darkHex: string;
  softBg: string;
  chimeHz: number;
}

export const VEHICLES_DATA: VehicleEntry[] = [
  {
    id: 'car',
    nameAr: 'سَيَّارَة',
    nameArPlain: 'سيارة',
    nameEn: 'Car',
    hex: '#E5484D',
    darkHex: '#B62D32',
    softBg: '#FDECEC',
    chimeHz: 261.63,
  },
  {
    id: 'bicycle',
    nameAr: 'دَرَّاجَة',
    nameArPlain: 'دراجة',
    nameEn: 'Bicycle',
    hex: '#269B56',
    darkHex: '#1B733E',
    softBg: '#E7F6EC',
    chimeHz: 293.66,
  },
  {
    id: 'bus',
    nameAr: 'حَافِلَة',
    nameArPlain: 'حافلة',
    nameEn: 'Bus',
    hex: '#D49A06',
    darkHex: '#A27302',
    softBg: '#FDF6DE',
    chimeHz: 329.63,
  },
  {
    id: 'train',
    nameAr: 'قِطَار',
    nameArPlain: 'قطار',
    nameEn: 'Train',
    hex: '#2F6FDE',
    darkHex: '#1F4FB0',
    softBg: '#EAF1FC',
    chimeHz: 392.0,
  },
  {
    id: 'airplane',
    nameAr: 'طَائِرَة',
    nameArPlain: 'طائرة',
    nameEn: 'Airplane',
    hex: '#118FA0',
    darkHex: '#0B6875',
    softBg: '#E5F5F7',
    chimeHz: 440.0,
  },
  {
    id: 'excavator',
    nameAr: 'حَفَّارَة',
    nameArPlain: 'حفارة',
    nameEn: 'Excavator',
    hex: '#EA701A',
    darkHex: '#B9500C',
    softBg: '#FEF1E6',
    chimeHz: 523.25,
  },
  {
    id: 'ambulance',
    nameAr: 'سَيَّارَة إِسْعَاف',
    nameArPlain: 'سيارة إسعاف',
    nameEn: 'Ambulance',
    hex: '#DC2626',
    darkHex: '#A31B1B',
    softBg: '#FDECEC',
    chimeHz: 587.33,
  },
  {
    id: 'garbage_truck',
    nameAr: 'شَاحِنَة قُمَامَة',
    nameArPlain: 'شاحنة قمامة',
    nameEn: 'Garbage Truck',
    hex: '#2E8555',
    darkHex: '#1E5D3B',
    softBg: '#E7F5ED',
    chimeHz: 659.25,
  },
  {
    id: 'fire_truck',
    nameAr: 'سَيَّارَة إِطْفَاء',
    nameArPlain: 'سيارة إطفاء',
    nameEn: 'Fire Truck',
    hex: '#C92A2A',
    darkHex: '#961E1E',
    softBg: '#FCEBEB',
    chimeHz: 783.99,
  },
  {
    id: 'ship',
    nameAr: 'سَفِينَة',
    nameArPlain: 'سفينة',
    nameEn: 'Ship',
    hex: '#2563EB',
    darkHex: '#1D4ED8',
    softBg: '#EBF2FE',
    chimeHz: 880.0,
  },
];

export const VEHICLES_UI_COPY = {
  categoryAr: 'وسائل النقل',
  categoryShortAr: 'نقل',
  categoryEn: 'Vehicles',
  subtitleAr: 'تعلّم الأرقام والحروف والألوان والأشكال ووسائل النقل',
  subtitleEn: 'Learn numbers, letters, colors, shapes and vehicles',
  tapVehicleAr: 'اضغط على وسيلة النقل لسماع اسمها',
  tapVehicleEn: 'Tap the vehicle to hear its name',
  quizPromptAr: 'أين',
  quizPromptEn: 'Where is the',
  quizNextAr: 'السؤال التالي',
  quizNextEn: 'Next Vehicle',
};

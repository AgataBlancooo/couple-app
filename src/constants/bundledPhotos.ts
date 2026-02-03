import { ImageSourcePropType } from 'react-native';

export interface BundledPhoto {
  id: string;
  source: ImageSourcePropType;
  date: string;
}

export const BUNDLED_PHOTOS: BundledPhoto[] = [
  // Turcja
  { id: 'bundled_1', source: require('../../assets/images/sample-photos/Turcja1.jpg'), date: '2025-06-20' },
  { id: 'bundled_5', source: require('../../assets/images/sample-photos/Turcja5.jpg'), date: '2025-06-24' },
  { id: 'bundled_6', source: require('../../assets/images/sample-photos/Turcja6.jpg'), date: '2025-06-24' },
  { id: 'bundled_8', source: require('../../assets/images/sample-photos/Turcja8.jpg'), date: '2025-06-27' },
  // Our Pics
  { id: 'bundled_9', source: require('../../assets/images/sample-photos/ZAIK.jpg'), date: '2025-01-01' },
  { id: 'bundled_10', source: require('../../assets/images/sample-photos/20250816-032006913.jpg'), date: '2025-08-16' },
  { id: 'bundled_11', source: require('../../assets/images/sample-photos/IMG_1558.jpg'), date: '2025-01-15' },
  { id: 'bundled_12', source: require('../../assets/images/sample-photos/IMG_2165.jpg'), date: '2025-02-10' },
  { id: 'bundled_13', source: require('../../assets/images/sample-photos/IMG_2174.jpg'), date: '2025-02-10' },
  { id: 'bundled_14', source: require('../../assets/images/sample-photos/IMG_3307.jpg'), date: '2025-04-05' },
  { id: 'bundled_15', source: require('../../assets/images/sample-photos/IMG_3317.jpg'), date: '2025-04-05' },
  { id: 'bundled_16', source: require('../../assets/images/sample-photos/P1000824.jpg'), date: '2025-03-12' },
  { id: 'bundled_17', source: require('../../assets/images/sample-photos/P1010173.jpg'), date: '2025-05-01' },
  { id: 'bundled_18', source: require('../../assets/images/sample-photos/P1010700.jpg'), date: '2025-05-20' },
  { id: 'bundled_19', source: require('../../assets/images/sample-photos/screenshot-2025-11-01.png'), date: '2025-11-01' },
];

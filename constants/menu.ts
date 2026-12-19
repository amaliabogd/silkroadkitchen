import type { ImageSourcePropType } from 'react-native';

export type MenuItem = {
  id: string;
  name: string;
  category: string;
  description: string;
  image: ImageSourcePropType;
  priceUZS: number;
  isMainDish: boolean;
  preparationTimeMinutes: number;
};

export const menuItems: MenuItem[] = [
  {
    id: 'plov', name: 'Uzbek plov', category: 'Main dishes',
    description: 'Rice with carrots, spices, and tender meat.',
    image: require('../assets/images/menu-plov.jpg'), priceUZS: 45000,
    isMainDish: true, preparationTimeMinutes: 60,
  },
  {
    id: 'kebab', name: 'Grilled kebab', category: 'Main dishes',
    description: 'Grilled meat skewers served with fresh vegetables.',
    image: require('../assets/images/menu-kebab.jpg'), priceUZS: 38000,
    isMainDish: true, preparationTimeMinutes: 35,
  },
  {
    id: 'samsa', name: 'Samsa', category: 'Snacks',
    description: 'Golden baked pastry with a savory filling.',
    image: require('../assets/images/menu-samsa.jpg'), priceUZS: 16000,
    isMainDish: false, preparationTimeMinutes: 25,
  },
];

export function formatUZS(amount: number): string {
  return `${new Intl.NumberFormat('en-US').format(amount)} UZS`;
}

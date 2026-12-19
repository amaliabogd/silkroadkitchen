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
  { id: 'plov', name: 'Uzbek plov', category: 'Main dishes', description: 'Rice with carrots, spices, and tender meat.', image: require('../assets/images/menu-plov.jpg'), priceUZS: 45000, isMainDish: true, preparationTimeMinutes: 60 },
  { id: 'wedding-plov', name: 'Wedding plov', category: 'Main dishes', description: 'A festive rice dish with carrots, chickpeas, and meat.', image: require('../assets/images/menu-wedding-plov.jpg'), priceUZS: 52000, isMainDish: true, preparationTimeMinutes: 70 },
  { id: 'beef-kebab', name: 'Beef kebab', category: 'Main dishes', description: 'Grilled beef skewers served with onion.', image: require('../assets/images/menu-kebab.jpg'), priceUZS: 42000, isMainDish: true, preparationTimeMinutes: 35 },
  { id: 'lamb-shashlik', name: 'Lamb shashlik', category: 'Main dishes', description: 'Char-grilled lamb skewers.', image: require('../assets/images/menu-lamb-shashlik.jpg'), priceUZS: 45000, isMainDish: true, preparationTimeMinutes: 40 },
  { id: 'lagman', name: 'Lagman', category: 'Main dishes', description: 'Hand-pulled noodles with meat and vegetables.', image: require('../assets/images/menu-lagman.jpg'), priceUZS: 39000, isMainDish: true, preparationTimeMinutes: 40 },
  { id: 'manti', name: 'Manti', category: 'Main dishes', description: 'Steamed dumplings filled with meat and onion.', image: require('../assets/images/menu-manti.jpg'), priceUZS: 36000, isMainDish: true, preparationTimeMinutes: 45 },
  { id: 'shurpa', name: 'Shurpa', category: 'Soups', description: 'Hearty meat broth with potatoes and vegetables.', image: require('../assets/images/menu-shurpa.jpg'), priceUZS: 35000, isMainDish: true, preparationTimeMinutes: 55 },
  { id: 'mastava', name: 'Mastava', category: 'Soups', description: 'Rice soup with vegetables and meat.', image: require('../assets/images/menu-mastava.jpg'), priceUZS: 32000, isMainDish: true, preparationTimeMinutes: 45 },
  { id: 'kazan-kebab', name: 'Kazan kebab', category: 'Main dishes', description: 'Slow-cooked meat with golden potatoes.', image: require('../assets/images/menu-kazan-kebab.jpg'), priceUZS: 48000, isMainDish: true, preparationTimeMinutes: 60 },
  { id: 'samsa', name: 'Meat samsa', category: 'Snacks', description: 'Uzbek baked pastry filled with meat and onion.', image: require('../assets/images/menu-samsa-meat.jpg'), priceUZS: 18000, isMainDish: false, preparationTimeMinutes: 30 },
  { id: 'lamb-samsa', name: 'Lamb samsa', category: 'Snacks', description: 'Flaky pastry filled with lamb and onion.', image: require('../assets/images/menu-samsa-lamb.jpg'), priceUZS: 20000, isMainDish: false, preparationTimeMinutes: 30 },
  { id: 'achichuk', name: 'Achichuk salad', category: 'Salads', description: 'Fresh tomatoes, onion, and herbs.', image: require('../assets/images/menu-achichuk.jpg'), priceUZS: 18000, isMainDish: false, preparationTimeMinutes: 10 },
  { id: 'vegetable-salad', name: 'Fresh vegetable salad', category: 'Salads', description: 'Crisp seasonal vegetables with herbs.', image: require('../assets/images/menu-vegetable-salad.jpg'), priceUZS: 20000, isMainDish: false, preparationTimeMinutes: 10 },
  { id: 'fried-manti', name: 'Pan-fried manti', category: 'Main dishes', description: 'Golden dumplings with a savory meat filling.', image: require('../assets/images/menu-fried-manti.jpg'), priceUZS: 38000, isMainDish: true, preparationTimeMinutes: 45 },
  { id: 'chak-chak', name: 'Chak-chak', category: 'Desserts', description: 'Sweet honey-coated pastry bites.', image: require('../assets/images/menu-chakchak.jpg'), priceUZS: 22000, isMainDish: false, preparationTimeMinutes: 5 },
];

export function formatUZS(amount: number): string {
  return `${new Intl.NumberFormat('en-US').format(amount)} UZS`;
}

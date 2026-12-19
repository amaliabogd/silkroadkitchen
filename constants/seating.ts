import type { ImageSourcePropType } from 'react-native';

export type SeatingArea = {
  id: string;
  name: string;
  reservationCostUZS: number;
  image: ImageSourcePropType;
};

// Replace these prices with the restaurant's confirmed rates.
export const seatingAreas: SeatingArea[] = [
  { id: 'veranda', name: 'Veranda', reservationCostUZS: 50000, image: require('../assets/images/area-veranda.jpg') },
  { id: 'first-floor', name: 'First floor', reservationCostUZS: 40000, image: require('../assets/images/area-first-floor.jpg') },
  { id: 'second-floor', name: 'Second floor', reservationCostUZS: 35000, image: require('../assets/images/area-second-floor.jpg') },
  { id: 'basement', name: 'Basement', reservationCostUZS: 25000, image: require('../assets/images/area-basement.jpg') },
];

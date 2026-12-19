export type SeatingArea = {
  id: string;
  name: string;
  reservationCostUZS: number;
};

// Replace these prices with the restaurant's confirmed rates.
export const seatingAreas: SeatingArea[] = [
  { id: 'veranda', name: 'Veranda', reservationCostUZS: 50000 },
  { id: 'first-floor', name: 'First floor', reservationCostUZS: 40000 },
  { id: 'second-floor', name: 'Second floor', reservationCostUZS: 35000 },
  { id: 'basement', name: 'Basement', reservationCostUZS: 25000 },
];

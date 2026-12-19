export type MockTable = {
  id: string;
  number: number;
  seats: number;
  seatingAreaId: string;
};

export type SavedBookingForAvailability = {
  date: string;
  time: string;
  seatingAreaId: string;
  tableId: string;
  status: 'requested' | 'confirmed' | 'cancelled';
};

export const mockTables: MockTable[] = [
  { id: 'v1', number: 1, seats: 2, seatingAreaId: 'veranda' },
  { id: 'v2', number: 2, seats: 4, seatingAreaId: 'veranda' },
  { id: 'v3', number: 3, seats: 6, seatingAreaId: 'veranda' },
  { id: 'f1', number: 1, seats: 2, seatingAreaId: 'first-floor' },
  { id: 'f2', number: 2, seats: 4, seatingAreaId: 'first-floor' },
  { id: 'f3', number: 3, seats: 6, seatingAreaId: 'first-floor' },
  { id: 's1', number: 1, seats: 2, seatingAreaId: 'second-floor' },
  { id: 's2', number: 2, seats: 4, seatingAreaId: 'second-floor' },
  { id: 's3', number: 3, seats: 6, seatingAreaId: 'second-floor' },
  { id: 'b1', number: 1, seats: 2, seatingAreaId: 'basement' },
  { id: 'b2', number: 2, seats: 4, seatingAreaId: 'basement' },
  { id: 'b3', number: 3, seats: 6, seatingAreaId: 'basement' },
];

export const BOOKING_STORAGE_KEY = 'silk-road-kitchen.bookings';
export const BOOKING_TIMES = ['12:00', '14:00', '16:00', '18:00', '20:00'];

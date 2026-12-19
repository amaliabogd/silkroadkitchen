export type BookingStatus = 'requested' | 'confirmed' | 'cancelled';

export type Booking = {
  id: string;
  date: string;
  time: string;
  guestCount: number;
  customerId: string;
  seatingAreaId: string;
  tableId: string;
  areaCostUZS: number;
  confirmationNumber: string;
  status: BookingStatus;
  preOrderId?: string;
};

export type OrderItem = {
  menuItemId: string;
  quantity: number;
  unitPriceUZS: number;
};

export type PreOrder = {
  id: string;
  bookingId: string;
  items: OrderItem[];
  totalUZS: number;
};

export const PREORDER_STORAGE_KEY = 'silk-road-kitchen.preorders';

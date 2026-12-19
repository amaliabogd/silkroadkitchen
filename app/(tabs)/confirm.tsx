import AsyncStorage from '@react-native-async-storage/async-storage';
import { router, Stack, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { BOOKING_STORAGE_KEY } from '../../constants/availability';
import { CUSTOMER_PROFILE_KEY, isCustomerProfile } from '../../constants/profile';
import { formatUZS, menuItems } from '../../constants/menu';
import { seatingAreas } from '../../constants/seating';

type OrderItem = { menuItemId: string; quantity: number; unitPriceUZS: number };
type Booking = {
  id: string;
  date: string;
  time: string;
  guestCount: number;
  customerId: string;
  seatingAreaId: string;
  tableId: string;
  areaCostUZS: number;
  confirmationNumber: string;
  status: 'requested' | 'confirmed' | 'cancelled';
  preOrderId?: string;
};
type PreOrder = { id: string; bookingId: string; items: OrderItem[]; totalUZS: number };

const PREORDER_STORAGE_KEY = 'silk-road-kitchen.preorders';

export default function ConfirmScreen() {
  const params = useLocalSearchParams<{ date: string; time: string; guestCount: string; areaId: string; tableId: string; order?: string }>();
  const area = seatingAreas.find((entry) => entry.id === params.areaId);
  const table = params.tableId ? params.tableId.toUpperCase() : '';
  const [error, setError] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  const [confirmationNumber, setConfirmationNumber] = useState('');
  let orderItems: OrderItem[] = [];
  try {
    const parsed: unknown = params.order ? JSON.parse(params.order) : [];
    if (Array.isArray(parsed)) {
      orderItems = parsed.filter((item): item is OrderItem =>
        typeof item?.menuItemId === 'string' && Number.isInteger(item.quantity) && item.quantity > 0 && Number.isFinite(item.unitPriceUZS),
      );
    }
  } catch {
    orderItems = [];
  }
  const orderTotal = orderItems.reduce((sum, item) => sum + item.quantity * item.unitPriceUZS, 0);

  async function confirmBooking() {
    if (isSaving || confirmationNumber) return;
    setError('');
    if (!area || !params.date || !params.time || !params.tableId || !Number.isInteger(Number(params.guestCount))) {
      setError('Booking details are incomplete. Please start again from the seating area screen.');
      return;
    }
    setIsSaving(true);
    try {
      const [savedProfile, savedBookings, savedPreOrders] = await Promise.all([
        AsyncStorage.getItem(CUSTOMER_PROFILE_KEY),
        AsyncStorage.getItem(BOOKING_STORAGE_KEY),
        AsyncStorage.getItem(PREORDER_STORAGE_KEY),
      ]);
      const profileValue: unknown = savedProfile ? JSON.parse(savedProfile) : null;
      if (!isCustomerProfile(profileValue)) {
        setError('Guest profile could not be loaded. Please restart the app and try again.');
        return;
      }
      const bookingTimestamp = new Date(`${params.date}T${params.time}:00`).getTime();
      if (!Number.isFinite(bookingTimestamp) || bookingTimestamp < Date.now()) {
        setError('This booking time has passed. Please choose a future time.');
        return;
      }
      const mainDishInOrder = orderItems.some((orderItem) => menuItems.some((menuItem) => menuItem.id === orderItem.menuItemId && menuItem.isMainDish));
      if (mainDishInOrder && bookingTimestamp - Date.now() < 2 * 60 * 60 * 1000) {
        setError('Main dishes must be pre-ordered at least 2 hours before the booking. Please edit the order.');
        return;
      }
      if (orderItems.some((orderItem) => {
        const menuItem = menuItems.find((entry) => entry.id === orderItem.menuItemId);
        return !menuItem || menuItem.priceUZS !== orderItem.unitPriceUZS;
      })) {
        setError('The pre-order details are invalid. Please return and select the dishes again.');
        return;
      }
      const bookings: Booking[] = savedBookings ? JSON.parse(savedBookings) : [];
      const existingConflict = bookings.some((booking) => booking.date === params.date && booking.time === params.time && booking.tableId === params.tableId && booking.status !== 'cancelled');
      if (existingConflict) {
        setError('This table has just been booked on this device. Please choose another time.');
        return;
      }
      const preorders: PreOrder[] = savedPreOrders ? JSON.parse(savedPreOrders) : [];
      const bookingId = `booking-${Date.now()}`;
      const preOrderId = orderItems.length ? `preorder-${Date.now()}` : undefined;
      const nextConfirmation = `SRK-${new Date().toISOString().slice(0, 10).replace(/-/g, '')}-${Math.floor(1000 + Math.random() * 9000)}`;
      const booking: Booking = {
        id: bookingId,
        date: params.date,
        time: params.time,
        guestCount: Number(params.guestCount),
        customerId: profileValue.id,
        seatingAreaId: area.id,
        tableId: params.tableId,
        areaCostUZS: area.reservationCostUZS,
        confirmationNumber: nextConfirmation,
        status: 'confirmed',
        ...(preOrderId ? { preOrderId } : {}),
      };
      const preOrder: PreOrder | undefined = preOrderId
        ? { id: preOrderId, bookingId, items: orderItems, totalUZS: orderTotal }
        : undefined;
      const nextBookings = [...bookings, booking];
      const nextPreOrders = preOrder ? [...preorders, preOrder] : preorders;
      await AsyncStorage.multiSet([
        [BOOKING_STORAGE_KEY, JSON.stringify(nextBookings)],
        [PREORDER_STORAGE_KEY, JSON.stringify(nextPreOrders)],
      ]);
      setConfirmationNumber(nextConfirmation);
    } catch {
      setError('We could not save your booking on this device. Please try again.');
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Stack.Screen options={{ title: confirmationNumber ? 'Booking confirmed' : 'Confirm booking' }} />
      {confirmationNumber ? (
        <View style={styles.confirmed}>
          <Text style={styles.title}>Booking confirmed</Text>
          <Text style={styles.message}>Saved on this device. The restaurant has not been notified.</Text>
          <Text style={styles.confirmationLabel}>Confirmation number</Text>
          <Text selectable style={styles.confirmationNumber}>{confirmationNumber}</Text>
          <Pressable accessibilityRole="button" onPress={() => router.replace('/(tabs)')} style={styles.button}>
            <Text style={styles.buttonText}>Back to Home</Text>
          </Pressable>
        </View>
      ) : (
        <>
          <Text style={styles.title}>Review your booking</Text>
          <Text style={styles.row}>Date: {params.date}</Text>
          <Text style={styles.row}>Time: {params.time}</Text>
          <Text style={styles.row}>Guests: {params.guestCount}</Text>
          <Text style={styles.row}>Area: {area?.name ?? 'Unknown'}</Text>
          <Text style={styles.row}>Table: {table}</Text>
          <Text style={styles.row}>Area cost: {formatUZS(area?.reservationCostUZS ?? 0)}</Text>
          <Text style={styles.section}>Pre-order</Text>
          {orderItems.length ? orderItems.map((item) => {
            const menuItem = menuItems.find((entry) => entry.id === item.menuItemId);
            return <Text key={item.menuItemId} style={styles.row}>{menuItem?.name ?? item.menuItemId} × {item.quantity} · {formatUZS(item.unitPriceUZS * item.quantity)}</Text>;
          }) : <Text style={styles.row}>No pre-order</Text>}
          {orderItems.length ? <Text style={styles.total}>Order total: {formatUZS(orderTotal)}</Text> : null}
          <Text style={styles.message}>This booking and any pre-order are stored only on this device. The restaurant has not been notified.</Text>
          {error ? <Text accessibilityRole="alert" style={styles.error}>{error}</Text> : null}
          <Pressable accessibilityRole="button" disabled={isSaving} onPress={() => void confirmBooking()} style={[styles.button, isSaving && styles.disabled]}>
            <Text style={styles.buttonText}>{isSaving ? 'Saving…' : 'Confirm booking'}</Text>
          </Pressable>
        </>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flexGrow: 1, justifyContent: 'center', backgroundColor: '#F8F1E6', paddingHorizontal: 24, paddingTop: 42, paddingBottom: 28 },
  confirmed: { alignItems: 'center' },
  title: { color: '#3B2B24', fontSize: 28, fontWeight: '700' },
  row: { color: '#3B2B24', fontSize: 18, lineHeight: 26, marginTop: 8 },
  section: { color: '#7A342B', fontSize: 21, fontWeight: '700', marginTop: 22 },
  total: { color: '#3B2B24', fontSize: 19, fontWeight: '700', marginTop: 12 },
  message: { color: '#665A51', fontSize: 16, lineHeight: 23, marginTop: 18 },
  error: { color: '#A12E25', fontSize: 16, lineHeight: 23, marginTop: 16 },
  button: { minHeight: 60, alignItems: 'center', justifyContent: 'center', borderRadius: 12, backgroundColor: '#7A342B', paddingHorizontal: 20, marginTop: 24 },
  disabled: { opacity: 0.6 },
  buttonText: { color: '#FFFFFF', fontSize: 19, fontWeight: '700' },
  confirmationLabel: { color: '#665A51', fontSize: 17, marginTop: 24 },
  confirmationNumber: { color: '#7A342B', fontSize: 24, fontWeight: '700', marginTop: 8 },
});

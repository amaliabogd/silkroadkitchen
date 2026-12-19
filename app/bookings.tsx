import AsyncStorage from '@react-native-async-storage/async-storage';
import { Stack } from 'expo-router';
import { useEffect, useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';

import { BOOKING_STORAGE_KEY, BOOKING_TIMES, mockTables } from '../constants/availability';
import { PREORDER_STORAGE_KEY, type Booking, type OrderItem, type PreOrder } from '../constants/booking';
import { formatUZS, menuItems } from '../constants/menu';
import { seatingAreas } from '../constants/seating';

type BookingDraft = {
  date: string;
  time: string;
  guestCount: string;
  seatingAreaId: string;
  tableId: string;
};

function readList<T>(value: string | null): T[] {
  if (!value) return [];
  const parsed: unknown = JSON.parse(value);
  return Array.isArray(parsed) ? parsed as T[] : [];
}

function todayAsString() {
  const today = new Date();
  return `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;
}

export default function BookingsScreen() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [preOrders, setPreOrders] = useState<PreOrder[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [draft, setDraft] = useState<BookingDraft | null>(null);
  const [draftQuantities, setDraftQuantities] = useState<Record<string, number>>({});
  const [cancellingId, setCancellingId] = useState<string | null>(null);

  useEffect(() => {
    let isCurrent = true;
    async function loadBookings() {
      setIsLoading(true);
      setError('');
      try {
        const [savedBookings, savedPreOrders] = await Promise.all([
          AsyncStorage.getItem(BOOKING_STORAGE_KEY),
          AsyncStorage.getItem(PREORDER_STORAGE_KEY),
        ]);
        const nextBookings = readList<Booking>(savedBookings);
        const nextPreOrders = readList<PreOrder>(savedPreOrders);
        if (isCurrent) {
          setBookings(nextBookings);
          setPreOrders(nextPreOrders);
        }
      } catch {
        if (isCurrent) setError('Saved bookings could not be read from this device. Try again.');
      } finally {
        if (isCurrent) setIsLoading(false);
      }
    }
    void loadBookings();
    return () => { isCurrent = false; };
  }, []);

  const confirmedBookings = useMemo(
    () => bookings.filter((booking) => booking.status === 'confirmed'),
    [bookings],
  );
  const editingBooking = bookings.find((booking) => booking.id === editingId);
  const guestCount = Number(draft?.guestCount);
  const availableTables = draft && editingBooking && Number.isInteger(guestCount)
    ? mockTables.filter((table) =>
      table.seatingAreaId === draft.seatingAreaId
      && table.seats >= guestCount
      && !bookings.some((booking) =>
        booking.id !== editingBooking.id
        && booking.date === draft.date
        && booking.time === draft.time
        && booking.tableId === table.id
        && booking.status !== 'cancelled',
      ),
    )
    : [];
  const draftTimeIsValid = draft
    ? new Date(`${draft.date}T${draft.time}:00`).getTime() - Date.now() >= 2 * 60 * 60 * 1000
    : false;

  function beginEditing(booking: Booking) {
    const savedOrder = preOrders.find((order) => order.id === booking.preOrderId || order.bookingId === booking.id);
    const quantities = Object.fromEntries(menuItems.map((item) => [item.id, 0]));
    savedOrder?.items.forEach((item) => { quantities[item.menuItemId] = item.quantity; });
    setEditingId(booking.id);
    setDraft({
      date: booking.date,
      time: booking.time,
      guestCount: String(booking.guestCount),
      seatingAreaId: booking.seatingAreaId,
      tableId: booking.tableId,
    });
    setDraftQuantities(quantities);
    setCancellingId(null);
    setError('');
  }

  function stopEditing() {
    setEditingId(null);
    setDraft(null);
    setDraftQuantities({});
    setError('');
  }

  async function saveChanges() {
    if (!editingBooking || !draft || isSaving) return;
    setError('');
    const guests = Number(draft.guestCount);
    const dateParts = draft.date.split('-').map(Number);
    const parsedDate = new Date(dateParts[0], dateParts[1] - 1, dateParts[2]);
    const dateIsValid = /^\d{4}-\d{2}-\d{2}$/.test(draft.date)
      && dateParts.length === 3
      && parsedDate.getFullYear() === dateParts[0]
      && parsedDate.getMonth() === dateParts[1] - 1
      && parsedDate.getDate() === dateParts[2];
    const bookingTimestamp = new Date(`${draft.date}T${draft.time}:00`).getTime();
    const area = seatingAreas.find((entry) => entry.id === draft.seatingAreaId);
    const selectedTable = mockTables.find((table) => table.id === draft.tableId);
    const orderItems: OrderItem[] = menuItems
      .filter((item) => (draftQuantities[item.id] ?? 0) > 0)
      .map((item) => ({ menuItemId: item.id, quantity: draftQuantities[item.id], unitPriceUZS: item.priceUZS }));
    const orderTotal = orderItems.reduce((total, item) => total + item.quantity * item.unitPriceUZS, 0);

    if (!dateIsValid || draft.date < todayAsString() || !Number.isFinite(bookingTimestamp) || bookingTimestamp <= Date.now()) {
      setError('Choose a valid date and a future time.');
      return;
    }
    if (!BOOKING_TIMES.includes(draft.time)) {
      setError('Choose one of the listed booking times.');
      return;
    }
    if (!Number.isInteger(guests) || guests < 1 || guests > 12) {
      setError('Enter a guest count from 1 to 12.');
      return;
    }
    if (!area || !selectedTable || selectedTable.seatingAreaId !== area.id || selectedTable.seats < guests) {
      setError('Choose a table in the selected area that can seat all guests.');
      return;
    }
    if (orderItems.some((item) => !Number.isInteger(item.quantity) || item.quantity < 1 || !Number.isFinite(item.unitPriceUZS))) {
      setError('Check the quantities in your pre-order.');
      return;
    }
    const hasMainDish = orderItems.some((orderItem) => menuItems.some((item) => item.id === orderItem.menuItemId && item.isMainDish));
    if (hasMainDish && bookingTimestamp - Date.now() < 2 * 60 * 60 * 1000) {
      setError('Main dishes must be pre-ordered at least 2 hours before the booking.');
      return;
    }

    setIsSaving(true);
    try {
      const [savedBookings, savedPreOrders] = await Promise.all([
        AsyncStorage.getItem(BOOKING_STORAGE_KEY),
        AsyncStorage.getItem(PREORDER_STORAGE_KEY),
      ]);
      const latestBookings = readList<Booking>(savedBookings);
      const latestPreOrders = readList<PreOrder>(savedPreOrders);
      const current = latestBookings.find((booking) => booking.id === editingBooking.id);
      if (!current || current.status !== 'confirmed') {
        setError('This booking is no longer confirmed. Reload the screen and try again.');
        return;
      }
      const conflict = latestBookings.some((booking) =>
        booking.id !== current.id
        && booking.date === draft.date
        && booking.time === draft.time
        && booking.tableId === selectedTable.id
        && booking.status !== 'cancelled',
      );
      if (conflict) {
        setError('That table has been booked. Choose another available table.');
        return;
      }

      const previousOrder = latestPreOrders.find((order) => order.id === current.preOrderId || order.bookingId === current.id);
      const nextPreOrderId = orderItems.length
        ? previousOrder?.id ?? current.preOrderId ?? `preorder-${Date.now()}`
        : undefined;
      const updatedBooking: Booking = {
        ...current,
        date: draft.date,
        time: draft.time,
        guestCount: guests,
        seatingAreaId: area.id,
        tableId: selectedTable.id,
        areaCostUZS: area.reservationCostUZS,
        preOrderId: nextPreOrderId,
      };
      const updatedBookings = latestBookings.map((booking) => booking.id === current.id ? updatedBooking : booking);
      const remainingPreOrders = latestPreOrders.filter((order) => order.bookingId !== current.id && order.id !== current.preOrderId);
      const updatedPreOrders = orderItems.length
        ? [...remainingPreOrders, { id: nextPreOrderId!, bookingId: current.id, items: orderItems, totalUZS: orderTotal }]
        : remainingPreOrders;

      try {
        await AsyncStorage.multiSet([
          [BOOKING_STORAGE_KEY, JSON.stringify(updatedBookings)],
          [PREORDER_STORAGE_KEY, JSON.stringify(updatedPreOrders)],
        ]);
      } catch (saveError) {
        await Promise.all([
          savedBookings === null
            ? AsyncStorage.removeItem(BOOKING_STORAGE_KEY)
            : AsyncStorage.setItem(BOOKING_STORAGE_KEY, savedBookings),
          savedPreOrders === null
            ? AsyncStorage.removeItem(PREORDER_STORAGE_KEY)
            : AsyncStorage.setItem(PREORDER_STORAGE_KEY, savedPreOrders),
        ]);
        throw saveError;
      }
      setBookings(updatedBookings);
      setPreOrders(updatedPreOrders);
      stopEditing();
    } catch {
      setError('Changes could not be saved. Your previous booking is still shown. Please try again.');
    } finally {
      setIsSaving(false);
    }
  }

  async function cancelBooking(bookingId: string) {
    setError('');
    try {
      const saved = await AsyncStorage.getItem(BOOKING_STORAGE_KEY);
      const latestBookings = readList<Booking>(saved);
      const current = latestBookings.find((booking) => booking.id === bookingId);
      if (!current || current.status !== 'confirmed') {
        setError('This booking is no longer confirmed. Reload the screen and try again.');
        return;
      }
      const updatedBookings = latestBookings.map((booking) => booking.id === bookingId
        ? { ...booking, status: 'cancelled' as const }
        : booking,
      );
      await AsyncStorage.setItem(BOOKING_STORAGE_KEY, JSON.stringify(updatedBookings));
      setBookings(updatedBookings);
      setCancellingId(null);
    } catch {
      setError('The booking could not be cancelled. Please try again.');
    }
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Stack.Screen options={{ title: 'My bookings', headerShown: true }} />
      <Text style={styles.title}>My bookings</Text>
      <Text style={styles.note}>Bookings saved on this device.</Text>
      {error ? <Text accessibilityRole="alert" style={styles.error}>{error}</Text> : null}
      {isLoading ? <Text style={styles.message}>Loading bookings…</Text> : null}
      {!isLoading && !error && confirmedBookings.length === 0 ? (
        <Text style={styles.message}>You have no confirmed bookings yet.</Text>
      ) : null}
      {confirmedBookings.map((booking) => {
        const area = seatingAreas.find((entry) => entry.id === booking.seatingAreaId);
        const table = mockTables.find((entry) => entry.id === booking.tableId);
        const order = preOrders.find((entry) => entry.id === booking.preOrderId || entry.bookingId === booking.id);
        const isEditing = editingId === booking.id && draft !== null;
        return (
          <View key={booking.id} style={styles.card}>
            <Text style={styles.cardTitle}>{booking.date} · {booking.time}</Text>
            <Text style={styles.detail}>Area: {area?.name ?? booking.seatingAreaId}</Text>
            <Text style={styles.detail}>Table: {table ? `Table ${table.number}` : booking.tableId.toUpperCase()}</Text>
            <Text style={styles.detail}>Guests: {booking.guestCount}</Text>
            <Text style={styles.detail}>Area cost: {formatUZS(booking.areaCostUZS)}</Text>
            <Text style={styles.confirmation}>Confirmation: {booking.confirmationNumber}</Text>
            <Text style={styles.sectionTitle}>Pre-order</Text>
            {order?.items.length ? order.items.map((item) => {
              const menuItem = menuItems.find((entry) => entry.id === item.menuItemId);
              return <Text key={item.menuItemId} style={styles.detail}>{menuItem?.name ?? item.menuItemId} × {item.quantity}</Text>;
            }) : <Text style={styles.detail}>No pre-order</Text>}
            {order?.items.length ? <Text style={styles.total}>Total: {formatUZS(order.totalUZS)}</Text> : null}

            {isEditing ? (
              <View style={styles.editor}>
                <Text style={styles.sectionTitle}>Edit booking</Text>
                <Text style={styles.label}>Date (YYYY-MM-DD)</Text>
                <TextInput value={draft.date} onChangeText={(date) => setDraft({ ...draft, date, tableId: '' })} placeholder="YYYY-MM-DD" placeholderTextColor="#81766D" style={styles.input} />
                <Text style={styles.label}>Guests</Text>
                <TextInput value={draft.guestCount} onChangeText={(value) => setDraft({ ...draft, guestCount: value, tableId: '' })} keyboardType="number-pad" style={styles.input} />
                <Text style={styles.label}>Time</Text>
                <View style={styles.options}>
                  {BOOKING_TIMES.map((time) => (
                    <Pressable key={time} accessibilityRole="button" accessibilityState={{ selected: draft.time === time }} onPress={() => setDraft({ ...draft, time, tableId: '' })} style={[styles.option, draft.time === time && styles.selectedOption]}>
                      <Text style={[styles.optionText, draft.time === time && styles.selectedOptionText]}>{time}</Text>
                    </Pressable>
                  ))}
                </View>
                <Text style={styles.label}>Seating area</Text>
                <View style={styles.options}>
                  {seatingAreas.map((entry) => (
                    <Pressable key={entry.id} accessibilityRole="button" accessibilityState={{ selected: draft.seatingAreaId === entry.id }} onPress={() => setDraft({ ...draft, seatingAreaId: entry.id, tableId: '' })} style={[styles.option, draft.seatingAreaId === entry.id && styles.selectedOption]}>
                      <Text style={[styles.optionText, draft.seatingAreaId === entry.id && styles.selectedOptionText]}>{entry.name}</Text>
                    </Pressable>
                  ))}
                </View>
                <Text style={styles.label}>Available tables</Text>
                {availableTables.length ? (
                  <View style={styles.options}>
                    {availableTables.map((entry) => (
                      <Pressable key={entry.id} accessibilityRole="button" accessibilityState={{ selected: draft.tableId === entry.id }} onPress={() => setDraft({ ...draft, tableId: entry.id })} style={[styles.option, draft.tableId === entry.id && styles.selectedOption]}>
                        <Text style={[styles.optionText, draft.tableId === entry.id && styles.selectedOptionText]}>Table {entry.number} · {entry.seats} seats</Text>
                      </Pressable>
                    ))}
                  </View>
                ) : <Text style={styles.detail}>No table fits these details. Change the time, area, or guest count.</Text>}
                <Text style={styles.label}>Pre-order dishes</Text>
                {menuItems.map((item) => {
                  const quantity = draftQuantities[item.id] ?? 0;
                  const disabled = item.isMainDish && !draftTimeIsValid;
                  return (
                    <View key={item.id} style={styles.orderRow}>
                      <View style={styles.orderText}>
                        <Text style={styles.orderName}>{item.name}</Text>
                        <Text style={styles.detail}>{formatUZS(item.priceUZS)}</Text>
                      </View>
                      <Pressable accessibilityRole="button" accessibilityLabel={`Remove one ${item.name}`} disabled={quantity === 0} onPress={() => setDraftQuantities({ ...draftQuantities, [item.id]: Math.max(0, quantity - 1) })} style={[styles.quantityButton, quantity === 0 && styles.disabled]}>
                        <Text style={styles.quantityButtonText}>−</Text>
                      </Pressable>
                      <Text style={styles.quantity}>{quantity}</Text>
                      <Pressable accessibilityRole="button" accessibilityLabel={`Add one ${item.name}`} disabled={disabled} onPress={() => setDraftQuantities({ ...draftQuantities, [item.id]: quantity + 1 })} style={[styles.quantityButton, disabled && styles.disabled]}>
                        <Text style={styles.quantityButtonText}>+</Text>
                      </Pressable>
                    </View>
                  );
                })}
                {draftTimeIsValid ? null : <Text style={styles.detail}>Main dishes need to be pre-ordered at least 2 hours ahead.</Text>}
                <Text style={styles.total}>Order total: {formatUZS(menuItems.reduce((total, item) => total + item.priceUZS * (draftQuantities[item.id] ?? 0), 0))}</Text>
                <Pressable accessibilityRole="button" disabled={isSaving} onPress={() => void saveChanges()} style={[styles.primaryButton, isSaving && styles.disabled]}>
                  <Text style={styles.primaryButtonText}>{isSaving ? 'Saving…' : 'Save changes'}</Text>
                </Pressable>
                <Pressable accessibilityRole="button" onPress={stopEditing} style={styles.secondaryButton}>
                  <Text style={styles.secondaryButtonText}>Keep current booking</Text>
                </Pressable>
              </View>
            ) : (
              <View style={styles.actionRow}>
                <Pressable accessibilityRole="button" onPress={() => beginEditing(booking)} style={styles.primaryButton}>
                  <Text style={styles.primaryButtonText}>Edit booking</Text>
                </Pressable>
                <Pressable accessibilityRole="button" onPress={() => setCancellingId(booking.id)} style={styles.secondaryButton}>
                  <Text style={styles.secondaryButtonText}>Cancel booking</Text>
                </Pressable>
              </View>
            )}
            {cancellingId === booking.id ? (
              <View style={styles.cancelPanel}>
                <Text style={styles.cancelQuestion}>Cancel this booking? The table will become available.</Text>
                <Pressable accessibilityRole="button" onPress={() => void cancelBooking(booking.id)} style={styles.cancelButton}>
                  <Text style={styles.primaryButtonText}>Yes, cancel booking</Text>
                </Pressable>
                <Pressable accessibilityRole="button" onPress={() => setCancellingId(null)} style={styles.secondaryButton}>
                  <Text style={styles.secondaryButtonText}>Keep booking</Text>
                </Pressable>
              </View>
            ) : null}
          </View>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flexGrow: 1, backgroundColor: '#F8F1E6', paddingHorizontal: 20, paddingTop: 42, paddingBottom: 32 },
  title: { color: '#3B2B24', fontSize: 28, fontWeight: '700' },
  note: { color: '#665A51', fontSize: 15, lineHeight: 22, marginTop: 6, marginBottom: 16 },
  message: { color: '#51463F', fontSize: 18, lineHeight: 26, marginTop: 18 },
  error: { color: '#A12E25', fontSize: 16, lineHeight: 23, marginBottom: 14 },
  card: { backgroundColor: '#FFFDF9', borderRadius: 14, padding: 18, marginBottom: 16 },
  cardTitle: { color: '#3B2B24', fontSize: 21, fontWeight: '700', marginBottom: 8 },
  detail: { color: '#51463F', fontSize: 16, lineHeight: 23, marginTop: 4 },
  confirmation: { color: '#7A342B', fontSize: 16, fontWeight: '700', marginTop: 8 },
  sectionTitle: { color: '#7A342B', fontSize: 19, fontWeight: '700', marginTop: 18 },
  total: { color: '#3B2B24', fontSize: 17, fontWeight: '700', marginTop: 8 },
  actionRow: { marginTop: 14, gap: 8 },
  primaryButton: { minHeight: 52, alignItems: 'center', justifyContent: 'center', backgroundColor: '#7A342B', borderRadius: 11, paddingHorizontal: 14, marginTop: 10 },
  primaryButtonText: { color: '#FFFFFF', fontSize: 17, fontWeight: '700', textAlign: 'center' },
  secondaryButton: { minHeight: 50, alignItems: 'center', justifyContent: 'center', borderColor: '#7A342B', borderWidth: 1, borderRadius: 11, paddingHorizontal: 14, marginTop: 8 },
  secondaryButtonText: { color: '#7A342B', fontSize: 16, fontWeight: '700', textAlign: 'center' },
  editor: { borderTopColor: '#E2D5C7', borderTopWidth: 1, marginTop: 18, paddingTop: 8 },
  label: { color: '#3B2B24', fontSize: 16, fontWeight: '700', marginTop: 14, marginBottom: 7 },
  input: { minHeight: 50, borderColor: '#BDAA96', borderRadius: 10, borderWidth: 1, backgroundColor: '#FFFFFF', color: '#30251F', fontSize: 17, paddingHorizontal: 12 },
  options: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  option: { minHeight: 44, justifyContent: 'center', borderRadius: 9, backgroundColor: '#EFE3D3', paddingHorizontal: 12, paddingVertical: 8 },
  selectedOption: { backgroundColor: '#7A342B' },
  optionText: { color: '#3B2B24', fontSize: 15, fontWeight: '600' },
  selectedOptionText: { color: '#FFFFFF' },
  orderRow: { minHeight: 58, flexDirection: 'row', alignItems: 'center', borderBottomColor: '#E2D5C7', borderBottomWidth: 1, gap: 8 },
  orderText: { flex: 1 },
  orderName: { color: '#3B2B24', fontSize: 15, fontWeight: '600' },
  quantityButton: { width: 40, height: 40, alignItems: 'center', justifyContent: 'center', backgroundColor: '#7A342B', borderRadius: 9 },
  quantityButtonText: { color: '#FFFFFF', fontSize: 22, fontWeight: '700' },
  quantity: { minWidth: 20, color: '#3B2B24', fontSize: 17, fontWeight: '700', textAlign: 'center' },
  disabled: { opacity: 0.4 },
  cancelPanel: { borderTopColor: '#E2D5C7', borderTopWidth: 1, marginTop: 14, paddingTop: 8 },
  cancelQuestion: { color: '#3B2B24', fontSize: 16, lineHeight: 23, marginTop: 6 },
  cancelButton: { minHeight: 52, alignItems: 'center', justifyContent: 'center', backgroundColor: '#A12E25', borderRadius: 11, paddingHorizontal: 14, marginTop: 10 },
});

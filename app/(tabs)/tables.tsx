import AsyncStorage from '@react-native-async-storage/async-storage';
import { router, Stack, useLocalSearchParams } from 'expo-router';
import { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';

import { BOOKING_STORAGE_KEY, BOOKING_TIMES, mockTables, type SavedBookingForAvailability } from '../../constants/availability';
import { seatingAreas } from '../../constants/seating';

export default function TablesScreen() {
  const { areaId: rawAreaId } = useLocalSearchParams<{ areaId?: string }>();
  const areaId = Array.isArray(rawAreaId) ? rawAreaId[0] : rawAreaId;
  const area = seatingAreas.find((entry) => entry.id === areaId);
  const [date, setDate] = useState('');
  const [guestCount, setGuestCount] = useState('2');
  const [time, setTime] = useState('18:00');
  const [message, setMessage] = useState('');
  const [alternatives, setAlternatives] = useState<string[]>([]);
  const [isChecking, setIsChecking] = useState(false);

  const today = useMemo(() => {
    const now = new Date();
    return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
  }, []);

  async function checkAvailability(selectedTime = time) {
    const guests = Number(guestCount);
    setMessage('');
    setAlternatives([]);
    if (!area) {
      setMessage('Please choose a seating area first.');
      return;
    }
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || date < today || Number.isNaN(Date.parse(`${date}T12:00:00`))) {
      setMessage('Enter today or a future date in YYYY-MM-DD format.');
      return;
    }
    if (!Number.isInteger(guests) || guests < 1 || guests > 12) {
      setMessage('Enter a guest count from 1 to 12.');
      return;
    }

    setIsChecking(true);
    try {
      const stored = await AsyncStorage.getItem(BOOKING_STORAGE_KEY);
      const bookings: SavedBookingForAvailability[] = stored ? JSON.parse(stored) : [];
      const availableAt = (slot: string) => mockTables
        .filter((table) => table.seatingAreaId === area.id && table.seats >= guests)
        .find((table) => !bookings.some((booking) => booking.date === date && booking.time === slot && booking.tableId === table.id && booking.status !== 'cancelled'));
      const table = availableAt(selectedTime);

      if (!table) {
        const nextTimes = BOOKING_TIMES.filter((slot) => slot !== selectedTime && availableAt(slot));
        setAlternatives(nextTimes.slice(0, 3));
        setMessage(nextTimes.length ? 'No suitable table at that time. Try one of these times:' : 'No table or alternative time is available for this date.');
        return;
      }

      router.push({ pathname: '/(tabs)/preorder', params: { date, time: selectedTime, guestCount: String(guests), areaId: area.id, tableId: table.id } });
    } catch {
      setMessage('Could not check bookings saved on this device. Please try again.');
    } finally {
      setIsChecking(false);
    }
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Stack.Screen options={{ title: 'Book a table' }} />
      <Text style={styles.title}>Choose a time</Text>
      <Text style={styles.note}>Availability uses tables and bookings saved on this device. It is not live restaurant availability.</Text>
      {area ? <Text style={styles.area}>Area: {area.name}</Text> : (
        <Pressable accessibilityRole="button" onPress={() => router.push('/(tabs)/areas')} style={styles.secondaryButton}>
          <Text style={styles.secondaryText}>Choose an area</Text>
        </Pressable>
      )}
      <Text style={styles.label}>Date (YYYY-MM-DD)</Text>
      <TextInput value={date} onChangeText={setDate} placeholder={today} placeholderTextColor="#81766D" style={styles.input} />
      <Text style={styles.label}>Number of guests</Text>
      <TextInput value={guestCount} onChangeText={setGuestCount} keyboardType="number-pad" style={styles.input} />
      <Text style={styles.label}>Time</Text>
      <View style={styles.timeChoices}>
        {BOOKING_TIMES.map((slot) => (
          <Pressable key={slot} accessibilityRole="button" accessibilityState={{ selected: time === slot }} onPress={() => setTime(slot)} style={[styles.timeButton, time === slot && styles.selectedTime]}>
            <Text style={[styles.timeText, time === slot && styles.selectedTimeText]}>{slot}</Text>
          </Pressable>
        ))}
      </View>
      <Pressable accessibilityRole="button" disabled={isChecking} onPress={() => void checkAvailability()} style={[styles.button, isChecking && styles.disabled]}>
        <Text style={styles.buttonText}>{isChecking ? 'Checking…' : 'Find a table'}</Text>
      </Pressable>
      {message ? <Text style={styles.message}>{message}</Text> : null}
      {alternatives.map((slot) => (
        <Pressable key={slot} accessibilityRole="button" onPress={() => { setTime(slot); void checkAvailability(slot); }} style={styles.alternative}>
          <Text style={styles.alternativeText}>{slot}</Text>
        </Pressable>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flexGrow: 1, backgroundColor: '#F8F1E6', paddingHorizontal: 24, paddingTop: 42, paddingBottom: 28 },
  title: { color: '#3B2B24', fontSize: 28, fontWeight: '700' },
  note: { color: '#665A51', fontSize: 15, lineHeight: 22, marginTop: 8 },
  area: { color: '#7A342B', fontSize: 18, fontWeight: '700', marginTop: 18 },
  label: { color: '#3B2B24', fontSize: 18, fontWeight: '700', marginTop: 20, marginBottom: 8 },
  input: { minHeight: 56, borderColor: '#BDAA96', borderRadius: 12, borderWidth: 1, backgroundColor: '#FFFFFF', color: '#30251F', fontSize: 18, paddingHorizontal: 14 },
  timeChoices: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  timeButton: { minWidth: 82, minHeight: 48, alignItems: 'center', justifyContent: 'center', borderRadius: 10, backgroundColor: '#EFE3D3', padding: 10 },
  selectedTime: { backgroundColor: '#7A342B' },
  timeText: { color: '#3B2B24', fontSize: 17, fontWeight: '600' },
  selectedTimeText: { color: '#FFFFFF' },
  button: { minHeight: 60, alignItems: 'center', justifyContent: 'center', marginTop: 24, borderRadius: 12, backgroundColor: '#7A342B' },
  disabled: { opacity: 0.65 },
  buttonText: { color: '#FFFFFF', fontSize: 20, fontWeight: '700' },
  message: { color: '#A12E25', fontSize: 17, lineHeight: 24, marginTop: 18 },
  alternative: { minHeight: 48, justifyContent: 'center', marginTop: 8, borderRadius: 10, backgroundColor: '#EFE3D3', paddingHorizontal: 16 },
  alternativeText: { color: '#3B2B24', fontSize: 18, fontWeight: '700' },
  secondaryButton: { minHeight: 50, justifyContent: 'center', marginTop: 18, borderWidth: 1, borderColor: '#7A342B', borderRadius: 12, paddingHorizontal: 16 },
  secondaryText: { color: '#7A342B', fontSize: 18, fontWeight: '700', textAlign: 'center' },
});

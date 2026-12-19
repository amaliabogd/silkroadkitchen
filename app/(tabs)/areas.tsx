import { router, Stack } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text } from 'react-native';

import { formatUZS } from '../../constants/menu';
import { seatingAreas } from '../../constants/seating';

export default function SeatingAreasScreen() {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Stack.Screen options={{ title: 'Choose a seating area' }} />
      <Text style={styles.title}>Choose a seating area</Text>
      {seatingAreas.map((area) => (
        <Pressable
          accessibilityRole="button"
          key={area.id}
          onPress={() => router.push({ pathname: '/(tabs)/tables', params: { areaId: area.id } })}
          style={({ pressed }) => [styles.card, pressed && styles.pressed]}
        >
          <Text style={styles.name}>{area.name}</Text>
          <Text style={styles.price}>{formatUZS(area.reservationCostUZS)}</Text>
        </Pressable>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flexGrow: 1, justifyContent: 'center', backgroundColor: '#F8F1E6', paddingHorizontal: 24, paddingTop: 42, paddingBottom: 28 },
  title: { color: '#3B2B24', fontSize: 27, fontWeight: '700', marginBottom: 8 },
  card: { borderRadius: 14, backgroundColor: '#FFFDF9', padding: 18, marginBottom: 12 },
  pressed: { opacity: 0.8 },
  name: { color: '#3B2B24', fontSize: 20, fontWeight: '700' },
  price: { color: '#7A342B', fontSize: 17, marginTop: 6 },
});

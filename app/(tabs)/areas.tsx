import { router, Stack } from 'expo-router';
import { ImageBackground, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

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
          accessibilityLabel={`${area.name}, reservation cost ${formatUZS(area.reservationCostUZS)}`}
          key={area.id}
          onPress={() => router.push({ pathname: '/(tabs)/tables', params: { areaId: area.id } })}
          style={({ pressed }) => [styles.card, pressed && styles.pressed]}
        >
          <ImageBackground source={area.image} style={styles.image} imageStyle={styles.imageCorners}>
            <View style={styles.imageShade} />
            <Text style={styles.name}>{area.name}</Text>
          </ImageBackground>
          <Text style={styles.price}>Reservation cost: {formatUZS(area.reservationCostUZS)}</Text>
        </Pressable>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flexGrow: 1, justifyContent: 'center', backgroundColor: '#F8F1E6', paddingHorizontal: 24, paddingTop: 42, paddingBottom: 28 },
  title: { color: '#3B2B24', fontSize: 27, fontWeight: '700', marginBottom: 8 },
  card: { overflow: 'hidden', borderRadius: 14, backgroundColor: '#FFFDF9', marginBottom: 14 },
  pressed: { opacity: 0.8 },
  image: { height: 150, justifyContent: 'center', paddingHorizontal: 18 },
  imageCorners: { borderTopLeftRadius: 14, borderTopRightRadius: 14 },
  imageShade: { ...StyleSheet.absoluteFill, backgroundColor: 'rgba(31, 22, 17, 0.38)' },
  name: { color: '#FFFFFF', fontSize: 23, fontWeight: '700', textShadowColor: 'rgba(0, 0, 0, 0.35)', textShadowRadius: 5 },
  price: { color: '#7A342B', fontSize: 16, fontWeight: '600', paddingHorizontal: 16, paddingVertical: 13 },
});

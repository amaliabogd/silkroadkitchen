import { router } from 'expo-router';
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const actions = [
  { label: 'View menu', route: '/(tabs)/menu' as const },
  { label: 'Book a table', route: '/tables' as const },
  { label: 'My bookings', route: '/bookings' as const },
];

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.eyebrow}>Welcome</Text>
        <Text style={styles.title}>Silk Road Kitchen</Text>
        <Image
          accessibilityLabel="Illustration of Silk Road Kitchen"
          source={require('../../assets/images/restaurant-interior.jpg')}
          style={styles.image}
          resizeMode="contain"
        />
        <View style={styles.hoursCard}>
          <Text style={styles.hoursTitle}>Opening hours</Text>
          <Text style={styles.hours}>Sample hours: daily, 10:00–23:00</Text>
          <Text style={styles.sampleNote}>Example only · confirm with the restaurant</Text>
        </View>
        <View style={styles.actions}>
          {actions.map((action) => (
            <Pressable
              accessibilityRole="button"
              key={action.label}
              onPress={() => router.push(action.route)}
              style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]}
            >
              <Text style={styles.buttonText}>{action.label}</Text>
            </Pressable>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#F8F1E6' },
  content: { flexGrow: 1, alignItems: 'center', justifyContent: 'center', padding: 24 },
  eyebrow: { color: '#7A342B', fontSize: 17, fontWeight: '700', letterSpacing: 1, textTransform: 'uppercase' },
  title: { color: '#3B2B24', fontSize: 32, fontWeight: '700', marginTop: 6, textAlign: 'center' },
  image: { width: '100%', height: 180, marginTop: 14 },
  hoursCard: { width: '100%', borderRadius: 14, backgroundColor: '#EFE3D3', padding: 16, marginTop: 12 },
  hoursTitle: { color: '#3B2B24', fontSize: 19, fontWeight: '700' },
  hours: { color: '#3B2B24', fontSize: 18, marginTop: 5 },
  sampleNote: { color: '#665A51', fontSize: 14, marginTop: 5 },
  actions: { width: '100%', gap: 12, marginTop: 20 },
  button: { minHeight: 58, alignItems: 'center', justifyContent: 'center', borderRadius: 12, backgroundColor: '#7A342B', paddingHorizontal: 20 },
  buttonPressed: { backgroundColor: '#642920' },
  buttonText: { color: '#FFFFFF', fontSize: 20, fontWeight: '700' },
});

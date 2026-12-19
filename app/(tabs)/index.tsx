import { router } from 'expo-router';
import { ImageBackground, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const actions = [
  { label: 'View menu', route: '/(tabs)/menu' as const },
  { label: 'Book a table', route: '/(tabs)/tables' as const },
  { label: 'My bookings', route: '/bookings' as const },
];

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.content}>
        <ImageBackground
          accessibilityLabel="Restaurant interior"
          source={require('../../assets/images/restaurant-interior.jpg')}
          style={styles.hero}
          imageStyle={styles.heroImage}
        >
          <View style={styles.heroShade} />
          <Text style={styles.eyebrow}>Welcome</Text>
          <Text style={styles.title}>Silk Road Kitchen</Text>
        </ImageBackground>
        <View style={styles.hoursCard}>
          <Text style={styles.hoursTitle}>Opening hours</Text>
          <Text style={styles.hours}>Daily, 10:00–23:00</Text>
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
  hero: { width: '100%', height: 210, alignItems: 'center', justifyContent: 'center', overflow: 'hidden', marginTop: 16, borderRadius: 16 },
  heroImage: { resizeMode: 'cover' },
  heroShade: { ...StyleSheet.absoluteFill, backgroundColor: 'rgba(24, 16, 12, 0.42)' },
  eyebrow: { color: '#FFFDF9', fontSize: 17, fontWeight: '700', letterSpacing: 1, textTransform: 'uppercase', textShadowColor: '#211711', textShadowRadius: 4 },
  title: { color: '#FFFFFF', fontSize: 30, fontWeight: '700', marginTop: 6, textAlign: 'center', textShadowColor: '#211711', textShadowRadius: 6 },
  hoursCard: { width: '100%', borderRadius: 14, backgroundColor: '#EFE3D3', padding: 16, marginTop: 12 },
  hoursTitle: { color: '#3B2B24', fontSize: 19, fontWeight: '700' },
  hours: { color: '#3B2B24', fontSize: 18, marginTop: 5 },
  actions: { width: '100%', gap: 12, marginTop: 20 },
  button: { minHeight: 58, alignItems: 'center', justifyContent: 'center', borderRadius: 12, backgroundColor: '#7A342B', paddingHorizontal: 20 },
  buttonPressed: { backgroundColor: '#642920' },
  buttonText: { color: '#FFFFFF', fontSize: 20, fontWeight: '700' },
});

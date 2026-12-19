import { router, Stack } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';

export default function TablesPlaceholderScreen() {
  return (
    <View style={styles.container}>
      <Stack.Screen options={{ title: 'Book a table', headerShown: true }} />
      <Text style={styles.title}>Book a table</Text>
      <Text style={styles.message}>Choose a seating area to begin your booking.</Text>
      <Pressable accessibilityRole="button" onPress={() => router.push('/areas')} style={styles.button}>
        <Text style={styles.buttonText}>Choose area</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: '#F8F1E6', padding: 28 },
  title: { color: '#3B2B24', fontSize: 28, fontWeight: '700', textAlign: 'center' },
  message: { color: '#51463F', fontSize: 18, lineHeight: 26, marginTop: 12, textAlign: 'center' },
  button: { minHeight: 58, alignItems: 'center', justifyContent: 'center', marginTop: 20, borderRadius: 12, backgroundColor: '#7A342B', paddingHorizontal: 20 },
  buttonText: { color: '#FFFFFF', fontSize: 20, fontWeight: '700' },
});

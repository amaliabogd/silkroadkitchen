import { Stack } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

export default function PreOrderPlaceholderScreen() {
  return (
    <View style={styles.container}>
      <Stack.Screen options={{ title: 'Pre-order' }} />
      <Text style={styles.title}>Table available</Text>
      <Text style={styles.message}>You can continue to the optional pre-order step.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: '#F8F1E6', padding: 28 },
  title: { color: '#3B2B24', fontSize: 28, fontWeight: '700', textAlign: 'center' },
  message: { color: '#51463F', fontSize: 18, lineHeight: 26, marginTop: 12, textAlign: 'center' },
});

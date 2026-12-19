import { Link, Stack } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

export default function NotFoundScreen() {
  return (
    <View style={styles.container}>
      <Stack.Screen options={{ title: 'Page not found' }} />
      <Text style={styles.title}>This page was not found.</Text>
      <Link href="/" style={styles.link}>
        Back to the app
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F8F1E6',
    padding: 28,
  },
  title: {
    color: '#3B2B24',
    fontSize: 24,
    fontWeight: '700',
    textAlign: 'center',
  },
  link: {
    color: '#7A342B',
    fontSize: 18,
    marginTop: 20,
    textDecorationLine: 'underline',
  },
});

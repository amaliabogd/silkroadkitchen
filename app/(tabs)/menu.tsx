import { StyleSheet, Text, View } from 'react-native';

export default function MenuPlaceholderScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Menu</Text>
      <Text style={styles.message}>The menu will be added in a later phase.</Text>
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
    fontSize: 30,
    fontWeight: '700',
  },
  message: {
    color: '#51463F',
    fontSize: 18,
    lineHeight: 26,
    marginTop: 12,
    textAlign: 'center',
  },
});

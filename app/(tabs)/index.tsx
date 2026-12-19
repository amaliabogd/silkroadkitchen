import { StyleSheet, Text, View } from 'react-native';

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Silk Road Kitchen</Text>
      <Text style={styles.message}>Welcome</Text>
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
    textAlign: 'center',
  },
  message: {
    color: '#51463F',
    fontSize: 18,
    marginTop: 12,
  },
});

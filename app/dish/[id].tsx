import { Stack, useLocalSearchParams } from 'expo-router';
import { Image, ScrollView, StyleSheet, Text } from 'react-native';

import { formatUZS, menuItems } from '../../constants/menu';

export default function DishDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const item = menuItems.find((menuItem) => menuItem.id === id);

  if (!item) {
    return (
      <ScrollView contentContainerStyle={styles.container}>
        <Stack.Screen options={{ title: 'Dish details' }} />
        <Text style={styles.title}>Dish not found</Text>
      </ScrollView>
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Stack.Screen options={{ title: item.name }} />
      <Image source={item.image} style={styles.image} accessibilityLabel={item.name} />
      <Text style={styles.title}>{item.name}</Text>
      <Text style={styles.description}>{item.description}</Text>
      <Text style={styles.price}>Sample price: {formatUZS(item.priceUZS)}</Text>
      <Text style={styles.info}>Preparation time: about {item.preparationTimeMinutes} minutes</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flexGrow: 1, backgroundColor: '#F8F1E6', padding: 20 },
  image: { width: '100%', height: 260, borderRadius: 16, backgroundColor: '#EFE3D3' },
  title: { color: '#3B2B24', fontSize: 28, fontWeight: '700', marginTop: 18 },
  description: { color: '#51463F', fontSize: 18, lineHeight: 26, marginTop: 10 },
  price: { color: '#7A342B', fontSize: 20, fontWeight: '700', marginTop: 18 },
  info: { color: '#665A51', fontSize: 17, marginTop: 8 },
});

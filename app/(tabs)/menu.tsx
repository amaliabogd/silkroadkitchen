import { router } from 'expo-router';
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { formatUZS, menuItems } from '../../constants/menu';

export default function MenuScreen() {
  const categories = [...new Set(menuItems.map((item) => item.category))];

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>Our menu</Text>
        <Text style={styles.note}>Sample menu and prices · confirm with the restaurant</Text>
        {categories.map((category) => (
          <View key={category}>
            <Text style={styles.category}>{category}</Text>
            {menuItems.filter((item) => item.category === category).map((item) => (
              <Pressable
                accessibilityRole="button"
                key={item.id}
                onPress={() => router.push({ pathname: '/dish/[id]', params: { id: item.id } })}
                style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}
              >
                <Image source={item.image} style={styles.image} accessibilityLabel={item.name} />
                <View style={styles.cardText}>
                  <Text style={styles.name}>{item.name}</Text>
                  <Text style={styles.price}>{formatUZS(item.priceUZS)}</Text>
                </View>
              </Pressable>
            ))}
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#F8F1E6' },
  content: { padding: 20, paddingBottom: 32 },
  title: { color: '#3B2B24', fontSize: 30, fontWeight: '700' },
  note: { color: '#665A51', fontSize: 15, lineHeight: 21, marginTop: 6 },
  category: { color: '#7A342B', fontSize: 22, fontWeight: '700', marginTop: 24, marginBottom: 10 },
  card: { overflow: 'hidden', borderRadius: 14, backgroundColor: '#FFFDF9', marginBottom: 12 },
  cardPressed: { opacity: 0.85 },
  image: { width: '100%', height: 155, backgroundColor: '#EFE3D3' },
  cardText: { padding: 14 },
  name: { color: '#3B2B24', fontSize: 20, fontWeight: '700' },
  price: { color: '#7A342B', fontSize: 18, fontWeight: '700', marginTop: 5 },
});

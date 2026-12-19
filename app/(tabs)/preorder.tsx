import { router, Stack, useLocalSearchParams } from 'expo-router';
import { useMemo, useState } from 'react';
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { formatUZS, menuItems } from '../../constants/menu';

export default function PreOrderScreen() {
  const params = useLocalSearchParams<{ date: string; time: string; guestCount: string; areaId: string; tableId: string }>();
  const [quantities, setQuantities] = useState<Record<string, number>>({});
  const cutoffAvailable = useMemo(() => {
    const bookingTime = new Date(`${params.date}T${params.time}:00`).getTime();
    return Number.isFinite(bookingTime) && bookingTime - Date.now() >= 2 * 60 * 60 * 1000;
  }, [params.date, params.time]);
  const total = menuItems.reduce((sum, item) => sum + item.priceUZS * (quantities[item.id] ?? 0), 0);

  function continueToConfirm(withOrder: boolean) {
    const order = withOrder ? menuItems
      .filter((item) => (quantities[item.id] ?? 0) > 0)
      .map((item) => ({ menuItemId: item.id, quantity: quantities[item.id], unitPriceUZS: item.priceUZS })) : [];
    router.push({ pathname: '/(tabs)/confirm', params: { ...params, order: JSON.stringify(order) } });
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Stack.Screen options={{ title: 'Optional pre-order' }} />
      <Text style={styles.title}>Add dishes (optional)</Text>
      <Text style={styles.note}>Pre-orders are saved on this device and are not sent to the kitchen.</Text>
      {menuItems.map((item) => {
        const quantity = quantities[item.id] ?? 0;
        const disabled = item.isMainDish && !cutoffAvailable;
        return (
          <View key={item.id} style={styles.itemCard}>
            <Image source={item.image} style={styles.image} accessibilityLabel={item.name} />
            <Text style={styles.name}>{item.name} · {formatUZS(item.priceUZS)}</Text>
            <Text style={styles.description}>{item.description}</Text>
            {item.isMainDish && disabled ? <Text style={styles.cutoff}>Main dishes need to be ordered at least 2 hours ahead.</Text> : null}
            <View style={styles.quantityRow}>
              <Pressable accessibilityRole="button" accessibilityLabel={`Remove one ${item.name}`} disabled={quantity === 0} onPress={() => setQuantities({ ...quantities, [item.id]: Math.max(0, quantity - 1) })} style={[styles.stepButton, quantity === 0 && styles.disabled]}>
                <Text style={styles.stepText}>−</Text>
              </Pressable>
              <Text style={styles.quantity}>{quantity}</Text>
              <Pressable accessibilityRole="button" accessibilityLabel={`Add one ${item.name}`} disabled={disabled} onPress={() => setQuantities({ ...quantities, [item.id]: quantity + 1 })} style={[styles.stepButton, disabled && styles.disabled]}>
                <Text style={styles.stepText}>+</Text>
              </Pressable>
            </View>
            <Text style={styles.lineTotal}>Item total: {formatUZS(item.priceUZS * quantity)}</Text>
          </View>
        );
      })}
      <Text style={styles.total}>Order total: {formatUZS(total)}</Text>
      <Pressable accessibilityRole="button" onPress={() => continueToConfirm(true)} style={styles.button}>
        <Text style={styles.buttonText}>Continue with this order</Text>
      </Pressable>
      <Pressable accessibilityRole="button" onPress={() => continueToConfirm(false)} style={styles.secondaryButton}>
        <Text style={styles.secondaryText}>Continue without pre-order</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flexGrow: 1, backgroundColor: '#F8F1E6', paddingHorizontal: 20, paddingTop: 42, paddingBottom: 32 },
  title: { color: '#3B2B24', fontSize: 27, fontWeight: '700' },
  note: { color: '#665A51', fontSize: 15, lineHeight: 22, marginTop: 8, marginBottom: 14 },
  itemCard: { borderRadius: 14, backgroundColor: '#FFFDF9', padding: 12, marginBottom: 12 },
  image: { width: '100%', height: 140, borderRadius: 10, backgroundColor: '#EFE3D3' },
  name: { color: '#3B2B24', fontSize: 18, fontWeight: '700', marginTop: 10 },
  description: { color: '#51463F', fontSize: 16, marginTop: 4 },
  cutoff: { color: '#A12E25', fontSize: 15, lineHeight: 21, marginTop: 6 },
  quantityRow: { flexDirection: 'row', alignItems: 'center', gap: 18, marginTop: 10 },
  stepButton: { width: 48, height: 48, alignItems: 'center', justifyContent: 'center', borderRadius: 10, backgroundColor: '#7A342B' },
  disabled: { opacity: 0.4 },
  stepText: { color: '#FFFFFF', fontSize: 26, fontWeight: '700' },
  quantity: { minWidth: 26, color: '#3B2B24', fontSize: 20, fontWeight: '700', textAlign: 'center' },
  lineTotal: { color: '#665A51', fontSize: 15, marginTop: 8 },
  total: { color: '#3B2B24', fontSize: 22, fontWeight: '700', marginVertical: 12 },
  button: { minHeight: 58, alignItems: 'center', justifyContent: 'center', borderRadius: 12, backgroundColor: '#7A342B', padding: 14, marginTop: 8 },
  buttonText: { color: '#FFFFFF', fontSize: 18, fontWeight: '700' },
  secondaryButton: { minHeight: 58, alignItems: 'center', justifyContent: 'center', borderRadius: 12, borderWidth: 1, borderColor: '#7A342B', padding: 14, marginTop: 10 },
  secondaryText: { color: '#7A342B', fontSize: 18, fontWeight: '700' },
});

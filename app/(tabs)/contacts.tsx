import { useState } from 'react';
import { Alert, Linking, Pressable, StyleSheet, Text, View } from 'react-native';

import { restaurantContacts } from '../../constants/contacts';

const contactActions = [
  { label: 'Call the restaurant', destination: `tel:${restaurantContacts.phone}` },
  { label: 'Telegram', destination: restaurantContacts.telegram },
  { label: 'Instagram', destination: restaurantContacts.instagram },
];

export default function ContactsScreen() {
  const [openingContact, setOpeningContact] = useState(false);

  async function openContact(destination: string) {
    if (openingContact) return;
    setOpeningContact(true);
    try {
      const canOpen = await Linking.canOpenURL(destination);
      if (!canOpen) {
        Alert.alert('Link unavailable', 'This contact link cannot be opened on this device.');
        return;
      }
      await Linking.openURL(destination);
    } catch {
      Alert.alert('Could not open link', 'Please try again later.');
    } finally {
      setOpeningContact(false);
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Contact us</Text>
      <Text style={styles.note}>Sample links shown. Replace with verified restaurant contacts.</Text>
      {contactActions.map((action) => (
        <Pressable
          accessibilityRole="button"
          key={action.label}
          onPress={() => void openContact(action.destination)}
          style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]}
        >
          <Text style={styles.buttonText}>{action.label}</Text>
        </Pressable>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'stretch', justifyContent: 'center', backgroundColor: '#F8F1E6', padding: 28, gap: 14 },
  title: { color: '#3B2B24', fontSize: 30, fontWeight: '700', textAlign: 'center' },
  note: { color: '#665A51', fontSize: 16, lineHeight: 22, marginBottom: 8, textAlign: 'center' },
  button: { minHeight: 58, alignItems: 'center', justifyContent: 'center', borderRadius: 12, backgroundColor: '#7A342B', paddingHorizontal: 20 },
  buttonPressed: { backgroundColor: '#642920' },
  buttonText: { color: '#FFFFFF', fontSize: 20, fontWeight: '700' },
});

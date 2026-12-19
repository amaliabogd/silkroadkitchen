import AsyncStorage from '@react-native-async-storage/async-storage';
import { router } from 'expo-router';
import { useState } from 'react';
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { CUSTOMER_PROFILE_KEY, type CustomerProfile } from '../constants/profile';

export default function ProfileScreen() {
  const [name, setName] = useState('');
  const [phoneDigits, setPhoneDigits] = useState('');
  const [nameError, setNameError] = useState('');
  const [phoneError, setPhoneError] = useState('');
  const [saveError, setSaveError] = useState('');
  const [isSaving, setIsSaving] = useState(false);

  async function saveProfile() {
    const cleanName = name.trim();
    const cleanPhoneDigits = phoneDigits.trim();
    const nextNameError = cleanName.length === 0 ? 'Enter your name.' : '';
    const nextPhoneError =
      /^\d{9}$/.test(cleanPhoneDigits)
        ? ''
        : 'Enter 9 digits after +998.';

    setNameError(nextNameError);
    setPhoneError(nextPhoneError);
    setSaveError('');

    if (nextNameError || nextPhoneError) {
      return;
    }

    const profile: CustomerProfile = {
      id: Date.now().toString(),
      name: cleanName,
      phone: `+998${cleanPhoneDigits}`,
    };

    setIsSaving(true);

    try {
      await AsyncStorage.setItem(CUSTOMER_PROFILE_KEY, JSON.stringify(profile));
      router.replace('/(tabs)');
    } catch {
      setSaveError('We could not save your details. Please try again.');
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.keyboardView}
      >
        <ScrollView
          contentContainerStyle={styles.content}
          keyboardShouldPersistTaps="handled"
        >
          <Text style={styles.eyebrow}>Welcome</Text>
          <Text style={styles.title}>Silk Road Kitchen</Text>
          <Text style={styles.description}>
            Enter your details to continue.
          </Text>

          <View style={styles.form}>
            <Text style={styles.label}>Your name</Text>
            <TextInput
              accessibilityLabel="Your name"
              autoCapitalize="words"
              autoCorrect={false}
              editable={!isSaving}
              onChangeText={(value) => {
                setName(value);
                setNameError('');
              }}
              placeholder="Name"
              placeholderTextColor="#81766D"
              returnKeyType="next"
              style={styles.input}
              value={name}
            />
            {nameError ? <Text style={styles.errorText}>{nameError}</Text> : null}

            <Text style={[styles.label, styles.phoneLabel]}>Phone number</Text>
            <View style={styles.phoneRow}>
              <View style={styles.countryCode}>
                <Text style={styles.countryCodeText}>+998</Text>
              </View>
              <TextInput
                accessibilityLabel="Phone number, nine digits"
                editable={!isSaving}
                keyboardType="phone-pad"
                onChangeText={(value) => {
                  setPhoneDigits(value.replace(/\D/g, ''));
                  setPhoneError('');
                }}
                placeholder="9 digits"
                placeholderTextColor="#81766D"
                style={[styles.input, styles.phoneInput]}
                value={phoneDigits}
              />
            </View>
            {phoneError ? <Text style={styles.errorText}>{phoneError}</Text> : null}
            {saveError ? <Text style={styles.errorText}>{saveError}</Text> : null}

            <Pressable
              accessibilityRole="button"
              disabled={isSaving}
              onPress={() => void saveProfile()}
              style={({ pressed }) => [
                styles.button,
                pressed && !isSaving ? styles.buttonPressed : null,
                isSaving ? styles.buttonDisabled : null,
              ]}
            >
              {isSaving ? (
                <ActivityIndicator color="#FFFFFF" />
              ) : (
                <Text style={styles.buttonText}>Continue</Text>
              )}
            </Pressable>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F8F1E6',
  },
  keyboardView: {
    flex: 1,
  },
  content: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingHorizontal: 28,
    paddingVertical: 36,
  },
  eyebrow: {
    color: '#7A342B',
    fontSize: 18,
    fontWeight: '700',
    textAlign: 'center',
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  title: {
    color: '#3B2B24',
    fontSize: 32,
    fontWeight: '700',
    marginTop: 8,
    textAlign: 'center',
  },
  description: {
    color: '#51463F',
    fontSize: 18,
    lineHeight: 26,
    marginTop: 12,
    textAlign: 'center',
  },
  form: {
    marginTop: 36,
  },
  label: {
    color: '#3B2B24',
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 8,
  },
  phoneLabel: {
    marginTop: 22,
  },
  input: {
    minHeight: 58,
    borderColor: '#BDAA96',
    borderRadius: 12,
    borderWidth: 1,
    backgroundColor: '#FFFFFF',
    color: '#30251F',
    fontSize: 18,
    paddingHorizontal: 16,
  },
  phoneRow: {
    flexDirection: 'row',
    gap: 10,
  },
  countryCode: {
    minWidth: 86,
    alignItems: 'center',
    justifyContent: 'center',
    borderColor: '#BDAA96',
    borderRadius: 12,
    borderWidth: 1,
    backgroundColor: '#EFE3D3',
    paddingHorizontal: 12,
  },
  countryCodeText: {
    color: '#30251F',
    fontSize: 18,
    fontWeight: '700',
  },
  phoneInput: {
    flex: 1,
  },
  errorText: {
    color: '#A12E25',
    fontSize: 16,
    lineHeight: 22,
    marginTop: 6,
  },
  button: {
    minHeight: 60,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 30,
    borderRadius: 12,
    backgroundColor: '#7A342B',
    paddingHorizontal: 20,
  },
  buttonPressed: {
    backgroundColor: '#642920',
  },
  buttonDisabled: {
    opacity: 0.7,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: '700',
  },
});

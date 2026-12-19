import AsyncStorage from '@react-native-async-storage/async-storage';
import { Redirect } from 'expo-router';
import { useEffect, useState } from 'react';
import { ActivityIndicator, Pressable, StyleSheet, Text, View } from 'react-native';

import {
  CUSTOMER_PROFILE_KEY,
  isCustomerProfile,
} from '../constants/profile';

type StartRoute = '/profile' | '/(tabs)' | null;

export default function StartScreen() {
  const [startRoute, setStartRoute] = useState<StartRoute>(null);
  const [hasReadError, setHasReadError] = useState(false);

  async function findStartRoute() {
    setHasReadError(false);
    setStartRoute(null);

    try {
      const savedProfile = await AsyncStorage.getItem(CUSTOMER_PROFILE_KEY);

      if (savedProfile === null) {
        setStartRoute('/profile');
        return;
      }

      try {
        const profile: unknown = JSON.parse(savedProfile);
        setStartRoute(isCustomerProfile(profile) ? '/(tabs)' : '/profile');
      } catch {
        setStartRoute('/profile');
      }
    } catch {
      setHasReadError(true);
    }
  }

  useEffect(() => {
    void findStartRoute();
  }, []);

  if (hasReadError) {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>Silk Road Kitchen</Text>
        <Text style={styles.message}>
          We could not load your saved profile. Please try again.
        </Text>
        <Pressable
          accessibilityRole="button"
          onPress={() => void findStartRoute()}
          style={styles.button}
        >
          <Text style={styles.buttonText}>Try again</Text>
        </Pressable>
      </View>
    );
  }

  if (startRoute === null) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#7A342B" />
        <Text style={styles.message}>Loading your profile...</Text>
      </View>
    );
  }

  return <Redirect href={startRoute} />;
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: '#F8F1E6',
    padding: 28,
  },
  loadingContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 16,
    backgroundColor: '#F8F1E6',
    padding: 28,
  },
  title: {
    color: '#3B2B24',
    fontSize: 30,
    fontWeight: '700',
    marginBottom: 12,
    textAlign: 'center',
  },
  message: {
    color: '#3B2B24',
    fontSize: 18,
    lineHeight: 26,
    textAlign: 'center',
  },
  button: {
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 58,
    marginTop: 24,
    borderRadius: 12,
    backgroundColor: '#7A342B',
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '700',
  },
});

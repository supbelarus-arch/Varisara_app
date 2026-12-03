import React, { useEffect, useState } from 'react';
import { ActivityIndicator, Pressable, Text, View } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useI18n } from '../i18n';
import { COLORS } from '../data/steps';
import DisclaimerScreen from '../screens/DisclaimerScreen';
import HomeScreen from '../screens/HomeScreen';
import OnboardingScreen from '../screens/OnboardingScreen';
import PracticeScreen from '../screens/PracticeScreen';
import CompleteScreen from '../screens/CompleteScreen';

export const DISCLAIMER_KEY = '@varishara/disclaimerAccepted';

export type RootStackParamList = {
  Disclaimer: { fromHome?: boolean } | undefined;
  Home: undefined;
  Onboarding: undefined;
  Practice: undefined;
  Complete: { totalSec: number; rounds: number };
};

const Stack = createNativeStackNavigator<RootStackParamList>();

function LanguageToggle() {
  const { language, toggleLanguage } = useI18n();
  return (
    <Pressable onPress={toggleLanguage} hitSlop={10} accessibilityRole="button">
      <Text style={{ color: '#fff', fontWeight: '700', fontSize: 15 }}>{language === 'ru' ? 'RU | en' : 'ru | EN'}</Text>
    </Pressable>
  );
}

export default function AppNavigator() {
  const { t, ready } = useI18n();
  const [accepted, setAccepted] = useState<boolean | null>(null);

  useEffect(() => {
    AsyncStorage.getItem(DISCLAIMER_KEY)
      .then((v) => setAccepted(v === 'true'))
      .catch(() => setAccepted(false));
  }, []);

  if (!ready || accepted === null) {
    return (
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: COLORS.background }}>
        <ActivityIndicator color={COLORS.primary} size="large" />
      </View>
    );
  }

  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName={accepted ? 'Home' : 'Disclaimer'}
        screenOptions={{
          headerStyle: { backgroundColor: COLORS.primary },
          headerTintColor: '#fff',
          headerTitleStyle: { fontWeight: '700' },
          contentStyle: { backgroundColor: COLORS.background },
          headerRight: () => <LanguageToggle />,
        }}
      >
        <Stack.Screen name="Disclaimer" component={DisclaimerScreen} options={{ title: t.common.appName }} />
        <Stack.Screen name="Home" component={HomeScreen} options={{ title: t.common.appName }} />
        <Stack.Screen name="Onboarding" component={OnboardingScreen} options={{ title: t.onboarding.title }} />
        <Stack.Screen
          name="Practice"
          component={PracticeScreen}
          options={{ title: t.practice.title, gestureEnabled: false }}
        />
        <Stack.Screen
          name="Complete"
          component={CompleteScreen}
          options={{ title: t.complete.title, headerBackVisible: false, gestureEnabled: false }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

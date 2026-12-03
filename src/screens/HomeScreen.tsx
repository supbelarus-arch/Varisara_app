import React from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useI18n } from '../i18n';
import { COLORS } from '../data/steps';
import type { RootStackParamList } from '../navigation/AppNavigator';
import { s } from './styles';

type Props = NativeStackScreenProps<RootStackParamList, 'Home'>;

export default function HomeScreen({ navigation }: Props) {
  const { t, language, setLanguage } = useI18n();
  const h = t.home;

  return (
    <ScrollView contentContainerStyle={s.scroll}>
      <Text style={{ fontSize: 56, textAlign: 'center' }}>💧</Text>
      <Text style={[s.h1, { textAlign: 'center' }]}>{t.common.appName}</Text>
      <Text style={{ textAlign: 'center', color: COLORS.primary, fontSize: 17, fontWeight: '600' }}>
        {t.common.practiceName}
      </Text>
      <Text style={[s.p, { textAlign: 'center', marginTop: 8 }]}>{h.subtitle}</Text>

      <View style={s.card}>
        <Text style={s.p}>{h.description}</Text>
      </View>

      <View style={s.card}>
        <Text style={s.h2}>🌅 {h.bestTimeTitle}</Text>
        <Text style={s.p}>{h.bestTime}</Text>
      </View>

      <View style={s.card}>
        <Text style={s.h2}>📋 {h.prepTitle}</Text>
        {h.prep.map((p) => (
          <Text key={p} style={s.bullet}>• {p}</Text>
        ))}
      </View>

      <View style={[s.card, { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }]}>
        <Text style={[s.h2, { marginBottom: 0 }]}>🌐 {h.language}</Text>
        <View style={{ flexDirection: 'row', gap: 8 }}>
          {(['ru', 'en'] as const).map((l) => (
            <Pressable
              key={l}
              onPress={() => setLanguage(l)}
              style={{
                paddingHorizontal: 16, paddingVertical: 8, borderRadius: 10,
                backgroundColor: language === l ? COLORS.primary : COLORS.primaryLight,
              }}
            >
              <Text style={{ color: language === l ? '#fff' : COLORS.primary, fontWeight: '700' }}>{l.toUpperCase()}</Text>
            </Pressable>
          ))}
        </View>
      </View>

      <Pressable onPress={() => navigation.navigate('Onboarding')} style={s.button}>
        <Text style={s.buttonText}>{h.startButton}</Text>
      </Pressable>
      <Text style={s.link} onPress={() => navigation.navigate('Disclaimer', { fromHome: true })}>
        ⚠️ {h.disclaimerLink}
      </Text>
    </ScrollView>
  );
}

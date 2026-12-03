import React from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useI18n } from '../i18n';
import type { RootStackParamList } from '../navigation/AppNavigator';
import { s } from './styles';

type Props = NativeStackScreenProps<RootStackParamList, 'Onboarding'>;

export default function OnboardingScreen({ navigation }: Props) {
  const { t } = useI18n();
  const o = t.onboarding;
  const section = (title: string, items: string[], note?: string, numbered = false) => (
    <View style={s.card}>
      <Text style={s.h2}>{title}</Text>
      {items.map((it, i) => (
        <Text key={it} style={s.bullet}>{numbered ? `${i + 1}. ` : '• '}{it}</Text>
      ))}
      {note ? <Text style={[s.p, { marginTop: 10, fontStyle: 'italic' }]}>{note}</Text> : null}
    </View>
  );

  return (
    <ScrollView contentContainerStyle={s.scroll}>
      {section(`🧂 ${o.waterTitle}`, o.waterSteps, o.waterNote, true)}
      {section(`🎒 ${o.needTitle}`, o.needItems)}
      {section(`🔁 ${o.schemeTitle}`, o.schemeSteps, o.schemeNote, true)}
      <Pressable onPress={() => navigation.replace('Practice')} style={s.button}>
        <Text style={s.buttonText}>{o.startButton}</Text>
      </Pressable>
    </ScrollView>
  );
}

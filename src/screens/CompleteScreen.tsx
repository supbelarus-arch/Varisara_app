import React from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { format, useI18n } from '../i18n';
import { COLORS, formatDuration } from '../data/steps';
import type { RootStackParamList } from '../navigation/AppNavigator';
import { s } from './styles';

type Props = NativeStackScreenProps<RootStackParamList, 'Complete'>;

export default function CompleteScreen({ navigation, route }: Props) {
  const { t } = useI18n();
  const c = t.complete;
  const { totalSec, rounds } = route.params;

  return (
    <ScrollView contentContainerStyle={s.scroll}>
      <Text style={{ fontSize: 64, textAlign: 'center' }}>🎉</Text>
      <Text style={[s.h1, { textAlign: 'center' }]}>{c.title}</Text>
      <Text style={[s.p, { textAlign: 'center', marginTop: 8 }]}>{c.congrats}</Text>
      <Text style={{ textAlign: 'center', marginTop: 8, color: COLORS.primary, fontWeight: '600' }}>
        {format(c.stats, { time: formatDuration(totalSec), rounds })}
      </Text>

      <Text style={[s.h2, { marginTop: 24 }]}>{c.afterTitle}</Text>
      {c.rules.map((r, i) => (
        <View key={r.title} style={[s.card, { marginTop: 10 }]}>
          <Text style={[s.h2, { fontSize: 17 }]}>{i + 1}. {r.title}</Text>
          <Text style={s.p}>{r.text}</Text>
        </View>
      ))}

      <View style={[s.card, { backgroundColor: COLORS.successLight }]}>
        <Text style={s.h2}>🍚 {c.recipeTitle}</Text>
        {c.recipe.map((r, i) => (
          <Text key={r} style={s.bullet}>{i + 1}. {r}</Text>
        ))}
      </View>

      <Pressable onPress={() => navigation.reset({ index: 0, routes: [{ name: 'Home' }] })} style={s.button}>
        <Text style={s.buttonText}>{c.finishButton}</Text>
      </Pressable>
    </ScrollView>
  );
}

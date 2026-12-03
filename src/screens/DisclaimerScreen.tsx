import React, { useState } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useI18n } from '../i18n';
import { COLORS } from '../data/steps';
import { DISCLAIMER_KEY, RootStackParamList } from '../navigation/AppNavigator';
import { s } from './styles';

type Props = NativeStackScreenProps<RootStackParamList, 'Disclaimer'>;

export default function DisclaimerScreen({ navigation, route }: Props) {
  const { t } = useI18n();
  const d = t.disclaimer;
  const fromHome = route.params?.fromHome;
  const [checked, setChecked] = useState(!!fromHome);

  const accept = async () => {
    await AsyncStorage.setItem(DISCLAIMER_KEY, 'true').catch(() => undefined);
    if (fromHome) navigation.goBack();
    else navigation.reset({ index: 0, routes: [{ name: 'Home' }] });
  };

  return (
    <ScrollView contentContainerStyle={s.scroll}>
      <Text style={s.h1}>⚠️ {d.title}</Text>
      <Text style={[s.p, { marginTop: 8 }]}>{d.intro}</Text>

      <View style={s.card}>
        <Text style={s.h2}>{d.contraindicationsTitle}</Text>
        {d.contraindications.map((c) => (
          <Text key={c} style={s.bullet}>• {c}</Text>
        ))}
      </View>

      <View style={[s.card, { backgroundColor: COLORS.dangerLight }]}>
        <Text style={[s.h2, { color: COLORS.danger }]}>{d.warningTitle}</Text>
        <Text style={[s.p, { color: COLORS.text }]}>{d.warning}</Text>
      </View>

      <View style={s.card}>
        <Text style={s.h2}>{d.stopTitle}</Text>
        {d.stopSigns.map((c) => (
          <Text key={c} style={s.bullet}>• {c}</Text>
        ))}
      </View>

      {!fromHome && (
        <Pressable
          onPress={() => setChecked((v) => !v)}
          style={{ flexDirection: 'row', alignItems: 'center', marginTop: 20 }}
          accessibilityRole="checkbox"
          accessibilityState={{ checked }}
        >
          <View
            style={{
              width: 26, height: 26, borderRadius: 6, borderWidth: 2, borderColor: COLORS.primary,
              backgroundColor: checked ? COLORS.primary : '#fff', alignItems: 'center', justifyContent: 'center', marginRight: 12,
            }}
          >
            {checked && <Text style={{ color: '#fff', fontWeight: '800' }}>✓</Text>}
          </View>
          <Text style={[s.bullet, { flex: 1, marginTop: 0 }]}>{d.checkbox}</Text>
        </Pressable>
      )}

      <Pressable disabled={!checked} onPress={accept} style={[s.button, !checked && s.buttonDisabled]}>
        <Text style={s.buttonText}>{fromHome ? t.common.back : d.accept}</Text>
      </Pressable>
    </ScrollView>
  );
}

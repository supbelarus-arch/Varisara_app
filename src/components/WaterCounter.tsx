import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { COLORS } from '../data/steps';
import { format, useI18n } from '../i18n';

interface Props {
  total: number;
  drunk: number;
  onChange: (drunk: number) => void;
}

/** Row of glasses: tap the next glass to mark it as drunk, tap the last filled one to undo. */
export default function WaterCounter({ total, drunk, onChange }: Props) {
  const { t } = useI18n();

  const handlePress = (index: number) => {
    if (index === drunk) onChange(drunk + 1);
    else if (index === drunk - 1) onChange(drunk - 1);
  };

  return (
    <View>
      <View style={styles.row}>
        {Array.from({ length: total }).map((_, i) => {
          const isDrunk = i < drunk;
          const isNext = i === drunk;
          return (
            <Pressable
              key={i}
              onPress={() => handlePress(i)}
              accessibilityRole="button"
              accessibilityState={{ checked: isDrunk }}
              style={({ pressed }) => [
                styles.glass,
                isDrunk && styles.glassDrunk,
                isNext && styles.glassNext,
                pressed && { opacity: 0.7 },
              ]}
            >
              <View style={[styles.water, isDrunk ? styles.waterEmpty : styles.waterFull]} />
              <Text style={styles.icon}>{isDrunk ? '✓' : '💧'}</Text>
            </Pressable>
          );
        })}
      </View>
      <Text style={styles.count}>{format(t.practice.glassesCount, { count: drunk, total })}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', justifyContent: 'center', gap: 24, marginVertical: 16 },
  glass: {
    width: 90,
    height: 120,
    borderWidth: 3,
    borderColor: COLORS.border,
    borderTopWidth: 0,
    borderBottomLeftRadius: 18,
    borderBottomRightRadius: 18,
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.card,
  },
  glassNext: { borderColor: COLORS.primary },
  glassDrunk: { borderColor: COLORS.success },
  water: { position: 'absolute', left: 0, right: 0, bottom: 0 },
  waterFull: { height: '80%', backgroundColor: '#BAE6FD' },
  waterEmpty: { height: '8%', backgroundColor: '#BAE6FD' },
  icon: { fontSize: 32, color: COLORS.success, fontWeight: '700' },
  count: { textAlign: 'center', fontSize: 16, color: COLORS.textMuted },
});

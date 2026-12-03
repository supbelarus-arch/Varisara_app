import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { COLORS } from '../data/steps';

export interface CheckpointAction {
  label: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary';
}

interface Props {
  emoji?: string;
  title: string;
  hint?: string;
  actions: CheckpointAction[];
  children?: React.ReactNode;
}

/** A decision point in the practice flow (e.g. "Urge to go?", "Was the water clear?"). */
export default function CheckpointCard({ emoji, title, hint, actions, children }: Props) {
  return (
    <View style={styles.card}>
      {emoji ? <Text style={styles.emoji}>{emoji}</Text> : null}
      <Text style={styles.title}>{title}</Text>
      {hint ? <Text style={styles.hint}>{hint}</Text> : null}
      {children}
      <View style={styles.actions}>
        {actions.map((a) => {
          const primary = (a.variant ?? 'primary') === 'primary';
          return (
            <Pressable
              key={a.label}
              onPress={a.onPress}
              accessibilityRole="button"
              style={({ pressed }) => [
                styles.button,
                primary ? styles.buttonPrimary : styles.buttonSecondary,
                pressed && { opacity: 0.8 },
              ]}
            >
              <Text style={[styles.buttonText, !primary && { color: COLORS.primary }]}>{a.label}</Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.card,
    borderRadius: 20,
    padding: 24,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
    elevation: 2,
  },
  emoji: { fontSize: 56, marginBottom: 12 },
  title: { fontSize: 22, fontWeight: '700', color: COLORS.text, textAlign: 'center' },
  hint: { fontSize: 15, color: COLORS.textMuted, textAlign: 'center', marginTop: 10, lineHeight: 22 },
  actions: { flexDirection: 'row', gap: 12, marginTop: 24, alignSelf: 'stretch' },
  button: { flex: 1, paddingVertical: 16, borderRadius: 14, alignItems: 'center' },
  buttonPrimary: { backgroundColor: COLORS.primary },
  buttonSecondary: { backgroundColor: COLORS.primaryLight },
  buttonText: { color: '#fff', fontSize: 17, fontWeight: '600' },
});

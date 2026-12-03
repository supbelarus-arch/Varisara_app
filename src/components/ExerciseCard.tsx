import React, { useEffect, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { COLORS, Exercise } from '../data/steps';
import { format, useI18n } from '../i18n';
import { useTimer } from '../hooks/useTimer';
import TimerCircle from './TimerCircle';

interface Props {
  exercise: Exercise;
  index: number;
  total: number;
  onDone: () => void;
}

/**
 * One exercise: description, approximate countdown timer and a repetition counter.
 * Mount with a unique `key` per exercise/round so state resets automatically.
 */
export default function ExerciseCard({ exercise, index, total, onDone }: Props) {
  const { t } = useI18n();
  const info = t.exercises[exercise.id];
  const [reps, setReps] = useState(0);
  const timer = useTimer({ mode: 'down', durationSec: exercise.durationSec, autoStart: true });

  useEffect(() => {
    if (reps >= exercise.reps) timer.pause();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reps, exercise.reps]);

  const repsDone = reps >= exercise.reps;

  return (
    <View style={styles.card}>
      <Text style={styles.counter}>{format(t.practice.exerciseOf, { current: index + 1, total })}</Text>
      <Text style={styles.emoji}>{exercise.emoji}</Text>
      <Text style={styles.name}>{info.name}</Text>
      <Text style={styles.subtitle}>{info.subtitle}</Text>
      <Text style={styles.description}>{info.description}</Text>

      <View style={styles.timerRow}>
        <TimerCircle
          progress={timer.progress}
          seconds={timer.remainingSec}
          label={t.practice.timerHint}
          size={130}
          color={timer.finished || repsDone ? COLORS.success : COLORS.primary}
        />
      </View>

      <Text style={styles.reps}>{format(t.practice.reps, { count: reps, total: exercise.reps })}</Text>
      <View style={styles.dots}>
        {Array.from({ length: exercise.reps }).map((_, i) => (
          <View key={i} style={[styles.dot, i < reps && styles.dotActive]} />
        ))}
      </View>

      <View style={styles.actions}>
        <Pressable
          disabled={repsDone}
          onPress={() => setReps((r) => Math.min(exercise.reps, r + 1))}
          style={({ pressed }) => [styles.button, styles.buttonSecondary, (pressed || repsDone) && { opacity: 0.5 }]}
        >
          <Text style={[styles.buttonText, { color: COLORS.primary }]}>{t.practice.repTap}</Text>
        </Pressable>
        <Pressable
          onPress={onDone}
          style={({ pressed }) => [styles.button, styles.buttonPrimary, pressed && { opacity: 0.8 }]}
        >
          <Text style={styles.buttonText}>{t.practice.nextExercise}</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.card,
    borderRadius: 20,
    padding: 20,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
    elevation: 2,
  },
  counter: { fontSize: 13, color: COLORS.textMuted, textTransform: 'uppercase', letterSpacing: 1 },
  emoji: { fontSize: 44, marginTop: 8 },
  name: { fontSize: 24, fontWeight: '700', color: COLORS.text, marginTop: 4, textAlign: 'center' },
  subtitle: { fontSize: 15, color: COLORS.primary, marginTop: 2, textAlign: 'center' },
  description: { fontSize: 15, color: COLORS.textMuted, lineHeight: 22, marginTop: 12, textAlign: 'center' },
  timerRow: { marginTop: 16 },
  reps: { fontSize: 16, fontWeight: '600', color: COLORS.text, marginTop: 12 },
  dots: { flexDirection: 'row', gap: 6, marginTop: 8 },
  dot: { width: 14, height: 14, borderRadius: 7, backgroundColor: COLORS.primaryLight },
  dotActive: { backgroundColor: COLORS.primary },
  actions: { flexDirection: 'row', gap: 12, marginTop: 20, alignSelf: 'stretch' },
  button: { flex: 1, paddingVertical: 16, borderRadius: 14, alignItems: 'center' },
  buttonPrimary: { backgroundColor: COLORS.primary },
  buttonSecondary: { backgroundColor: COLORS.primaryLight },
  buttonText: { color: '#fff', fontSize: 16, fontWeight: '600' },
});

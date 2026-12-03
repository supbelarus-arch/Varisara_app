import React, { useEffect, useState } from 'react';
import { Alert, Pressable, ScrollView, Text, View } from 'react-native';
import { activateKeepAwakeAsync, deactivateKeepAwake } from 'expo-keep-awake';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { format, useI18n } from '../i18n';
import {
  COLORS, EXERCISES, EXPECTED_ROUNDS, GLASSES_PER_ROUND, PracticePhase, formatDuration,
} from '../data/steps';
import { useTimer } from '../hooks/useTimer';
import WaterCounter from '../components/WaterCounter';
import ExerciseCard from '../components/ExerciseCard';
import CheckpointCard from '../components/CheckpointCard';
import type { RootStackParamList } from '../navigation/AppNavigator';
import { s } from './styles';

type Props = NativeStackScreenProps<RootStackParamList, 'Practice'>;

const KEEP_AWAKE_TAG = 'varishara-practice';
const STEPS_PER_ROUND = 1 + EXERCISES.length + 1; // drink + exercises + checkpoint

export default function PracticeScreen({ navigation }: Props) {
  const { t } = useI18n();
  const p = t.practice;
  const total = useTimer({ mode: 'up', autoStart: true });

  const [round, setRound] = useState(1);
  const [phase, setPhase] = useState<PracticePhase>('drink');
  const [glasses, setGlasses] = useState(0);
  const [exerciseIndex, setExerciseIndex] = useState(0);

  useEffect(() => {
    activateKeepAwakeAsync(KEEP_AWAKE_TAG).catch(() => undefined);
    return () => {
      deactivateKeepAwake(KEEP_AWAKE_TAG);
    };
  }, []);

  // Confirm before leaving mid-practice (except when navigating to Complete).
  useEffect(() => {
    const unsub = navigation.addListener('beforeRemove', (e) => {
      if (e.data.action.type === 'REPLACE') return;
      e.preventDefault();
      Alert.alert(p.exitConfirmTitle, p.exitConfirmText, [
        { text: p.cancel, style: 'cancel' },
        { text: p.exit, style: 'destructive', onPress: () => navigation.dispatch(e.data.action) },
      ]);
    });
    return unsub;
  }, [navigation, p]);

  const finish = () =>
    navigation.replace('Complete', { totalSec: total.getElapsedSec(), rounds: round });

  const nextRound = () => {
    setRound((r) => r + 1);
    setPhase('drink');
    setGlasses(0);
    setExerciseIndex(0);
  };

  const onGlasses = (n: number) => {
    setGlasses(n);
    if (n >= GLASSES_PER_ROUND) setTimeout(() => setPhase('exercise'), 600);
  };

  const onExerciseDone = () => {
    if (exerciseIndex + 1 < EXERCISES.length) setExerciseIndex((i) => i + 1);
    else setPhase('urge');
  };

  const confirmFinishEarly = () =>
    Alert.alert(p.finishEarlyConfirmTitle, p.finishEarlyConfirmText, [
      { text: p.cancel, style: 'cancel' },
      { text: p.finishEarly, onPress: finish },
    ]);

  // Approximate progress within the expected number of rounds.
  const stepInRound = phase === 'drink' ? 0 : phase === 'exercise' ? 1 + exerciseIndex : STEPS_PER_ROUND - 1;
  const progress = Math.min(0.97, ((round - 1) * STEPS_PER_ROUND + stepInRound) / (EXPECTED_ROUNDS * STEPS_PER_ROUND));

  return (
    <View style={{ flex: 1 }}>
      <View style={{ backgroundColor: COLORS.card, padding: 16, borderBottomWidth: 1, borderColor: COLORS.border }}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
          <Text style={{ fontSize: 18, fontWeight: '700', color: COLORS.text }}>
            {format(p.roundOf, { current: round, total: Math.max(EXPECTED_ROUNDS, round) })}
          </Text>
          <Text style={{ fontSize: 16, color: COLORS.textMuted, fontVariant: ['tabular-nums'] }}>
            ⏱ {formatDuration(total.elapsedSec)}
          </Text>
        </View>
        <Text style={{ fontSize: 12, color: COLORS.textMuted, marginTop: 8 }}>{p.progress}</Text>
        <View style={{ height: 8, backgroundColor: COLORS.primaryLight, borderRadius: 4, marginTop: 4, overflow: 'hidden' }}>
          <View style={{ width: `${progress * 100}%`, height: '100%', backgroundColor: COLORS.primary }} />
        </View>
      </View>

      <ScrollView contentContainerStyle={s.scroll}>
        {phase === 'drink' && (
          <CheckpointCard emoji="🥛" title={p.drinkTitle} hint={glasses >= GLASSES_PER_ROUND ? p.drinkDone : p.drinkHint} actions={[]}>
            <WaterCounter total={GLASSES_PER_ROUND} drunk={glasses} onChange={onGlasses} />
          </CheckpointCard>
        )}

        {phase === 'exercise' && (
          <ExerciseCard
            key={`${round}-${exerciseIndex}`}
            exercise={EXERCISES[exerciseIndex]}
            index={exerciseIndex}
            total={EXERCISES.length}
            onDone={onExerciseDone}
          />
        )}

        {phase === 'urge' && (
          <CheckpointCard
            emoji="🚻"
            title={p.urgeTitle}
            hint={p.urgeHint}
            actions={[
              { label: t.common.no, onPress: nextRound, variant: 'secondary' },
              { label: t.common.yes, onPress: () => setPhase('toilet') },
            ]}
          />
        )}

        {phase === 'toilet' && (
          <CheckpointCard
            emoji="🚽"
            title={p.toiletTitle}
            hint={p.toiletHint}
            actions={[{ label: t.common.continue, onPress: () => setPhase('clear') }]}
          />
        )}

        {phase === 'clear' && (
          <CheckpointCard
            emoji="💧"
            title={p.clearTitle}
            hint={p.clearHint}
            actions={[
              { label: `${t.common.no} → ${p.nextRound}`, onPress: nextRound, variant: 'secondary' },
              { label: t.common.yes, onPress: finish },
            ]}
          />
        )}

        <View style={[s.card, { backgroundColor: COLORS.dangerLight }]}>
          <Text style={{ color: COLORS.danger, fontSize: 14 }}>⚠️ {p.stopWarning}</Text>
        </View>

        <Pressable onPress={confirmFinishEarly}>
          <Text style={s.link}>{p.finishEarly}</Text>
        </Pressable>
      </ScrollView>
    </View>
  );
}

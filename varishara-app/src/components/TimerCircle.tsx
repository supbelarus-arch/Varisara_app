import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Svg, { Circle } from 'react-native-svg';
import { COLORS, formatDuration } from '../data/steps';

interface Props {
  /** 0..1 */
  progress: number;
  /** Seconds shown in the center */
  seconds: number;
  label?: string;
  size?: number;
  strokeWidth?: number;
  color?: string;
}

export default function TimerCircle({
  progress,
  seconds,
  label,
  size = 140,
  strokeWidth = 10,
  color = COLORS.primary,
}: Props) {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const clamped = Math.min(1, Math.max(0, progress));

  return (
    <View style={[styles.container, { width: size, height: size }]}>
      <Svg width={size} height={size}>
        <Circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke={COLORS.primaryLight}
          strokeWidth={strokeWidth}
          fill="none"
        />
        <Circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke={color}
          strokeWidth={strokeWidth}
          fill="none"
          strokeLinecap="round"
          strokeDasharray={`${circumference} ${circumference}`}
          strokeDashoffset={circumference * (1 - clamped)}
          transform={`rotate(-90 ${size / 2} ${size / 2})`}
        />
      </Svg>
      <View style={styles.center} pointerEvents="none">
        <Text style={styles.time}>{formatDuration(seconds)}</Text>
        {label ? <Text style={styles.label}>{label}</Text> : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { alignItems: 'center', justifyContent: 'center' },
  center: { ...StyleSheet.absoluteFillObject, alignItems: 'center', justifyContent: 'center' },
  time: { fontSize: 28, fontWeight: '700', color: COLORS.text, fontVariant: ['tabular-nums'] },
  label: { fontSize: 12, color: COLORS.textMuted, marginTop: 2, textAlign: 'center', paddingHorizontal: 12 },
});

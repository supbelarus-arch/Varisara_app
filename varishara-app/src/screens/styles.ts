import { StyleSheet } from 'react-native';
import { COLORS } from '../data/steps';

export const s = StyleSheet.create({
  scroll: { padding: 20, paddingBottom: 40 },
  h1: { fontSize: 28, fontWeight: '800', color: COLORS.text },
  h2: { fontSize: 19, fontWeight: '700', color: COLORS.text, marginBottom: 8 },
  p: { fontSize: 15, lineHeight: 22, color: COLORS.textMuted },
  card: { backgroundColor: COLORS.card, borderRadius: 16, padding: 16, marginTop: 16 },
  bullet: { fontSize: 15, lineHeight: 22, color: COLORS.text, marginTop: 4 },
  button: { backgroundColor: COLORS.primary, borderRadius: 14, paddingVertical: 16, alignItems: 'center', marginTop: 24 },
  buttonDisabled: { opacity: 0.4 },
  buttonText: { color: '#fff', fontSize: 17, fontWeight: '700' },
  link: { color: COLORS.primary, fontSize: 15, textAlign: 'center', marginTop: 16 },
});

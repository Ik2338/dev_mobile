import { StyleSheet } from 'react-native';
import COLORS from './colors';

const loginStyles = StyleSheet.create({

  // ── Conteneurs
  safe:     { flex: 1, backgroundColor: COLORS.bg },
  flex:     { flex: 1 },
  top:      { flex: 1, alignItems: 'center', justifyContent: 'center' },
  form:     { paddingHorizontal: 28, paddingBottom: 36, gap: 12 },

  // ── Logo
  logoWrap: { position: 'relative', marginBottom: 14 },
  logoBox: {
    width: 80, height: 80, borderRadius: 22,
    backgroundColor: 'rgba(0,229,255,0.08)',
    borderWidth: 1.5, borderColor: 'rgba(0,229,255,0.3)',
    alignItems: 'center', justifyContent: 'center',
  },
  ring: {
    position: 'absolute', width: 52, height: 52, borderRadius: 26,
    borderWidth: 1.5, borderColor: 'rgba(0,229,255,0.35)',
  },
  circle: {
    position: 'absolute', width: 28, height: 28, borderRadius: 14,
    backgroundColor: 'rgba(0,229,255,0.15)',
    borderWidth: 1.5, borderColor: COLORS.accent,
  },
  dot:     { width: 9, height: 9, borderRadius: 5, backgroundColor: COLORS.accent },
  pingDot: {
    position: 'absolute', top: -5, right: -5,
    width: 14, height: 14, borderRadius: 7,
    backgroundColor: COLORS.green,
    borderWidth: 2.5, borderColor: COLORS.bg,
  },

  // ── Textes logo
  tagline:  { fontSize: 10, letterSpacing: 6, color: COLORS.accent, opacity: 0.8, marginBottom: 5 },
  title:    { fontSize: 30, fontWeight: '700', color: COLORS.text, letterSpacing: -0.5 },
  subtitle: { fontSize: 10, letterSpacing: 2.5, color: COLORS.muted, marginTop: 5 },

  // ── Inputs
  input: {
    backgroundColor: COLORS.surface,
    borderWidth: 1.5, borderColor: COLORS.border,
    borderRadius: 14, paddingHorizontal: 16, paddingVertical: 14,
    color: COLORS.text, fontSize: 14,
  },
  inputFocused: { borderColor: COLORS.accent },

  // ── Forgot
  forgotRow: { alignItems: 'flex-end', marginTop: -4 },
  forgotText: { color: COLORS.accent, fontSize: 12 },

  // ── Bouton login
  loginBtn: {
    backgroundColor: COLORS.accent,
    borderRadius: 14, paddingVertical: 16,
    alignItems: 'center', justifyContent: 'center',
    elevation: 6,
    shadowColor: COLORS.accent, shadowOpacity: 0.3,
    shadowRadius: 10, shadowOffset: { width: 0, height: 4 },
  },
  loginBtnLoading: { backgroundColor: COLORS.surface },
  loginBtnText:    { color: '#0A0E1A', fontSize: 15, fontWeight: '700', letterSpacing: 0.4 },
  loadingRow:      { flexDirection: 'row', alignItems: 'center', gap: 10 },
  loadingText:     { color: COLORS.accent, fontSize: 14, fontWeight: '600' },

  // ── Divider
  dividerRow:   { flexDirection: 'row', alignItems: 'center', gap: 12 },
  dividerLine:  { flex: 1, height: 1, backgroundColor: COLORS.border },
  dividerLabel: { color: COLORS.muted, fontSize: 11 },

  // ── Bouton guest
  guestBtn:     { borderWidth: 1.5, borderColor: COLORS.border, borderRadius: 14, paddingVertical: 14, alignItems: 'center' },
  guestBtnText: { color: COLORS.text, fontSize: 14, fontWeight: '600' },

  // ── Register
  registerText: { textAlign: 'center', color: COLORS.muted, fontSize: 12 },
  registerLink: { color: COLORS.accent },
});

export default loginStyles;
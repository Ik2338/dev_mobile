import { StyleSheet } from 'react-native';
import COLORS from './colors';

const dashboardStyles = StyleSheet.create({

  // ── Conteneurs
  safe:          { flex: 1, backgroundColor: COLORS.bg },
  scroll:        { flex: 1 },
  scrollContent: { paddingHorizontal: 20 },

  // ── Header
  header:        { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 20, paddingTop: 14, paddingBottom: 6 },
  headerTag:     { fontSize: 9, letterSpacing: 3, color: COLORS.accent, marginBottom: 2 },
  headerTitle:   { fontSize: 22, fontWeight: '700', color: COLORS.text },
  headerRight:   { flexDirection: 'row', gap: 8 },
  iconBtn:       { width: 38, height: 38, borderRadius: 12, backgroundColor: COLORS.surface, borderWidth: 1, borderColor: COLORS.border, alignItems: 'center', justifyContent: 'center' },
  avatarBtn:     { width: 38, height: 38, borderRadius: 12, backgroundColor: 'rgba(0,229,255,0.12)', borderWidth: 1, borderColor: 'rgba(0,229,255,0.3)', alignItems: 'center', justifyContent: 'center' },
  avatarText:    { color: COLORS.accent, fontSize: 12, fontWeight: '700' },

  // ── Location row
  locationRow:   { paddingHorizontal: 20, marginBottom: 16 },

  // ── Active room card
  activeCard:       { backgroundColor: 'rgba(0,229,255,0.07)', borderWidth: 1.5, borderColor: 'rgba(0,229,255,0.3)', borderRadius: 20, padding: 18, marginBottom: 22 },
  activeCardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16 },
  activeCardTag:    { fontSize: 9, letterSpacing: 3, color: COLORS.accent, marginBottom: 5 },
  activeCardName:   { fontSize: 20, fontWeight: '700', color: COLORS.text },
  activeCardMeta:   { fontSize: 12, color: COLORS.muted, marginTop: 3 },

  // ── Stats
  statsRow:    { flexDirection: 'row', backgroundColor: 'rgba(0,0,0,0.25)', borderRadius: 12, padding: 12, justifyContent: 'space-around' },
  statItem:    { alignItems: 'center' },
  statVal:     { fontSize: 18, fontWeight: '700', color: COLORS.text },
  statLabel:   { fontSize: 10, color: COLORS.muted, marginTop: 2 },
  statDivider: { width: 1, backgroundColor: COLORS.border },

  // ── Section title
  sectionTitle: { fontSize: 9, letterSpacing: 3, color: COLORS.muted, marginBottom: 12, marginTop: 4 },

  // ── Placeholder (Map tab)
  placeholder:      { alignItems: 'center', justifyContent: 'center', paddingTop: 80, gap: 10 },
  placeholderTitle: { color: COLORS.text, fontSize: 18, fontWeight: '700' },
  placeholderSub:   { color: COLORS.muted, fontSize: 13 },

  // ── Profile tab
  profileWrap:       { alignItems: 'center', paddingTop: 30, gap: 6 },
  profileAvatar:     { width: 80, height: 80, borderRadius: 24, backgroundColor: 'rgba(0,229,255,0.12)', borderWidth: 2, borderColor: 'rgba(0,229,255,0.4)', alignItems: 'center', justifyContent: 'center', marginBottom: 8 },
  profileAvatarText: { color: COLORS.accent, fontSize: 26, fontWeight: '700' },
  profileName:       { fontSize: 20, fontWeight: '700', color: COLORS.text },
  profileSub:        { fontSize: 12, color: COLORS.muted },
  profileStats:      { flexDirection: 'row', gap: 32, marginTop: 24, marginBottom: 10 },
  profileStat:       { alignItems: 'center', gap: 4 },
  profileStatVal:    { fontSize: 22, fontWeight: '700', color: COLORS.accent },
  profileStatLbl:    { fontSize: 10, color: COLORS.muted },
  logoutBtn:         { marginTop: 24, borderWidth: 1.5, borderColor: COLORS.border, borderRadius: 14, paddingVertical: 12, paddingHorizontal: 40 },
  logoutText:        { color: COLORS.muted, fontSize: 14, fontWeight: '600' },
});

export default dashboardStyles;
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import COLORS from '../styles/colors';

export default function LiveBadge() {
  return (
    <View style={styles.badge}>
      <View style={styles.dot} />
      <Text style={styles.text}>LIVE</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: { flexDirection: 'row', alignItems: 'center', backgroundColor: 'rgba(0,229,255,0.15)', borderRadius: 10, paddingHorizontal: 10, paddingVertical: 6, borderWidth: 1, borderColor: 'rgba(0,229,255,0.3)' },
  dot:   { width: 6, height: 6, borderRadius: 3, backgroundColor: COLORS.accent, marginRight: 5 },
  text:  { color: COLORS.accent, fontSize: 10, fontWeight: '700', letterSpacing: 1 },
});
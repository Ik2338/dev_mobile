import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import COLORS from '../styles/colors';

const TABS = [
  { id: 'home',    emoji: '⌂', label: 'HOME'    },
  { id: 'map',     emoji: '◎', label: 'MAP'     },
  { id: 'profile', emoji: '◉', label: 'PROFILE' },
];

export default function BottomTabBar({ activeTab, onPress }) {
  return (
    <View style={styles.bar}>
      {TABS.map(tab => (
        <TouchableOpacity key={tab.id} style={styles.item} onPress={() => onPress(tab.id)} activeOpacity={0.7}>
          <Text style={[styles.emoji, activeTab === tab.id && styles.active]}>{tab.emoji}</Text>
          <Text style={[styles.label, activeTab === tab.id && styles.active]}>{tab.label}</Text>
          {activeTab === tab.id && <View style={styles.dot} />}
        </TouchableOpacity>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  bar:    { flexDirection: 'row', backgroundColor: COLORS.card, borderTopWidth: 1, borderTopColor: COLORS.border, paddingBottom: 10 },
  item:   { flex: 1, alignItems: 'center', paddingTop: 10, gap: 3 },
  emoji:  { fontSize: 18, color: COLORS.muted },
  label:  { fontSize: 9, letterSpacing: 1, color: COLORS.muted },
  active: { color: COLORS.accent },
  dot:    { width: 4, height: 4, borderRadius: 2, backgroundColor: COLORS.accent },
});
import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import COLORS from '../styles/colors';

export default function RoomCard({ room, onPress }) {
  return (
    <TouchableOpacity style={styles.card} onPress={() => onPress?.(room)} activeOpacity={0.8}>
      <View style={[styles.icon, { backgroundColor: `${room.color}22`, borderColor: `${room.color}44` }]}>
        <View style={[styles.iconDot, { backgroundColor: room.color }]} />
      </View>
      <View style={styles.info}>
        <Text style={styles.name}>{room.name}</Text>
        <Text style={styles.meta}>{room.users} online · {room.msgs} msgs</Text>
      </View>
      <View style={styles.right}>
        <Text style={[styles.distance, { color: room.color }]}>{room.distance}</Text>
        <Text style={styles.zone}>{room.zone}</Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card:     { flexDirection: 'row', alignItems: 'center', backgroundColor: COLORS.card, borderRadius: 16, padding: 14, marginBottom: 10, borderWidth: 1, borderColor: COLORS.border },
  icon:     { width: 44, height: 44, borderRadius: 14, borderWidth: 1.5, alignItems: 'center', justifyContent: 'center', marginRight: 14 },
  iconDot:  { width: 10, height: 10, borderRadius: 5 },
  info:     { flex: 1 },
  name:     { fontSize: 15, fontWeight: '600', color: COLORS.text },
  meta:     { fontSize: 11, color: COLORS.muted, marginTop: 3 },
  right:    { alignItems: 'flex-end' },
  distance: { fontSize: 13, fontWeight: '700' },
  zone:     { fontSize: 10, color: COLORS.muted, marginTop: 3 },
});
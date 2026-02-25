import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import COLORS from '../styles/colors';

export default function MessageBubble({ message }) {
  const isMe = message.isMe;
  return (
    <View style={[styles.wrapper, isMe && styles.wrapperMe]}>
      {!isMe && (
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>{message.avatar}</Text>
        </View>
      )}
      <View style={{ maxWidth: '72%' }}>
        {!isMe && <Text style={styles.username}>{message.user}</Text>}
        <View style={[styles.bubble, isMe ? styles.bubbleMe : styles.bubbleOther]}>
          <Text style={[styles.text, isMe && styles.textMe]}>{message.text}</Text>
        </View>
        <Text style={[styles.time, isMe && styles.timeMe]}>{message.time}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper:     { flexDirection: 'row', marginBottom: 12, alignItems: 'flex-end' },
  wrapperMe:   { justifyContent: 'flex-end' },
  avatar:      { width: 32, height: 32, borderRadius: 10, backgroundColor: COLORS.surface, borderWidth: 1, borderColor: COLORS.border, alignItems: 'center', justifyContent: 'center', marginRight: 8 },
  avatarText:  { color: COLORS.accent, fontSize: 10, fontWeight: '700' },
  username:    { color: COLORS.muted, fontSize: 10, marginBottom: 3, marginLeft: 2 },
  bubble:      { padding: 10, borderRadius: 16 },
  bubbleOther: { backgroundColor: COLORS.surface, borderBottomLeftRadius: 4, borderWidth: 1, borderColor: COLORS.border },
  bubbleMe:    { backgroundColor: COLORS.accent, borderBottomRightRadius: 4 },
  text:        { color: COLORS.text, fontSize: 13, lineHeight: 20 },
  textMe:      { color: '#0A0E1A' },
  time:        { color: COLORS.muted, fontSize: 10, marginTop: 3 },
  timeMe:      { textAlign: 'right', color: COLORS.muted, fontSize: 10, marginTop: 3 },
});
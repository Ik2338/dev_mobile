import React from 'react';
import { View, TextInput, TouchableOpacity, Text, StyleSheet } from 'react-native';
import COLORS from '../styles/colors';

export default function ChatInput({ value, onChange, onSend, placeholder }) {
  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        value={value}
        onChangeText={onChange}
        placeholder={placeholder || 'Message...'}
        placeholderTextColor={COLORS.muted}
        onSubmitEditing={onSend}
        returnKeyType="send"
      />
      <TouchableOpacity style={styles.sendBtn} onPress={onSend} activeOpacity={0.85}>
        <Text style={styles.sendIcon}>➤</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flexDirection: 'row', alignItems: 'center', backgroundColor: COLORS.card, borderTopWidth: 1, borderTopColor: COLORS.border, padding: 12, paddingBottom: 28, gap: 10 },
  input:     { flex: 1, backgroundColor: COLORS.surface, borderRadius: 14, paddingHorizontal: 16, paddingVertical: 12, color: COLORS.text, fontSize: 13, borderWidth: 1, borderColor: COLORS.border },
  sendBtn:   { width: 46, height: 46, borderRadius: 14, backgroundColor: COLORS.accent, alignItems: 'center', justifyContent: 'center' },
  sendIcon:  { color: '#0A0E1A', fontSize: 16, fontWeight: '700' },
});
import React, { useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity,
  StatusBar, KeyboardAvoidingView, Platform,
  ActivityIndicator, SafeAreaView,
} from 'react-native';
import loginStyles from '../styles/loginStyles';

export default function LoginScreen({ onLogin }) {
  const [email,   setEmail]   = useState('');
  const [pass,    setPass]    = useState('');
  const [focused, setFocused] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleLogin = () => {
    setLoading(true);
    setTimeout(() => { setLoading(false); onLogin(); }, 1500);
  };

  return (
    <SafeAreaView style={loginStyles.safe}>
      <StatusBar barStyle="light-content" />
      <KeyboardAvoidingView style={loginStyles.flex} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>

        {/* LOGO */}
        <View style={loginStyles.top}>
          <View style={loginStyles.logoWrap}>
            <View style={loginStyles.logoBox}>
              <View style={loginStyles.ring} />
              <View style={loginStyles.circle} />
              <View style={loginStyles.dot} />
            </View>
            <View style={loginStyles.pingDot} />
          </View>
          <Text style={loginStyles.tagline}>NEARBY</Text>
          <Text style={loginStyles.title}>Chat Rooms</Text>
          <Text style={loginStyles.subtitle}>CONNECT · EXPLORE · DISCOVER</Text>
        </View>

        {/* FORM */}
        <View style={loginStyles.form}>

          <TextInput
            style={[loginStyles.input, focused === 'email' && loginStyles.inputFocused]}
            value={email} onChangeText={setEmail}
            onFocus={() => setFocused('email')} onBlur={() => setFocused(null)}
            placeholder="Email address" placeholderTextColor="#6B7A9A"
            keyboardType="email-address" autoCapitalize="none"
          />

          <TextInput
            style={[loginStyles.input, focused === 'pass' && loginStyles.inputFocused]}
            value={pass} onChangeText={setPass}
            onFocus={() => setFocused('pass')} onBlur={() => setFocused(null)}
            placeholder="Password" placeholderTextColor="#6B7A9A"
            secureTextEntry
          />

          <TouchableOpacity style={loginStyles.forgotRow}>
            <Text style={loginStyles.forgotText}>Forgot password?</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[loginStyles.loginBtn, loading && loginStyles.loginBtnLoading]}
            onPress={handleLogin} disabled={loading} activeOpacity={0.85}
          >
            {loading ? (
              <View style={loginStyles.loadingRow}>
                <ActivityIndicator color="#00E5FF" size="small" />
                <Text style={loginStyles.loadingText}>Locating you...</Text>
              </View>
            ) : (
              <Text style={loginStyles.loginBtnText}>Sign In & Explore</Text>
            )}
          </TouchableOpacity>

          <View style={loginStyles.dividerRow}>
            <View style={loginStyles.dividerLine} />
            <Text style={loginStyles.dividerLabel}>OR</Text>
            <View style={loginStyles.dividerLine} />
          </View>

          <TouchableOpacity style={loginStyles.guestBtn} onPress={onLogin} activeOpacity={0.8}>
            <Text style={loginStyles.guestBtnText}>Continue as Guest 👤</Text>
          </TouchableOpacity>

          <Text style={loginStyles.registerText}>
            No account?{'  '}
            <Text style={loginStyles.registerLink}>Create one free</Text>
          </Text>

        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
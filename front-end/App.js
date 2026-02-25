import React, { useState } from 'react';
import LoginScreen     from './screens/LoginScreen';
import DashboardScreen from './screens/DashboardScreen';

export default function App() {
  const [screen, setScreen] = useState('login');

  if (screen === 'login') {
    return <LoginScreen onLogin={() => setScreen('dashboard')} />;
  }

  return <DashboardScreen onLogout={() => setScreen('login')} />;
}
// src/hooks/useAuth.js
import { useState } from 'react';
import { loginUser } from '../api/authApi';

export const useAuth = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const login = async (credentials, onSuccess) => {
    setLoading(true);
    setError(null);
    try {
      const data = await loginUser(credentials);
      onSuccess(data);
    } catch (e) {
      setError('Invalid credentials. Try again.');
    } finally {
      setLoading(false);
    }
  };

  return { login, loading, error };
};

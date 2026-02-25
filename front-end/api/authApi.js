// src/api/authApi.js
// Replace BASE_URL with your backend endpoint

const BASE_URL = 'https://api.nearbychat.app';

export const loginUser = async ({ username, password }) => {
  // Mock — replace with real fetch
  return new Promise((resolve) =>
    setTimeout(() => resolve({ token: 'mock_token_123', username }), 800)
  );
};

export const registerUser = async ({ username, password }) => {
  return new Promise((resolve) =>
    setTimeout(() => resolve({ token: 'mock_token_456', username }), 800)
  );
};

// src/api/locationApi.js
// Requires: expo-location or react-native-geolocation-service

export const getCurrentZone = async (latitude, longitude) => {
  // Mock — replace with real backend call
  return new Promise((resolve) =>
    setTimeout(
      () =>
        resolve({
          zoneId: 'z1',
          zoneName: 'Downtown Core',
          usersOnline: 142,
        }),
      600
    )
  );
};

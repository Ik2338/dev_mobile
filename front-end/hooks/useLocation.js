// src/hooks/useLocation.js
import { useState, useEffect } from 'react';
import { getCurrentZone } from '../api/locationApi';

export const useLocation = () => {
  const [zone, setZone] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // In production: use expo-location to get real coords
    const mockLat = 45.5017;
    const mockLng = -73.5673;

    getCurrentZone(mockLat, mockLng).then((data) => {
      setZone(data);
      setLoading(false);
    });
  }, []);

  return { zone, loading };
};

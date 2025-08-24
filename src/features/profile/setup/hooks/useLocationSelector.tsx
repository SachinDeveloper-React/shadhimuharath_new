import { useState, useEffect } from 'react';
import { locations } from '../helper';

export const useLocationSelector = () => {
  const [selectedCountry, setSelectedCountry] = useState<string | null>(null);
  const [selectedState, setSelectedState] = useState<string | null>(null);
  const [selectedCity, setSelectedCity] = useState<string | null>(null);

  const countries = locations.map(c => ({ label: c.country, value: c.code }));

  const states = selectedCountry
    ? locations
        .find(c => c.country === selectedCountry)
        ?.states.map(s => ({ label: s.state, value: s.code })) || []
    : [];

  const cities = selectedState
    ? locations
        .find(c => c.country === selectedCountry)
        ?.states.find(s => s.state === selectedState)
        ?.cities.map(city => ({ label: city, value: city })) || []
    : [];

  useEffect(() => {
    // Reset state and city when country changes
    setSelectedState(null);
    setSelectedCity(null);
  }, [selectedCountry]);

  useEffect(() => {
    // Reset city when state changes
    setSelectedCity(null);
  }, [selectedState]);

  return {
    countries,
    states,
    cities,
    selectedCountry,
    selectedState,
    selectedCity,
    setSelectedCountry,
    setSelectedState,
    setSelectedCity,
  };
};

import { useState, useEffect } from 'react';
import { religionOptions } from '../helper';

export const useReligionSelector = () => {
  const [selectedReligion, setSelectedReligion] = useState<string | null>(null);
  const [selectedCommunity, setSelectedCommunity] = useState<string | null>(
    null,
  );
  const [selectedSubCommunity, setSelectedSubCommunity] = useState<
    string | null
  >(null);

  const religions = religionOptions.map(r => ({
    label: r.label,
    value: r.value,
  }));

  const communities = selectedReligion
    ? religionOptions
        .find(r => r.label === selectedReligion)
        ?.communities.map(c => ({ label: c.label, value: c.value })) || []
    : [];

  const subCommunities = selectedCommunity
    ? religionOptions
        .find(r => r.label === selectedReligion)
        ?.communities.find(c => c.label === selectedCommunity)
        ?.subCommunities.map(sc => ({ label: sc.label, value: sc.value })) || []
    : [];

  useEffect(() => {
    setSelectedCommunity(null);
    setSelectedSubCommunity(null);
  }, [selectedReligion]);

  useEffect(() => {
    setSelectedSubCommunity(null);
  }, [selectedCommunity]);

  console.log('selectedReligion', selectedReligion);
  return {
    religions,
    communities,
    subCommunities,
    selectedReligion,
    selectedCommunity,
    selectedSubCommunity,
    setSelectedReligion,
    setSelectedCommunity,
    setSelectedSubCommunity,
  };
};

import { useEffect, useState } from 'react';
import { getUserProfileSummary, getUserMatchSummary } from '@services/logic';

const useHome = () => {
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [profileSummary, setProfileSummary] = useState<{
    fullName: string;
    profileImage: string;
    location: string;
  } | null>(null);

  const [matchSummary, setMatchSummary] = useState<
    {
      userId: string;
      fullName: string;
      age: number;
      profileImage: string;
      location: string;
      height: string;
    }[]
  >([]);

  const fetchAllHomeData = async () => {
    const [profileRes, matchRes] = await Promise.all([
      getUserProfileSummary(),
      getUserMatchSummary(),
    ]);

    if (profileRes?.status && profileRes?.data?.data) {
      setProfileSummary(profileRes.data.data);
    } else {
      throw new Error(
        profileRes?.message || 'Failed to fetch profile summary.',
      );
    }

    if (matchRes?.status && matchRes?.data?.data) {
      setMatchSummary(matchRes.data.data);
    } else {
      throw new Error(matchRes?.message || 'Failed to fetch match summary.');
    }
  };

  const onRefresh = async () => {
    try {
      setRefreshing(true);
      setError(null);
      await fetchAllHomeData();
    } catch (err: any) {
      setError(err.message || 'Something went wrong while refreshing.');
    } finally {
      setRefreshing(false);
    }
  };

  useEffect(() => {
    let isMounted = true;

    const fetchData = async () => {
      try {
        setLoading(true);
        setError(null);

        await fetchAllHomeData();
      } catch (err: any) {
        if (isMounted) {
          setError(err.message || 'Something went wrong while loading.');
        }
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    fetchData();

    return () => {
      isMounted = false;
    };
  }, []);

  return {
    loading,
    refreshing,
    error,
    profileSummary,
    matchSummary,
    onRefresh,
  };
};

export default useHome;

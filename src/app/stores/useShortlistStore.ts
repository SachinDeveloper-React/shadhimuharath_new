import { create } from 'zustand';
import { debounce } from 'lodash';
import { getUserProfileShotlist } from '@services/logic';

type Profile = {
  userId: string;
  fullName: string;
  profileImage: string;
  age: number;
  height: string;
  location: string;
};

type State = {
  data: Profile[];
  page: number;
  hasMore: boolean;
  loading: boolean;
  loadingMore: boolean;
  refreshing: boolean;
  error: string | null;
  fetchShortlist: (reset?: boolean, loadMore?: boolean) => void;
};

export const useShortlistStore = create<State>((set, get) => {
  const LIMIT = 10;

  const fetchShortlist = debounce(async (reset = false, loadMore = false) => {
    const currentPage = reset ? 1 : get().page;

    if (get().loading || get().loadingMore || get().refreshing) return;

    if (reset) {
      set({ refreshing: true, error: null });
    } else if (loadMore) {
      set({ loadingMore: true, error: null });
    } else {
      set({ loading: true, error: null });
    }

    const response = await getUserProfileShotlist();

    if (response.statusCode === 200) {
      const newData = response?.data?.data || [];
      set(prev => ({
        data: reset ? newData : [...prev.data, ...newData],
        page: currentPage + 1,
        hasMore: newData.length === LIMIT,
        loading: false,
        loadingMore: false,
        refreshing: false,
        error: null,
      }));
    } else {
      set({
        loading: false,
        loadingMore: false,
        refreshing: false,
        error: response.message,
      });
    }
  }, 300);

  return {
    data: [],
    page: 1,
    hasMore: true,
    loading: false,
    loadingMore: false,
    refreshing: false,
    error: null,
    fetchShortlist,
  };
});

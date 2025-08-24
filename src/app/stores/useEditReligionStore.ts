import { goBack } from '@app/navigations';
import { religionOptions } from '@config/constent';
import { editReligionInfo, getUserReligionInfo } from '@services/logic';
import { toast } from '@utils/toast';
import { create } from 'zustand';

// Store
interface ReligionState {
  loading: boolean;
  error: string | null;
  selectedReligion: string | null;
  selectedCommunity: string | null;
  selectedSubCommunity: string | null;
  originalReligion: string | null; // <-- store original values from API
  originalCommunity: string | null;
  originalSubCommunity: string | null;

  setReligion: (value: string) => void;
  setCommunity: (value: string) => void;
  setSubCommunity: (value: string) => void;

  getReligionProfileInfo: () => Promise<void>;
  editReligionProfileInfo: () => Promise<void>;

  getCommunities: () => { label: string; value: string }[];
  getSubCommunities: () => { label: string; value: string }[];
}

export const useEditReligionStore = create<ReligionState>((set, get) => ({
  selectedReligion: null,
  selectedCommunity: null,
  selectedSubCommunity: null,

  originalReligion: null,
  originalCommunity: null,
  originalSubCommunity: null,

  loading: false,
  error: null,

  setReligion: value =>
    set(() => ({
      selectedReligion: value,
      selectedCommunity: null,
      selectedSubCommunity: null,
    })),

  setCommunity: value =>
    set(() => ({
      selectedCommunity: value,
      selectedSubCommunity: null,
    })),

  setSubCommunity: value =>
    set(() => ({
      selectedSubCommunity: value,
    })),

  getReligionProfileInfo: async () => {
    set({ loading: true, error: null });
    try {
      const response = await getUserReligionInfo();
      if (response.statusCode === 200) {
        const apiReligion = response?.data?.data.religion?.toLowerCase() ?? '';
        const apiCommunity =
          response?.data?.data.community?.toLowerCase() ?? '';
        const apiSubCommunity =
          response?.data?.data.subcommunity?.toLowerCase() ?? '';

        set({
          selectedReligion: apiReligion,
          selectedCommunity: apiCommunity,
          selectedSubCommunity: apiSubCommunity,

          // Save originals for change detection
          originalReligion: apiReligion,
          originalCommunity: apiCommunity,
          originalSubCommunity: apiSubCommunity,
        });
      } else {
        set({ error: response?.message || 'Failed to fetch religion info' });
      }
    } catch (error: any) {
      set({
        error:
          error?.message ||
          'We encountered an error while fetching religion information.',
      });
    } finally {
      set({ loading: false });
    }
  },

  editReligionProfileInfo: async () => {
    set({ loading: true, error: null });
    try {
      const {
        selectedReligion,
        selectedCommunity,
        selectedSubCommunity,
        originalReligion,
        originalCommunity,
        originalSubCommunity,
      } = get();

      // 🚨 Check for changes
      if (
        selectedReligion === originalReligion &&
        selectedCommunity === originalCommunity &&
        selectedSubCommunity === originalSubCommunity
      ) {
        toast.error('No changes detected.');
        set({ loading: false });
        return;
      }

      const response = await editReligionInfo({
        community: selectedCommunity ?? '',
        religion: selectedReligion ?? '',
        subcommunity: selectedSubCommunity ?? '',
      });

      if (response.statusCode === 200) {
        toast.success(response?.data?.message);

        const updated = response?.data?.data;
        set({
          selectedReligion: updated.religion?.toLowerCase() ?? null,
          selectedCommunity: updated.community?.toLowerCase() ?? null,
          selectedSubCommunity: updated.subcommunity?.toLowerCase() ?? null,

          // Update originals after successful save
          originalReligion: updated.religion?.toLowerCase() ?? null,
          originalCommunity: updated.community?.toLowerCase() ?? null,
          originalSubCommunity: updated.subcommunity?.toLowerCase() ?? null,
        });

        goBack();
      } else {
        set({
          error: response?.message || 'Failed to update religion info',
        });
      }
    } catch (error: any) {
      set({
        error:
          error?.message ||
          'We encountered an error while updating religion information.',
      });
    } finally {
      set({ loading: false });
    }
  },

  getCommunities: () => {
    const { selectedReligion } = get();
    const religion = religionOptions.find(r => r.value === selectedReligion);
    return religion?.communities || [];
  },

  getSubCommunities: () => {
    const { selectedReligion, selectedCommunity } = get();
    const religion = religionOptions.find(r => r.value === selectedReligion);
    const community = religion?.communities.find(
      c => c.value === selectedCommunity,
    );
    return community?.subCommunities || [];
  },
}));

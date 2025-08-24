import { create } from 'zustand';

type AuthFlowState = {
  mobileNumber: string;
  setMobileNumber: (num: string) => void;
  clear: () => void;
};

export const useAuthFlowStore = create<AuthFlowState>(set => ({
  mobileNumber: '',
  setMobileNumber: num => set({ mobileNumber: num }),
  clear: () => set({ mobileNumber: '' }),
}));

import { goBack, navigate } from '@app/navigations';
import { locations } from '@config/constent';
import {
  editPersonalInfo,
  getUserPersonalInfo,
  sendOtpForVerifyEmail,
} from '@services/logic';
import { toast } from '@utils/toast';
import { create } from 'zustand';
import Joi from 'joi';
import { isEqual } from 'lodash';

const personalInfoSchema = Joi.object({
  profileFor: Joi.string().required().messages({
    'string.empty': 'Please select who you are creating the profile for.',
  }),
  gender: Joi.string().required().messages({
    'string.empty': 'Please select your gender.',
  }),
  country: Joi.string().required().messages({
    'string.empty': 'Please select your country.',
  }),
  state: Joi.string().required().messages({
    'string.empty': 'Please select your state.',
  }),
  city: Joi.string().required().messages({
    'string.empty': 'Please select your city.',
  }),
  district: Joi.string().allow(''),
  block: Joi.string().allow(''),
  fullName: Joi.string().required().messages({
    'string.empty': 'Full name is required.',
  }),
  dob: Joi.string().required().messages({
    'string.empty': 'Date of birth is required.',
  }),
  emailId: Joi.string()
    .email({ tlds: { allow: false } })
    .required()
    .messages({
      'string.empty': 'Email ID is required.',
      'string.email': 'Please enter a valid email address.',
    }),
  martialStatus: Joi.string().required().messages({
    'string.empty': 'Please select your marital status.',
  }),
  height: Joi.string().required().messages({
    'string.empty': 'Please provide your height.',
  }),
  diet: Joi.string().allow(''),
}).unknown(true);

export type EditPersonalProfileInfoState = {
  profileFor: string;
  gender: string;
  country: string;
  state: string;
  city: string;
  district: string;
  block: string;
  fullName: string;
  dob: string;
  emailId: string;
  martialStatus: string;
  height: string;
  diet: string;
};

type EditPersonalState = {
  profile: EditPersonalProfileInfoState;
  originalProfile: EditPersonalProfileInfoState;
  loading: boolean;
  emailVerificationLoading: boolean;
  error: string | null;

  setProfile: (data: Partial<EditPersonalProfileInfoState>) => void;
  getPersonalProfileInfo: () => Promise<void>;
  editPersonalProfileInfo: () => Promise<void>;
  sendOtpForEmailVerification: () => Promise<void>;
  updateField: <K extends keyof EditPersonalProfileInfoState>(
    field: K,
    value: EditPersonalProfileInfoState[K],
  ) => void;
  resetProfile: () => void;

  getStates: () => { state: string; code: string; cities: string[] }[];
  getCities: () => string[];
};

const initialProfile: EditPersonalProfileInfoState = {
  profileFor: '',
  gender: '',
  country: '',
  state: '',
  city: '',
  district: '',
  block: '',
  fullName: '',
  dob: '',
  emailId: '',
  martialStatus: '',
  height: '',
  diet: '',
};

export const useEditPersionalStore = create<EditPersonalState>((set, get) => ({
  profile: initialProfile,
  originalProfile: initialProfile,
  loading: false,
  emailVerificationLoading: false,
  error: null,

  getPersonalProfileInfo: async () => {
    set({ loading: true, error: null });
    try {
      const response = await getUserPersonalInfo();
      if (response.statusCode === 200) {
        set({
          profile: { ...response?.data?.data },
          originalProfile: { ...response?.data?.data },
        });
      } else {
        set({ error: response?.message || 'Failed to fetch personal info' });
      }
    } catch (error: any) {
      set({
        error:
          error?.message ||
          'We encountered an error while fetching personal information.',
      });
    } finally {
      set({ loading: false });
    }
  },

  editPersonalProfileInfo: async () => {
    set({ loading: true, error: null });
    try {
      const { profile, originalProfile } = get();

      const { error } = personalInfoSchema.validate(profile);
      if (error) {
        toast.error(error.details[0].message);
        set({ loading: false });
        return;
      }

      if (isEqual(profile, originalProfile)) {
        toast.error('No changes detected to update.');
        set({ loading: false });
        return;
      }

      const response = await editPersonalInfo(profile);
      if (response.statusCode === 200) {
        set({ profile: { ...response?.data?.data } });
        toast.success(
          response?.data?.message || 'Profile updated successfully',
        );
        goBack();
      } else {
        set({
          error: response?.message || 'Failed to update personal info',
        });
        toast.error(response?.message || 'Failed to update personal info');
      }
    } catch (error: any) {
      const msg =
        error?.message ||
        'We encountered an error while updating personal information.';
      set({ error: msg });
      toast.error(msg);
    } finally {
      set({ loading: false });
    }
  },

  sendOtpForEmailVerification: async () => {
    set({ emailVerificationLoading: true, error: null });
    try {
      const { emailId } = get().profile;

      if (!emailId) {
        toast.error('Please enter your email before verification.');
        return;
      }

      const response = await sendOtpForVerifyEmail({ email: emailId });
      if (response.statusCode === 200) {
        toast.success(response?.data?.message || 'OTP sent successfully.');
        navigate('EmailOtpVerificationScreen', {
          email: emailId?.toString() ?? '',
        });
      } else {
        toast.error(
          response?.message || 'Failed to send OTP. Please try again.',
        );
      }
    } catch (error: any) {
      toast.error(
        error?.message || 'An unexpected error occurred. Please try again.',
      );
    } finally {
      set({ emailVerificationLoading: false });
    }
  },

  setProfile: data =>
    set(state => ({ profile: { ...state.profile, ...data } })),

  updateField: (field, value) =>
    set(state => ({ profile: { ...state.profile, [field]: value } })),

  resetProfile: () =>
    set({ profile: initialProfile, error: null, loading: false }),

  getStates: () => {
    const countryCode = get().profile.country;
    const country = locations.find(c => c.code === countryCode);
    return country ? country.states : [];
  },

  getCities: () => {
    const { country, state } = get().profile;
    const countryData = locations.find(c => c.code === country);
    const stateData = countryData?.states.find(s => s.code === state);
    return stateData ? stateData.cities : [];
  },
}));

import { create } from 'zustand';
import Joi from 'joi';

// Types
export type Profile = {
  profileFor: string;
  gender: string;
  country: string | null;
  state: string | null;
  city: string | null;
  district: string;
  block: string;
  fullName: string;
  dob: string;
  emailId: string;
  martialStatus: string;
  height: string;
  diet: string;
};

type ValidationResult = {
  isValid: boolean;
  errors: Partial<Record<keyof Profile, string>>;
};

type ProfileStore = {
  profile: Profile;
  updateProfile: (updates: Partial<Profile>) => void;
  resetProfile: () => void;
  validateFields: (fields: (keyof Profile)[]) => ValidationResult;
  validateAll: () => ValidationResult;
};

// Initial profile
const initialProfile: Profile = {
  profileFor: 'Self',
  gender: 'Male',
  country: 'India',
  state: 'UP',
  city: 'Agra',
  district: 'Agra',
  block: 'A',
  fullName: 'Anjali Sharma',
  dob: '2004-05-05',
  emailId: 'anjali.sharma@example.com',
  martialStatus: 'Never Married',
  height: "5'5",
  diet: 'Vegetarian',
};

// Joi full schema
const fullSchema = Joi.object<Profile>({
  profileFor: Joi.string().required(),
  gender: Joi.string().valid('Male', 'Female', 'Other').required(),
  country: Joi.string().required(),
  state: Joi.string().required(),
  city: Joi.string().required(),
  district: Joi.string().required(),
  block: Joi.string().required(),
  fullName: Joi.string().min(3).required(),
  dob: Joi.date().iso().required(),
  emailId: Joi.string()
    .email({ tlds: { allow: false } })
    .required(),
  martialStatus: Joi.string()
    .valid('Never Married', 'Married', 'Divorced', 'Widowed')
    .required(),
  height: Joi.string()
    .pattern(/^\d+'\d+$/)
    .required(),
  diet: Joi.string()
    .valid('Vegetarian', 'Non-Vegetarian', 'Eggetarian', 'Vegan')
    .required(),
});

export const useProfileStore = create<ProfileStore>((set, get) => ({
  profile: { ...initialProfile },

  updateProfile: updates =>
    set(state => ({
      profile: {
        ...state.profile,
        ...updates,
      },
    })),

  resetProfile: () => set({ profile: { ...initialProfile } }),

  // ✅ Validate specific fields on screen
  validateFields: fields => {
    const profile = get().profile;
    const partialSchema = fullSchema.fork(fields, schema => schema); // extract subset
    const { error } = partialSchema.validate(profile, { abortEarly: false });

    if (!error) return { isValid: true, errors: {} };

    const errors: ValidationResult['errors'] = {};
    for (const detail of error.details) {
      const field = detail.path[0] as keyof Profile;
      errors[field] = detail.message;
    }

    return { isValid: false, errors };
  },

  // ✅ Validate full profile (e.g., final submission)
  validateAll: () => {
    const { error } = fullSchema.validate(get().profile, { abortEarly: false });

    if (!error) return { isValid: true, errors: {} };

    const errors: ValidationResult['errors'] = {};
    for (const detail of error.details) {
      const field = detail.path[0] as keyof Profile;
      errors[field] = detail.message;
    }

    return { isValid: false, errors };
  },
}));

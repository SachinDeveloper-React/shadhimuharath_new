import { create } from 'zustand';
import Joi from 'joi';

// Types
export type CommunityProfile = {
  religion: string | null;
  community: string | null;
  subcommunity: string | null;
  casteNoBar: boolean;
};

type ValidationResult = {
  isValid: boolean;
  errors: Partial<Record<keyof CommunityProfile, string>>;
};

type CommunityStore = {
  data: CommunityProfile;

  updateCommunity: (updates: Partial<CommunityProfile>) => void;
  resetCommunity: () => void;

  validateFields: (fields: (keyof CommunityProfile)[]) => ValidationResult;
  validateAll: () => ValidationResult;
};

// Initial state
const initialState: CommunityProfile = {
  religion: 'Hinduism',
  community: 'Brahmin',
  subcommunity: 'Kanyakubja',
  casteNoBar: true,
};

// Joi schema for validation
const schema = Joi.object<CommunityProfile>({
  religion: Joi.string().required().messages({
    'string.empty': 'Religion is required.',
  }),
  community: Joi.string().required().messages({
    'string.empty': 'Community is required.',
  }),
  subcommunity: Joi.string().allow(null, '').optional(),
  casteNoBar: Joi.boolean().required(),
});

export const useCommunityStore = create<CommunityStore>((set, get) => ({
  data: { ...initialState },

  updateCommunity: updates =>
    set(state => ({
      data: {
        ...state.data,
        ...updates,
      },
    })),

  resetCommunity: () => set({ data: { ...initialState } }),

  // ✅ Validate selected fields
  validateFields: fields => {
    const profile = get().data;
    const partialSchema = schema.fork(fields, schemaField => schemaField);
    const { error } = partialSchema.validate(profile, { abortEarly: false });

    if (!error) return { isValid: true, errors: {} };

    const errors: ValidationResult['errors'] = {};
    for (const detail of error.details) {
      const field = detail.path[0] as keyof CommunityProfile;
      errors[field] = detail.message;
    }

    return { isValid: false, errors };
  },

  // ✅ Validate all fields
  validateAll: () => {
    const { error } = schema.validate(get().data, { abortEarly: false });

    if (!error) return { isValid: true, errors: {} };

    const errors: ValidationResult['errors'] = {};
    for (const detail of error.details) {
      const field = detail.path[0] as keyof CommunityProfile;
      errors[field] = detail.message;
    }

    return { isValid: false, errors };
  },
}));

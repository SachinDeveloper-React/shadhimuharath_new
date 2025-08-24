import { create } from 'zustand';
import Joi from 'joi';

// Types
export type WorkDetails = {
  companyType: string;
  position: string;
  companyName: string;
};

export type EducationWork = {
  highestQualification: string;
  college: string;
  annualIncome: number;
  workDetails: WorkDetails;
};

type ValidationResult = {
  isValid: boolean;
  errors: Partial<
    Record<keyof EducationWork | `workDetails.${keyof WorkDetails}`, string>
  >;
};

type EducationWorkStore = {
  educationWork: EducationWork;
  updateEducationWork: (updates: Partial<EducationWork>) => void;
  updateWorkDetails: (updates: Partial<WorkDetails>) => void;
  resetEducationWork: () => void;
  validateFields: (
    fields: (keyof EducationWork | `workDetails.${keyof WorkDetails}`)[],
  ) => ValidationResult;
  validateAll: () => ValidationResult;
};

// Initial State
const initialEducationWork: EducationWork = {
  highestQualification: 'Master of Business Administration',
  college: 'Indian Institute of Management, Bangalore',
  annualIncome: 2500000,
  workDetails: {
    companyType: 'Multinational',
    position: 'Senior Manager',
    companyName: 'GlobalTech Inc.',
  },
};

// Joi Schema
const workDetailsSchema = Joi.object<WorkDetails>({
  companyType: Joi.string().required(),
  position: Joi.string().required(),
  companyName: Joi.string().required(),
});

const fullSchema = Joi.object<EducationWork>({
  highestQualification: Joi.string().required(),
  college: Joi.string().required(),
  annualIncome: Joi.number().min(100000).required(),
  workDetails: workDetailsSchema.required(),
});

export const useEducationWorkStore = create<EducationWorkStore>((set, get) => ({
  educationWork: { ...initialEducationWork },

  updateEducationWork: updates =>
    set(state => ({
      educationWork: {
        ...state.educationWork,
        ...updates,
      },
    })),

  updateWorkDetails: updates =>
    set(state => ({
      educationWork: {
        ...state.educationWork,
        workDetails: {
          ...state.educationWork.workDetails,
          ...updates,
        },
      },
    })),

  resetEducationWork: () => set({ educationWork: { ...initialEducationWork } }),

  validateFields: fields => {
    const { educationWork } = get();
    const flatFields = Object.fromEntries(
      fields.map(key => {
        if (key.startsWith('workDetails.')) {
          const innerKey = key.split('.')[1] as keyof WorkDetails;
          return [key, educationWork.workDetails[innerKey]];
        }
        return [key, educationWork[key as keyof EducationWork]];
      }),
    );

    // Construct a dynamic partial schema
    const partialSchema = fullSchema.fork(fields as any, schema => schema);
    const { error } = partialSchema.validate(educationWork, {
      abortEarly: false,
    });

    if (!error) return { isValid: true, errors: {} };

    const errors: ValidationResult['errors'] = {};
    for (const detail of error.details) {
      const path = detail.path.join('.') as keyof ValidationResult['errors'];
      errors[path] = detail.message;
    }

    return { isValid: false, errors };
  },

  validateAll: () => {
    const { error } = fullSchema.validate(get().educationWork, {
      abortEarly: false,
    });

    if (!error) return { isValid: true, errors: {} };

    const errors: ValidationResult['errors'] = {};
    for (const detail of error.details) {
      const path = detail.path.join('.') as keyof ValidationResult['errors'];
      errors[path] = detail.message;
    }

    return { isValid: false, errors };
  },
}));

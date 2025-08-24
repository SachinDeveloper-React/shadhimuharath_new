import { editProfessionalInfo, getUserProfessionalInfo } from '@services/logic';
import { create } from 'zustand';
import Joi from 'joi';
import { toast } from '@utils/toast';
import { goBack } from '@app/navigations';
import { isEqual } from 'lodash';

interface WorkDetails {
  companyType: string;
  position: string;
  companyName: string;
}

export interface EducationWorkBodyState {
  highestQualification: string | null;
  college: string | null;
  annualIncome: number | null;
  workDetails: WorkDetails | null;
}

interface EducationWorkState extends EducationWorkBodyState {
  loading: boolean;
  error: string | null;

  // keep snapshot for comparison
  originalData: EducationWorkBodyState | null;

  setEducation: (
    qualification: string,
    college: string,
    income: number,
  ) => void;
  setWorkDetails: (details: WorkDetails) => void;
  reset: () => void;
  loadProfileFromApi: () => Promise<void>;
  editProfessionalProfileInfo: () => Promise<void>;
}

const educationWorkSchema = Joi.object({
  highestQualification: Joi.string().required().messages({
    'string.empty': 'Please provide your highest qualification.',
    'any.required': 'Highest qualification is required.',
  }),

  college: Joi.string().required().messages({
    'string.empty': 'Please enter your college name.',
    'any.required': 'College field is required.',
  }),

  annualIncome: Joi.number().positive().required().messages({
    'number.base': 'Annual income must be a number.',
    'number.positive': 'Annual income must be greater than 0.',
    'any.required': 'Annual income is required.',
  }),

  workDetails: Joi.object({
    companyType: Joi.string().required().messages({
      'string.empty': 'Please enter the company type.',
      'any.required': 'Company type is required.',
    }),

    position: Joi.string().required().messages({
      'string.empty': 'Please enter your position.',
      'any.required': 'Position is required.',
    }),

    companyName: Joi.string().required().messages({
      'string.empty': 'Please enter the company name.',
      'any.required': 'Company name is required.',
    }),
  })
    .required()
    .messages({
      'any.required': 'Work details must be filled completely.',
    }),
});

export const useEditEducationWorkStore = create<EducationWorkState>(
  (set, get) => ({
    highestQualification: null,
    college: null,
    annualIncome: null,
    workDetails: null,
    loading: false,
    error: null,
    originalData: null,

    setEducation: (qualification, college, income) =>
      set({
        highestQualification: qualification,
        college,
        annualIncome: income,
      }),

    setWorkDetails: details => set({ workDetails: details }),

    reset: () =>
      set({
        highestQualification: null,
        college: null,
        annualIncome: null,
        workDetails: null,
        error: null,
        originalData: null,
      }),

    loadProfileFromApi: async () => {
      set({ loading: true, error: null });
      try {
        const response = await getUserProfessionalInfo();
        if (response.statusCode === 200) {
          const data = response?.data?.data;
          const snapshot: EducationWorkBodyState = {
            highestQualification: data.highestQualification,
            college: data.college,
            annualIncome: data.annualIncome,
            workDetails: data.workDetails,
          };
          set({
            ...snapshot,
            originalData: snapshot,
          });
        } else {
          set({ error: 'Failed to fetch education/work info' });
        }
      } catch (err: any) {
        set({ error: err?.message || 'Unexpected error occurred' });
      } finally {
        set({ loading: false });
      }
    },

    editProfessionalProfileInfo: async () => {
      set({ loading: true, error: null });
      try {
        const {
          annualIncome,
          college,
          highestQualification,
          workDetails,
          originalData,
        } = get();

        const newData: EducationWorkBodyState = {
          annualIncome,
          college,
          highestQualification,
          workDetails,
        };

        // 🔍 compare with original data
        if (originalData && isEqual(newData, originalData)) {
          toast.error('No changes detected');
          return;
        }

        const { error } = educationWorkSchema.validate(newData);
        if (error) {
          set({ error: error.details[0].message });
          return;
        }

        const response = await editProfessionalInfo(newData);

        if (response.statusCode === 200) {
          toast.success(response?.data?.message);
          const data = response?.data?.data;

          const snapshot: EducationWorkBodyState = {
            highestQualification: data.highestQualification,
            college: data.college,
            annualIncome: data.annualIncome,
            workDetails: data.workDetails,
          };

          set({
            ...snapshot,
            originalData: snapshot, // update snapshot after save
          });

          goBack();
        }
      } catch (error: any) {
        set({ error: error?.message || 'Unexpected error occurred' });
      } finally {
        set({ loading: false });
      }
    },
  }),
);

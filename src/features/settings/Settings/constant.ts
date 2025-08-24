import {
  ContactUsIcon,
  PrivacyPolicyIcon,
  RightIcon,
  TermAndConditionIcon,
} from '@assets/icons';

type SettingItem = {
  id: number;
  title: string;
  leftIcon: React.ElementType;
  rightIcon: React.ElementType;
  navigation: string;
};

type SettingSection = {
  id: number;
  sublist: SettingItem[];
};

export const SETTINGS_LIST: SettingSection[] = [
  {
    id: 1,
    sublist: [
      {
        id: 1,
        title: 'Term & Condition',
        leftIcon: TermAndConditionIcon,
        rightIcon: RightIcon,
        navigation: 'TermAndConditionScreen',
      },
    ],
  },
  {
    id: 2,
    sublist: [
      {
        id: 1,
        title: 'Privacy Policy',
        leftIcon: PrivacyPolicyIcon,
        rightIcon: RightIcon,
        navigation: 'PrivacyAndPolicyScreen',
      },
    ],
  },
  {
    id: 3,
    sublist: [
      {
        id: 1,
        title: 'Contact Us',
        leftIcon: ContactUsIcon,
        rightIcon: RightIcon,
        navigation: '',
      },
    ],
  },
];

import { NavigatorScreenParams } from '@react-navigation/native';

export type AuthStackParamList = {
  OnBoarding: undefined;
  Welcome: undefined;
  Login: undefined;
  Signup: undefined;
  Otp: undefined;
  OtpVerification: undefined;
};

export type BottomTabParamList = {
  Home: undefined;
  Discover: undefined;
  Inbox: undefined;
  Profile: undefined;
};
export type DrawerParamList = {
  Main: NavigatorScreenParams<BottomTabParamList>;
};

export type SetupProfileStackParamList = {
  Step1: undefined;
  Step2: undefined;
  Step3: undefined;
  Step4: undefined;
  Step5: undefined;
  Step6: undefined;
  Step7: undefined;
  Step8: undefined;
  Step9: undefined;
  Step10: undefined;
  Step11: undefined;
  Step12: undefined;
};
export type RootStackParamList = {
  SplashScreen: undefined;
  Auth: NavigatorScreenParams<AuthStackParamList>;
  Bottom: NavigatorScreenParams<BottomTabParamList>;
  Drawer: NavigatorScreenParams<DrawerParamList>;
  SetupProfile: NavigatorScreenParams<SetupProfileStackParamList>;
  Chat: undefined;
  PublicProfile: {
    userId: string;
  };
  PersonalProfile: undefined;
  EditPersonalInfo: undefined;
  EmailOtpVerificationScreen: {
    email: string;
  };
  EditProfessionalInfo: undefined;
  EditReligionInfo: undefined;
  UserReview: undefined;
  Notification: undefined;
  ShortList: undefined;
  PaymentMethod: undefined;
  AddPaymentMethod: undefined;
  PremiumConfirmation: undefined;
  Subscription: undefined;
  Faq: undefined;
  Setting: undefined;
  PersonalInfo: undefined;
  ProfileInfo: undefined;
  ReligionInfo: undefined;
  Preferences: undefined;
  Preferences2: undefined;
  Preferences3: undefined;
  ProfessionalInfo: undefined;
  SearchScreen: undefined;
  SearchPersonalizedFirstScreen: undefined;
  SearchPersonalizedSecondScreen: undefined;
  TermAndConditionScreen: undefined;
  PrivacyAndPolicyScreen: undefined;
  UploadMarksheetScreen: undefined;
  UploadDocumentScreen: undefined;
  UploadAdhaarCardDocumentScreen: undefined;
};

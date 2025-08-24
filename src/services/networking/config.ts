import { Platform } from 'react-native';

export const BASE_URL =
  Platform.OS === 'ios' ? 'http://localhost:3000' : 'http://192.168.0.118:3000';

export const prefix = '/api';
export const URLS = {
  AUTH: {
    LOGIN: `${prefix}/auth/login`,
    VERIFYOTP: `${prefix}/auth/verify-otp`,
    RESENDOTP: `${prefix}/auth/resend-otp`,
  },
  PROFILE: {
    CREATEPERSONALINFO: `${prefix}/user/create-personalInfo`,
    CREATEPROFESSIONALINFO: `${prefix}/user/create-professionalInfo`,
    CREATERELIGIONINFO: `${prefix}/user/create-religionInfo`,
    CREATEUSERPROFILEIMAGE: `${prefix}/user/create-userProfileImage`,
    CREATEUSERPROFILEGALLERY: `${prefix}/user/create-imageGallery`,
    GETUSERPROFILESUMMARY: `${prefix}/user/profile-summary`,
    GETUSERPROFILESHORTLIST: `${prefix}/user/favourite/get-Favourite-user`,

    PUBLICUSER: {
      GETPERSONALINFO: `${prefix}/user/get-personalInfobyId`,
      GETRELIGIONINFO: `${prefix}/user/get-religionInfobyId`,
      GETPROFESSIONALINFO: `${prefix}/user/get-professionalInfobyId`,
      GETPROFILEIMAGEINFO: `${prefix}/user/get-userProfileImagebyId`,
      GETGALLERYINFO: `${prefix}/user/get-imageGallerybyId`,
    },
    PERSONALUSER: {
      GETPERSONALINFO: `${prefix}/user/get-personalInfo`,
      GETRELIGIONINFO: `${prefix}/user/get-religionInfo`,
      GETGALLERYINFO: `${prefix}/user/get-imageGallery`,
      GETPROFILELIKECOUNT: `${prefix}/user/likes/get-like-count`,
    },

    GETPRESONALINFO: `${prefix}/user/get-personalInfo`,
    EDITPRESONALINFO: `${prefix}/user/update-personalInfo`,

    GETRELIGIONINFO: `${prefix}/user/get-religionInfo`,
    EDITRELIGIONINFO: `${prefix}/user/update-religionInfo`,

    GETPROFESSIONALINFO: `${prefix}/user/get-professionalInfo`,
    EDITPROFESSIONALINFO: `${prefix}/user/update-professionalInfo`,
  },
  MATCHING: {
    COMMONMATCHING: `${prefix}/user/matching/common-matches`,
  },
  VERIFICATION: {
    SENDOTPFORVERIFY: `${prefix}/user/email/send-emailOTP`,
    RESENDOTPFORVERIFY: `${prefix}/user/email/resend-emailOTP`,
    VERIFYEMAILBYOTP: `${prefix}/user/email/verify-emailOTP`,
  },
};

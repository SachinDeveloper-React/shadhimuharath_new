import {
  CommunityProfile,
  EditPersonalProfileInfoState,
  EducationWork,
  EducationWorkBodyState,
  Profile,
} from '@app/stores';
import { URLS } from '@services/networking/config';
import { createCancelableRequest } from '@services/networking/requestWithCancel';
import { handleApiError, handleApiResponse } from '@utils/handleApiResponse';
import { Asset } from 'react-native-image-picker';

const { request, cancel } = createCancelableRequest();
export const UserProfile = {
  createUserPersonalInfo: async (body: Profile) => {
    try {
      const response = await request({
        url: URLS.PROFILE.CREATEPERSONALINFO,
        method: 'post',
        data: body,
      });
      return handleApiResponse(
        response.data,
        201,
        'Personal information created successfully.',
      );
    } catch (error: any) {
      return handleApiError(
        error,
        error?.response?.message ||
          error?.message ||
          'Failed to create personal information. Please try again.',
      );
    }
  },
  createUserProfessionalInfo: async (body: EducationWork) => {
    try {
      const response = await request({
        url: URLS.PROFILE.CREATEPROFESSIONALINFO,
        method: 'post',
        data: body,
      });
      return handleApiResponse(
        response.data,
        201,
        'Professional information created successfully.',
      );
    } catch (error: any) {
      return handleApiError(
        error,
        error?.response?.message ||
          error?.message ||
          'Failed to create professional information. Please try again.',
      );
    }
  },
  createUserReligionInfo: async (body: CommunityProfile) => {
    try {
      const response = await request({
        url: URLS.PROFILE.CREATERELIGIONINFO,
        method: 'post',
        data: body,
      });
      return handleApiResponse(
        response.data,
        201,
        'Religion information created successfully.',
      );
    } catch (error: any) {
      return handleApiError(
        error,
        error?.response?.message ||
          error?.message ||
          'Failed to create religion information. Please try again.',
      );
    }
  },
  createUserProfileImage: async (asset: Asset) => {
    try {
      const formData = new FormData();

      formData.append('profileImage', {
        uri: asset.uri,
        name: asset.fileName || 'profile.jpg',
        type: asset.type || 'image/jpeg',
      } as any);

      const response = await request({
        url: URLS.PROFILE.CREATEUSERPROFILEIMAGE,
        method: 'post',
        data: formData,
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      return handleApiResponse(
        response.data,
        201,
        'Profile image uploaded successfully.',
      );
    } catch (error: any) {
      return handleApiError(
        error,
        error?.response?.message ||
          error?.message ||
          'Failed to upload profile image. Please try again.',
      );
    }
  },
  createUserProfileGallery: async (assets: Asset[]) => {
    try {
      if (!assets || assets.length <= 5) {
        throw new Error('Please select at least 5 photos to continue.');
      }

      const formData = new FormData();

      for (let index = 0; index < assets.length; index++) {
        const element = assets[index];

        formData.append('images', {
          uri: element.uri,
          name: element.fileName || 'profile.jpg',
          type: element.type || 'image/jpeg',
        } as any);
      }

      const response = await request({
        url: URLS.PROFILE.CREATEUSERPROFILEGALLERY,
        method: 'post',
        data: formData,
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      return handleApiResponse(
        response.data,
        201,
        'Your gallery photos have been uploaded successfully.',
      );
    } catch (error: any) {
      return handleApiError(
        error,
        error?.response?.message ||
          error?.message ||
          'We couldn’t upload your gallery photos. Please try again later.',
      );
    }
  },
  getUserProfileSummary: async () => {
    try {
      const response = await request({
        url: URLS.PROFILE.GETUSERPROFILESUMMARY,
        method: 'get',
      });
      return handleApiResponse(
        response.data,
        200,
        'Profile summary fetched successfully.',
      );
    } catch (error: any) {
      return handleApiError(
        error,
        error?.response?.message ||
          error?.message ||
          'We encountered an issue while retrieving your profile summary. Please try again shortly.',
      );
    }
  },

  getUserShortList: async () => {
    try {
      const response = await request({
        url: URLS.PROFILE.GETUSERPROFILESHORTLIST,
        method: 'get',
      });
      return handleApiResponse(
        response.data,
        200,
        'Shortlist fetched successfully.',
      );
    } catch (error: any) {
      return handleApiError(
        error,
        error?.response?.message ||
          error?.message ||
          'We encountered an issue while retrieving your shortlist. Please try again shortly.',
      );
    }
  },

  Public: {
    getProfileImageById: async (id: string) => {
      try {
        const response = await request({
          url: `${URLS.PROFILE.PUBLICUSER.GETPROFILEIMAGEINFO}/${id}`,
          method: 'get',
        });
        return handleApiResponse(
          response.data,
          200,
          'Profile image retrieved successfully.',
        );
      } catch (error: any) {
        return handleApiError(
          error,
          error?.response?.message ||
            error?.message ||
            'Unable to retrieve profile image at the moment. Please try again later.',
        );
      }
    },
    getPersonalInfoById: async (id: string) => {
      try {
        const response = await request({
          url: `${URLS.PROFILE.PUBLICUSER.GETPERSONALINFO}/${id}`,
          method: 'get',
        });
        return handleApiResponse(
          response.data,
          200,
          'Personal information retrieved successfully.',
        );
      } catch (error: any) {
        return handleApiError(
          error,
          error?.response?.message ||
            error?.message ||
            'Unable to retrieve personal information at the moment. Please try again later.',
        );
      }
    },
    getReligionInfoById: async (id: string) => {
      try {
        const response = await request({
          url: `${URLS.PROFILE.PUBLICUSER.GETRELIGIONINFO}/${id}`,
          method: 'get',
        });
        return handleApiResponse(
          response.data,
          200,
          'Religious information retrieved successfully.',
        );
      } catch (error: any) {
        return handleApiError(
          error,
          error?.response?.message ||
            error?.message ||
            'Unable to retrieve religious information at the moment. Please try again later.',
        );
      }
    },
    getProfessionalInfoById: async (id: string) => {
      try {
        const response = await request({
          url: `${URLS.PROFILE.PUBLICUSER.GETPROFESSIONALINFO}/${id}`,
          method: 'get',
        });
        return handleApiResponse(
          response.data,
          200,
          'Professional information retrieved successfully.',
        );
      } catch (error: any) {
        return handleApiError(
          error,
          error?.response?.message ||
            error?.message ||
            'Unable to retrieve professional information at the moment. Please try again later.',
        );
      }
    },
    getGalleryInfoById: async (id: string) => {
      try {
        const response = await request({
          url: `${URLS.PROFILE.PUBLICUSER.GETGALLERYINFO}/${id}`,
          method: 'get',
        });
        return handleApiResponse(
          response.data,
          200,
          'Gallery information retrieved successfully.',
        );
      } catch (error: any) {
        return handleApiError(
          error,
          error?.response?.message ||
            error?.message ||
            'Unable to retrieve gallery information at the moment. Please try again later.',
        );
      }
    },
  },

  Personal: {
    getProfileGallery: async () => {
      try {
        const response = await request({
          url: URLS.PROFILE.PERSONALUSER.GETGALLERYINFO,
          method: 'get',
        });
        return handleApiResponse(
          response.data,
          200,
          'Gallery information retrieved successfully.',
        );
      } catch (error: any) {
        return handleApiError(
          error,
          error?.response?.message ||
            error?.message ||
            'Unable to retrieve gallery information at the moment. Please try again later.',
        );
      }
    },

    getProfileLikeCount: async () => {
      try {
        const response = await request({
          url: URLS.PROFILE.PERSONALUSER.GETPROFILELIKECOUNT,
          method: 'get',
        });
        return handleApiResponse(
          response.data,
          200,
          'Profile like count retrieved successfully.',
        );
      } catch (error: any) {
        return handleApiError(
          error,
          error?.response?.message ||
            error?.message ||
            'We were unable to retrieve your profile like count at this time. Please try again shortly.',
        );
      }
    },

    getPersonalInfo: async () => {
      try {
        const response = await request({
          url: URLS.PROFILE.GETPRESONALINFO,
          method: 'get',
        });
        return handleApiResponse(
          response.data,
          200,
          'Personal Info fetched successfully.',
        );
      } catch (error: any) {
        return handleApiError(
          error,
          error?.response?.message ||
            error?.message ||
            'We encountered an issue while retrieving your personal info. Please try again shortly.',
        );
      }
    },

    editPersonalInfo: async (body: EditPersonalProfileInfoState) => {
      try {
        const response = await request({
          url: URLS.PROFILE.EDITPRESONALINFO,
          method: 'put',
          data: body,
        });
        return handleApiResponse(
          response.data,
          200,
          'Personal information updated successfully.',
        );
      } catch (error: any) {
        return handleApiError(
          error,
          error?.response?.message ||
            error?.message ||
            'We encountered an issue while updating your personal information. Please try again shortly.',
        );
      }
    },

    getReligionInfo: async () => {
      try {
        const response = await request({
          url: URLS.PROFILE.GETRELIGIONINFO,
          method: 'get',
        });
        return handleApiResponse(
          response.data,
          200,
          'Religion Info fetched successfully.',
        );
      } catch (error: any) {
        return handleApiError(
          error,
          error?.response?.message ||
            error?.message ||
            'We encountered an issue while retrieving your religion info. Please try again shortly.',
        );
      }
    },

    editReligionInfo: async (body: {
      religion: string;
      community: string;
      subcommunity: string;
    }) => {
      try {
        const response = await request({
          url: URLS.PROFILE.EDITRELIGIONINFO,
          method: 'put',
          data: body,
        });
        return handleApiResponse(
          response.data,
          200,
          'Religion information updated successfully.',
        );
      } catch (error: any) {
        return handleApiError(
          error,
          error?.response?.message ||
            error?.message ||
            'We encountered an issue while updating your religion information. Please try again shortly.',
        );
      }
    },

    getProfessionalInfo: async () => {
      try {
        const response = await request({
          url: URLS.PROFILE.GETPROFESSIONALINFO,
          method: 'get',
        });
        return handleApiResponse(
          response.data,
          200,
          'Professional Info fetched successfully.',
        );
      } catch (error: any) {
        return handleApiError(
          error,
          error?.response?.message ||
            error?.message ||
            'We encountered an issue while retrieving your professional info. Please try again shortly.',
        );
      }
    },

    editProfessionalInfo: async (body: EducationWorkBodyState) => {
      try {
        const response = await request({
          url: URLS.PROFILE.EDITPROFESSIONALINFO,
          method: 'put',
          data: body,
        });
        return handleApiResponse(
          response.data,
          200,
          'Professional information updated successfully.',
        );
      } catch (error: any) {
        return handleApiError(
          error,
          error?.response?.message ||
            error?.message ||
            'We encountered an issue while updating your professional information. Please try again shortly.',
        );
      }
    },
  },
};

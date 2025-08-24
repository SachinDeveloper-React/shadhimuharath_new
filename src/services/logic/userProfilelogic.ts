import {
  CommunityProfile,
  EditPersonalProfileInfoState,
  EducationWork,
  EducationWorkBodyState,
  useGalleryStore,
} from '@app/stores';
import { Profile } from '@app/stores/useProfileStore';
import { UserProfile } from '@services/networking';
import { handleApiError } from '@utils/handleApiResponse';
import { toast } from '@utils/toast';
import { Asset } from 'react-native-image-picker';

export const createProfilePersonalInfo = async (body: Profile) => {
  try {
    const result = await UserProfile.createUserPersonalInfo(body);
    return result;
  } catch (error) {
    return handleApiError(
      error,
      'Creating personal profile information failed',
    );
  }
};

export const createProfileProfessionalInfo = async (body: EducationWork) => {
  try {
    const result = await UserProfile.createUserProfessionalInfo(body);
    return result;
  } catch (error) {
    return handleApiError(
      error,
      'Creating professional profile information failed',
    );
  }
};

export const createProfileReligionInfo = async (body: CommunityProfile) => {
  try {
    const result = await UserProfile.createUserReligionInfo(body);
    return result;
  } catch (error) {
    return handleApiError(
      error,
      'Creating religion profile information failed',
    );
  }
};

export const createProfileImage = async (body: Asset) => {
  try {
    const result = await UserProfile.createUserProfileImage(body);
    return result;
  } catch (error) {
    return handleApiError(
      error,
      'Failed to upload your profile image. Please try again later.',
    );
  }
};

export const createProfileGallery = async (body: Asset[]) => {
  try {
    if (body.length <= 5) {
      toast.show('Please select at least 5 photos to continue.');
      return;
    }

    const result = await UserProfile.createUserProfileGallery(body);
    return result;
  } catch (error) {
    return handleApiError(
      error,
      'We couldn’t upload your gallery images. Please try again later.',
    );
  }
};

export const getUserProfileSummary = async () => {
  try {
    const result = await UserProfile.getUserProfileSummary();
    return result;
  } catch (error) {
    handleApiError(
      error,
      'We couldn’t retrieve your profile summary at the moment. Please try again later.',
    );
    throw error;
  }
};
export const getUserProfileShotlist = async () => {
  try {
    const result = await UserProfile.getUserShortList();
    return result;
  } catch (error) {
    return handleApiError(
      error,
      'We couldn’t retrieve your profile shortlist at the moment. Please try again later.',
    );
  }
};
export const getUserPersonalInfoById = async (id: string) => {
  try {
    const result = await UserProfile.Public.getPersonalInfoById(id);
    return result;
  } catch (error) {
    return handleApiError(
      error,
      'Unable to retrieve personal information at the moment. Please try again later.',
    );
  }
};
export const getUserReligionInfoById = async (id: string) => {
  try {
    const result = await UserProfile.Public.getReligionInfoById(id);
    return result;
  } catch (error) {
    return handleApiError(
      error,
      'Unable to retrieve religion information at the moment. Please try again later.',
    );
  }
};
export const getUserProfessionalInfoById = async (id: string) => {
  try {
    const result = await UserProfile.Public.getProfessionalInfoById(id);

    return result;
  } catch (error) {
    return handleApiError(
      error,
      'Unable to retrieve professional information at the moment. Please try again later.',
    );
  }
};
export const getUserGalleryInfo = async (id: string) => {
  try {
    const result = await UserProfile.Public.getGalleryInfoById(id);
    return result;
  } catch (error) {
    return handleApiError(
      error,
      'Unable to retrieve gallery information at the moment. Please try again later.',
    );
  }
};
export const getUserProfileImage = async (id: string) => {
  try {
    const result = await UserProfile.Public.getProfileImageById(id);
    return result;
  } catch (error) {
    return handleApiError(
      error,
      'Unable to retrieve profile image at the moment. Please try again later.',
    );
  }
};

// Personal

export const getUserGalleryImages = async () => {
  try {
    const result = await UserProfile.Personal.getProfileGallery();
    if (result?.data?.data?.imageGallery) {
      useGalleryStore.getState().setImagesUri(result?.data?.data?.imageGallery);
      return result;
    }
    return result;
  } catch (error) {
    return handleApiError(
      error,
      'Unable to retrieve profile image at the moment. Please try again later.',
    );
  }
};
export const getUserProfileLikeCount = async () => {
  try {
    const result = await UserProfile.Personal.getProfileLikeCount();
    return result;
  } catch (error) {
    return handleApiError(
      error,
      'We were unable to retrieve your profile like count at this time. Please try again shortly.',
    );
  }
};

// Use For Personal Info
export const getUserPersonalInfo = async () => {
  try {
    const result = await UserProfile.Personal.getPersonalInfo();
    return result;
  } catch (error) {
    return handleApiError(
      error,
      'We were unable to retrieve your personal info at this time. Please try again shortly.',
    );
  }
};

export const editPersonalInfo = async (body: EditPersonalProfileInfoState) => {
  try {
    const result = await UserProfile.Personal.editPersonalInfo(body);
    return result;
  } catch (error) {
    return handleApiError(
      error,
      'We were unable to updating your personal information at this time. Please try again shortly.',
    );
  }
};

// Use For Religion Info
export const getUserReligionInfo = async () => {
  try {
    const result = await UserProfile.Personal.getReligionInfo();
    return result;
  } catch (error) {
    return handleApiError(
      error,
      'We were unable to retrieve your religion info at this time. Please try again shortly.',
    );
  }
};

export const editReligionInfo = async (body: {
  religion: string;
  community: string;
  subcommunity: string;
}) => {
  try {
    const result = await UserProfile.Personal.editReligionInfo(body);
    return result;
  } catch (error) {
    return handleApiError(
      error,
      'We were unable to updating your religion information at this time. Please try again shortly.',
    );
  }
};

// Use For Professional Info
export const getUserProfessionalInfo = async () => {
  try {
    const result = await UserProfile.Personal.getProfessionalInfo();
    return result;
  } catch (error) {
    return handleApiError(
      error,
      'We were unable to retrieve your professional info at this time. Please try again shortly.',
    );
  }
};

export const editProfessionalInfo = async (body: EducationWorkBodyState) => {
  try {
    const result = await UserProfile.Personal.editProfessionalInfo(body);
    return result;
  } catch (error) {
    return handleApiError(
      error,
      'We were unable to updating your professional information at this time. Please try again shortly.',
    );
  }
};

import { userMatch } from '@services/networking';
import { handleApiError } from '@utils/handleApiResponse';

export const getUserMatchSummary = async () => {
  try {
    const result = await userMatch.getUserCommonMatches();
    return result;
  } catch (error) {
    return handleApiError(
      error,
      'We couldn’t retrieve your profile summary at the moment. Please try again later.',
    );
  }
};

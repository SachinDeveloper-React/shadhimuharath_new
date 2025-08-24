import { URLS } from '@services/networking/config';
import { createCancelableRequest } from '@services/networking/requestWithCancel';
import { handleApiError, handleApiResponse } from '@utils/handleApiResponse';

const { request, cancel } = createCancelableRequest();
export const userMatch = {
  getUserCommonMatches: async () => {
    try {
      const response = await request({
        url: URLS.MATCHING.COMMONMATCHING,
        method: 'get',
      });
      return handleApiResponse(
        response.data,
        200,
        'Common matches retrieved successfully.',
      );
    } catch (error: any) {
      return handleApiError(
        error,
        error?.response?.message ||
          error?.message ||
          'We couldn’t fetch common matches at the moment. Please try again shortly.',
      );
    }
  },
};

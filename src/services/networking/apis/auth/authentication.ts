import { URLS } from '@services/networking/config';
import { createCancelableRequest } from '@services/networking/requestWithCancel';
import { handleApiError, handleApiResponse } from '@utils/handleApiResponse';

const { request, cancel } = createCancelableRequest();
export const Authentication = {
  login: async (mobileNumber: string | number) => {
    try {
      const response = await request({
        url: URLS.AUTH.LOGIN,
        method: 'post',
        data: {
          mobileNumber: `+91${mobileNumber}`,
        },
      });

      return handleApiResponse(response.data, 200, 'Login request successful');
    } catch (error: any) {
      return handleApiError(
        error,
        error?.response?.message || error?.message || 'login faild',
      );
    }
  },

  verifyOtp: async (mobileNumber: string | number, otp: string | number) => {
    try {
      const response = await request({
        url: URLS.AUTH.VERIFYOTP,
        method: 'post',
        data: {
          mobileNumber: `+91${mobileNumber}`,
          otp,
        },
      });

      return handleApiResponse(response.data, 200, 'OTP verified successfully');
    } catch (error: any) {
      return handleApiError(
        error,
        error?.response?.message || error?.message || 'OTP verification failed',
      );
    }
  },

  resendOtp: async (mobileNumber: string | number) => {
    try {
      const response = await request({
        url: URLS.AUTH.RESENDOTP,
        method: 'post',
        data: {
          mobileNumber: `+91${mobileNumber}`,
        },
      });

      return handleApiResponse(response.data, 200, 'OTP resent successfully');
    } catch (error: any) {
      return handleApiError(
        error,
        error?.response?.message || error?.message || 'OTP resend failed',
      );
    }
  },
};

import { URLS } from '@services/networking/config';
import { createCancelableRequest } from '@services/networking/requestWithCancel';
import { handleApiError, handleApiResponse } from '@utils/handleApiResponse';

const { request, cancel } = createCancelableRequest();

export const UserVerification = {
  sendOtpForVerifyEmail: async (body: { email: string }) => {
    try {
      const response = await request({
        url: URLS.VERIFICATION.SENDOTPFORVERIFY,
        method: 'post',
        data: body,
      });
      return handleApiResponse(
        response.data,
        200,
        'OTP has been sent to your email successfully.',
      );
    } catch (error: any) {
      return handleApiError(
        error,
        error?.response?.message ||
          error?.message ||
          'We could not send the OTP to your email at the moment. Please try again shortly.',
      );
    }
  },
  reSendOtpForVerifyEmail: async (body: { email: string }) => {
    try {
      const response = await request({
        url: URLS.VERIFICATION.RESENDOTPFORVERIFY,
        method: 'post',
        data: body,
      });
      return handleApiResponse(
        response.data,
        200,
        'A new OTP has been sent to your email successfully.',
      );
    } catch (error: any) {
      return handleApiError(
        error,
        error?.response?.message ||
          error?.message ||
          'We could not resend the OTP to your email at the moment. Please try again shortly.',
      );
    }
  },

  verifyEmailByOtp: async (body: { email: string; otp: string | number }) => {
    try {
      const response = await request({
        url: URLS.VERIFICATION.VERIFYEMAILBYOTP,
        method: 'post',
        data: body,
      });
      return handleApiResponse(
        response.data,
        200,
        'Your email has been successfully verified.',
      );
    } catch (error: any) {
      return handleApiError(
        error,
        error?.response?.message ||
          error?.message ||
          'We could not verify your email with the provided OTP. Please try again.',
      );
    }
  },
};

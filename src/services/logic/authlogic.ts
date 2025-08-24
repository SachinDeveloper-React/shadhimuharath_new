import { Authentication } from '@services/networking';
import { ApiResponse, handleApiError } from '@utils/handleApiResponse';

export const loginWithOtp = async (
  mobileNumber: string,
): Promise<ApiResponse> => {
  try {
    const result = await Authentication.login(mobileNumber);
    return result;
  } catch (error) {
    return handleApiError(error, 'Login with OTP failed');
  }
};

export const loginWithOtpVerify = async (
  mobileNumber: string | number,
  otp: string | number,
): Promise<ApiResponse> => {
  try {
    const result = await Authentication.verifyOtp(mobileNumber, otp);
    return result;
  } catch (error) {
    return handleApiError(error, 'Login with OTP verification failed');
  }
};

export const resendOtp = async (mobileNumber: string): Promise<ApiResponse> => {
  try {
    return await Authentication.resendOtp(mobileNumber);
  } catch (error) {
    return handleApiError(error, 'Resending OTP failed');
  }
};

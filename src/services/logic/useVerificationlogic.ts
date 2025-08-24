import { UserVerification } from '@services/networking';
import { handleApiError } from '@utils/handleApiResponse';

const sendOtpForVerifyEmail = async (body: { email: string }) => {
  try {
    const result = await UserVerification.sendOtpForVerifyEmail(body);
    return result;
  } catch (error) {
    return handleApiError(
      error,
      'We could not send the OTP to your email at this time. Please try again shortly.',
    );
  }
};
const reSendOtpForVerifyEmail = async (body: { email: string }) => {
  try {
    const result = await UserVerification.reSendOtpForVerifyEmail(body);
    return result;
  } catch (error) {
    return handleApiError(
      error,
      'We could not resend the OTP to your email at this time. Please try again shortly.',
    );
  }
};
const verifyEmailByOtp = async (body: { email: string; otp: string }) => {
  try {
    const result = await UserVerification.verifyEmailByOtp(body);
    return result;
  } catch (error) {
    return handleApiError(
      error,
      'We could not verify your email at this time. Please try again shortly.',
    );
  }
};

export { sendOtpForVerifyEmail, reSendOtpForVerifyEmail, verifyEmailByOtp };

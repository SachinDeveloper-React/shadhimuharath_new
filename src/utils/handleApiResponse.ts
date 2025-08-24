export interface ApiResponse<T = any> {
  data: T;
  status: boolean;
  error: boolean;
  message: string;
  statusCode: number;
}

export const handleApiResponse = <T = any>(
  responseData: any,
  statusCode: number = 200,
  message: string = 'Request successful',
): ApiResponse<T> => ({
  data: responseData,
  status: true,
  error: false,
  message,
  statusCode,
});

export const handleApiError = (
  error: any,
  fallbackMessage = 'Something went wrong',
): ApiResponse => {
  let message = fallbackMessage;
  let statusCode = 500;

  console.log('error12', error, error.response.status);
  if (error?.response) {
    statusCode = error.response.status;
    message =
      error.response?.data?.message ||
      error.response?.statusText ||
      error?.message ||
      fallbackMessage;
  } else if (error?.message === 'canceled' || error?.name === 'AbortError') {
    message = 'Request was canceled';
    statusCode = 499; // Client closed request (unofficial)
  }

  return {
    data: {},
    status: false,
    error: true,
    message,
    statusCode,
  };
};

import { ApiClient } from './ApiClient';

export const createCancelableRequest = () => {
  const controller = new AbortController();

  const request = <T = any>(config: {
    url: string;
    method?: 'get' | 'post' | 'put' | 'delete';
    data?: any;
    params?: any;
    headers?: Record<string, string>;
  }) => {
    return ApiClient({
      ...config,
      signal: controller.signal,
    }) as Promise<{ data: T }>;
  };

  const cancel = () => {
    controller.abort();
  };

  return { request, cancel };
};

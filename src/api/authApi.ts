import axiosClient from './axiosClient';
import { ROUTES } from './routes';

export const getGoogleAuthUrl = async (): Promise<string> => {
  // Pass the current host as forward_host for OAuth redirect
  const forwardHost = window.location.origin;
  const response = await axiosClient.get(ROUTES.AUTH_GOOGLE_URL, {
    params: { forward_host: forwardHost },
  });
  return response.data.url || response.data;
};

export const handleGoogleCallback = async (code: string, state: string) => {
  const response = await axiosClient.get(ROUTES.AUTH_GOOGLE_CALLBACK, {
    params: { code, state },
  });
  return response.data; // { token, user }
};

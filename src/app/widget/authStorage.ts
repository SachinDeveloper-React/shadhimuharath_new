import * as Keychain from 'react-native-keychain';

const AUTH_KEY = 'auth-token';

export const saveToken = async (token: string) => {
  try {
    await Keychain.setGenericPassword(AUTH_KEY, token, {
      accessible: Keychain.ACCESSIBLE.WHEN_UNLOCKED,
    });
  } catch (err) {
    console.error('Failed to save token:', err);
  }
};

export const getToken = async (): Promise<string | null> => {
  try {
    const credentials = await Keychain.getGenericPassword();
    if (credentials && credentials.username === AUTH_KEY) {
      return credentials.password;
    }
    return null;
  } catch (err) {
    console.error('Failed to load token:', err);
    return null;
  }
};

export const deleteToken = async () => {
  try {
    await Keychain.resetGenericPassword();
  } catch (err) {
    console.error('Failed to delete token:', err);
  }
};

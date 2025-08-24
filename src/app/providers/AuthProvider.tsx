import { useAuthStore } from '@app/stores';
import React, { ReactNode, useEffect } from 'react';

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  // const { initializeAuth, isLoading } = useAuthStore();

  // useEffect(() => {
  //   initializeAuth();
  // }, [initializeAuth]);

  // if (isLoading) {
  //   // Return your loading component here
  //   return null;
  // }

  return <>{children}</>;
};

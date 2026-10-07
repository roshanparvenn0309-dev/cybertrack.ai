import React from 'react';
import { AppProvider } from '../../context/AppContext';
import { AuthProvider } from '../../context/AuthContext';

export const AppProviders: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <AppProvider>
      <AuthProvider>{children}</AuthProvider>
    </AppProvider>
  );
};

export default AppProviders;
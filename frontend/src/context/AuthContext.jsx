import React, { createContext, useContext, useState } from 'react';

/**
 * AuthContext — Demo in-memory authentication state provider
 * NOTE: This is a frontend demo layer only (no backend session persistence).
 * Resetting/refreshing the browser resets isLoggedIn state back to false as intended.
 */
export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userName, setUserName] = useState('');

  // Login handler setting user name and logged-in flag
  const login = (name) => {
    setIsLoggedIn(true);
    setUserName(name || 'Patient');
  };

  // Logout handler resetting auth state
  const logout = () => {
    setIsLoggedIn(false);
    setUserName('');
  };

  return (
    <AuthContext.Provider value={{ isLoggedIn, userName, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

// Custom hook to consume AuthContext cleanly across components
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

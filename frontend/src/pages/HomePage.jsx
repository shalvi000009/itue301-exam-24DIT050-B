import React from 'react';
import { useAuth } from '../context/AuthContext';
import LandingView from '../components/LandingView';
import LoggedInHome from '../components/LoggedInHome';

/**
 * HomePage Component — Conditional wrapper rendering LandingView or LoggedInHome
 * based on demo AuthContext state (isLoggedIn).
 */
const HomePage = () => {
  const { isLoggedIn } = useAuth();

  return isLoggedIn ? <LoggedInHome /> : <LandingView />;
};

export default HomePage;

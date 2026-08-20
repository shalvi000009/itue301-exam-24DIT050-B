import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import HomePage from './pages/HomePage';
import DoctorsPage from './pages/DoctorsPage';
import BookingPage from './pages/BookingPage';
import SignInPage from './pages/SignInPage';
import SignUpPage from './pages/SignUpPage';
import './App.css';

/**
 * App Component — Root component providing Router, ThemeContext, AuthProvider, Navbar, and Route configuration
 */
function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <Router>
          <div className="app-container">
            {/* Navbar rendered above Routes to persist across every page */}
            <Navbar />

            <main className="main-content">
              <Routes>
                {/* Route '/' renders HomePage which conditionally renders LandingView or LoggedInHome */}
                <Route path="/" element={<HomePage />} />
                <Route path="/doctors" element={<DoctorsPage />} />
                <Route path="/booking" element={<BookingPage />} />
                <Route path="/signin" element={<SignInPage />} />
                <Route path="/signup" element={<SignUpPage />} />
              </Routes>
            </main>

            <footer
              style={{
                borderTop: '1px solid var(--border-color)',
                padding: '1.5rem 0',
                textAlign: 'center',
                color: 'var(--text-muted)',
                fontSize: '0.88rem',
                backgroundColor: 'var(--bg-secondary)',
                marginTop: 'auto',
                transition: 'background-color 0.3s ease, border-color 0.3s ease',
              }}
            >
              <div style={{ maxWidth: '1120px', margin: '0 auto', padding: '0 1.5rem' }}>
                MedCare Plus Hospital System &copy; 2026. All Rights Reserved. ITUE301 Practical Exam Project.
              </div>
            </footer>
          </div>
        </Router>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;

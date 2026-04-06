import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { translateDOM } from './lib/dom-translator';
import HomePage from './pages/HomePage';
import MatchesPage from './pages/MatchesPage.tsx';
import { TourismPage } from './pages/TourismPage.tsx';
import LoginPage from './pages/LoginPage.tsx';
import SignupPage from './pages/SignupPage.tsx';
import ForgotPasswordPage from './pages/ForgotPasswordPage.tsx';
import { StorePage } from './pages/StorePage.tsx';
import { ChatWidget } from './components/assistant/ChatWidget.tsx';
import { ScrollToTop } from './components/layout/ScrollToTop';

function GlobalTranslator() {
  const location = useLocation();
  const { i18n } = useTranslation();

  useEffect(() => {
    if (i18n.language && i18n.language !== 'en') {
      
      const timer = setTimeout(() => {
        translateDOM(i18n.language).catch(console.error);
      }, 500);
      return () => clearTimeout(timer);
    }
  }, [location.pathname, i18n.language]);

  return null;
}

function App() {
  return (
    <BrowserRouter>
      <GlobalTranslator />
      <ScrollToTop />
      <div className="flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-grow pt-20">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/matches" element={<MatchesPage />} />
            <Route path="/tickets" element={<Navigate to="/matches" replace />} />
            <Route path="/tourism" element={<TourismPage />} />
            <Route path="/store" element={<StorePage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/signup" element={<SignupPage />} />
            <Route path="/forgot-password" element={<ForgotPasswordPage />} />
          </Routes>
        </main>
        <Footer />
        <ChatWidget />
      </div>
    </BrowserRouter>
  );
}

export default App;

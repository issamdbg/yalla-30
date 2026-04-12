import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { translateDOM } from './lib/dom-translator';
import { HelmetProvider } from 'react-helmet-async';
import HomePage from './pages/HomePage';
import MatchesPage from './pages/MatchesPage.tsx';
import { TourismPage } from './pages/TourismPage.tsx';
import LoginPage from './pages/LoginPage.tsx';
import SignupPage from './pages/SignupPage.tsx';
import ForgotPasswordPage from './pages/ForgotPasswordPage.tsx';
import { StorePage } from './pages/StorePage.tsx';
import { ProductDetailPage } from './pages/ProductDetailPage.tsx';
import { CheckoutPage } from './pages/CheckoutPage.tsx';
import { OrderConfirmationPage } from './pages/OrderConfirmationPage.tsx';
import { OrderTrackingPage } from './pages/OrderTrackingPage.tsx';
import { UserProfilePage } from './pages/UserProfilePage.tsx';
import { ChatWidget } from './components/assistant/ChatWidget.tsx';
import { ScrollToTop } from './components/layout/ScrollToTop';
import { CartProvider } from './context/CartContext';
import { WishlistProvider } from './context/WishlistContext';
import { OrderProvider } from './context/OrderContext';
import { ReviewProvider } from './context/ReviewContext';
import { AdminGuard } from './components/admin/AdminGuard';
import { AdminLayout } from './components/admin/AdminLayout';
import { AdminLoginPage } from './pages/admin/AdminLoginPage';
import { AdminDashboardPage } from './pages/admin/AdminDashboardPage';
import { AdminOrdersPage } from './pages/admin/AdminOrdersPage';
import { AdminProductsPage } from './pages/admin/AdminProductsPage';
import { AdminUsersPage } from './pages/admin/AdminUsersPage';
import { Outlet } from 'react-router-dom';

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

function PublicLayout() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow pt-20">
        <Outlet />
      </main>
      <Footer />
      <ChatWidget />
    </div>
  );
}

function App() {
  return (
    <HelmetProvider>
    <BrowserRouter>
      <CartProvider>
        <WishlistProvider>
          <OrderProvider>
            <ReviewProvider>
            <GlobalTranslator />
            <ScrollToTop />
            <Routes>
              <Route element={<PublicLayout />}>
                <Route path="/" element={<HomePage />} />
                <Route path="/matches" element={<MatchesPage />} />
                <Route path="/tickets" element={<Navigate to="/matches" replace />} />
                <Route path="/tourism" element={<TourismPage />} />
                <Route path="/store" element={<StorePage />} />
                <Route path="/store/product/:id" element={<ProductDetailPage />} />
                <Route path="/checkout" element={<CheckoutPage />} />
                <Route path="/order-confirmation/:id" element={<OrderConfirmationPage />} />
                <Route path="/orders/:id" element={<OrderTrackingPage />} />
                <Route path="/profile" element={<UserProfilePage />} />
                <Route path="/wishlist" element={<UserProfilePage />} />
                <Route path="/login" element={<LoginPage />} />
                <Route path="/signup" element={<SignupPage />} />
                <Route path="/forgot-password" element={<ForgotPasswordPage />} />
              </Route>

              <Route path="/admin/login" element={<AdminLoginPage />} />

              <Route path="/admin" element={<AdminGuard><AdminLayout /></AdminGuard>}>
                <Route index element={<AdminDashboardPage />} />
                <Route path="orders" element={<AdminOrdersPage />} />
                <Route path="products" element={<AdminProductsPage />} />
                <Route path="users" element={<AdminUsersPage />} />
              </Route>
            </Routes>
            </ReviewProvider>
          </OrderProvider>
        </WishlistProvider>
      </CartProvider>
    </BrowserRouter>
    </HelmetProvider>
  );
}

export default App;

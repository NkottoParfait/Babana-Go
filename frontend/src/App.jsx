import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import HomePage from './pages/HomePage';
import TripDetailsPage from './pages/TripDetailsPage';
import AuthPage from './pages/AuthPage';
import BookingsPage from './pages/BookingsPage';
import DriverSpacePage from './pages/DriverSpacePage';
import AdminDashboardPage from './pages/AdminDashboardPage';
import AdminLoginPage from './pages/AdminLoginPage';
import { useApp } from './context/AppContext';

function ProtectedAdminRoute({ children }) {
  const { user } = useApp();
  return user?.role === 'ADMIN' ? children : <Navigate to="/admin-login" replace />;
}

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <div className="min-h-screen flex flex-col bg-surface dark:bg-slate-dark text-on-surface dark:text-slate-100 transition-colors">
          <Navbar />
          <main className="flex-1 w-full pt-20">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/trajets/:id" element={<TripDetailsPage />} />
              <Route path="/auth" element={<AuthPage />} />
              <Route path="/reservations" element={<BookingsPage />} />
              <Route path="/conducteur" element={<DriverSpacePage />} />
              <Route path="/admin-login" element={<AdminLoginPage />} />
              <Route
                path="/admin"
                element={
                  <ProtectedAdminRoute>
                    <AdminDashboardPage />
                  </ProtectedAdminRoute>
                }
              />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </BrowserRouter>
    </AppProvider>
  );
}

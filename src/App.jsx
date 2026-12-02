import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { AppDataProvider } from './context/AppDataContext';

// Common Layout Shell Components
import Sidebar from './components/common/Sidebar';
import TopNavbar from './components/common/TopNavbar';
import MobileNav from './components/common/MobileNav';
import Footer from './components/Footer/Footer';

// Auth Protection Guard
import ProtectedRoute from './components/auth/ProtectedRoute';

// Public & Auth Pages
import LandingPage from './pages/public/LandingPage';
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';
import ForgotPassword from './pages/auth/ForgotPassword';

// Investor Pages
import InvestorDashboard from './pages/investor/InvestorDashboard';
import InvestorExplore from './pages/investor/InvestorExplore';
import InvestorWatchlist from './pages/investor/InvestorWatchlist';
import InvestorDeals from './pages/investor/InvestorDeals';
import StartupComparison from './pages/investor/StartupComparison';

// Founder Pages
import FounderDashboard from './pages/founder/FounderDashboard';
import FounderStartup from './pages/founder/FounderStartup';
import CreateStartup from './pages/founder/CreateStartup';
import FounderInvestors from './pages/founder/FounderInvestors';

// Shared Pages
import StartupDetails from './pages/shared/StartupDetails';
import MessagesPage from './pages/shared/MessagesPage';
import MeetingsPage from './pages/shared/MeetingsPage';
import NotificationsPage from './pages/shared/NotificationsPage';
import ProfilePage from './pages/shared/ProfilePage';
import AccessDenied from './pages/shared/AccessDenied';
import NotFound from './pages/NotFound';

// Helper component to scroll to top of window on page navigation
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

// Smart dashboard redirect based on role
function DashboardRedirect() {
  const { currentUser } = useAuth();
  if (currentUser?.role === 'FOUNDER') {
    return <Navigate to="/founder/dashboard" replace />;
  }
  return <Navigate to="/investor/dashboard" replace />;
}

// Inner Layout Shell containing Sidebar, TopNavbar, Main Content Area
function AppShell() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const { currentUser } = useAuth();

  return (
    <div className="min-h-screen bg-[#090d16] flex flex-col font-sans antialiased text-slate-100 selection:bg-emerald-500 selection:text-slate-950">
      
      <div className="flex flex-1">
        {/* Desktop & Mobile Sidebar (Only shown when logged in) */}
        {currentUser && (
          <Sidebar
            collapsed={sidebarCollapsed}
            setCollapsed={setSidebarCollapsed}
            mobileOpen={mobileNavOpen}
            onCloseMobile={() => setMobileNavOpen(false)}
          />
        )}

        <div className="flex-1 flex flex-col min-w-0">
          <TopNavbar onToggleMobileNav={() => setMobileNavOpen((prev) => !prev)} />

          <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-20 md:pb-12">
            <Routes>
              {/* Public Routes */}
              <Route path="/" element={<LandingPage />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/forgot-password" element={<ForgotPassword />} />

              {/* Dynamic Dashboard Redirect */}
              <Route
                path="/dashboard"
                element={
                  <ProtectedRoute>
                    <DashboardRedirect />
                  </ProtectedRoute>
                }
              />

              {/* Investor Role Protected Routes */}
              <Route
                path="/investor/dashboard"
                element={
                  <ProtectedRoute allowedRole="INVESTOR">
                    <InvestorDashboard />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/investor/explore"
                element={
                  <ProtectedRoute allowedRole="INVESTOR">
                    <InvestorExplore />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/investor/watchlist"
                element={
                  <ProtectedRoute allowedRole="INVESTOR">
                    <InvestorWatchlist />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/investor/compare"
                element={
                  <ProtectedRoute allowedRole="INVESTOR">
                    <StartupComparison />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/investor/deals"
                element={
                  <ProtectedRoute allowedRole="INVESTOR">
                    <InvestorDeals />
                  </ProtectedRoute>
                }
              />

              {/* Founder Role Protected Routes */}
              <Route
                path="/founder/dashboard"
                element={
                  <ProtectedRoute allowedRole="FOUNDER">
                    <FounderDashboard />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/founder/startup"
                element={
                  <ProtectedRoute allowedRole="FOUNDER">
                    <FounderStartup />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/founder/startup/new"
                element={
                  <ProtectedRoute allowedRole="FOUNDER">
                    <CreateStartup />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/founder/investors"
                element={
                  <ProtectedRoute allowedRole="FOUNDER">
                    <FounderInvestors />
                  </ProtectedRoute>
                }
              />

              {/* Shared Authenticated Routes */}
              <Route
                path="/startup/:id"
                element={
                  <ProtectedRoute>
                    <StartupDetails />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/messages"
                element={
                  <ProtectedRoute>
                    <MessagesPage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/meetings"
                element={
                  <ProtectedRoute>
                    <MeetingsPage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/notifications"
                element={
                  <ProtectedRoute>
                    <NotificationsPage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/profile"
                element={
                  <ProtectedRoute>
                    <ProfilePage />
                  </ProtectedRoute>
                }
              />

              {/* Permission & Error Fallback Routes */}
              <Route path="/access-denied" element={<AccessDenied />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </main>

          <Footer />
        </div>
      </div>

      {/* Mobile Bottom Navigation */}
      {currentUser && <MobileNav />}

    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppDataProvider>
          <ScrollToTop />
          <AppShell />
        </AppDataProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}

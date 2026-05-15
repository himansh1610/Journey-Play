import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from '@/components/ui/toaster';
import { TooltipProvider } from '@/components/ui/tooltip';
import { ProtectedRoute } from '@/components/layout/ProtectedRoute';
import { OperatorLayout } from '@/components/layout/OperatorLayout';
import { BusinessLayout } from '@/components/layout/BusinessLayout';
import { AdminLayout } from '@/components/layout/AdminLayout';
import { TravelerLayout } from '@/components/layout/TravelerLayout';

// Public Pages
import Home from './pages/public/Home';
import Pricing from './pages/public/Pricing';
import Demo from './pages/public/Demo';

// Auth Pages
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';
import Onboarding from './pages/auth/Onboarding';

// Operator Pages
import OperatorDashboard from './pages/operator/Dashboard';
import OperatorRoutes from './pages/operator/Routes';
import OperatorJourneys from './pages/operator/Journeys';
import OperatorTickets from './pages/operator/Tickets';
import OperatorAnalytics from './pages/operator/Analytics';
import OperatorPartners from './pages/operator/Partners';
import OperatorSettings from './pages/operator/Settings';

// Business Pages
import BusinessDashboard from './pages/business/Dashboard';
import BusinessAds from './pages/business/Ads';
import BusinessProfile from './pages/business/Profile';
import BusinessAnalytics from './pages/business/Analytics';

// Traveler Pages
import Activate from './pages/traveler/Activate';
import TravelerHome from './pages/traveler/Home';
import TravelerContent from './pages/traveler/Content';
import TravelerNearby from './pages/traveler/Nearby';
import TravelerOffers from './pages/traveler/Offers';
import TravelerUpgrade from './pages/traveler/Upgrade';
import Player from './pages/traveler/Player';

// Admin Pages
import AdminDashboard from './pages/admin/Dashboard';
import AdminOperators from './pages/admin/Operators';
import AdminContent from './pages/admin/Content';
import AdminBusinesses from './pages/admin/Businesses';
import AdminAnalytics from './pages/admin/Analytics';
import AdminPlans from './pages/admin/Plans';
import AdminSettings from './pages/admin/Settings';

const queryClient = new QueryClient();

function AppRouter() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/pricing" element={<Pricing />} />
      <Route path="/demo" element={<Demo />} />
      
      {/* Auth */}
      <Route path="/auth/login" element={<Login />} />
      <Route path="/auth/register" element={<Register />} />
      <Route path="/auth/onboarding" element={<Onboarding />} />

      {/* Operator Portal */}
      <Route element={<ProtectedRoute allowedRoles={['operator_admin', 'operator_staff', 'super_admin']} />}>
        <Route element={<OperatorLayout />}>
          <Route path="/operator/dashboard" element={<OperatorDashboard />} />
          <Route path="/operator/routes" element={<OperatorRoutes />} />
          <Route path="/operator/journeys" element={<OperatorJourneys />} />
          <Route path="/operator/tickets" element={<OperatorTickets />} />
          <Route path="/operator/analytics" element={<OperatorAnalytics />} />
          <Route path="/operator/partners" element={<OperatorPartners />} />
          <Route path="/operator/settings" element={<OperatorSettings />} />
        </Route>
      </Route>

      {/* Business Portal */}
      <Route element={<ProtectedRoute allowedRoles={['business_owner', 'super_admin']} />}>
        <Route element={<BusinessLayout />}>
          <Route path="/business/dashboard" element={<BusinessDashboard />} />
          <Route path="/business/ads" element={<BusinessAds />} />
          <Route path="/business/profile" element={<BusinessProfile />} />
          <Route path="/business/analytics" element={<BusinessAnalytics />} />
        </Route>
      </Route>

      {/* Admin Portal */}
      <Route element={<ProtectedRoute allowedRoles={['super_admin']} />}>
        <Route element={<AdminLayout />}>
          <Route path="/admin/dashboard" element={<AdminDashboard />} />
          <Route path="/admin/operators" element={<AdminOperators />} />
          <Route path="/admin/content" element={<AdminContent />} />
          <Route path="/admin/businesses" element={<AdminBusinesses />} />
          <Route path="/admin/analytics" element={<AdminAnalytics />} />
          <Route path="/admin/plans" element={<AdminPlans />} />
          <Route path="/admin/settings" element={<AdminSettings />} />
        </Route>
      </Route>

      {/* Traveler Portal */}
      {/* Intentionally omitting ProtectedRoute for Demo purposes so user can scan and enter without login */}
      <Route element={<TravelerLayout />}>
        <Route path="/journey/activate" element={<Activate />} />
        <Route path="/journey/home" element={<TravelerHome />} />
        <Route path="/journey/content" element={<TravelerContent />} />
        <Route path="/journey/player" element={<Player />} />
        <Route path="/journey/nearby" element={<TravelerNearby />} />
        <Route path="/journey/offers" element={<TravelerOffers />} />
        <Route path="/journey/upgrade" element={<TravelerUpgrade />} />
      </Route>

      <Route path="*" element={<div className="p-8 text-center text-2xl font-serif">404 - Not Found</div>} />
    </Routes>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <BrowserRouter basename={import.meta.env.BASE_URL.replace(/\/$/, '')}>
          <AppRouter />
        </BrowserRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;

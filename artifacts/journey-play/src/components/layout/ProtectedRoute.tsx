import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useAuthStore } from '@/lib/store';

interface ProtectedRouteProps {
  allowedRoles?: ('operator_admin' | 'business_owner' | 'traveler' | 'super_admin')[];
}

export function ProtectedRoute({ allowedRoles }: ProtectedRouteProps) {
  const { role } = useAuthStore();

  if (!role) {
    return <Navigate to="/auth/login" replace />;
  }

  if (allowedRoles && !allowedRoles.includes(role)) {
    // Redirect based on role if unauthorized
    if (role === 'operator_admin') return <Navigate to="/operator/dashboard" replace />;
    if (role === 'business_owner') return <Navigate to="/business/dashboard" replace />;
    if (role === 'traveler') return <Navigate to="/journey/home" replace />;
    if (role === 'super_admin') return <Navigate to="/admin/dashboard" replace />;
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
}

import { create } from 'zustand';

type Role = 'operator_admin' | 'business_owner' | 'traveler' | 'super_admin' | null;

interface AuthState {
  role: Role;
  user: any | null;
  token: string | null;
  login: (role: Role, user: any, token: string) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  role: 'operator_admin', // Default mock user
  user: { id: 'mock-user-1', name: 'Demo Operator', role: 'operator_admin' },
  token: 'mock-token-xyz',
  login: (role, user, token) => set({ role, user, token }),
  logout: () => set({ role: null, user: null, token: null }),
}));

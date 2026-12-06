import { create } from 'zustand';
import {
  apiClient,
  getStoredToken,
  setStoredToken,
  type ApiHealthResponse,
  type ApiUser,
} from '../utils/apiClient';

interface AuthStoreState {
  user: ApiUser | null;
  apiStatus: 'checking' | 'connected' | 'offline';
  apiHealth: ApiHealthResponse | null;
  authError: string | null;
  showAuthModal: boolean;
  isLoading: boolean;

  setShowAuthModal: (open: boolean) => void;
  clearError: () => void;
  initializeSession: () => Promise<void>;
  login: (email: string, password: string) => Promise<boolean>;
  register: (
    name: string,
    email: string,
    password: string,
    role: ApiUser['role']
  ) => Promise<boolean>;
  logout: () => void;
}

export const useAuthStore = create<AuthStoreState>((set) => ({
  user: null,
  apiStatus: 'checking',
  apiHealth: null,
  authError: null,
  showAuthModal: false,
  isLoading: false,

  setShowAuthModal: (open) => set({ showAuthModal: open, authError: null }),
  clearError: () => set({ authError: null }),

  initializeSession: async () => {
    set({ apiStatus: 'checking' });
    try {
      const health = await apiClient.health();
      set({ apiStatus: 'connected', apiHealth: health });

      const token = getStoredToken();
      if (token) {
        try {
          const { user } = await apiClient.me();
          set({ user });
        } catch {
          setStoredToken(null);
          set({ user: null });
        }
      }
    } catch {
      set({ apiStatus: 'offline', apiHealth: null });
    }
  },

  login: async (email, password) => {
    set({ isLoading: true, authError: null });
    try {
      const { token, user } = await apiClient.login(email, password);
      setStoredToken(token);
      set({ user, isLoading: false, showAuthModal: false, apiStatus: 'connected' });
      return true;
    } catch (err) {
      set({
        isLoading: false,
        authError: err instanceof Error ? err.message : 'Sign-in failed.',
      });
      return false;
    }
  },

  register: async (name, email, password, role) => {
    set({ isLoading: true, authError: null });
    try {
      const { token, user } = await apiClient.register(name, email, password, role);
      setStoredToken(token);
      set({ user, isLoading: false, showAuthModal: false, apiStatus: 'connected' });
      return true;
    } catch (err) {
      set({
        isLoading: false,
        authError: err instanceof Error ? err.message : 'Registration failed.',
      });
      return false;
    }
  },

  logout: () => {
    setStoredToken(null);
    set({ user: null });
  },
}));

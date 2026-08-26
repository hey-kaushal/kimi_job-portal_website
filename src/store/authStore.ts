import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { User, Application, SavedJob } from '@/types';

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  applications: Application[];
  savedJobs: SavedJob[];
  login: (email: string, password: string) => boolean;
  register: (name: string, email: string, password: string) => boolean;
  logout: () => void;
  applyToJob: (jobId: string, jobTitle: string, company: string, coverLetter?: string) => void;
  saveJob: (jobId: string) => void;
  unsaveJob: (jobId: string) => void;
  isJobSaved: (jobId: string) => boolean;
  hasApplied: (jobId: string) => boolean;
  updateProfile: (updates: Partial<User>) => void;
}

const generateId = () => Math.random().toString(36).substring(2, 9);

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      isAuthenticated: false,
      applications: [],
      savedJobs: [],

      login: (email: string, _password: string) => {
        // Demo login - accept any email/password
        const user: User = {
          id: generateId(),
          name: email.split('@')[0].replace(/[._]/g, ' ').replace(/\b\w/g, l => l.toUpperCase()),
          email,
          avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${email}`,
          title: 'Product Designer',
          location: 'San Francisco, CA',
          bio: 'Passionate about creating meaningful user experiences.',
        };
        set({ user, isAuthenticated: true });
        return true;
      },

      register: (name: string, email: string, _password: string) => {
        const user: User = {
          id: generateId(),
          name,
          email,
          avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${email}`,
        };
        set({ user, isAuthenticated: true });
        return true;
      },

      logout: () => {
        set({ user: null, isAuthenticated: false, applications: [], savedJobs: [] });
      },

      applyToJob: (jobId: string, jobTitle: string, company: string, coverLetter?: string) => {
        const application: Application = {
          id: generateId(),
          jobId,
          jobTitle,
          company,
          status: 'applied',
          appliedAt: new Date().toISOString().split('T')[0],
          coverLetter,
        };
        set((state) => ({
          applications: [...state.applications, application],
        }));
      },

      saveJob: (jobId: string) => {
        const savedJob: SavedJob = {
          jobId,
          savedAt: new Date().toISOString().split('T')[0],
        };
        set((state) => ({
          savedJobs: [...state.savedJobs, savedJob],
        }));
      },

      unsaveJob: (jobId: string) => {
        set((state) => ({
          savedJobs: state.savedJobs.filter((sj) => sj.jobId !== jobId),
        }));
      },

      isJobSaved: (jobId: string) => {
        return get().savedJobs.some((sj) => sj.jobId === jobId);
      },

      hasApplied: (jobId: string) => {
        return get().applications.some((app) => app.jobId === jobId);
      },

      updateProfile: (updates: Partial<User>) => {
        set((state) => ({
          user: state.user ? { ...state.user, ...updates } : null,
        }));
      },
    }),
    {
      name: 'recruitpro-auth',
    }
  )
);

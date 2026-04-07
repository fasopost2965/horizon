"use client";

import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type UserRole = "eleve" | "parent" | "pro";

interface UserProfile {
  name: string;
  role: UserRole;
  email: string;
  avatar?: string;
  organization?: string; // For pro (school) or family name
}

interface UserState {
  user: UserProfile | null;
  isLoggedIn: boolean;
  login: (profile: UserProfile) => void;
  logout: () => void;
}

export const useUserStore = create<UserState>()(
  persist(
    (set) => ({
      user: null,
      isLoggedIn: false,
      login: (profile) => set({ user: profile, isLoggedIn: true }),
      logout: () => set({ user: null, isLoggedIn: false }),
    }),
    {
      name: 'horizon-auth-storage',
    }
  )
);

// Helper for test accounts
export const TEST_ACCOUNTS = {
  eleve: {
    name: "Achraf",
    role: "eleve" as UserRole,
    email: "achraf@student.horizon.fr",
  },
  parent: {
    name: "Mme Martin",
    role: "parent" as UserRole,
    email: "martin@parent.horizon.fr",
  },
  pro: {
    name: "Dr. Lucas",
    role: "pro" as UserRole,
    email: "lucas@career-advisor.fr",
    organization: "Lycée Horizon Sud",
  }
};

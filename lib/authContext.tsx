import React, { createContext, useContext, useMemo, useState, ReactNode } from 'react';

type Role = 'rider' | 'driver';
export type SessionUser = {
  id: string;
  name: string;
  email: string;
  phone?: string;
  role?: Role;
  walletBalance?: number;
  totalRidesAsRider?: number;
  totalRidesAsDriver?: number;
  riderRating?: number;
  driverVerified?: boolean;
};

type SignUpPayload = {
  name: string;
  email: string;
  phone?: string;
  role?: Role;
};

type SessionContextValue = {
  user: SessionUser | null;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  signUp: (payload: SignUpPayload) => Promise<void>;
  logout: () => void;
};

const demoUser: SessionUser = {
  id: 'demo-user',
  name: 'Demo Rider',
  email: 'demo@rideshare.com',
  phone: '+91 98765 43210',
  role: 'rider',
  walletBalance: 1520,
  totalRidesAsRider: 18,
  totalRidesAsDriver: 6,
  riderRating: 4.7,
  driverVerified: false,
};

const SessionContext = createContext<SessionContextValue>({
  user: demoUser,
  isLoading: false,
  login: async () => {},
  signUp: async () => {},
  logout: () => {},
});

export const SessionProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<SessionUser | null>(demoUser);

  const login = async (email: string) => {
    setUser({ ...demoUser, email, name: 'Demo User' });
  };

  const signUp = async ({ name, email, phone, role }: SignUpPayload) => {
    setUser({
      ...demoUser,
      id: 'new-user',
      name: name || 'New User',
      email,
      phone,
      role: role ?? 'rider',
    });
  };

  const logout = () => setUser(null);

  const value = useMemo(
    () => ({ user, isLoading: false, login, signUp, logout }),
    [user]
  );

  return <SessionContext.Provider value={value}>{children}</SessionContext.Provider>;
};

export const useSession = () => useContext(SessionContext);

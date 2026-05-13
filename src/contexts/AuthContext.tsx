import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { supabase } from '@/lib/supabase';

export type UserRole = 'talent' | 'perusahaan';

export interface AuthUser {
  id: string;
  email: string;
  fullName: string;
  role: UserRole;
}

interface AuthContextValue {
  user: AuthUser | null;
  loading: boolean;
  signUp: (data: { email: string; password: string; fullName: string; role: UserRole }) => Promise<{ ok: boolean; error?: string }>;
  signIn: (data: { email: string; password: string }) => Promise<{ ok: boolean; error?: string }>;
  signOut: () => void;
  authModalOpen: 'signin' | 'signup' | null;
  openAuthModal: (mode: 'signin' | 'signup') => void;
  closeAuthModal: () => void;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

const STORAGE_KEY = 'hireloop_session';

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [loading, setLoading] = useState(false);
  const [authModalOpen, setAuthModalOpen] = useState<'signin' | 'signup' | null>(null);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed?.user) setUser(parsed.user);
      }
    } catch {}
  }, []);

  const persist = (u: AuthUser | null, token?: string) => {
    if (u) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ user: u, token }));
    } else {
      localStorage.removeItem(STORAGE_KEY);
    }
  };

  const signUp: AuthContextValue['signUp'] = async ({ email, password, fullName, role }) => {
    setLoading(true);
    try {
      const { data, error } = await supabase.functions.invoke('hireloop-auth', {
        body: { action: 'signup', email, password, fullName, role },
      });
      if (error) return { ok: false, error: error.message || 'Pendaftaran gagal' };
      if (data?.error) return { ok: false, error: data.error };
      if (data?.user) {
        setUser(data.user);
        persist(data.user, data.token);
        return { ok: true };
      }
      return { ok: false, error: 'Respon tidak valid' };
    } catch (e: any) {
      return { ok: false, error: e?.message || 'Terjadi kesalahan' };
    } finally {
      setLoading(false);
    }
  };

  const signIn: AuthContextValue['signIn'] = async ({ email, password }) => {
    setLoading(true);
    try {
      const { data, error } = await supabase.functions.invoke('hireloop-auth', {
        body: { action: 'signin', email, password },
      });
      if (error) return { ok: false, error: error.message || 'Login gagal' };
      if (data?.error) return { ok: false, error: data.error };
      if (data?.user) {
        setUser(data.user);
        persist(data.user, data.token);
        return { ok: true };
      }
      return { ok: false, error: 'Respon tidak valid' };
    } catch (e: any) {
      return { ok: false, error: e?.message || 'Terjadi kesalahan' };
    } finally {
      setLoading(false);
    }
  };

  const signOut = () => {
    setUser(null);
    persist(null);
  };

  const openAuthModal = (mode: 'signin' | 'signup') => setAuthModalOpen(mode);
  const closeAuthModal = () => setAuthModalOpen(null);

  return (
    <AuthContext.Provider value={{ user, loading, signUp, signIn, signOut, authModalOpen, openAuthModal, closeAuthModal }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextValue => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
};

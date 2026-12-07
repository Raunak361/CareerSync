import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import type { Session, User } from '@supabase/supabase-js';
import supabase, { supabaseConfigured } from '../services/supabase';

interface AuthResult {
  error: string | null;
  needsEmailConfirmation?: boolean;
}

interface AuthContextValue {
  ready: boolean;
  authenticated: boolean;
  configured: boolean;
  userName: string;
  userEmail: string;
  login: (email: string, password: string) => Promise<AuthResult>;
  register: (name: string, email: string, password: string) => Promise<AuthResult>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

function getDisplayName(user: User | null): string {
  if (!user) return '';
  const metadataName = user.user_metadata?.full_name || user.user_metadata?.name;
  return typeof metadataName === 'string' && metadataName.trim()
    ? metadataName.trim()
    : user.email || '';
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [ready, setReady] = useState(false);
  const [session, setSession] = useState<Session | null>(null);

  useEffect(() => {
    if (!supabase) {
      setReady(true);
      return;
    }

    let active = true;
    supabase.auth.getSession().then(({ data, error }) => {
      if (!active) return;
      if (error) console.error('Could not restore Supabase session:', error.message);
      setSession(data.session);
      setReady(true);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      setSession(nextSession);
      setReady(true);
    });

    return () => {
      active = false;
      subscription.unsubscribe();
    };
  }, []);

  const value = useMemo<AuthContextValue>(() => ({
    ready,
    authenticated: Boolean(session?.user),
    configured: supabaseConfigured,
    userName: getDisplayName(session?.user ?? null),
    userEmail: session?.user?.email ?? '',
    login: async (email, password) => {
      if (!supabase) return { error: 'Supabase is not configured. Add the frontend environment variables.' };
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      return { error: error?.message ?? null };
    },
    register: async (name, email, password) => {
      if (!supabase) return { error: 'Supabase is not configured. Add the frontend environment variables.' };
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: { full_name: name },
          emailRedirectTo: `${window.location.origin}/login`,
        },
      });
      return {
        error: error?.message ?? null,
        needsEmailConfirmation: !error && !data.session,
      };
    },
    logout: async () => {
      if (!supabase) return;
      const { error } = await supabase.auth.signOut();
      if (error) console.error('Supabase sign-out failed:', error.message);
    },
  }), [ready, session]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used inside AuthProvider');
  return context;
}

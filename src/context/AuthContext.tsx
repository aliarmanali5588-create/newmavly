import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import type { Session, User } from '@supabase/supabase-js';
import { isSupabaseConfigured, supabase } from '../lib/supabaseClient';
import {
  buildOAuthCallbackUrl,
  describeOAuthError,
  DEFAULT_AUTH_DESTINATION,
  getAuthOrigin,
  getEnabledOAuthProviders,
  rememberOAuthDestination,
} from '../lib/authOAuth';

export type OAuthProviderOption = 'google' | 'github';

interface AuthContextValue {
  user: User | null;
  session: Session | null;
  accessToken: string | null;
  isLoading: boolean;
  isSupabaseConfigured: boolean;
  signInWithOAuth: (
    provider: OAuthProviderOption,
    options?: { next?: string }
  ) => Promise<{ error: string | null }>;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [session, setSession] = useState<Session | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(isSupabaseConfigured);

  useEffect(() => {
    if (!supabase) {
      setIsLoading(false);
      return;
    }

    let isMounted = true;

    supabase.auth
      .getSession()
      .then(({ data }) => {
        if (!isMounted) return;
        setSession(data.session ?? null);
        setIsLoading(false);
      })
      .catch(() => {
        if (!isMounted) return;
        setSession(null);
        setIsLoading(false);
      });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      if (!isMounted) return;
      setSession(nextSession ?? null);
      setIsLoading(false);
    });

    return () => {
      isMounted = false;
      subscription.unsubscribe();
    };
  }, []);

  const signInWithOAuth = useCallback(
    async (
      provider: OAuthProviderOption,
      options: { next?: string } = {}
    ): Promise<{ error: string | null }> => {
      if (!supabase) {
        return {
          error:
            'Supabase authentication is not configured yet. Set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY.',
        };
      }

      if (typeof window === 'undefined') {
        return { error: 'OAuth sign-in is only available in the browser.' };
      }

      const destination = options.next ?? DEFAULT_AUTH_DESTINATION;
      const redirectTo = buildOAuthCallbackUrl(destination, getAuthOrigin());

      // Fail fast (with friendly copy) when the Supabase project has not
      // enabled this provider, instead of landing on a raw JSON error page.
      const providers = await getEnabledOAuthProviders();
      if (providers && providers[provider] === false) {
        return { error: describeOAuthError('provider is not enabled') };
      }

      rememberOAuthDestination(destination);

      const { error } = await supabase.auth.signInWithOAuth({
        provider,
        options: {
          redirectTo,
        },
      });

      if (error) {
        return {
          error: describeOAuthError(error.code, error.message),
        };
      }

      return { error: null };
    },
    []
  );

  const signOut = useCallback(async () => {
    if (!supabase) return;
    try {
      const { error } = await supabase.auth.signOut();
      if (error) {
        // Offline or already-revoked sessions still have to clear this device,
        // otherwise the next refresh would silently sign the user back in.
        await supabase.auth.signOut({ scope: 'local' });
      }
    } catch {
      try {
        await supabase.auth.signOut({ scope: 'local' });
      } catch {
        // Ignore: local state is still cleared below.
      }
    } finally {
      setSession(null);
    }
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({
      user: session?.user ?? null,
      session,
      accessToken: session?.access_token ?? null,
      isLoading,
      isSupabaseConfigured,
      signInWithOAuth,
      signOut,
    }),
    [session, isLoading, signInWithOAuth, signOut]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used inside AuthProvider');
  }
  return ctx;
}

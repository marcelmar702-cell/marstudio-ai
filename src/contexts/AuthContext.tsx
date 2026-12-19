
import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode
} from "react";

import type { Session, User } from "@supabase/supabase-js";
import { supabase, isSupabaseConfigured } from "@/integrations/supabase/client";

interface AuthContextType {
  user: User | null;
  session: Session | null;
  loading: boolean;
  signUp: (
    email: string,
    password: string,
    fullName: string
  ) => Promise<string | null>;
  signIn: (
    email: string,
    password: string
  ) => Promise<string | null>;
  signOut: () => Promise<string | null>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isSupabaseConfigured) {
      setLoading(false);
      return;
    }

    let mounted = true;

    const {
      data: { subscription }
    } = supabase.auth.onAuthStateChange((_event, newSession) => {
      if (mounted) {
        setSession(newSession);
      }
    });

    supabase.auth.getSession().then(({ data, error }) => {
      if (!mounted) return;

      if (error) {
        console.error("Erreur de récupération de session:", error.message);
      }

      setSession(data.session);
      setLoading(false);
    });

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, []);

  async function signUp(
    email: string,
    password: string,
    fullName: string
  ): Promise<string | null> {
    if (!isSupabaseConfigured) {
      return "Supabase n'est pas encore configuré.";
    }

    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          full_name: fullName
        }
      }
    });

    return error?.message ?? null;
  }

  async function signIn(
    email: string,
    password: string
  ): Promise<string | null> {
    if (!isSupabaseConfigured) {
      return "Supabase n'est pas encore configuré.";
    }

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password
    });

    return error?.message ?? null;
  }

  async function signOut(): Promise<string | null> {
    if (!isSupabaseConfigured) {
      return "Supabase n'est pas encore configuré.";
    }

    const { error } = await supabase.auth.signOut();

    return error?.message ?? null;
  }

  return (
    <AuthContext.Provider
      value={{
        user: session?.user ?? null,
        session,
        loading,
        signUp,
        signIn,
        signOut
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth doit être utilisé dans un AuthProvider.");
  }

  return context;
}

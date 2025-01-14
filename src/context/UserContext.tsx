"use client";
import { createClient } from "@/app/lib/supabase/client";
import { createContext, useContext, useEffect, useState } from "react";
import { User } from "@supabase/supabase-js";

interface UserContextType {
  user: User | undefined;
}
const UserContext = createContext<UserContextType | undefined>(undefined);

export const UserProvider = ({ children }: any) => {
  const [user, setUser] = useState(undefined);
  const supabase = createClient();
  useEffect(() => {
    const { data: listener } = supabase.auth.onAuthStateChange(
      (_, session: any) => {
        setUser(session?.user || null);
      }
    );

    // Check initial session
    supabase.auth.getSession().then(({ data: { session } }: any) => {
      setUser(session?.user || null);
    });

    return () => listener.subscription.unsubscribe();
  }, []);

  return <UserContext.Provider value={user}>{children}</UserContext.Provider>;
};

export const useUser = () => useContext(UserContext);

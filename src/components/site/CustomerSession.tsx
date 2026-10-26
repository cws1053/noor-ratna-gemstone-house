import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import type { User } from "@supabase/supabase-js";
import { useRouter } from "@tanstack/react-router";
import { supabase } from "@/integrations/supabase/client";

const SessionContext = createContext<{ user: User | null; loading: boolean }>({ user: null, loading: true });
export function CustomerSession({ children }: { children: ReactNode }) {
  const router = useRouter();
  const [state, setState] = useState<{ user: User | null; loading: boolean }>({ user: null, loading: true });
  useEffect(() => {
    let active = true;
    let revision = 0;
    const hydrate = async () => {
      const current = ++revision;
      const { data, error } = await supabase.auth.getUser();
      if (active && current === revision) setState({ user: error ? null : data.user, loading: false });
    };
    const { data: { subscription } } = supabase.auth.onAuthStateChange((event) => {
      if (event !== "SIGNED_IN" && event !== "SIGNED_OUT" && event !== "USER_UPDATED") return;
      if (event === "SIGNED_OUT") { revision++; setState({ user: null, loading: false }); }
      else void hydrate();
      void router.invalidate();
      if (event !== "SIGNED_OUT") void router.options.context.queryClient.invalidateQueries();
    });
    void hydrate();
    return () => { active = false; subscription.unsubscribe(); };
  }, [router]);
  return <SessionContext.Provider value={state}>{children}</SessionContext.Provider>;
}
export const useCustomerSession = () => useContext(SessionContext);
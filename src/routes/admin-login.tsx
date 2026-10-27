import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useState } from "react";
import { Lock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SiteLayout } from "@/components/site/SiteLayout";
import { supabase } from "@/integrations/supabase/client";
import { adminPasscodeLogin } from "@/lib/admin-login.functions";
import { siteMeta } from "@/lib/site-meta";

export const Route = createFileRoute("/admin-login")({ staticData: { sitemap: false }, head: () => siteMeta("Admin Login", "Private Noor Ratna administration login."), component: AdminLogin });

function AdminLogin() {
  const login = useServerFn(adminPasscodeLogin); const navigate = useNavigate();
  const [error, setError] = useState(""); const [busy, setBusy] = useState(false);
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setBusy(true); setError("");
    try {
      const res = await login({ data: { passcode: String(new FormData(e.currentTarget).get("passcode") ?? "") } });
      if (!res.ok) { setError(res.error); return; }
      const s = await supabase.auth.setSession({ access_token: res.access_token, refresh_token: res.refresh_token });
      if (s.error) { setError("Sign-in failed. Please try again."); return; }
      await navigate({ to: "/admin", replace: true });
    } finally { setBusy(false); }
  }
  return <SiteLayout><section className="max-w-sm mx-auto px-5 py-20"><p className="eyebrow">Noor Ratna by Parina Agravval</p><h1 className="text-3xl text-primary mt-3">Admin Login</h1><form onSubmit={submit} className="mt-8 space-y-4"><label className="block text-sm">Password<input name="passcode" type="password" required autoFocus autoComplete="current-password" className="form-field"/></label>{error && <p role="alert" className="text-sm text-destructive">{error}</p>}<Button disabled={busy} className="w-full"><Lock/>{busy ? "Opening…" : "Enter admin"}</Button></form></section></SiteLayout>;
}

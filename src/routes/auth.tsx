import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { SiteLayout } from "@/components/site/SiteLayout";
import { useCustomerSession } from "@/components/site/CustomerSession";
import { supabase } from "@/integrations/supabase/client";
import { lovable } from "@/integrations/lovable";
import "@lovable.dev/cloud-auth-js/styles.css";
import { siteMeta } from "@/lib/site-meta";

export const Route = createFileRoute("/auth")({ head: () => siteMeta("Your account", "Sign in to your Noor Ratna account to access personal reports and purchases."), component: AuthPage });
function AuthPage() {
  const [mode, setMode] = useState<"signin" | "signup" | "forgot">("signin");
  const [email, setEmail] = useState(""); const [password, setPassword] = useState(""); const [name, setName] = useState("");
  const [busy, setBusy] = useState(false); const [message, setMessage] = useState("");
  const { user } = useCustomerSession(); const navigate = useNavigate();
  useEffect(() => { if (user) void navigate({ to: "/account", replace: true }); }, [user, navigate]);
  async function submit(event: React.FormEvent) {
    event.preventDefault(); setBusy(true); setMessage("");
    try {
      if (mode === "forgot") {
        const { error } = await supabase.auth.resetPasswordForEmail(email, { redirectTo: `${window.location.origin}/reset-password` });
        if (error) throw error; setMessage("If this email has an account, a password reset link will arrive shortly.");
      } else if (mode === "signup") {
        const { data, error } = await supabase.auth.signUp({ email, password, options: { emailRedirectTo: window.location.origin, data: { display_name: name } } });
        if (error) throw error;
        if (!data.session) setMessage("Check your email and confirm your account before signing in.");
      } else {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error; await navigate({ to: "/account" });
      }
    } catch (error) { setMessage(error instanceof Error ? error.message : "Sign-in could not be completed."); }
    finally { setBusy(false); }
  }
  async function social(provider: "google" | "lovable") {
    setBusy(true); setMessage("");
    try { const result = await lovable.auth.signInWithOAuth(provider, { redirect_uri: `${window.location.origin}/auth` }); if (result.error) setMessage(result.error.message); }
    catch { setMessage("Sign-in could not be completed. Please try again."); } finally { setBusy(false); }
  }
  return <SiteLayout><section className="max-w-md mx-auto px-5 py-16"><p className="eyebrow">Your Noor Ratna account</p><h1 className="text-3xl text-primary mt-3">{mode === "signup" ? "Create an account" : mode === "forgot" ? "Reset your password" : "Welcome back"}</h1>
    <form className="space-y-4 mt-8" onSubmit={submit}>
      {mode === "signup" && <label className="block text-sm">Your name<input className="form-field" autoComplete="name" required maxLength={120} value={name} onChange={(e) => setName(e.target.value)} /></label>}
      <label className="block text-sm">Email<input className="form-field" type="email" autoComplete="email" required value={email} onChange={(e) => setEmail(e.target.value)} /></label>
      {mode !== "forgot" && <label className="block text-sm">Password<input className="form-field" type="password" autoComplete={mode === "signup" ? "new-password" : "current-password"} required minLength={8} value={password} onChange={(e) => setPassword(e.target.value)} /></label>}
      <Button className="w-full" type="submit" disabled={busy}>{busy ? "Please wait…" : mode === "signup" ? "Create account" : mode === "forgot" ? "Send reset link" : "Sign in"}</Button>
    </form>
    {message && <p role="status" className="mt-4 text-sm text-primary">{message}</p>}
    {mode !== "forgot" && <div className="space-y-3 mt-6"><Button variant="outline" className="w-full" disabled={busy} onClick={() => social("google")}>Continue with Google</Button><Button className="lovable-auth-button w-full" disabled={busy} onClick={() => social("lovable")}>Continue with Lovable</Button></div>}
    <div className="flex flex-wrap gap-2 mt-5"><Button variant="link" onClick={() => { setMode(mode === "signup" ? "signin" : "signup"); setMessage(""); }}>{mode === "signup" ? "Already have an account?" : "Create an account"}</Button><Button variant="link" onClick={() => { setMode(mode === "forgot" ? "signin" : "forgot"); setMessage(""); }}>{mode === "forgot" ? "Back to sign in" : "Forgot password?"}</Button></div>
  </section></SiteLayout>;
}
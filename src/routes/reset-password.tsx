import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { SiteLayout } from "@/components/site/SiteLayout";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { siteMeta } from "@/lib/site-meta";
export const Route = createFileRoute("/reset-password")({ staticData: { sitemap: false }, head: () => { const metadata = siteMeta("Reset password", "Set a new password using your secure account recovery link."); return { ...metadata, meta: [...metadata.meta, { name: "robots", content: "noindex" }] }; }, component: ResetPassword });
function ResetPassword() {
  const [recovery, setRecovery] = useState(false); const [password, setPassword] = useState(""); const [confirm, setConfirm] = useState(""); const [message, setMessage] = useState(""); const [busy, setBusy] = useState(false);
  useEffect(() => { setRecovery(new URLSearchParams(window.location.hash.slice(1)).get("type") === "recovery"); }, []);
  async function submit(e: React.FormEvent) { e.preventDefault(); if (password !== confirm) { setMessage("Passwords do not match."); return; } setBusy(true); const { error } = await supabase.auth.updateUser({ password }); setMessage(error ? error.message : "Your password has been updated."); setBusy(false); }
  return <SiteLayout><section className="max-w-md mx-auto px-5 py-16"><h1 className="text-3xl text-primary">Set a new password</h1>{recovery ? <form className="space-y-4 mt-8" onSubmit={submit}><label className="block">New password<input className="form-field" required type="password" minLength={8} autoComplete="new-password" value={password} onChange={(e) => setPassword(e.target.value)} /></label><label className="block">Confirm password<input className="form-field" required type="password" minLength={8} autoComplete="new-password" value={confirm} onChange={(e) => setConfirm(e.target.value)} /></label><Button disabled={busy}>Update password</Button></form> : <p className="mt-6">Open the recovery link from your email to reset your password.</p>}{message && <p role="status" className="mt-4">{message}</p>}<Link to="/auth" className="block mt-6 text-primary underline">Back to sign in</Link></section></SiteLayout>;
}
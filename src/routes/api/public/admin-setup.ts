import { createFileRoute } from "@tanstack/react-router";
import { ADMIN_LOGIN_EMAIL } from "@/lib/admin-login";

// Temporary one-time setup: creates the password-only admin account.
export const Route = createFileRoute("/api/public/admin-setup")({ staticData: { sitemap: false }, server: { handlers: { POST: async ({ request }) => {
  const password = process.env["ADMIN_PASSWORD"];
  const cron = process.env["LOVABLE_CRON_SECRET"];
  if (!password || !cron || request.headers.get("x-setup") !== cron) return new Response("Forbidden", { status: 403 });
  const { supabaseAdmin } = await import("@/integrations/supabase/client.server"); const { derivedAdminPassword } = await import("@/lib/admin-login.server"); const accountPassword = derivedAdminPassword(password, cron);
  const list = await supabaseAdmin.auth.admin.listUsers({ perPage: 1000 });
  let user = list.data?.users.find((u) => u.email === ADMIN_LOGIN_EMAIL);
  if (!user) { const c = await supabaseAdmin.auth.admin.createUser({ email: ADMIN_LOGIN_EMAIL, password: accountPassword, email_confirm: true }); if (c.error) return Response.json({ error: c.error.message }, { status: 500 }); user = c.data.user; }
  else { await supabaseAdmin.auth.admin.updateUserById(user.id, { password: accountPassword }); }
  const r = await supabaseAdmin.from("user_roles").upsert({ user_id: user.id, role: "admin" }, { onConflict: "user_id,role" });
  return Response.json({ ok: true, roleError: r.error?.message ?? null });
} } } });

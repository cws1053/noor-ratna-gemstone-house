import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

export const adminPasscodeLogin = createServerFn({ method: "POST" })
  .inputValidator((d) => z.object({ passcode: z.string().min(1).max(200) }).parse(d))
  .handler(async ({ data }) => {
    const { createHash, timingSafeEqual } = await import("node:crypto");
    const expected = process.env["ADMIN_PASSWORD"]; const salt = process.env["LOVABLE_CRON_SECRET"];
    const url = process.env["SUPABASE_URL"]; const key = process.env["SUPABASE_PUBLISHABLE_KEY"];
    if (!expected || !salt || !url || !key) return { ok: false as const, error: "Admin login is not configured." };
    const a = createHash("sha256").update(data.passcode).digest(); const b = createHash("sha256").update(expected).digest();
    if (!timingSafeEqual(a, b)) return { ok: false as const, error: "Incorrect password." };
    const { createClient } = await import("@supabase/supabase-js");
    const { derivedAdminPassword } = await import("./admin-login.server");
    const { ADMIN_LOGIN_EMAIL } = await import("./admin-login");
    const client = createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } });
    const password = derivedAdminPassword(expected, salt);
    let r = await client.auth.signInWithPassword({ email: ADMIN_LOGIN_EMAIL, password });
    if (r.error || !r.data.session) {
      // Passcode was changed: passcode already verified above, so re-sync the fixed admin account's password.
      const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
      const { data: list } = await supabaseAdmin.auth.admin.listUsers({ page: 1, perPage: 1000 });
      const user = list?.users.find((u) => u.email?.toLowerCase() === ADMIN_LOGIN_EMAIL);
      if (user) {
        await supabaseAdmin.auth.admin.updateUserById(user.id, { password });
        r = await client.auth.signInWithPassword({ email: ADMIN_LOGIN_EMAIL, password });
      }
    }
    if (r.error || !r.data.session) return { ok: false as const, error: "Sign-in failed. Please try again." };
    return { ok: true as const, access_token: r.data.session.access_token, refresh_token: r.data.session.refresh_token };
  });

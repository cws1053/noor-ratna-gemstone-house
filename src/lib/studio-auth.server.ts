import { createClient } from "@supabase/supabase-js";
import type { Database } from "@/integrations/supabase/types";

export async function studioAuth(request: Request, url: string, key: string) {
  const authorization = request.headers.get("authorization");
  if (!authorization?.startsWith("Bearer ")) return null;
  const client = createClient<Database>(url, key, { auth: { persistSession: false, autoRefreshToken: false }, global: { headers: { Authorization: authorization }, fetch: (input, init) => {
    const headers = new Headers(init?.headers);
    headers.set("apikey", key);
    return fetch(input, { ...init, headers });
  } } });
  const user = await client.auth.getUser(authorization.slice(7));
  if (user.error || !user.data.user) return null;
  const role = await client.rpc("has_role", { _user_id: user.data.user.id, _role: "admin" });
  if (role.error || role.data !== true) return null;
  return { client, userId: user.data.user.id };
}
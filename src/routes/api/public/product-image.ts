import { createFileRoute } from "@tanstack/react-router";
import { createClient } from "@supabase/supabase-js";
import { z } from "zod";
import type { Database } from "@/integrations/supabase/types";
export const Route = createFileRoute("/api/public/product-image")({ staticData: { sitemap: false }, server: { handlers: { GET: async ({ request }) => {
  const id = z.string().uuid().safeParse(new URL(request.url).searchParams.get("id"));
  if (!id.success) return new Response("Invalid product", { status: 400 });
  const url = process.env["SUPABASE_URL"]; const key = process.env["SUPABASE_PUBLISHABLE_KEY"];
  if (!url || !key) return new Response("Unavailable", { status: 503 });
  const client = createClient<Database>(url, key, { auth: { persistSession: false }, global: { fetch: (input, init) => { const headers = new Headers(init?.headers); if (key.startsWith("sb_") && headers.get("Authorization") === `Bearer ${key}`) headers.delete("Authorization"); headers.set("apikey", key); return fetch(input, { ...init, headers }); } } });
  const result = await client.from("products").select("image_path").eq("id", id.data).eq("published", true).single();
  if (result.error || !result.data?.image_path) return new Response("Not found", { status: 404 });
  // Privileged Storage access only after an anonymous, RLS-filtered published-product lookup.
  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
  const file = await supabaseAdmin.storage.from("product-images").download(result.data.image_path);
  if (file.error || !file.data || !["image/jpeg", "image/png", "image/webp"].includes(file.data.type)) return new Response("Not found", { status: 404 });
  return new Response(file.data, { headers: { "Content-Type": file.data.type, "X-Content-Type-Options": "nosniff", "Cache-Control": "public, max-age=300" } });
} } } });
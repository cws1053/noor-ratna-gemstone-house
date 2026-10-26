import { createServerFn } from "@tanstack/react-start";
import { createClient } from "@supabase/supabase-js";
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import type { Database } from "@/integrations/supabase/types";
import { services } from "./services";

function publicClient() {
  const url = process.env["SUPABASE_URL"];
  const key = process.env["SUPABASE_PUBLISHABLE_KEY"];
  if (!url || !key) throw new Error("Catalogue connection is unavailable.");
  return createClient<Database>(url, key, { auth: { persistSession: false, autoRefreshToken: false }, global: { fetch: (input, init) => {
    const headers = new Headers(init?.headers);
    if (key.startsWith("sb_") && headers.get("Authorization") === `Bearer ${key}`) headers.delete("Authorization");
    headers.set("apikey", key);
    return fetch(input, { ...init, headers });
  } } });
}
export const getCatalogue = createServerFn({ method: "GET" }).handler(async () => {
  const client = publicClient();
  const [settings, products] = await Promise.all([
    client.from("service_settings").select("slug,price_paise,enabled"),
    client.from("products").select("id,slug,name,category,description,image_path,certification_details,product_variants(*)").eq("published", true).order("created_at", { ascending: false }),
  ]);
  if (settings.error || products.error) throw new Error("The catalogue could not be loaded.");
  return { settings: settings.data ?? [], products: products.data ?? [], checkoutReady: false };
});

export const getAccount = createServerFn({ method: "POST" }).middleware([requireSupabaseAuth]).handler(async ({ context }) => {
  const [profile, role, orders] = await Promise.all([
    context.supabase.from("profiles").select("display_name,avatar_url").eq("id", context.userId).single(),
    context.supabase.rpc("has_role", { _user_id: context.userId, _role: "admin" }),
    context.supabase.from("orders").select("id,service_slug,amount_paise,payment_status,report_status,email_status,created_at,reports(id)").eq("user_id", context.userId).order("created_at", { ascending: false }).limit(100),
  ]);
  if (profile.error || role.error || orders.error) throw new Error("Your account could not be loaded.");
  return { profile: profile.data, isAdmin: role.data === true, orders: orders.data ?? [] };
});
export const saveProfile = createServerFn({ method: "POST" }).middleware([requireSupabaseAuth])
  .inputValidator((input: unknown) => z.object({ displayName: z.string().trim().min(1).max(120) }).parse(input))
  .handler(async ({ data, context }) => {
    const result = await context.supabase.from("profiles").update({ display_name: data.displayName }).eq("id", context.userId);
    if (result.error) throw new Error("Your name could not be saved.");
    return { saved: true };
  });
export const downloadReport = createServerFn({ method: "POST" }).middleware([requireSupabaseAuth])
  .inputValidator((input: unknown) => z.object({ id: z.string().uuid() }).parse(input))
  .handler(async ({ data, context }) => {
    const report = await context.supabase.from("reports").select("storage_path,user_id").eq("id", data.id).eq("user_id", context.userId).single();
    if (report.error || !report.data) throw new Error("Report not found.");
    const signed = await context.supabase.storage.from("private-reports").createSignedUrl(report.data.storage_path, 60);
    if (signed.error) throw new Error("Report download is unavailable.");
    const browserUrl = import.meta.env["VITE_SUPABASE_URL"];
    const source = new URL(signed.data.signedUrl);
    return { url: `${browserUrl}${source.pathname}${source.search}` };
  });

export const getAdmin = createServerFn({ method: "POST" }).middleware([requireSupabaseAuth]).handler(async ({ context }) => {
  const role = await context.supabase.rpc("has_role", { _user_id: context.userId, _role: "admin" });
  if (role.error || !role.data) throw new Error("Administrator access is required.");
  const [products, settings, orders, profiles, jobs, templates] = await Promise.all([
    context.supabase.from("products").select("*,product_variants(*)").order("created_at", { ascending: false }).limit(200),
    context.supabase.from("service_settings").select("*"),
    context.supabase.from("orders").select("id,user_id,email,service_slug,amount_paise,payment_status,report_status,email_status,provider_payment_id,created_at").order("created_at", { ascending: false }).limit(200),
    context.supabase.from("profiles").select("id,display_name,created_at").order("created_at", { ascending: false }).limit(200),
    context.supabase.from("report_jobs").select("*").order("created_at", { ascending: false }).limit(200),
    context.supabase.from("report_templates").select("*").order("created_at", { ascending: false }).limit(200),
  ]);
  if ([products, settings, orders, profiles, jobs, templates].some((r) => r.error)) throw new Error("Administration data could not be loaded.");
  return { products: products.data ?? [], settings: settings.data ?? [], orders: orders.data ?? [], profiles: profiles.data ?? [], jobs: jobs.data ?? [], templates: templates.data ?? [], paymentsReady: false, emailReady: false, reportGenerationReady: false };
});
export const saveService = createServerFn({ method: "POST" }).middleware([requireSupabaseAuth])
  .inputValidator((input: unknown) => z.object({ slug: z.string().refine((slug) => services.some((s) => s.slug === slug)), price: z.number().int().positive().max(1000000).nullable(), enabled: z.boolean() }).parse(input))
  .handler(async ({ data, context }) => {
    const role = await context.supabase.rpc("has_role", { _user_id: context.userId, _role: "admin" });
    if (role.error || !role.data) throw new Error("Administrator access is required.");
    if (data.enabled) throw new Error("Purchases cannot be enabled until payment and report generation have been verified.");
    const result = await context.supabase.from("service_settings").upsert({ slug: data.slug, price_paise: data.price === null ? null : data.price * 100, enabled: false, updated_at: new Date().toISOString() });
    if (result.error) throw new Error("The service price could not be saved.");
    return { saved: true };
  });
export const saveProduct = createServerFn({ method: "POST" }).middleware([requireSupabaseAuth])
  .inputValidator((input: unknown) => z.object({ id: z.string().uuid().optional(), slug: z.string().min(1).max(100).regex(/^[a-z0-9-]+$/), name: z.string().trim().min(1).max(160), category: z.enum(["gemstone", "crystal"]), description: z.string().max(5000), certification_details: z.string().max(2000).nullable(), image_path: z.string().max(300).regex(/^[a-zA-Z0-9_./-]+$/).nullable(), published: z.boolean() }).parse(input))
  .handler(async ({ data, context }) => {
    const role = await context.supabase.rpc("has_role", { _user_id: context.userId, _role: "admin" });
    if (role.error || !role.data) throw new Error("Administrator access is required.");
    const { id, ...fields } = data;
    const result = await context.supabase.from("products").upsert({ ...fields, ...(id ? { id } : {}) }).select("id").single();
    if (result.error) throw new Error("Product could not be saved. Check for a duplicate product address.");
    return result.data;
  });
export const saveVariant = createServerFn({ method: "POST" }).middleware([requireSupabaseAuth])
  .inputValidator((input: unknown) => z.object({ id: z.string().uuid().optional(), product_id: z.string().uuid(), label: z.string().max(120), carats: z.number().positive().max(10000).nullable(), price_paise: z.number().int().positive().max(100000000).nullable(), inventory: z.number().int().min(0).max(100000), premium: z.boolean() }).parse(input))
  .handler(async ({ data, context }) => {
    const role = await context.supabase.rpc("has_role", { _user_id: context.userId, _role: "admin" });
    if (role.error || !role.data) throw new Error("Administrator access is required.");
    const { id, ...fields } = data;
    const result = await context.supabase.from("product_variants").upsert({ ...fields, ...(id ? { id } : {}) });
    if (result.error) throw new Error(result.error.message.includes("gemstone") ? result.error.message : "Variant could not be saved.");
    return { saved: true };
  });
export const saveTemplate = createServerFn({ method: "POST" }).middleware([requireSupabaseAuth])
  .inputValidator((input: unknown) => z.object({ service_slug: z.string().refine((slug) => services.some((s) => s.slug === slug)), version: z.number().int().min(1).max(10000), title: z.string().trim().min(1).max(200), sections: z.array(z.string().trim().min(1).max(300)).min(1).max(20) }).parse(input))
  .handler(async ({ data, context }) => {
    const role = await context.supabase.rpc("has_role", { _user_id: context.userId, _role: "admin" });
    if (role.error || !role.data) throw new Error("Administrator access is required.");
    const result = await context.supabase.from("report_templates").insert(data);
    if (result.error) throw new Error("Template version could not be saved. Use a new version number.");
    return { saved: true };
  });
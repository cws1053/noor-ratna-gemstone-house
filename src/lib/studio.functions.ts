import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import { studioInputSchema, studioCalculations } from "./studio";
import type { Json } from "@/integrations/supabase/types";

export const getStudio = createServerFn({ method: "POST" }).middleware([requireSupabaseAuth]).handler(async ({ context }) => {
  const role = await context.supabase.rpc("has_role", { _user_id: context.userId, _role: "admin" });
  if (role.error || role.data !== true) throw new Error("Administrator access is required.");
  const [reports, access] = await Promise.all([
    context.supabase.from("studio_reports").select("*").eq("owner_id", context.userId).order("created_at", { ascending: false }).limit(100),
    context.supabase.from("studio_ai_access").select("*").eq("id", "report-studio").maybeSingle(),
  ]);
  if (reports.error || access.error) throw new Error("Report Studio could not be loaded.");
  return { reports: reports.data ?? [], access: access.data, emailReady: false, astrologyReady: false };
});

export const prepareStudioReport = createServerFn({ method: "POST" }).middleware([requireSupabaseAuth])
  .inputValidator((input: unknown) => studioInputSchema.parse(input))
  .handler(async ({ data, context }) => {
    const role = await context.supabase.rpc("has_role", { _user_id: context.userId, _role: "admin" });
    if (role.error || role.data !== true) throw new Error("Administrator access is required.");
    const access = await context.supabase.from("studio_ai_access").select("paused,reason").eq("id", "report-studio").maybeSingle();
    if (access.error) throw new Error("AI access could not be checked.");
    if (access.data?.paused) throw new Error(access.data.reason ?? "AI report generation is paused.");
    const chartServices = ["vedic-dossier", "astrology", "gemstone", "lal-kitab"];
    if (chartServices.includes(data.service) && (data.lat === undefined || data.lon === undefined) && data.birthPlace) {
      const res = await fetch(`https://geocoding-api.open-meteo.com/v1/search?count=1&language=en&name=${encodeURIComponent(data.birthPlace.split(",")[0]!.trim())}`).catch(() => null);
      const hit = res?.ok ? ((await res.json()) as { results?: { latitude: number; longitude: number }[] }).results?.[0] : undefined;
      if (hit) { data.lat = Number(hit.latitude.toFixed(4)); data.lon = Number(hit.longitude.toFixed(4)); }
    }
    const calculations = studioCalculations(data);
    const result = await context.supabase.from("studio_reports").insert({ owner_id: context.userId, client_name: data.clientName, service: data.service, input_data: data as unknown as { [key: string]: Json }, calculations: calculations as unknown as { [key: string]: Json } }).select("id").single();
    if (result.error) throw new Error("The report draft could not be saved.");
    return { id: result.data.id };
  });

export const resumeStudioAI = createServerFn({ method: "POST" }).middleware([requireSupabaseAuth]).handler(async ({ context }) => {
  const role = await context.supabase.rpc("has_role", { _user_id: context.userId, _role: "admin" });
  if (role.error || role.data !== true) throw new Error("Administrator access is required.");
  const current = await context.supabase.from("studio_ai_access").select("requires").eq("id", "report-studio").maybeSingle();
  if (current.error) throw new Error("AI access could not be checked.");
  if (current.data?.requires === "provider_access") throw new Error("Provider access must be restored before AI can resume.");
  const result = await context.supabase.from("studio_ai_access").upsert({ id: "report-studio", paused: false, reason: null, status_code: null, requires: null, updated_at: new Date().toISOString() });
  if (result.error) throw new Error("AI could not be resumed.");
  return { resumed: true };
});

export const studioPDF = createServerFn({ method: "POST" }).middleware([requireSupabaseAuth])
  .inputValidator((input: unknown) => z.object({ id: z.string().uuid() }).parse(input))
  .handler(async ({ data, context }) => {
    const role = await context.supabase.rpc("has_role", { _user_id: context.userId, _role: "admin" });
    if (role.error || role.data !== true) throw new Error("Administrator access is required.");
    const result = await context.supabase.from("studio_reports").select("*").eq("id", data.id).eq("owner_id", context.userId).single();
    if (result.error || result.data.status !== "ready") throw new Error("A completed report is required.");
    const dossier =
      ["vedic-dossier", "astrology", "gemstone", "lal-kitab"].includes(result.data.service) &&
      typeof result.data.calculations === "object" &&
      result.data.calculations !== null &&
      (result.data.calculations as { version?: string }).version === "vedic-dossier-v1";
    const bytes = dossier
      ? await (await import("./dossier-pdf.server")).makeDossierPDF(result.data)
      : await (await import("./studio-pdf.server")).makeStudioPDF(result.data);
    const path = `${context.userId}/studio-${data.id}.pdf`;
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const upload = await supabaseAdmin.storage.from("private-reports").upload(path, bytes, { contentType: "application/pdf", upsert: true });
    if (upload.error) throw new Error("The PDF could not be stored securely.");
    const saved = await context.supabase.from("studio_reports").update({ storage_path: path }).eq("id", data.id).eq("owner_id", context.userId);
    if (saved.error) throw new Error("The PDF record could not be saved.");
    return { base64: Buffer.from(bytes).toString("base64"), filename: `Noor-Ratna-${result.data.service}-${data.id.slice(0, 8)}.pdf` };
  });
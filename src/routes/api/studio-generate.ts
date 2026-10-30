import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import { writeStudioReport } from "@/lib/studio-writer";

// Reports are composed by the built-in writer from verified calculations; no external AI credits are used.
export const Route = createFileRoute("/api/studio-generate")({ staticData: { sitemap: false }, server: { handlers: { POST: async ({ request }) => {
  const url = process.env["SUPABASE_URL"];
  const key = process.env["SUPABASE_PUBLISHABLE_KEY"];
  if (!url || !key) return Response.json({ error: "Report generation is not configured." }, { status: 503 });
  const { studioAuth } = await import("@/lib/studio-auth.server");
  const auth = await studioAuth(request, url, key);
  if (!auth) return Response.json({ error: "Administrator access is required." }, { status: 403 });
  const parsed = z.object({ id: z.string().uuid() }).safeParse(await request.json().catch(() => null));
  if (!parsed.success) return Response.json({ error: "Choose a saved report." }, { status: 400 });
  const report = await auth.client.from("studio_reports").select("*").eq("id", parsed.data.id).eq("owner_id", auth.userId).single();
  if (report.error || !report.data) return Response.json({ error: "Report not found." }, { status: 404 });
  if (!["draft", "failed", "cancelled"].includes(report.data.status)) return Response.json({ error: "This report is already completed." }, { status: 409 });
  const input = { ...(report.data.input_data as Record<string, unknown>), clientName: report.data.client_name };
  let text: string;
  try { text = writeStudioReport(report.data.service, input, report.data.calculations as Record<string, unknown>); }
  catch { await auth.client.from("studio_reports").update({ status: "failed", safe_error: "The report could not be written from these details." }).eq("id", report.data.id); return Response.json({ error: "The report could not be written from these details." }, { status: 422 }); }
  const saved = await auth.client.from("studio_reports").update({ report_text: text, status: "ready", safe_error: null, updated_at: new Date().toISOString() }).eq("id", report.data.id).eq("owner_id", auth.userId);
  if (saved.error) return Response.json({ error: "The report could not be saved." }, { status: 500 });
  const lines = [{ type: "status", message: "Writing your report…" }, { type: "text", text }, { type: "done", id: report.data.id }];
  return new Response(lines.map(line => JSON.stringify(line)).join("\n") + "\n", { headers: { "Content-Type": "application/x-ndjson", "Cache-Control": "no-store" } });
} } } });

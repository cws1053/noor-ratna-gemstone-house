import { z } from "zod";
import { BRAND } from "./services";

export function studioEmailDraft(email: string, clientName: string, reportTitle: string) {
  const recipient = z.string().trim().email().parse(email);
  const subject = `${reportTitle} · ${BRAND}`;
  const body = `Dear ${clientName},\n\nPlease find your personal ${reportTitle.toLowerCase()} report attached.\n\nWarm regards,\n${BRAND}`;
  return `mailto:${encodeURIComponent(recipient)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
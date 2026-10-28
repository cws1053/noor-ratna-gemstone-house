import { expect, it } from "vitest";
import { studioEmailDraft } from "../lib/studio-email";

it("uses only one valid recipient for a private report draft", () => {
  const draft = new URL(studioEmailDraft("client@example.com", "Client", "Tarot reading"));
  expect(decodeURIComponent(draft.pathname)).toBe("client@example.com");
  expect(draft.searchParams.has("cc")).toBe(false);
  expect(draft.searchParams.has("bcc")).toBe(false);
  expect(() => studioEmailDraft("client@example.com,other@example.com", "Client", "Tarot reading")).toThrow();
});
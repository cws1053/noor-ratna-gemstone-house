# Parina’s private report workspace

## What Parina gets
- A private **Report Studio** inside the existing administration area, using the current secure sign-in and separate administrator role.
- Client details, birth date, birth time/place where relevant, mobile number, preferred name spellings and consultation questions.
- Detailed name numerology, mobile numerology, complete numerology and Lo Shu grid reports, with clearly displayed calculations and AI interpretation.
- Name-correction suggestions with each proposed spelling checked by the deterministic numerology engine. Suggestions remain optional, not promises of success.
- Tarot card selection and detailed reflective interpretations, plus career, relationship, business and general-life guidance tied only to available verified results.
- A private report history, report preview and branded downloadable PDFs using **Noor Ratna by Parina Agravval**.
- Direct email sharing once an owned sender domain is configured. Emails link to securely shared reports rather than attach PDFs.

## Account setup
- Parina’s email address is still needed to identify or create her account and assign administrator access securely.
- Apply the requested initial password only to her identified account through secure account management; never embed it in the app, log it or grant access based on knowing a shared password.
- Keep existing customer sign-in, public pages, catalogue management and WhatsApp consultation unchanged.

## Verified astrology, Kundli and Lal Kitab
- Connect a reliable chart-calculation source before enabling automatic astrology reports. Validate its outputs against benchmark charts.
- Include available verified planetary positions, ascendant, houses, nakshatras, divisional charts and dasha data, explicitly identifying the calculation settings and supported sections.
- AI interprets verified outputs only. Do not invent missing chart sections, birth-time accuracy or calculations.
- Lal Kitab remedies require reviewed traditional source rules; reject harmful recommendations and retain belief-based disclaimers.
- While no validated source is available, show these services as awaiting setup rather than generate fabricated reports. Parina can provide an existing chart for clearly labelled practitioner-supplied interpretation.

## Implementation stages
1. Extend the current admin area with the Report Studio and private saved-report records, ownership checks and audit metadata.
2. Add tested Lo Shu calculations and name-candidate checks to the current numerology foundation; add tarot selection.
3. Connect server-side AI interpretation with visible progress, explicit failure states and no automatic retries on denied requests.
4. Generate branded, paginated PDFs into private storage; verify download and formatting.
5. Configure email templates and report-sharing actions after sender-domain setup, including consent and expiring secure access.
6. Enable the astrology/Lal Kitab sections only after calculation and remedy-source validation.

## Technical details
- Extend TanStack Start and Lovable Cloud rather than rebuild. Keep deterministic calculations in browser-safe modules and secure AI/report work in server-only handlers.
- Every generation, read, download and sharing action checks the signed-in administrator role on the server. Client details and reports are private.
- Use the existing Lovable AI access with streamed responses. AI usage consumes workspace credits.
- Use a Worker-compatible PDF library with embedded Unicode fonts, stable page breaks and the requested royal-blue, emerald, gold and ivory report branding.
- Use Lovable-managed app email delivery, without creating a separate email queue or suppression tables.
- Keep public paid checkout and automated payment-to-report processing disabled; this request creates Parina’s private workspace, not the unfinished payment integration.

## Completion checks
- Test Lo Shu conventions, name totals and candidate comparisons with concrete examples.
- Verify non-admin rejection and private report access.
- Exercise generation, saved readback, PDF download and report sharing while signed in as the identified administrator.
- Inspect PDF pages and phone/tablet/desktop layouts. Report each unverified prerequisite honestly.

## Required inputs
- Parina’s account email before assigning admin access or setting her password.
- An owned sender domain before direct email sharing can send.
- A validated astrology source and reviewed Lal Kitab rules before automatic Kundli/Lal Kitab generation.
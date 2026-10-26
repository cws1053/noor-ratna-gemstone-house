# Noor Ratna paid services and store upgrade

## Starting point
The existing site has gemstone pages, WhatsApp consultation, and Tarot & Healing content. There is **no connected database, customer authentication, payment gateway, or app-email sender domain** to reuse. Keep the existing TanStack Start app, pages, assets, contact number, and consultation features.

## 1. Foundation and brand
- Add Lovable Cloud for customer accounts, profiles, products, orders, and private reports.
- Use **Noor Ratna by Parina Agarwal** and royal blue, emerald green, gold, and ivory without rebuilding the existing site.
- Add customer accounts and a server-authorized admin area. Roles remain separate from profiles; customers can access only their own purchases and reports.
- Add privacy, terms, refund, and astrology/numerology disclaimer pages. Clearly label legal content as awaiting owner review until business and refund details are confirmed.

## 2. Editable catalogues and pricing
- Add gemstone and crystal management: images, descriptions, variants/carat weight, inventory, certification fields, and prices.
- Keep current gemstone images as existing illustrative imagery; do not claim they show actual stock. Leave unknown product/certification data blank.
- Apply starting prices: Pukhraj ₹12,000; Panna ₹10,000; other standard gemstones at least ₹10,000. Show premium/special gemstones ₹1,00,000–₹2,00,000 as enquiries, not invented stock items.
- Mention larger-carat and special gemstones on request, with quotes based on quality, weight, certification, and availability.
- List all requested report services. **Service prices remain unset and checkout disabled until you configure them.**

## 3. Prioritize one real paid-report workflow
Start with numerology, whose calculations can be tested deterministically, then extend the same workflow to tarot and verified astrology services.

1. Customer selects a configured service, supplies required details and email, and signs in.
2. Server creates an order using the current configured price; browser-supplied amounts are never trusted.
3. Razorpay checkout collects payment. Verify the checkout signature and retrieve payment/order details to confirm captured payment, amount, currency, and order identity.
4. Independently verify Razorpay webhook signatures and handle duplicate events idempotently.
5. Generate verified calculation results, then have AI interpret those results without changing calculated facts.
6. Produce a branded, paginated PDF; store it privately and offer customer-authorized, short-lived downloads.
7. Email the customer a secure report link. Email attachments are not supported by the built-in sender.
8. Show payment, report, and email outcomes independently so an email failure never triggers another charge or unnecessary report regeneration.

Never collect payment for a service whose price, calculation engine, or report generation prerequisites are unavailable.

## 4. Report services
- Numerology: name, mobile number, full birth-date/name reports, and name-change suggestions. Explicitly identify the numerology system used and validate suggested names with the same deterministic rules.
- Tarot: customer card selection, a recorded deck/draw, personalized interpretation, and PDF report; no scientific or guaranteed prediction claims.
- Astrology, gemstone recommendations, Lal Kitab, career, marriage, business, and life guidance: use a validated calculation engine with birth-location coordinates, historical time zones, and documented chart settings. AI does not calculate planetary positions or invent chart placements.
- Keep astrology-dependent services unavailable for purchase until the chosen engine and report-specific calculations are validated. Traditional remedies must be non-harmful and avoid medical, financial, or certainty claims.

## 5. Admin operations and recovery
- Manage service prices/availability, product images/variants/inventory, and versioned report templates.
- View customers, orders, captured payments, report status, and sales/failure analytics.
- Retry eligible failed report jobs and resend the existing report-ready email without duplicate billing.
- Use durable report jobs with persisted attempts, bounded retries for transient failures, and explicit pause states for unavailable AI access or credits. Do not build a separate email queue: Lovable manages email delivery and retries.
- Record email send, rejection, bounce, complaint, unsubscribe, and suppression outcomes available from the sending service; do not promise delivered/opened tracking that it does not provide.

## Technical details
- Preserve TanStack Start routing, CSRF protection, and current error handling. Use authenticated server functions for private actions and signed public server routes for payment/email callbacks.
- Ship database migrations with explicit grants, RLS, profile creation on signup, separate roles, order/payment event uniqueness, report ownership, and job-state transitions.
- Use server-held AI and Razorpay credentials, private Storage for PDFs, and controlled Storage policies for product images.
- Use Worker-compatible calculation/PDF libraries or a verified calculation API; avoid native Node binaries.
- Snapshot price, validated inputs, calculation settings, and template version on each purchase for reproducible reports.

## Inputs and activation steps
- **Lovable Cloud approval** for accounts and stored data.
- **Razorpay:** your account's test credentials, then live credentials when ready; a webhook signing secret after the callback URL is ready. Never paste secrets into chat.
- **Email:** configure and verify a domain you own using the email setup card. Until then report emails cannot be tested or sent.
- **Service prices:** you will set these later in the admin area.
- **Administrator:** securely identify your account after signup; never make the first signup an admin automatically.
- **Astrology:** validate engine coverage and licensing; request external calculation-service credentials only if needed.
- Confirm business/legal/refund details before publishing legal policies.

## Verification and completion criteria
- Keep existing routing tests and add concrete price-floor, numerology, ownership, payment signature/amount/capture, duplicate-webhook, and retry-state tests.
- Exercise a real Razorpay **test** payment through the website and verify the resulting order, generated PDF, private download, and email send outcome. Test failures and retries without a second charge.
- Visually inspect every generated test PDF for pagination, clipping, and font issues.
- Check signed-in customer/admin flows and mobile layouts; verify existing consultation and gemstone pages remain usable.
- Report implemented and tested features separately from unavailable services and missing credentials. No mock production functionality and no completion claim based only on passing compilation.

Implement incrementally, with the verified payment-to-numerology-report-to-email path as the first end-to-end milestone.
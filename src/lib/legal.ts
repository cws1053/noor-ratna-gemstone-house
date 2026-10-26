import { REPORT_DISCLAIMER } from "./services";
export const legalContent = {
  privacy: { title: "Privacy policy", sections: [
    ["Information we use", "Account information, contact email, order history and details you submit for a report are used to provide your requested service. Birth details and personal questions should be treated as sensitive information."],
    ["Service providers", "Account and file storage are powered by Lovable Cloud. When paid reports are activated, payment providers process checkout and AI providers receive the information needed to interpret calculations. Do not include unnecessary sensitive information in a question."],
    ["Private reports", "Reports are intended for the purchasing customer. Downloads require authorization and use expiring links. Avoid sharing downloaded files or links with people you do not trust."],
    ["Your requests", "Contact Noor Ratna through the listed consultation number to request access, correction or deletion. Statutory payment-record retention may apply. Final retention periods and the business privacy contact are awaiting owner confirmation."],
  ] },
  terms: { title: "Terms of service", sections: [
    ["About these services", REPORT_DISCLAIMER],
    ["Inputs and availability", "You are responsible for submitting accurate details and having permission to submit information about another person. Approximate birth times can affect traditional chart calculations. Services without a configured price or validated generation process are unavailable for purchase."],
    ["Prices and products", "Prices and the service scope must be shown before payment. Gemstone quotes depend on quality, weight, certification and availability. Product-specific certification is confirmed individually; illustrations are not proof of stock or certification."],
    ["Purchases", "Only a securely verified captured payment can authorize a paid report. Do not send card details or passwords through report questions or WhatsApp. Business entity details and applicable legal jurisdiction are awaiting owner confirmation."],
  ] },
  refunds: { title: "Refund policy", sections: [
    ["Before paid services open", "The owner must confirm refund eligibility, cancellation rules and processing times before checkout is activated. This draft does not establish a no-refund policy or waive consumer rights."],
    ["Payment or report problems", "For a duplicate charge, failed payment or missing report, contact Noor Ratna with your order reference. Do not repay an order simply because report generation or an email has failed."],
    ["Gemstone purchases", "Returns, inspection periods, shipping responsibilities and any custom-order conditions must be confirmed in writing before a gemstone purchase. Applicable statutory rights remain unaffected."],
  ] },
  disclaimer: { title: "Astrology & numerology disclaimer", sections: [
    ["Traditional, not guaranteed", REPORT_DISCLAIMER],
    ["Calculation versus interpretation", "Deterministic number totals and astronomical calculations can be checked for consistency. This does not scientifically validate predictions, remedies or spiritual associations. AI-generated interpretations may be imperfect."],
    ["Remedies and wellbeing", "Do not stop prescribed treatment, ingest gemstones or unknown substances, or undertake harmful or costly rituals because of a report. Seek qualified support for health, legal, financial or safety concerns."],
  ] },
} as const;
/**
 * Central site configuration. Everything marked PLACEHOLDER is demonstration
 * content and must be replaced with verified SKEEDO company information.
 */
export const site = {
  name: "SKEEDO",
  /** Brand line from the official logo. */
  slogan: "At SKEEDO we believe that comfort is important, but safety is paramount.",
  tagline: "Industrial Safety Footwear | Business & Bulk Solutions",
  description:
    "SKEEDO is an industrial safety footwear brand supplying its own range of safety shoes and boots to businesses, bulk buyers, dealers and distributors.",
  // PLACEHOLDER contact details: replace with the real ones.
  contact: {
    email: "enquiries@skeedo.example",
    phone: "+00 00000 00000",
    address: "Registered office address to be added",
    hours: "Monday to Saturday, business hours",
    isPlaceholder: true,
    /** PLACEHOLDER: replace with the verified SKEEDO WhatsApp business number. */
    whatsapp: {
      number: "+00 00000 00000",
      isPlaceholder: true,
    },
  },
  social: [
    { label: "LinkedIn", href: "#" },
    { label: "Instagram", href: "#" },
    { label: "Facebook", href: "#" },
    { label: "YouTube", href: "#" },
  ],
} as const;

/**
 * "Our Journey in Numbers". PLACEHOLDER values for layout demonstration only.
 * Replace `value` with verified figures, then set `statsVerified` to true to
 * remove the "sample figures" note shown on the site.
 */
export const statsVerified = false;
export const stats = [
  { value: 10, suffix: "+", label: "Years of Experience", note: "In industrial footwear" },
  { value: 40, suffix: "+", label: "Product Styles", note: "Across five categories" },
  { value: 8, suffix: "", label: "Industries Served", note: "From plants to sites" },
  { value: 100, suffix: "+", label: "Business Partnerships", note: "Buyers and distributors" },
] as const;

export type EnquiryType = "general" | "bulk" | "distributor" | "catalogue";
export const enquiryTypes: { value: EnquiryType; label: string }[] = [
  { value: "general", label: "General business enquiry" },
  { value: "bulk", label: "Bulk quotation" },
  { value: "distributor", label: "Distributor partnership" },
  { value: "catalogue", label: "Product catalogue request" },
];

/** Short names used on the contact tabs and in the admin enquiry list. */
export const enquiryTypeLabels: Record<EnquiryType, string> = {
  general: "Business enquiry",
  bulk: "Bulk enquiry",
  distributor: "Distributor enquiry",
  catalogue: "Catalogue request",
};

/** Enquiries are stored for the admin dashboard; no email delivery is connected. */
export const enquiryFormCopy = {
  sending: "Sending…",
  successTitle: "Enquiry received.",
  successMessage:
    "Thanks for the details. Your enquiry has been recorded for the SKEEDO team to review. No confirmation email has been sent.",
  sendAnother: "Send another enquiry",
  submitError: "Your enquiry could not be saved. Nothing was sent. Please try again.",
} as const;

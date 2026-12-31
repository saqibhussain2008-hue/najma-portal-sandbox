export const BRAND_CONFIG = {
  name: process.env.NEXT_PUBLIC_BRAND_NAME || "NajmanSons",
  shortName: process.env.NEXT_PUBLIC_BRAND_SHORT_NAME || "GS",
  tagline:
    process.env.NEXT_PUBLIC_BRAND_TAGLINE ||
    "Live 1-on-1 O/A Levels, IB & IELTS Tutoring Portal",
  domain: process.env.NEXT_PUBLIC_BRAND_DOMAIN || "demo.najmansons.com",
  supportEmail:
    process.env.NEXT_PUBLIC_SUPPORT_EMAIL || "support@najmansons.com",
  defaultCurrency: process.env.NEXT_PUBLIC_DEFAULT_CURRENCY || "USD",
  currencySymbol: process.env.NEXT_PUBLIC_CURRENCY_SYMBOL || "$",
  primaryColorClass: "indigo",
  heroBadge: "White-Label Tutoring Portal",
  showDemoSeedTutors:
    process.env.NEXT_PUBLIC_SHOW_DEMO_SEED !== "false",
} as const;

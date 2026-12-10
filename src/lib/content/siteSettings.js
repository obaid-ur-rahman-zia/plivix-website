/**
 * Fallback when Supabase has no row or is offline.
 * Shape matches `public.site_settings` + `getSiteSettings()` merge.
 */
export const defaultSiteSettings = {
  id: 1,
  contact_email: "contact@plivix-tech.com",
  address: "1A Edmundson Street\nBlackburn, Lancashire\nBB2 1QN",
  location_tagline: "" /* empty = bilingual default from i18n */,
  hours: "",
  // Phone numbers are not shown on the site for now.
  phone_bd: "",
  phone_pk: "",
  socials: {
    linkedin: "https://www.linkedin.com/company/plivix",
    instagram: "https://www.instagram.com/plivix.technologies/",
    x: "https://x.com/plivix_tech",
    upwork: "https://www.upwork.com/agencies/1814949357398654976/",
  },
};

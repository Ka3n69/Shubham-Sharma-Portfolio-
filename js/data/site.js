/* ==========================================================================
   SITE SETTINGS — personal details used across every page.
   Replace every value marked [PLACEHOLDER]. Leave a value as "" to hide it.
   ========================================================================== */
window.SITE = {
  // true = hide anything that's still a placeholder (use this for the live site).
  // false = show placeholders as soft hints (handy while filling things in).
  launchMode: true,

  name: "Shubham Sharma",
  headline: "I shoot, edit and grow brands on video",
  subline: "Polished edits in hours, not days, using an AI-assisted workflow.",   // shown under the headline on the homepage
  location: "Hattiban, Lalitpur, Nepal",
  email: "il46oof@gmail.com",          // e.g. "name@example.com" — shown on Contact, About and CV
  phone: "+977 981-4774867",
  availability: "[PLACEHOLDER] e.g. Open to full-time roles and freelance projects",
  // About text: one string per paragraph. Shown on the About page (all) and homepage (first paragraph).
  // While this is empty and launchMode is on, the About page link is hidden.
  bio: [],
  socials: [
    // Remove any you don't use. Leave url "" to hide.
    { label: "LinkedIn",  url: "" },
    { label: "GitHub",    url: "https://github.com/Ka3n69" },
    { label: "YouTube",   url: "" },
    { label: "Instagram", url: "" }
  ]
};

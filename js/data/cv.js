/* ==========================================================================
   CV — edit this file to update the CV page. The layout updates itself.
   Keep it factual. Replace every [PLACEHOLDER]; delete entries you don't need.
   ========================================================================== */
window.CV = {
  // Path to a PDF copy, e.g. "assets/cv/shubham-sharma-cv.pdf". Leave "" until you upload one;
  // visitors can still use "Print / Save as PDF" in the meantime.
  pdf: "assets/cv/shubham-sharma-video-cv.pdf",
  pdfAlt: { label: "Developer CV (PDF)", url: "assets/cv/shubham-sharma-developer-cv.pdf" },

  summary: "Kathmandu-based video producer who handled a brand's video output end to end, from shooting and editing to scripting and posting, with top videos reaching 5 to 10x the channel's typical views.",

  experience: [
    {
      role: "Marketing Coordinator",
      org: "Mobilemandu",
      location: "Kathmandu",
      start: "Jun 2026",
      end: "Present",
      points: [
        "Sole video producer, shooting and editing 60+ Instagram Reels, 46 YouTube Shorts and 9 long-form YouTube videos in about 6 months",
        "Top YouTube videos reached 13K and 10K views, against a channel typical of 1 to 2K",
        "Scripted and hosted videos, and kept a steady posting rhythm of 2 to 3 reels a week",
        "Cross-posted short-form content to Instagram, TikTok and Facebook",
        "Delivered finished videos same-day using an AI-assisted editing workflow"
      ]
    }
  ],

  education: [
    { qualification: "B.Tech in Artificial Intelligence (in progress)", org: "GCST, Purbanchal University", start: "", end: "", points: [] },
    { qualification: "+2 Science", org: "KMC Balkumari", start: "", end: "", points: [] }
  ],

  // Group skills however you like; each group becomes a column.
  skills: [
    { group: "Video production",  items: ["Scriptwriting", "Shooting", "Hosting on camera", "AI-assisted editing", "YouTube and Instagram publishing"] },
    { group: "Game development",  items: ["Godot 4", "GDScript", "Level design", "Game prototyping"] },
    { group: "Software",          items: ["Python", "Flask", "pandas", "AI-assisted development"] },
    { group: "Systems",           items: ["Linux (Arch Linux as my daily system for a year)", "Command line", "Git and GitHub"] }
  ],

  tools: ["CapCut Pro", "Wondershare Filmora"],

  // Short CV project list. Use "id" to link to a project on this site, or "url" for an external link.
  projects: [
    { title: "Mobilemandu Data Scraper", description: "Built, with AI-assisted development, a Python and Flask price-comparison dashboard covering about 900 products across three competitor sites, used daily by the team", id: "mobilemandu-scraper" },
    { title: "Mistiri", description: "Built and run an AI-automated YouTube channel as a creative and technical experiment", id: "mistiri" }
  ],

  // Optional extras (certifications, languages). Delete the section by setting it to [].
  extras: [
    { heading: "Languages", items: ["English (fluent)", "Nepali (fluent)"] }
  ]
};

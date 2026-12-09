/* ==========================================================================
   PROJECTS — the single source for every project on the site.
   To add a project: copy one object below, change the fields, save. Done.
   It appears automatically on its category page, gets its own detail page
   (project.html?id=<id>), and shows on the homepage if featured: true.

   Fields
   ------
   id            unique, lowercase-with-dashes (used in the URL)
   title         project name
   category      "video" | "games" | "development"
   year          e.g. "2025"
   type          optional label, e.g. "Independent project", "Client work", "Personal project"
   featured      true to show under "Selected work" on the homepage
   placeholder   true while the entry is dummy content (shows a badge). Delete this line for real projects.
   summary       1–2 sentence overview for cards
   overview      longer description for the detail page (string or array of paragraphs)
   role          your role, e.g. "Editor & scriptwriter"
   contributions list of what you personally did
   tools         list of tools / technologies
   outcomes      list of real, verifiable results (leave [] if none)
   thumbnail     image path for the card, e.g. "assets/thumbnails/my-project.webp" ("" = placeholder box)
   media         list of { type: "image" | "youtube" | "video" | "embed", src, alt, caption }
                   image:   src = "assets/projects/my-project/shot-1.webp"
                   youtube: src = the video ID, e.g. "dQw4w9WgXcQ"
                   video:   src = "assets/videos/clip.mp4" (keep files small; prefer YouTube for long videos)
                   embed:   src = any https URL that allows iframes (e.g. a PDF report, Google Slides)
   links         list of { label, url } — GitHub repo, live demo, live game, report PDF, etc.
   ========================================================================== */
window.PROJECTS = [
  {
    id: "mobilemandu-scraper",
    title: "Mobilemandu Data Scraper",
    category: "development",
    type: "Built for Mobilemandu",
    year: "2026",
    featured: true,
    summary: "A price-comparison dashboard that reads Mobilemandu's live catalogue and checks every product against Hukut, Daraz and GBN Store, flagging where Mobilemandu is cheaper, where it's more than 5% above, and what competitors don't sell.",
    overview: [
      "Mobilemandu needed to know, product by product, how its prices compared with Nepal's other big electronics sellers. Checking by hand wasn't realistic across hundreds of phones, laptops, TVs and appliances.",
      "The tool loads Mobilemandu's own catalogue from the website, finds each product on three competitor sites, and shows a colour-coded table: green where Mobilemandu is cheaper, red where it's more than 5% above the lowest price. A full check covers about 900 products.",
      "Matching is strict on purpose. A Pro is never matched with a non-Pro, an 8/256GB phone never with the 12/256GB one, and a case never with the phone it fits. When the tool isn't sure, it doesn't guess a price. It puts the listing in a review queue so the team can confirm it or reject it."
    ],
    role: "Built and maintain it, using AI-assisted development",
    contributions: [
      "Scrapers for three competitor sites: Daraz's JSON search, plus Hukut and GBN Store via their product sitemaps, structured data and Next.js page data",
      "A matching checklist (item type, brand, storage, size, processor, model code) that learns sub-brands from Mobilemandu's catalogue, backed by a test suite of known product pairs",
      "A Flask dashboard with live results, a review queue for possible matches, shared team decisions, charts and an Excel export",
      "Rate-limit handling for Daraz: paced searches, a 3-day cache, and an automatic cooldown that resumes skipped products",
      "Health checks that spot when a competitor changes its website, and name the function to fix"
    ],
    tools: ["Python", "Flask", "pandas", "requests", "BeautifulSoup", "openpyxl"],
    outcomes: ["Used daily by the Mobilemandu team"],
    thumbnail: "",
    media: [],
    links: [{ label: "View the code on GitHub", url: "https://github.com/Ka3n69/Mobilemandu-Data-Scraper" }]
  },
  {
    id: "mistiri",
    title: "Mistiri: AI content channel",
    category: "video",
    type: "Independent project",
    year: "[PLACEHOLDER] e.g. 2025 – present",
    featured: true,
    summary: "A YouTube channel I own and run, built around an AI-automated production workflow with minimal manual editing. It's a showcase of the pipeline more than a views play.",
    overview: [
      "Mistiri is my own channel, set up to test how far an AI-driven content workflow can go: ideas, scripts and production are largely automated, with light editing on my side before publishing.",
      "[PLACEHOLDER] A sentence on how the pipeline works and what you learned building it."
    ],
    role: "Owner and creator (independent)",
    contributions: [
      "Designed and run the AI-automated production workflow",
      "Light video editing and final checks before publishing",
      "Publishing and channel management",
      "[PLACEHOLDER] Anything else, e.g. ideation prompts, thumbnails"
    ],
    tools: ["[PLACEHOLDER] AI tools used", "[PLACEHOLDER] Editing software"],
    // Real figures only, e.g. "1,234 subscribers (Dec 2026)". Leave empty until you have them.
    outcomes: [],
    thumbnail: "",
    media: [
      { type: "youtube", src: "", alt: "", caption: "[PLACEHOLDER] Add a video ID from the channel to embed it" },
      { type: "image",   src: "", alt: "", caption: "[PLACEHOLDER] Optional: a few thumbnails from the channel" }
    ],
    links: [
      { label: "Visit Mistiri on YouTube", url: "https://www.youtube.com/@thearchitector69" }
    ]
  },
  {
    id: "video-placeholder-1",
    title: "[PLACEHOLDER] Video project",
    category: "video",
    year: "",
    featured: true,
    placeholder: true,
    summary: "[PLACEHOLDER] Replace with a short summary of a real edit, YouTube video, short-form series or thumbnail set.",
    overview: ["[PLACEHOLDER] Describe the brief, the audience and your editing or storytelling approach."],
    role: "[PLACEHOLDER] Your role",
    contributions: ["[PLACEHOLDER] Scripting", "[PLACEHOLDER] Editing"],
    tools: ["[Tool]", "[Tool]"],
    outcomes: [],
    thumbnail: "",
    media: [{ type: "youtube", src: "", alt: "", caption: "Add a YouTube video ID to embed the video here" }],
    links: []
  },
  {
    id: "khet-explorer",
    title: "Khet Explorer",
    category: "games",
    type: "Team project (2 people)",
    year: "",
    featured: true,
    summary: "A top-down adventure demo: explore the world of Khet, fight mages and slimes, solve lever puzzles, and face two bosses, the Summoner and the Destroyer.",
    overview: [
      "Khet Explorer is a work-in-progress demo made with coder Aklesh Dahal and released on itch.io for Windows."
    ],
    role: "Art and level designer",
    contributions: ["Art", "Level design"],
    tools: [],
    outcomes: [],
    thumbnail: "assets/projects/khet-explorer/combat.webp",
    media: [
      { type: "image", src: "assets/projects/khet-explorer/combat.webp", alt: "Khet Explorer: the player fighting slimes and mages on a grassy island", caption: "Combat against slimes and mages" },
      { type: "image", src: "assets/projects/khet-explorer/shop.webp", alt: "Khet Explorer: the in-game shop selling potions for coins", caption: "Potion shop between rounds" },
      { type: "image", src: "assets/projects/khet-explorer/mages.webp", alt: "Khet Explorer: a wider view of the island with several enemies", caption: "" },
      { type: "image", src: "assets/projects/khet-explorer/portal.webp", alt: "Khet Explorer: a glowing portal on the grass", caption: "" },
      { type: "image", src: "assets/projects/khet-explorer/boss.webp", alt: "Khet Explorer: the player facing an enemy with a health bar beside a block of crates", caption: "" }
    ],
    links: [{ label: "Download on itch.io (Windows)", url: "https://akio888.itch.io/khet-explorer" }]
  },
  {
    id: "jetpack-joy-ride",
    title: "Jet Pack Joy Ride",
    category: "games",
    type: "Personal project",
    year: "2025 – 2026",
    featured: true,
    summary: "A 2D jetpack action game in Godot 4 with eight weapons, enemy types with their own behaviour, power-up chests and a lifesteal system.",
    overview: [
      "A long-running side project that I build in short bursts and track in a dev log in the repo.",
      "The player has a dash and a lifesteal mechanic. The arsenal covers a standard gun, a ricocheting gravity bouncer, a homing ring, a rocket minigun, a beam weapon, a sword, a shield and a nuke. Enemies include brutes, shielders and spawners."
    ],
    role: "Solo developer",
    contributions: [
      "Player movement with dash, and a lifesteal system",
      "Eight weapons, each with its own behaviour (homing, ricochet, rockets, melee, shield, area damage)",
      "Enemy types and spawners, plus power-up chests",
      "A dev log documenting progress and bugs along the way"
    ],
    tools: ["Godot 4", "GDScript"],
    outcomes: [],
    thumbnail: "",
    media: [],
    links: [{ label: "View the code on GitHub", url: "https://github.com/Ka3n69/jet_packj_jo_ride" }]
  },
  {
    id: "de-pong",
    title: "De-Pong: 3D Pong",
    category: "games",
    type: "20 Games Challenge",
    year: "",
    summary: "Pong played from a flat, 2D-style view but built in a 3D engine, so the court, paddles and walls are real 3D objects with their own behaviour.",
    overview: [
      "Made for the 20 Games Challenge. The idea was to build a 2D game inside a 3D engine: you play it like classic Pong, but the depth is visible, and working in 3D gives it some interesting behaviour.",
      "Includes a score display, a timer, a reset counter (R to reset) and a pause menu (Esc)."
    ],
    role: "",
    contributions: [],
    tools: [],
    outcomes: [],
    thumbnail: "assets/projects/de-pong/court.webp",
    media: [
      { type: "image", src: "assets/projects/de-pong/court.webp", alt: "De-Pong: a Pong court seen from the front, with 3D paddles and walls, score 2 to 0", caption: "A 2D-style view of a fully 3D court" },
      { type: "image", src: "assets/projects/de-pong/court-2.webp", alt: "De-Pong: the court during another match, score 1 to 0", caption: "" }
    ],
    links: [{ label: "Play on itch.io", url: "https://ka3n-1.itch.io/de-pong-3d-pong-for-the-20-games-challenge" }]
  },
  {
    id: "aeroplane-simulator",
    title: "Aeroplane Simulator",
    category: "games",
    type: "Personal project",
    year: "2025",
    summary: "A 3D flight prototype in Godot 4: bank and climb a glider through a city, a race course, a maze and pipe and loop obstacles, plus an orbiting solar-system scene.",
    overview: [
      "A playground for 3D flight feel. The plane always flies forward. Steering banks the model into the turn and eases back level when released, and the camera's field of view widens for a sense of speed."
    ],
    role: "Solo developer",
    contributions: [
      "Arcade flight controls with banking, a climb rate and a speed-based field-of-view change",
      "Several levels: a low-poly city, a race map, a maze, and pipe and loop obstacle courses",
      "An orbiting solar-system scene and a pause screen"
    ],
    tools: ["Godot 4", "GDScript"],
    outcomes: [],
    thumbnail: "",
    media: [],
    links: [{ label: "View the code on GitHub", url: "https://github.com/Ka3n69/aeroplane_simulator" }]
  },
  {
    id: "3d-platformer",
    title: "3D Platformer Prototype",
    category: "games",
    type: "Personal project",
    year: "2025",
    summary: "A first-person 3D platformer prototype in Godot 4 with sprinting, multi-jump, head bob and a field of view that widens with speed.",
    overview: [],
    role: "Solo developer",
    contributions: [
      "First-person character controller with mouse look, walk and sprint",
      "Multi-jump, head bob and a speed-based field-of-view change"
    ],
    tools: ["Godot 4", "GDScript"],
    outcomes: [],
    thumbnail: "",
    media: [],
    links: [{ label: "View the code on GitHub", url: "https://github.com/Ka3n69/Platformer_game" }]
  },
  {
    id: "development-placeholder-1",
    title: "[PLACEHOLDER] Software project",
    category: "development",
    year: "",
    featured: true,
    placeholder: true,
    summary: "[PLACEHOLDER] Replace with a short summary of a real Python tool, automation, web project or prototype.",
    overview: ["[PLACEHOLDER] Describe what it does, why you built it and how it works."],
    role: "[PLACEHOLDER] Your role",
    contributions: ["[PLACEHOLDER] What you built"],
    tools: ["Python", "[Tool]"],
    outcomes: [],
    thumbnail: "",
    media: [{ type: "image", src: "", alt: "", caption: "Add a screenshot or demo GIF" }],
    links: [{ label: "GitHub repository", url: "" }]
  }
];

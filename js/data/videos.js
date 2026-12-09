/* ==========================================================================
   VIDEOS — long-form and short-form sections on the Video Production page.
   Add one object per video. Everything except the video id is optional.

   Fields
   ------
   platform   "youtube" (default) | "tiktok" | "instagram"
   id         the video id:
                YouTube   youtube.com/watch?v=THIS_PART  or  youtube.com/shorts/THIS_PART
                TikTok    tiktok.com/@user/video/THIS_NUMBER
                Instagram instagram.com/reel/THIS_PART
   title      video title
   views      a NUMBER, e.g. 1250000 (shown as "1.25M views"). Real figures only.
   viewsAsOf  when you checked the count, e.g. "Dec 2026" (shown next to it)
   org        who it was made for / where it was published, e.g. a company or channel
   role       your part, e.g. "Edited & scripted"
   date       e.g. "Mar 2025"
   url        optional link if there's no embeddable id
   secondary  true = list it under "More long-form videos" in a smaller grid

   Combined views for each section are added up automatically from "views".
   Delete the placeholder entries once you've added real ones.
   ========================================================================== */
window.VIDEOS = {
  // Typical views per video on the channel, used for a conservative comparison:
  // a video shows "N× the channel's typical views" only when its real count is at
  // least twice the TOP of the typical range (N is rounded down).
  typical: {
    longform: { low: 1000, high: 2000, note: "Typical long-form video on the channel: 1–2K views" }
  },

  longform: [
    // Featured (top performers). View counts as given by Shubham, Dec 2026. Titles still to add.
    { platform: "youtube", id: "B97csp2tTnc", title: "[PLACEHOLDER] Video title", views: 13000, viewsAsOf: "Dec 2026", org: "", role: "Shot and edited the full video", date: "" },
    { platform: "youtube", id: "5Vm5-7IiRYk", title: "[PLACEHOLDER] Video title", views: 10000, viewsAsOf: "Dec 2026", org: "", role: "Shot and edited the full video", date: "" },
    { platform: "youtube", id: "HZiqU_0EC5k", title: "[PLACEHOLDER] Video title", views: 4000, viewsAsOf: "Dec 2026", org: "", role: "Shot the full video and hosted on camera (edited by someone else)", date: "" },
    { platform: "youtube", id: "OyAr1OyWog0", title: "[PLACEHOLDER] Video title", views: 4000, viewsAsOf: "Dec 2026", org: "", role: "Shot and edited the full video", date: "" },

    // More long-form work (shown smaller, under "More long-form videos"). Add  secondary: true  to move a video here.
    { secondary: true, platform: "youtube", id: "cdsl-vb6nHA", title: "[PLACEHOLDER] Video title", views: null, viewsAsOf: "", org: "", role: "", date: "" },
    { secondary: true, platform: "youtube", id: "WUkgBrc8V_c", title: "[PLACEHOLDER] Video title", views: null, viewsAsOf: "", org: "", role: "", date: "" },
    { secondary: true, platform: "youtube", id: "dNMSYgl6k5k", title: "[PLACEHOLDER] Video title", views: null, viewsAsOf: "", org: "", role: "", date: "" },
    { secondary: true, platform: "youtube", id: "DAHdN_gJqJU", title: "[PLACEHOLDER] Video title", views: null, viewsAsOf: "", org: "", role: "Wrote the script and edited the full video (hosted by someone else)", date: "" },
    { secondary: true, platform: "youtube", id: "eUSbXwjOBRo", title: "[PLACEHOLDER] Video title", views: null, viewsAsOf: "", org: "", role: "Made the whole video myself", date: "" }
  ],
  // Optional full YouTube playlist per section, shown as a "Browse all" player below it.
  playlists: {
    shortform: { id: "PLBHgv6nkNkcY", label: "Full YouTube Shorts playlist (46 videos): I scripted, filmed and edited them all, some with other people hosting" }
  },

  shortform: [
    // All 61 Instagram Reels (Jun–Dec 2026, newest first after the 8 picks). No view counts by choice.
    { platform: "instagram", id: "Dgp2BNKFVtg", title: "", views: null, org: "", role: "", date: "Dec 2026" },
    { platform: "instagram", id: "DgH7xytDbGZ", title: "", views: null, org: "", role: "", date: "Nov 2026" },
    { platform: "instagram", id: "DfcDWGZD6-B", title: "", views: null, org: "", role: "", date: "Nov 2026" },
    { platform: "instagram", id: "De_6Fc2jVNw", title: "", views: null, org: "", role: "", date: "Oct 2026" },
    { platform: "instagram", id: "DdObxVulTAW", title: "", views: null, org: "", role: "", date: "Sep 2026" },
    { platform: "instagram", id: "DcGl5dcgIU_", title: "", views: null, org: "", role: "", date: "Aug 2026" },
    { platform: "instagram", id: "DbVTpTvCfj6", title: "", views: null, org: "", role: "", date: "Jul 2026" },
    { platform: "instagram", id: "DZ4MdWNFeCh", title: "", views: null, org: "", role: "", date: "Jun 2026" },
    { platform: "instagram", id: "DgpT_6_mWfy", title: "", views: null, org: "", role: "", date: "Dec 2026", secondary: true },
    { platform: "instagram", id: "Dgmv9j3DCa4", title: "", views: null, org: "", role: "", date: "Dec 2026", secondary: true },
    { platform: "instagram", id: "DgfAflVCEIa", title: "", views: null, org: "", role: "", date: "Dec 2026", secondary: true },
    { platform: "instagram", id: "DgaYEBwlexZ", title: "", views: null, org: "", role: "", date: "Dec 2026", secondary: true },
    { platform: "instagram", id: "DgaD-rjk_TB", title: "", views: null, org: "", role: "", date: "Dec 2026", secondary: true },
    { platform: "instagram", id: "DgXRkt9k5nB", title: "", views: null, org: "", role: "", date: "Nov 2026", secondary: true },
    { platform: "instagram", id: "DgKbvsLDbZI", title: "", views: null, org: "", role: "", date: "Nov 2026", secondary: true },
    { platform: "instagram", id: "DgIV2ReDDfc", title: "", views: null, org: "", role: "", date: "Nov 2026", secondary: true },
    { platform: "instagram", id: "DgHvO7im642", title: "", views: null, org: "", role: "", date: "Nov 2026", secondary: true },
    { platform: "instagram", id: "DgFS08oD9hZ", title: "", views: null, org: "", role: "", date: "Nov 2026", secondary: true },
    { platform: "instagram", id: "Df2H5wEFftQ", title: "", views: null, org: "", role: "", date: "Nov 2026", secondary: true },
    { platform: "instagram", id: "Df1ytIziKWn", title: "", views: null, org: "", role: "", date: "Nov 2026", secondary: true },
    { platform: "instagram", id: "DfzPjkTiEo8", title: "", views: null, org: "", role: "", date: "Nov 2026", secondary: true },
    { platform: "instagram", id: "Dfmnsruj8dj", title: "", views: null, org: "", role: "", date: "Nov 2026", secondary: true },
    { platform: "instagram", id: "DfmizNTgMYq", title: "", views: null, org: "", role: "", date: "Nov 2026", secondary: true },
    { platform: "instagram", id: "Dfe-KYLAg9I", title: "", views: null, org: "", role: "", date: "Nov 2026", secondary: true },
    { platform: "instagram", id: "DfZejlaDvvS", title: "", views: null, org: "", role: "", date: "Nov 2026", secondary: true },
    { platform: "instagram", id: "DfXI8VijxHS", title: "", views: null, org: "", role: "", date: "Nov 2026", secondary: true },
    { platform: "instagram", id: "DfT0qnnCsbI", title: "", views: null, org: "", role: "", date: "Nov 2026", secondary: true },
    { platform: "instagram", id: "DfPZKkNglOl", title: "", views: null, org: "", role: "", date: "Nov 2026", secondary: true },
    { platform: "instagram", id: "DfPNDhuknuj", title: "", views: null, org: "", role: "", date: "Nov 2026", secondary: true },
    { platform: "instagram", id: "DfMcLAOEzvu", title: "", views: null, org: "", role: "", date: "Nov 2026", secondary: true },
    { platform: "instagram", id: "DfJdmaJG51t", title: "", views: null, org: "", role: "", date: "Oct 2026", secondary: true },
    { platform: "instagram", id: "DfE709giETn", title: "", views: null, org: "", role: "", date: "Oct 2026", secondary: true },
    { platform: "instagram", id: "Deqo6WLEu90", title: "", views: null, org: "", role: "", date: "Oct 2026", secondary: true },
    { platform: "instagram", id: "Deg14IXDqPE", title: "", views: null, org: "", role: "", date: "Oct 2026", secondary: true },
    { platform: "instagram", id: "Debp1DNjHS-", title: "", views: null, org: "", role: "", date: "Oct 2026", secondary: true },
    { platform: "instagram", id: "DeV5908CFhm", title: "", views: null, org: "", role: "", date: "Oct 2026", secondary: true },
    { platform: "instagram", id: "DeUYJDaFX-N", title: "", views: null, org: "", role: "", date: "Oct 2026", secondary: true },
    { platform: "instagram", id: "DdV0XQTie5G", title: "", views: null, org: "", role: "", date: "Sep 2026", secondary: true },
    { platform: "instagram", id: "DdTliDUipvY", title: "", views: null, org: "", role: "", date: "Sep 2026", secondary: true },
    { platform: "instagram", id: "DdQ-8m9jI3b", title: "", views: null, org: "", role: "", date: "Sep 2026", secondary: true },
    { platform: "instagram", id: "DdL-2JgkRF6", title: "", views: null, org: "", role: "", date: "Sep 2026", secondary: true },
    { platform: "instagram", id: "DdHB6p1if6A", title: "", views: null, org: "", role: "", date: "Sep 2026", secondary: true },
    { platform: "instagram", id: "DdHD5iUDLR0", title: "", views: null, org: "", role: "", date: "Sep 2026", secondary: true },
    { platform: "instagram", id: "DclpgBPDMzi", title: "", views: null, org: "", role: "", date: "Aug 2026", secondary: true },
    { platform: "instagram", id: "DciVlILEouR", title: "", views: null, org: "", role: "", date: "Aug 2026", secondary: true },
    { platform: "instagram", id: "DcgEOu1CPvC", title: "", views: null, org: "", role: "", date: "Aug 2026", secondary: true },
    { platform: "instagram", id: "DcdfacsE3ae", title: "", views: null, org: "", role: "", date: "Aug 2026", secondary: true },
    { platform: "instagram", id: "DcOHEpdFZ1s", title: "", views: null, org: "", role: "", date: "Aug 2026", secondary: true },
    { platform: "instagram", id: "Db2uUD4EZVQ", title: "", views: null, org: "", role: "", date: "Aug 2026", secondary: true },
    { platform: "instagram", id: "Dbr3waqiBu7", title: "", views: null, org: "", role: "", date: "Aug 2026", secondary: true },
    { platform: "instagram", id: "Dbp5tHeGDLc", title: "", views: null, org: "", role: "", date: "Aug 2026", secondary: true },
    { platform: "instagram", id: "DbqBiNBDwsu", title: "", views: null, org: "", role: "", date: "Aug 2026", secondary: true },
    { platform: "instagram", id: "Dbnxvc1iJQo", title: "", views: null, org: "", role: "", date: "Aug 2026", secondary: true },
    { platform: "instagram", id: "DblDsDhik8R", title: "", views: null, org: "", role: "", date: "Aug 2026", secondary: true },
    { platform: "instagram", id: "Dbh16cPDAQ8", title: "", views: null, org: "", role: "", date: "Aug 2026", secondary: true },
    { platform: "instagram", id: "DbYF6zBDimX", title: "", views: null, org: "", role: "", date: "Jul 2026", secondary: true },
    { platform: "instagram", id: "DbLNvBdCukM", title: "", views: null, org: "", role: "", date: "Jul 2026", secondary: true },
    { platform: "instagram", id: "DbA5_NeEycn", title: "", views: null, org: "", role: "", date: "Jul 2026", secondary: true },
    { platform: "instagram", id: "Da5KMKEmTeu", title: "", views: null, org: "", role: "", date: "Jul 2026", secondary: true },
    { platform: "instagram", id: "Dau8Rv-ksHB", title: "", views: null, org: "", role: "", date: "Jul 2026", secondary: true },
    { platform: "instagram", id: "DaF0EPDjZNA", title: "", views: null, org: "", role: "", date: "Jun 2026", secondary: true }
  ]
};

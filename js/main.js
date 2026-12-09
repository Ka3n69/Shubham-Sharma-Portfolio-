/* ==========================================================================
   main.js — navigation, and rendering of projects / CV / contact details
   from the data files in js/data/. You shouldn't need to edit this file
   to add content: edit js/data/*.js instead.
   ========================================================================== */
(function () {
  "use strict";

  document.documentElement.classList.remove("no-js");

  var SITE = window.SITE || {};
  var LAUNCH = SITE.launchMode !== false;
  var PROJECTS = (window.PROJECTS || []).filter(function (p) { return !(LAUNCH && p.placeholder); });
  var CV = window.CV || null;

  var CATEGORIES = {
    video:       { label: "Video Production", page: "video-production.html", dir: "video" },
    games:       { label: "Game Development", page: "game-development.html", dir: "games" },
    development: { label: "Development",      page: "development.html",      dir: "dev" }
  };

  /* ---------- helpers ---------- */
  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }
  // Text that still starts with [PLACEHOLDER] (or is just "[Something]") is shown
  // softly as a placeholder instead of shouting in capitals.
  function isPh(s) { return /^\s*\[[^\]]*\]/.test(String(s || "")); }
  function txt(s) {
    s = String(s == null ? "" : s);
    var m = s.match(/^\s*\[PLACEHOLDER(?::\s*([^\]]*))?\]\s*(.*)$/i);
    if (m && m[1]) return '<span class="ph">' + esc(m[1]) + "</span>" + (m[2] ? " " + esc(m[2]) : "");
    if (m) return '<span class="ph">' + esc(m[2] || "to be added") + "</span>";
    if (/^\s*\[[^\]]*\]\s*$/.test(s)) return '<span class="ph">' + esc(s.replace(/[\[\]]/g, "").trim()) + "</span>";
    return esc(s);
  }
  function safeUrl(u) {
    u = String(u || "").trim();
    if (!u) return "";
    if (/^(https?:|mailto:|tel:)/i.test(u) || /^[a-z0-9_\-./#?=&]+$/i.test(u)) return u;
    return "";
  }
  function isExternal(u) { return /^https?:/i.test(u); }
  function linkAttrs(u) { return isExternal(u) ? ' target="_blank" rel="noopener noreferrer"' : ""; }
  function list(items, cls) {
    items = (items || []).filter(Boolean);
    if (!items.length) return "";
    return '<ul class="' + (cls || "") + '">' + items.map(function (i) { return "<li>" + txt(i) + "</li>"; }).join("") + "</ul>";
  }
  function tags(items) {
    items = (items || []).filter(Boolean);
    if (!items.length) return "";
    return '<ul class="tag-list" aria-label="Tools">' + items.map(function (t) { return '<li class="tag">' + txt(t) + "</li>"; }).join("") + "</ul>";
  }
  function placeholderBox(text) { return '<div class="media-placeholder" role="img" aria-label="Image placeholder">' + esc(text || "Image coming soon") + "</div>"; }
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $all(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }

  /* ---------- navigation ---------- */
  function initNav() {
    var toggle = $(".menu-btn");
    var nav = $("#workspaces");
    if (!toggle || !nav) return;
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(open));
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("is-open")) {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.focus();
      }
    });
  }

  /* ---------- project card (reusable) ---------- */
  function projectCard(p) {
    var cat = CATEGORIES[p.category] || { label: p.category, dir: p.category };
    var thumb = safeUrl(p.thumbnail);
    var media = thumb
      ? '<img src="' + esc(thumb) + '" alt="" loading="lazy" decoding="async" width="640" height="360">'
      : '<div class="cover" aria-hidden="true"><span class="cover-title">' +
        esc(String(p.title || "").replace(/\[[^\]]*\]\s*/g, "").split(":")[0]) + "</span></div>";
    return (
      '<article class="win project-card">' +
        '<div class="win-title"><span>' + esc(cat.label) + "</span>" +
          (p.placeholder ? '<span class="badge-placeholder">Draft</span>' : "") + "</div>" +
        '<div class="media">' + media + "</div>" +
        '<div class="body">' +
          ((p.type || (p.year && !isPh(p.year))) ? '<div class="meta">' + [p.type ? esc(p.type) : "", p.year && !isPh(p.year) ? esc(p.year) : ""].filter(Boolean).join(" · ") + "</div>" : "") +
          '<h3><a href="project.html?id=' + encodeURIComponent(p.id) + '">' + txt(p.title) + "</a></h3>" +
          "<p>" + txt(p.summary) + "</p>" +
          tags((p.tools || []).slice(0, 4)) +
        "</div>" +
      "</article>"
    );
  }

  function renderProjectGrids() {
    $all("[data-projects]").forEach(function (el) {
      var filter = el.getAttribute("data-projects");
      var limit = parseInt(el.getAttribute("data-limit") || "0", 10);
      var items = PROJECTS.filter(function (p) {
        if (filter === "featured") return p.featured;
        if (filter === "all") return true;
        return p.category === filter;
      });
      if (limit) items = items.slice(0, limit);
      el.innerHTML = items.length
        ? items.map(projectCard).join("")
        : '<p class="empty-state">Work samples for this area are being added.</p>';
    });
  }

  /* ---------- project detail page ---------- */
  function mediaItem(m) {
    var src = String(m.src || "").trim();
    var cap = m.caption ? "<figcaption>" + txt(m.caption) + "</figcaption>" : "";
    var inner;
    if (!src) {
      inner = placeholderBox(m.type === "youtube" || m.type === "video" ? "Video coming soon" : "Image coming soon");
    } else if (m.type === "youtube") {
      inner = '<iframe src="https://www.youtube-nocookie.com/embed/' + encodeURIComponent(src) +
        '" title="' + esc(m.alt || "Video") + '" loading="lazy" allow="accelerometer; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>';
    } else if (m.type === "video") {
      inner = '<video src="' + esc(safeUrl(src)) + '" controls preload="metadata" playsinline></video>';
    } else if (m.type === "embed") {
      inner = '<iframe src="' + esc(safeUrl(src)) + '" title="' + esc(m.alt || "Embedded content") + '" loading="lazy"></iframe>';
    } else {
      inner = '<img src="' + esc(safeUrl(src)) + '" alt="' + esc(m.alt || "") + '" loading="lazy" decoding="async">';
    }
    return '<figure><div class="frame">' + inner + "</div>" + cap + "</figure>";
  }

  function renderProjectDetail() {
    var root = $("#project-detail");
    if (!root) return;
    var id = new URLSearchParams(location.search).get("id");
    var p = PROJECTS.filter(function (x) { return x.id === id; })[0];
    if (!p) {
      document.title = "Project not found · " + (SITE.name || "Portfolio");
      $("#project-title").textContent = "Project not found";
      $("#project-lede").textContent = "This project doesn't exist or has moved.";
      root.innerHTML = '<p><a class="btn" href="index.html#work">Back to all work</a></p>';
      return;
    }
    var cat = CATEGORIES[p.category] || { label: p.category, page: "index.html" };
    document.title = String(p.title).replace(/\[[^\]]*\]\s*/g, "") + " · " + cat.label + " · " + (SITE.name || "Portfolio");
    var desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute("content", p.summary || "");

    $("#crumb-category").textContent = cat.label;
    $("#crumb-category").setAttribute("href", cat.page);
    $("#project-title").innerHTML = txt(p.title);
    $("#project-lede").innerHTML = txt(p.summary) + (p.placeholder ? ' <span class="badge-placeholder">Draft</span>' : "");

    var overview = [].concat(p.overview || []).map(function (para) { return "<p>" + txt(para) + "</p>"; }).join("");
    var links = (p.links || []).filter(function (l) { return safeUrl(l.url); });

    root.innerHTML =
      '<div class="project-detail">' +
        '<section class="win">' +
          ((p.media || []).filter(function (m) { return !LAUNCH || String(m.src || "").trim(); }).length
            ? '<div class="project-gallery">' + (p.media || []).filter(function (m) { return !LAUNCH || String(m.src || "").trim(); }).map(mediaItem).join("") + "</div>" : "") +
          (overview ? '<section class="detail-block prose"><h2>Overview</h2>' + overview + "</section>" : "") +
          ((p.contributions || []).length ? '<section class="detail-block prose"><h2>My contributions</h2>' + list(p.contributions) + "</section>" : "") +
          ((p.outcomes || []).length ? '<section class="detail-block prose"><h2>Outcomes</h2>' + list(p.outcomes) + "</section>" : "") +
        "</section>" +
        '<aside class="win facts" aria-label="Project details"><h2 class="small-h">Project details</h2><dl>' +
          "<div><dt>Category</dt><dd><a href=\"" + esc(cat.page) + "\">" + esc(cat.label) + "</a></dd></div>" +
          (p.type ? "<div><dt>Type</dt><dd>" + esc(p.type) + "</dd></div>" : "") +
          (p.year ? "<div><dt>Year</dt><dd>" + txt(p.year) + "</dd></div>" : "") +
          (p.role ? "<div><dt>Role</dt><dd>" + txt(p.role) + "</dd></div>" : "") +
          ((p.tools || []).length ? "<div><dt>Tools</dt><dd>" + tags(p.tools) + "</dd></div>" : "") +
          (links.length ? "<div><dt>Links</dt><dd><ul class=\"contact-list\">" + links.map(function (l) {
            var u = safeUrl(l.url);
            return '<li><a href="' + esc(u) + '"' + linkAttrs(u) + ">" + esc(l.label || u) + "</a></li>";
          }).join("") + "</ul></dd></div>" : "") +
        "</dl></aside>" +
      "</div>";
  }

  /* ---------- contact details (any element with data-contact) ---------- */
  function renderContact() {
    $all("[data-contact]").forEach(function (el) {
      var rows = [];
      if (SITE.email) rows.push({ label: "Email", value: SITE.email, url: "mailto:" + SITE.email });
      if (SITE.phone) rows.push({ label: "Phone", value: SITE.phone, url: "tel:" + SITE.phone.replace(/\s+/g, "") });
      (SITE.socials || []).forEach(function (s) { if (safeUrl(s.url)) rows.push({ label: s.label, value: s.url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, ""), url: s.url }); });
      if (SITE.location && !isPh(SITE.location)) rows.push({ label: "Based in", value: SITE.location });
      el.innerHTML = rows.length
        ? '<ul class="contact-list">' + rows.map(function (r) {
            var u = safeUrl(r.url);
            return '<li class="contact-item"><span class="label">' + esc(r.label) + '</span><span class="value">' +
              (u ? '<a href="' + esc(u) + '"' + linkAttrs(u) + ">" + esc(r.value) + "</a>" : esc(r.value)) + "</span></li>";
          }).join("") + "</ul>"
        : LAUNCH ? '<p class="muted">Contact details coming soon.</p>'
        : '<ul class="contact-list">' + ["Email", "LinkedIn", "GitHub", "YouTube"].map(function (k) {
            return '<li class="contact-item"><span class="label">' + k + '</span><span class="value"><span class="ph">to be added</span></span></li>';
          }).join("") + "</ul>";
    });
    $all("[data-email-button]").forEach(function (a) {
      if (SITE.email) { a.setAttribute("href", "mailto:" + SITE.email); a.removeAttribute("aria-disabled"); }
    });
    $all("[data-site]").forEach(function (el) {
      var v = SITE[el.getAttribute("data-site")];
      if (v && !isPh(v)) { el.textContent = v; el.hidden = false; }
    });
  }

  /* ---------- CV ---------- */
  function cvEntry(when, title, org, points) {
    return '<div class="cv-entry"><div class="when">' + txt(when) + "</div><div><h3>" + txt(title) + "</h3>" +
      (org ? '<div class="org">' + txt(org) + "</div>" : "") + list(points) + "</div></div>";
  }
  function renderCV() {
    var root = $("#cv-content");
    if (!root || !CV) return;
    var out = [];
    if (CV.summary) out.push('<section class="cv-section"><h2>Professional summary</h2><p>' + txt(CV.summary) + "</p></section>");
    if ((CV.experience || []).length) out.push('<section class="cv-section"><h2>Work experience</h2>' + CV.experience.map(function (e) {
      var head = e.role && !isPh(e.role) ? e.role : (LAUNCH ? e.org : e.role || e.org);
      var sub = head === e.org ? (e.location || "") : e.org + (e.location ? ", " + e.location : "");
      return cvEntry(isPh(e.start) ? "[dates]" : e.start + " – " + e.end, head, sub, e.points);
    }).join("") + "</section>");
    if ((CV.education || []).length) out.push('<section class="cv-section"><h2>Education</h2>' + CV.education.map(function (e) {
      return cvEntry(!e.start ? "" : isPh(e.start) ? "[dates]" : e.start + (e.end ? " – " + e.end : ""), e.qualification, e.org, e.points);
    }).join("") + "</section>");
    if ((CV.skills || []).length) out.push('<section class="cv-section"><h2>Skills</h2><div class="cv-skills">' + CV.skills.map(function (g) {
      return "<div><h3>" + txt(g.group) + "</h3>" + tags(g.items) + "</div>";
    }).join("") + "</div></section>");
    if ((CV.tools || []).length) out.push('<section class="cv-section"><h2>Tools</h2>' + tags(CV.tools) + "</section>");
    if ((CV.projects || []).length) out.push('<section class="cv-section"><h2>Selected projects</h2><ul>' + CV.projects.map(function (p) {
      var href = p.id ? "project.html?id=" + encodeURIComponent(p.id) : safeUrl(p.url);
      var t = href ? '<a href="' + esc(href) + '"' + linkAttrs(href) + ">" + txt(p.title) + "</a>" : txt(p.title);
      return "<li><strong>" + t + "</strong>" + (p.description ? " — " + txt(p.description) : "") + "</li>";
    }).join("") + "</ul></section>");
    (CV.extras || []).forEach(function (x) {
      if ((x.items || []).length) out.push('<section class="cv-section"><h2>' + esc(x.heading) + "</h2>" + list(x.items) + "</section>");
    });
    root.innerHTML = out.join("");

    // PDF controls
    var pdf = safeUrl(CV.pdf);
    var dl = $("#cv-download");
    var pdfWrap = $("#cv-pdf");
    if (pdf && dl) {
      dl.setAttribute("href", pdf); dl.removeAttribute("aria-disabled"); dl.textContent = "Download CV (PDF)";
      var alt = CV.pdfAlt && safeUrl(CV.pdfAlt.url);
      if (alt) {
        var a2 = document.createElement("a");
        a2.className = "btn"; a2.href = alt; a2.setAttribute("download", ""); a2.textContent = CV.pdfAlt.label || "Other CV (PDF)";
        dl.after(a2);
      }
    }
    if (pdf && pdfWrap) {
      pdfWrap.hidden = false;
      $("#cv-pdf-frame").setAttribute("src", pdf);
    }
    var printBtn = $("#cv-print");
    if (printBtn) printBtn.addEventListener("click", function () { window.print(); });
  }

  /* ---------- video sections (long-form / short-form) ---------- */
  function fmtViews(n) {
    if (typeof n !== "number" || !isFinite(n) || n < 0) return "";
    if (n >= 1e9) return (n / 1e9).toFixed(n >= 1e10 ? 0 : 1).replace(/\.0$/, "") + "B";
    if (n >= 1e6) return (n / 1e6).toFixed(n >= 1e7 ? 1 : 2).replace(/\.?0+$/, "") + "M";
    if (n >= 1e3) return (n / 1e3).toFixed(n >= 1e4 ? 0 : 1).replace(/\.0$/, "") + "K";
    return String(n);
  }
  function embedUrl(v) {
    var id = encodeURIComponent(String(v.id || "").trim());
    if (!id) return "";
    if (v.platform === "tiktok") return "https://www.tiktok.com/embed/v2/" + id;
    if (v.platform === "instagram") return "https://www.instagram.com/reel/" + id + "/embed";
    return "https://www.youtube-nocookie.com/embed/" + id + "?autoplay=1&rel=0";
  }
  function posterUrl(v) {
    if ((v.platform || "youtube") !== "youtube" || !v.id) return "";
    return "https://i.ytimg.com/vi/" + encodeURIComponent(v.id) + "/hqdefault.jpg";
  }
  function videoCard(v, vertical, typ) {
    var src = embedUrl(v), poster = posterUrl(v), views = fmtViews(v.views);
    var mult = (typ && typeof v.views === "number" && typ.high) ? Math.floor(v.views / typ.high) : 0;
    var screen;
    if (src) {
      // Click-to-load keeps the page fast: no player loads until someone presses play.
      screen = '<button class="play" type="button" data-embed="' + esc(src) + '" aria-label="Play: ' + esc(String(v.title || "video").replace(/\[[^\]]*\]\s*/g, "")) + '">' +
        (poster ? '<img src="' + esc(poster) + '" alt="" loading="lazy" decoding="async" onerror="this.remove()">' : "") +
        (!poster ? '<span class="play-platform">' + esc(v.platform === "instagram" ? "Instagram Reel" : v.platform === "tiktok" ? "TikTok" : "Video") + "</span>" : "") +
        '<span class="play-icon" aria-hidden="true">▶</span></button>';
    } else {
      screen = placeholderBox("Video coming soon");
    }
    var link = safeUrl(v.url);
    return '<article class="win video-card' + (vertical ? " vertical" : "") + '">' +
      '<div class="screen">' + screen + "</div>" +
      '<div class="vbody">' +
        (v.title ? '<h3>' : '<h3 hidden>') + (link ? '<a href="' + esc(link) + '"' + linkAttrs(link) + ">" + txt(v.title) + "</a>" : txt(v.title)) + "</h3>" +
        '<div class="vmeta">' +
          (views ? '<span class="views">▶ ' + views + ' views</span>' : '<span class="views ph">views</span>') +
          (mult >= 2 ? '<span class="mult">' + mult + "× the channel's typical</span>" : "") +
          (v.viewsAsOf ? "<span>as of " + esc(v.viewsAsOf) + "</span>" : "") +
          (v.org ? "<span>" + txt(v.org) + "</span>" : "") +
          (v.date ? "<span>" + esc(v.date) + "</span>" : "") +
        "</div>" +
        (v.role ? '<p class="vrole">' + txt(v.role) + "</p>" : "") +
      "</div></article>";
  }
  function renderVideos() {
    var V = window.VIDEOS;
    $all("[data-videos]").forEach(function (el) {
      var kind = el.getAttribute("data-videos");
      var items = ((V && V[kind]) || []).filter(function (v) { return !LAUNCH || v.id || v.url; });
      var vertical = kind === "shortform";
      var typ = V && V.typical && V.typical[kind];
      var plain = el.hasAttribute("data-limit");
      var main = items.filter(function (v) { return !v.secondary; });
      var more = plain ? [] : items.filter(function (v) { return v.secondary; });
      if (plain) main = main.slice(0, parseInt(el.getAttribute("data-limit"), 10) || main.length);
      el.innerHTML = main.length ? main.map(function (v) { return videoCard(v, vertical, typ); }).join("")
        : '<p class="empty-state">Videos are being added.</p>';
      if (more.length) {
        var moreEl = document.createElement("div");
        var cap = 8, extra = more.length > cap + 2;
        moreEl.innerHTML = '<h3 class="label sub"><span>More ' + (vertical ? "short-form" : "long-form") + ' videos</span></h3>' +
          '<div class="video-grid compact' + (vertical ? " shorts" : "") + '">' + more.map(function (v, i) {
            var c = videoCard(v, vertical, typ);
            return extra && i >= cap ? c.replace('<article class="', '<article hidden data-more class="') : c;
          }).join("") + "</div>" +
          (extra ? '<p class="show-more"><button type="button" class="btn btn-ghost" data-show-more>Show all ' + more.length + " more</button></p>" : "");
        el.after.apply(el, Array.prototype.slice.call(moreEl.childNodes));
      }
      var total = items.reduce(function (a, v) { return a + (typeof v.views === "number" ? v.views : 0); }, 0);
      var out = document.querySelector('[data-videos-total="' + kind + '"]');
      var counted = items.filter(function (v) { return typeof v.views === "number"; }).length;
      if (out) out.textContent = !total ? items.length + " videos"
        : counted < items.length ? fmtViews(total) + " views across the top " + counted + " · " + items.length + " videos"
        : fmtViews(total) + " combined views · " + items.length + " videos";
      var pl = !plain && V && V.playlists && V.playlists[kind];
      if (pl && pl.id) {
        var wrap = document.createElement("div");
        var pid = encodeURIComponent(pl.id);
        wrap.className = "win playlist";
        wrap.innerHTML = '<div class="playlist-head"><h3>' + esc(pl.label || "Full playlist") + "</h3>" +
          '<a href="https://www.youtube.com/playlist?list=' + pid + '" target="_blank" rel="noopener noreferrer">Open on YouTube →</a></div>' +
          '<div class="screen"><button class="play" type="button" data-embed="https://www.youtube-nocookie.com/embed/videoseries?list=' + pid + '&autoplay=1" aria-label="Play the playlist">' +
          '<span class="play-icon" aria-hidden="true">▶</span><span class="play-text">Play the whole playlist here</span></button></div>';
        var anchor = el;
        while (anchor.nextElementSibling && anchor.nextElementSibling.classList.contains("label") && anchor.nextElementSibling.classList.contains("sub")) anchor = anchor.nextElementSibling.nextElementSibling;
        if (anchor.nextElementSibling && anchor.nextElementSibling.classList.contains("show-more")) anchor = anchor.nextElementSibling;
        anchor.after(wrap);
      }
      if (!plain && typ && typ.note) {
        var n = document.createElement("p");
        n.className = "typical-note";
        n.textContent = typ.note;
        el.before(n);
      }
    });
    document.addEventListener("click", function (e) {
      var sm = e.target.closest && e.target.closest("[data-show-more]");
      if (sm) {
        var grid = sm.parentNode.previousElementSibling;
        Array.prototype.forEach.call(grid.querySelectorAll("[data-more]"), function (a) { a.hidden = false; });
        sm.parentNode.remove();
        return;
      }
      var b = e.target.closest && e.target.closest("button.play[data-embed]");
      if (!b) return;
      var f = document.createElement("iframe");
      f.src = b.getAttribute("data-embed");
      f.title = b.getAttribute("aria-label") || "Video";
      f.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
      f.allowFullscreen = true;
      b.replaceWith(f);
    });
  }

  /* ---------- full video list: table + CSV download, built from videos.js ---------- */
  function videoRows() {
    var V = window.VIDEOS || {}, rows = [];
    function link(v) {
      if (v.url) return v.url;
      if (v.platform === "instagram") return "https://www.instagram.com/reel/" + v.id + "/";
      if (v.platform === "tiktok") return "https://www.tiktok.com/video/" + v.id;
      return "https://www.youtube.com/watch?v=" + v.id;
    }
    function clean(x) { return x && !isPh(x) ? String(x) : ""; }
    [["longform", "Long-form"], ["shortform", "Short-form"]].forEach(function (k) {
      (V[k[0]] || []).filter(function (v) { return v.id || v.url; }).forEach(function (v) {
        rows.push([v.platform === "instagram" ? "Instagram" : v.platform === "tiktok" ? "TikTok" : "YouTube", k[1],
          clean(v.title), link(v), clean(v.role), typeof v.views === "number" ? String(v.views) : "", clean(v.viewsAsOf), clean(v.date)]);
      });
    });
    var pl = V.playlists || {};
    Object.keys(pl).forEach(function (k) {
      if (pl[k] && pl[k].id) rows.push(["YouTube", "Playlist", pl[k].label || "Playlist", "https://www.youtube.com/playlist?list=" + pl[k].id, "", "", "", ""]);
    });
    return rows;
  }
  function renderVideoSheet() {
    var tableEl = document.querySelector("[data-video-table]"), btn = document.querySelector("[data-video-csv]");
    if (!tableEl && !btn) return;
    var head = ["Platform", "Format", "Title", "Link", "My role", "Views", "Views as of", "Posted"];
    var rows = videoRows();
    if (tableEl) {
      tableEl.innerHTML = '<table class="sheet"><thead><tr>' + head.map(function (h) { return "<th>" + h + "</th>"; }).join("") + "</tr></thead><tbody>" +
        rows.map(function (r) {
          return "<tr>" + r.map(function (c, i) {
            if (i === 3) return '<td><a href="' + esc(c) + '" target="_blank" rel="noopener noreferrer">Open</a></td>';
            if (i === 5 && c) return "<td>" + Number(c).toLocaleString("en-US") + "</td>";
            return "<td>" + esc(c) + "</td>";
          }).join("") + "</tr>";
        }).join("") + "</tbody></table>";
    }
    if (btn) btn.addEventListener("click", function () {
      var csv = [head].concat(rows).map(function (r) {
        return r.map(function (c) { c = String(c); return /[",\n]/.test(c) ? '"' + c.replace(/"/g, '""') + '"' : c; }).join(",");
      }).join("\r\n");
      var a = document.createElement("a");
      a.href = URL.createObjectURL(new Blob(["\ufeff" + csv], { type: "text/csv;charset=utf-8" }));
      a.download = ((SITE.name || "videos").replace(/\s+/g, "-") + "-videos.csv").toLowerCase();
      document.body.appendChild(a); a.click(); a.remove();
    });
  }

  /* ---------- bio (About page + homepage) ---------- */
  function renderBio() {
    var bio = [].concat(SITE.bio || []).filter(function (x) { return x && !isPh(x); });
    if (bio.length) {
      $all("[data-bio]").forEach(function (el) {
        var paras = el.getAttribute("data-bio") === "first" ? bio.slice(0, 1) : bio;
        el.innerHTML = paras.map(function (t) { return "<p>" + esc(t) + "</p>"; }).join("");
      });
    } else if (LAUNCH) {
      $all("[data-needs-bio]").forEach(function (el) { el.hidden = true; });
    }
  }

  /* ---------- launch mode: hide whatever is still a placeholder ---------- */
  function visibleText(el) {
    var c = el.cloneNode(true);
    Array.prototype.forEach.call(c.querySelectorAll(".ph, [hidden], .visually-hidden"), function (n) { n.remove(); });
    return c.textContent.replace(/[\s·—–\-/|,.:]+/g, "");
  }
  function cleanPlaceholders() {
    if (!LAUNCH) return;
    $all(".ph").forEach(function (ph) {
      var box = ph.closest("li, dd, p, figcaption, h1, h2, h3, .org, .when, .vmeta > span, .tag, figure");
      if (box && !visibleText(box)) {
        var hideBox = box.tagName === "FIGCAPTION" ? box : box;
        hideBox.hidden = true;
        if (box.tagName === "DD" && box.previousElementSibling && box.previousElementSibling.tagName === "DT") box.previousElementSibling.hidden = true;
        if (box.classList.contains("tag")) box.style.display = "none";
      } else {
        ph.remove();
      }
    });
    // Lists, tag lists and CV entries left with nothing visible
    $all("ul, .tag-list, .cv-entry, .cv-skills > div, .detail-block, .cv-section, .facts dl > div").forEach(function (el) {
      if (!visibleText(el) && !el.querySelector("iframe, img, video, button, a[href]")) el.hidden = true;
    });
    $all(".cv-section").forEach(function (sec) {
      var body = sec.cloneNode(true); var h = body.querySelector("h2"); if (h) h.remove();
      Array.prototype.forEach.call(body.querySelectorAll("[hidden]"), function (n) { n.remove(); });
      if (!body.textContent.trim() && !body.querySelector("iframe")) sec.hidden = true;
    });
    // Empty grids: hide them and their heading
    $all("[data-projects], [data-videos]").forEach(function (g) {
      if (!g.querySelector(".win, .empty-state")) {
        g.hidden = true;
        var prev = g.previousElementSibling;
        while (prev && (prev.classList.contains("typical-note"))) { prev.hidden = true; prev = prev.previousElementSibling; }
        if (prev && prev.classList.contains("label")) prev.hidden = true;
      }
    });
    // Label + value pairs whose value is now empty
    $all(".facts dl > div, .cv-skills > div").forEach(function (el) {
      var val = el.querySelector("dd, .tag-list");
      if (val && (val.hidden || (!visibleText(val) && !val.querySelector("a[href], img, iframe")))) el.hidden = true;
    });
    var cvc = $("#cv-content");
    if (cvc && !$all(".cv-section:not([hidden])", cvc).length) {
      cvc.innerHTML = '<p class="empty-state">The full CV is being updated. In the meantime, get in touch and I\'ll send a copy.</p>';
    }
    var dl = $("#cv-download");
    if (dl && dl.getAttribute("aria-disabled") === "true") dl.hidden = true;
    $all(".cv-skills").forEach(function (el) {
      if (!$all(":scope > div:not([hidden])", el).length) { var sec = el.closest(".cv-section"); if (sec) sec.hidden = true; }
    });
  }

  /* ---------- footer year ---------- */
  function renderYear() { $all("[data-year]").forEach(function (el) { el.textContent = new Date().getFullYear(); }); }

  /* ---------- bar clock ---------- */
  function initClock() {
    var els = $all("[data-clock]");
    if (!els.length) return;
    function tick() {
      var d = new Date();
      var t = String(d.getHours()).padStart(2, "0") + ":" + String(d.getMinutes()).padStart(2, "0");
      els.forEach(function (el) { el.textContent = t; });
    }
    tick(); setInterval(tick, 15000);
  }

  /* ---------- keyboard shortcuts: 1–8 switch workspace, letters on buttons ---------- */
  function initKeys() {
    document.addEventListener("keydown", function (e) {
      if (e.metaKey || e.ctrlKey || e.altKey || e.defaultPrevented) return;
      var t = e.target;
      if (t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))) return;
      var key = (e.key || "").toLowerCase();
      if (!key || key.length !== 1) return;
      var el = document.querySelector('[data-key="' + key.replace(/"/g, "") + '"]:not([aria-disabled="true"])');
      if (!el) return;
      e.preventDefault();
      el.click();
    });
  }

  initNav();
  initClock();
  initKeys();
  renderProjectGrids();
  renderProjectDetail();
  renderContact();
  renderCV();
  renderVideos();
  renderVideoSheet();
  renderBio();
  cleanPlaceholders();
  renderYear();
})();

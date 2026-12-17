(function () {
  "use strict";

  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var esc = function (s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  };
  var page = document.body.dataset.page || "";
  var navPage = page === "project" ? "projects" : page;

  function currentTheme() {
    return document.documentElement.dataset.theme ||
      (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
  }
  function setTheme(t) {
    document.documentElement.dataset.theme = t;
    try { localStorage.setItem("theme", t); } catch (e) {}
    document.dispatchEvent(new Event("themechange"));
  }

  var NAV = [
    ["projects.html", "Projects", "projects"],
    ["drawings.html", "Drawings", "drawings"],
    ["study.html", "Study", "study"],
    ["formulae.html", "Formulae & Calculator", "formulae"],
    ["gallery.html", "Gallery", "gallery"],
    ["index.html#resume", "Resume", ""],
    ["index.html#contact", "Contact", ""]
  ];

  function renderLayout() {
    var header = $("#site-header");
    if (header) {
      header.className = "site-header";
      header.innerHTML =
        '<div class="wrap bar">' +
          '<a class="logo" href="index.html">' + esc(profile.name) + '</a>' +
          '<nav aria-label="Main">' +
            NAV.map(function (n) {
              return '<a href="' + n[0] + '"' + (n[2] && n[2] === navPage ? ' aria-current="page"' : '') + '>' + n[1] + '</a>';
            }).join("") +
          '</nav>' +
          '<button class="theme" id="themeBtn" type="button"></button>' +
        '</div>';

      var btn = $("#themeBtn");
      var label = function () {
        btn.textContent = currentTheme() === "dark" ? "Light mode" : "Dark mode";
      };
      label();
      btn.addEventListener("click", function () {
        setTheme(currentTheme() === "dark" ? "light" : "dark");
        label();
      });
    }

    var footer = $("#site-footer");
    if (footer) {
      footer.className = "site-footer";
      footer.innerHTML =
        '<div class="wrap"><span>' + esc(profile.name) + '</span>' +
        '<span>&copy; ' + new Date().getFullYear() + '</span></div>';
    }
  }

  function cellsHTML(p) {
    return '<div><dt>Status</dt><dd>' + esc(p.status) + '</dd></div>' +
      (p.year ? '<div><dt>Year</dt><dd>' + esc(p.year) + '</dd></div>' : '') +
      '<div><dt>Built with</dt><dd>' + esc(p.stack) + '</dd></div>';
  }

  function sheetHTML(p) {
    var img = p.image
      ? '<a class="sheet-img" href="project.html?id=' + p.id + '" tabindex="-1" aria-hidden="true">' +
        '<img src="' + esc(p.image) + '" alt="" loading="lazy"></a>'
      : '';
    return '<article class="sheet' + (p.image ? '' : ' no-img') + '">' + img +
      '<div class="sheet-main">' +
        '<div class="sheet-text"><h3><a href="project.html?id=' + p.id + '">' + esc(p.title) + '</a></h3>' +
        '<p>' + esc(p.summary) + '</p></div>' +
        '<dl class="titleblock">' + cellsHTML(p) + '</dl>' +
      '</div></article>';
  }

  function noteHTML(n) {
    var action = n.file
      ? '<a class="btn" href="' + esc(n.file) + '" target="_blank" rel="noopener" download>Download ' + esc(n.kind || "file") + '</a>'
      : '<span class="muted">File coming soon</span>';
    return '<article class="note"><div>' +
      '<h3>' + esc(n.title) + '</h3>' +
      '<p>' + esc(n.desc) + '</p>' +
      '<small>' + esc(n.course) + ' · ' + esc(n.kind || "Study material") +
      ' · Year/semester: ' + esc(n.year || "Not specified") + '/' + esc(n.semester || "Not specified") +
      '</small></div>' + action + '</article>';
  }

  function openLightbox(src, caption) {
    var box = $("#lightbox");
    $("#lbImg").src = src;
    $("#lbImg").alt = caption;
    $("#lbCap").textContent = caption;
    var full = $("#lbOpen");
    if (full) full.href = src;
    box.showModal();
  }
  function setupLightbox() {
    var box = $("#lightbox");
    var close = $("#lbClose");
    if (close) close.addEventListener("click", function () { box.close(); });
    if (box) box.addEventListener("click", function (e) { if (e.target === box) box.close(); });
  }

  function drawScope(canvas) {
    var ctx = canvas.getContext("2d");
    var reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    var t = 0, w = 0, h = 0;

    function css(name) {
      return getComputedStyle(document.documentElement).getPropertyValue(name).trim();
    }
    function resize() {
      var dpr = window.devicePixelRatio || 1;
      w = canvas.clientWidth; h = canvas.clientHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    function frame() {
      ctx.clearRect(0, 0, w, h);

      ctx.lineWidth = 1;
      ctx.strokeStyle = css("--grid");
      ctx.beginPath();
      for (var gx = 0; gx <= w; gx += 40) { ctx.moveTo(gx, 0); ctx.lineTo(gx, h); }
      for (var gy = 0; gy <= h; gy += 40) { ctx.moveTo(0, gy); ctx.lineTo(w, gy); }
      ctx.stroke();

      var mid = h / 2, unit = h * 0.19, cycles = w < 500 ? 1.5 : 2.5, phi = 0.9;
      var v1 = function (x) { return Math.sin((x / w) * cycles * 2 * Math.PI - t); };
      var v2 = function (x) { return 0.8 * Math.sin((x / w) * cycles * 2 * Math.PI - t + phi); };

      function trace(fn, color, width) {
        ctx.beginPath();
        for (var x = 0; x <= w; x += 2) {
          var y = mid - unit * fn(x);
          if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = color; ctx.lineWidth = width; ctx.stroke();
      }
      trace(v1, css("--v1"), 2);
      trace(v2, css("--v2"), 2);
      trace(function (x) { return v1(x) + v2(x); }, css("--sum"), 3);

      var items = [["v1", css("--v1")], ["v2", css("--v2")], ["v1 + v2", css("--sum")]];
      ctx.font = '600 14px "IBM Plex Sans", sans-serif';
      ctx.textBaseline = "middle";
      items.forEach(function (it, i) {
        var y = 20 + i * 22;
        ctx.strokeStyle = it[1]; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(14, y); ctx.lineTo(36, y); ctx.stroke();
        ctx.fillStyle = css("--ink");
        ctx.fillText(it[0], 44, y);
      });
    }
    function loop() { t += 0.025; frame(); requestAnimationFrame(loop); }

    resize(); frame();
    if (!reduce) requestAnimationFrame(loop);
    window.addEventListener("resize", function () { resize(); frame(); });
    document.addEventListener("themechange", frame);
  }

  function renderHome() {
    $("#heroName").textContent = profile.name;
    $("#heroTagline").textContent = profile.title + ". " + profile.tagline;
    $("#heroResume").href = resume.file;

    var scope = $("#scope");
    if (scope) drawScope(scope);

    $("#aboutText").innerHTML = profile.about.map(function (p) { return "<p>" + esc(p) + "</p>"; }).join("");
    $("#skills").innerHTML = Object.keys(profile.skills).map(function (k) {
      return "<div><dt>" + esc(k) + "</dt><dd>" + esc(profile.skills[k]) + "</dd></div>";
    }).join("");

    var featured = projects.filter(function (p) { return p.featured; });
    if (!featured.length) featured = projects.slice(0, 3);
    $("#featuredList").innerHTML = featured.slice(0, 3).map(sheetHTML).join("");
    $("#studyPreview").innerHTML = study.slice(0, 3).map(noteHTML).join("");

    function rows(title, list) {
      return '<div><strong>' + title + '</strong></div>' + list.map(function (e) {
        return '<div><strong>' + esc(e.what) + '</strong><span>' + esc(e.where) + ', ' + esc(e.when) + '</span></div>';
      }).join("");
    }
    $("#resumeInfo").innerHTML =
      rows("Education", resume.education) +
      rows("Industrial attachment", resume.experience) +
      '<div><strong>Highlights</strong></div>' +
      resume.highlights.map(function (h) { return '<div><span>' + esc(h) + '</span></div>'; }).join("");
    $("#resumeDownload").href = resume.file;
    $("#resumeUpdated").textContent = "Updated " + resume.updated;

    var links = [];
    if (profile.email) links.push('<a href="mailto:' + esc(profile.email) + '">' + esc(profile.email) + '</a>');
    if (profile.whatsapp) links.push('<a href="https://wa.me/' + esc(profile.whatsapp) + '" target="_blank" rel="noopener">WhatsApp</a>');
    if (profile.tiktok) links.push('<a href="' + esc(profile.tiktok) + '" target="_blank" rel="noopener">Project videos on TikTok</a>');
    if (profile.github) links.push('<a href="' + esc(profile.github) + '" target="_blank" rel="noopener">GitHub</a>');
    if (profile.linkedin) links.push('<a href="' + esc(profile.linkedin) + '" target="_blank" rel="noopener">LinkedIn</a>');
    $("#contactList").innerHTML = links.join("");
    $("#contactEmail").href = "mailto:" + profile.email;
  }

  function renderProjects() {
    var list = $("#projectList");
    var chips = $("#tagChips");
    var tags = ["All"];
    projects.forEach(function (p) {
      p.tags.forEach(function (t) { if (tags.indexOf(t) === -1) tags.push(t); });
    });
    var active = "All";

    function draw() {
      var shown = projects.filter(function (p) { return active === "All" || p.tags.indexOf(active) !== -1; });
      list.innerHTML = shown.length ? shown.map(sheetHTML).join("") : '<p class="empty">No projects with this tag yet.</p>';
      chips.innerHTML = tags.map(function (t) {
        return '<button class="chip" type="button" aria-pressed="' + (t === active) + '" data-tag="' + esc(t) + '">' + esc(t) + '</button>';
      }).join("");
    }
    chips.addEventListener("click", function (e) {
      var b = e.target.closest("button[data-tag]");
      if (!b) return;
      active = b.dataset.tag;
      draw();
    });
    draw();
  }

  function renderProjectDetail() {
    var box = $("#projectDetail");
    var id = Number(new URLSearchParams(location.search).get("id"));
    var p = projects.find(function (x) { return x.id === id; });

    if (!p) {
      box.innerHTML = '<p class="empty">Project not found. <a href="projects.html">Back to all projects</a></p>';
      return;
    }
    document.title = p.title + " | " + profile.name;

    var links = "";
    if (p.links && p.links.code) links += '<a class="btn primary" href="' + esc(p.links.code) + '" target="_blank" rel="noopener">View the code</a>';
    if (p.links && p.links.demo) links += '<a class="btn" href="' + esc(p.links.demo) + '" target="_blank" rel="noopener">Watch the demo</a>';
    if (p.links && p.links.presentation) links += '<a class="btn primary" href="' + esc(p.links.presentation) + '" target="_blank" rel="noopener noreferrer">View project presentation</a>';
    if (p.links && p.links.explanation) links += '<a class="btn" href="' + esc(p.links.explanation) + '" target="_blank" rel="noopener noreferrer">Watch project explanation</a>';
    if (profile.tiktok) links += '<a class="btn" href="' + esc(profile.tiktok) + '" target="_blank" rel="noopener">More videos on TikTok</a>';

    box.innerHTML =
      '<a class="back" href="projects.html">All projects</a>' +
      '<h1>' + esc(p.title) + '</h1>' +
      '<p class="summary">' + esc(p.summary) + '</p>' +
      (p.image ? '<img class="hero-img" src="' + esc(p.image) + '" alt="' + esc(p.title) + '">' : '') +
      '<dl class="titleblock">' + cellsHTML(p) + '</dl>' +
      (p.problem ? '<h2>The problem</h2><p>' + esc(p.problem) + '</p>' : '') +
      (p.how && p.how.length ? '<h2>How it works</h2><ul>' + p.how.map(function (s) { return "<li>" + esc(s) + "</li>"; }).join("") + '</ul>' : '') +
      (p.learned && p.learned.length ? '<h2>What I learned</h2><ul>' + p.learned.map(function (s) { return "<li>" + esc(s) + "</li>"; }).join("") + '</ul>' : '') +
      '<div class="actions">' + links + '</div>';
  }

  function renderStudy() {
    var list = $("#studyList");
    var search = $("#studySearch");
    var course = $("#studyCourse");

    var courses = [];
    study.forEach(function (n) {
      if (courses.indexOf(n.course) === -1) courses.push(n.course);
    });
    courses.sort().forEach(function (c) { course.add(new Option(c, c)); });

    var intro = document.createElement("p");
    intro.className = "muted study-note";
    intro.textContent = "Materials are grouped by course codes or subjects visible in their filenames. Academic year and semester are left unassigned where the source did not provide them. Some files from the Baya notes collection have an unclassified label; use the search box to find them by filename.";
    list.parentNode.insertBefore(intro, list);

    function draw() {
      var q = search.value.toLowerCase().trim();
      var shown = study.filter(function (n) {
        return (course.value === "all" || n.course === course.value) &&
          (n.title + " " + n.desc + " " + n.course + " " + n.kind).toLowerCase().indexOf(q) !== -1;
      });
      list.innerHTML = shown.length ? shown.map(noteHTML).join("") :
        '<p class="empty">No materials match. Try another search or course.</p>';
    }
    search.addEventListener("input", draw);
    course.addEventListener("change", draw);
    draw();
  }

  function renderGallery() {
    var grid = $("#photoGrid");
    if (!gallery.length) {
      grid.innerHTML = '<p class="empty">Photos are coming soon.</p>';
      return;
    }
    grid.innerHTML = gallery.map(function (g, i) {
      return '<figure><button type="button" data-i="' + i + '" aria-label="Open photo: ' + esc(g.caption) + '">' +
        '<img src="' + esc(g.src) + '" alt="' + esc(g.caption) + '" loading="lazy"></button>' +
        '<figcaption>' + esc(g.caption) + '</figcaption></figure>';
    }).join("");

    setupLightbox();
    grid.addEventListener("click", function (e) {
      var b = e.target.closest("button[data-i]");
      if (!b) return;
      var g = gallery[Number(b.dataset.i)];
      openLightbox(g.src, g.caption);
    });
  }

  function renderDrawings() {
    var grid = $("#drawingGrid");
    var chips = $("#drawingChips");
    if (!drawings.length) {
      grid.innerHTML = '<p class="empty">Drawings are coming soon.</p>';
      return;
    }

    var cats = ["All"];
    drawings.forEach(function (d) { if (cats.indexOf(d.category) === -1) cats.push(d.category); });
    var active = "All";

    function draw() {
      grid.innerHTML = drawings.map(function (d, i) { return { d: d, i: i }; })
        .filter(function (x) { return active === "All" || x.d.category === active; })
        .map(function (x) {
          var d = x.d;
          return '<figure class="drawing">' +
            '<button type="button" data-i="' + x.i + '" aria-label="Open drawing: ' + esc(d.title) + '">' +
              '<img src="' + esc(d.image) + '" alt="' + esc(d.title) + '" loading="lazy"></button>' +
            '<figcaption><strong>' + esc(d.title) + '</strong>' +
              '<span>' + esc(d.category) + (d.date ? ', ' + esc(d.date) : '') + '</span>' +
              '<span>' + esc(d.description || '') + '</span>' +
              (d.pdf ? '<a href="' + esc(d.pdf) + '" download>Download PDF</a>' : '') +
            '</figcaption></figure>';
        }).join("");

      chips.innerHTML = cats.map(function (c) {
        return '<button class="chip" type="button" aria-pressed="' + (c === active) + '" data-cat="' + esc(c) + '">' + esc(c) + '</button>';
      }).join("");
    }

    chips.addEventListener("click", function (e) {
      var b = e.target.closest("button[data-cat]");
      if (!b) return;
      active = b.dataset.cat;
      draw();
    });
    grid.addEventListener("click", function (e) {
      var b = e.target.closest("button[data-i]");
      if (!b) return;
      var d = drawings[Number(b.dataset.i)];
      openLightbox(d.image, d.title);
    });
    setupLightbox();
    draw();
  }

  renderLayout();
  if (page === "home") renderHome();
  if (page === "projects") renderProjects();
  if (page === "project") renderProjectDetail();
  if (page === "study") renderStudy();
  if (page === "gallery") renderGallery();
  if (page === "drawings") renderDrawings();

  if ("serviceWorker" in navigator && location.protocol.indexOf("http") === 0) {
    navigator.serviceWorker.register("sw.js").catch(function () {});
  }
})();
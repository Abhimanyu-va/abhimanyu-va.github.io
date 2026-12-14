(function () {
  "use strict";

  var DATA = window.PORTFOLIO_DATA;
  if (!DATA) return;

  var prefersReducedMotion =
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function escapeHtml(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  window.PortfolioUtils = { escapeHtml: escapeHtml };

  /* ========================================================================
     1. Icons (inline crisp SVGs)
     ======================================================================== */
  var ICONS = {
    sun: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#fbbf24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>',
    moon: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#0284c7" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>',
    external:
      '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/></svg>',
    arrowUpRight:
      '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 7h10v10"/><path d="M7 17 17 7"/></svg>',
    download:
      '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/></svg>',
    linkedin:
      '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="4"/><path d="M8 10.5V16.5M8 7.5V7.6M12 16.5V10.5M12 12.5C12 11.1 13.1 10.5 14.3 10.5C15.5 10.5 16.5 11.2 16.5 12.7V16.5"/></svg>',
    github:
      '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M9 19C4.5 20.4 4.5 16.7 3 16M15 21V17.5C15 16.4 14.6 15.8 14 15.4C17.1 15 20.5 13.9 20.5 8.5C20.5 7.1 20 5.9 19.1 5C19.3 4.5 19.6 3.1 19 2C19 2 17.9 1.7 15.5 3.3C14.4 3 13.2 2.8 12 2.8C10.8 2.8 9.6 3 8.5 3.3C6.1 1.7 5 2 5 2C4.4 3.1 4.7 4.5 4.9 5C4 5.9 3.5 7.1 3.5 8.5C3.5 13.9 6.9 15 10 15.4C9.4 15.8 9 16.5 9 17.5V21"/></svg>',
    mail: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>',
    pin: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>',
    grad: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z"/><path d="M22 10v6"/><path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5"/></svg>',
    shield:
      '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/></svg>',
    wrench:
      '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>',
    code: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m18 16 4-4-4-4"/><path d="m6 8-4 4 4 4"/><path d="m14.5 4-5 16"/></svg>',
    chart:
      '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3v18h18"/><path d="M18 17V9"/><path d="M13 17V5"/><path d="M8 17v-3"/></svg>',
    cpu: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect width="16" height="16" x="4" y="4" rx="2"/><rect width="6" height="6" x="9" y="9" rx="1"/><path d="M15 2v2"/><path d="M15 20v2"/><path d="M2 15h2"/><path d="M2 9h2"/><path d="M20 15h2"/><path d="M20 9h2"/><path d="M9 2v2"/><path d="M9 20v2"/></svg>',
  };

  /* ========================================================================
     2. Theme Toggle
     ======================================================================== */
  function isDarkTheme() {
    return document.documentElement.classList.contains("dark");
  }

  function syncThemeButton() {
    var btn = document.getElementById("theme-toggle-btn");
    var slot = document.getElementById("theme-icon-slot");
    if (!btn || !slot) return;
    var dark = isDarkTheme();
    slot.innerHTML = dark ? ICONS.sun : ICONS.moon;
    btn.setAttribute(
      "aria-label",
      dark ? "Switch to light mode" : "Switch to dark mode"
    );
  }

  function toggleTheme() {
    var nextDark = !isDarkTheme();
    document.documentElement.classList.toggle("dark", nextDark);
    try {
      localStorage.setItem("portfolio-theme", nextDark ? "dark" : "light");
    } catch (e) {}
    syncThemeButton();
    window.dispatchEvent(new CustomEvent("portfolio-theme-updated"));
  }

  var themeBtn = document.getElementById("theme-toggle-btn");
  if (themeBtn) {
    syncThemeButton();
    themeBtn.addEventListener("click", toggleTheme);
  }

  /* ========================================================================
     3. Scroll Progress, Navbar Blur & Active Section Highlight
     ======================================================================== */
  var progressBar = document.getElementById("scroll-progress-bar");
  var navbar = document.getElementById("main-navbar");

  function updateScrollState() {
    var y = window.scrollY || window.pageYOffset || 0;
    if (navbar) {
      navbar.classList.toggle("is-scrolled", y > 24);
    }
    if (progressBar) {
      var maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;
      var ratio = maxScroll > 0 ? Math.min(Math.max(y / maxScroll, 0), 1) : 0;
      progressBar.style.transform = "scaleX(" + ratio + ")";
    }
  }

  window.addEventListener("scroll", updateScrollState, { passive: true });
  updateScrollState();

  function initActiveNavObserver() {
    var navLinks = document.querySelectorAll("[data-section]");
    if (!navLinks.length || !("IntersectionObserver" in window)) return;
    var ids = ["hero", "about", "skills", "projects", "terminal", "journey", "contact"];
    var sections = ids
      .map(function (id) {
        return document.getElementById(id);
      })
      .filter(Boolean);
    if (!sections.length) return;

    var observer = new IntersectionObserver(
      function (entries) {
        var visible = entries
          .filter(function (e) {
            return e.isIntersecting;
          })
          .sort(function (a, b) {
            return b.intersectionRatio - a.intersectionRatio;
          });
        if (visible.length) {
          var activeId = visible[0].target.id;
          navLinks.forEach(function (link) {
            link.classList.toggle(
              "is-active",
              link.getAttribute("data-section") === activeId
            );
          });
        }
      },
      { rootMargin: "-25% 0px -55% 0px", threshold: [0.1, 0.25, 0.5] }
    );

    sections.forEach(function (sec) {
      observer.observe(sec);
    });
  }

  initActiveNavObserver();

  /* ========================================================================
     4. Mobile Drawer
     ======================================================================== */
  var mobileMenuBtn = document.getElementById("mobile-menu-btn");
  var mobileDrawer = document.getElementById("mobile-drawer");

  function closeMobileDrawer() {
    if (!mobileDrawer || !mobileMenuBtn) return;
    mobileDrawer.classList.remove("is-open");
    mobileMenuBtn.setAttribute("aria-expanded", "false");
    mobileMenuBtn.setAttribute("aria-label", "Open menu");
  }

  if (mobileMenuBtn && mobileDrawer) {
    mobileMenuBtn.addEventListener("click", function () {
      var open = mobileDrawer.classList.toggle("is-open");
      mobileMenuBtn.setAttribute("aria-expanded", open ? "true" : "false");
      mobileMenuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    });

    mobileDrawer.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", closeMobileDrawer);
    });
  }

  /* ========================================================================
     5. Particle Network Background Canvas
     ======================================================================== */
  function initNetworkCanvas() {
    var canvas = document.getElementById("network-canvas");
    if (!canvas) return;
    var ctx = canvas.getContext("2d");
    if (!ctx) return;

    var width = window.innerWidth;
    var height = window.innerHeight;
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var mouse = { x: -9999, y: -9999, active: false };

    function resize() {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = width + "px";
      canvas.style.height = height + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    resize();

    var nodeCount = Math.min(
      Math.max(Math.floor((width * height) / 36000), 22),
      50
    );
    var nodes = [];
    for (var i = 0; i < nodeCount; i++) {
      nodes.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.28,
        vy: (Math.random() - 0.5) * 0.28,
        radius: Math.random() * 1.3 + 1.1,
        isEmerald: i % 2 === 0,
      });
    }

    window.addEventListener("resize", resize);
    window.addEventListener(
      "mousemove",
      function (e) {
        mouse.x = e.clientX;
        mouse.y = e.clientY;
        mouse.active = true;
      },
      { passive: true }
    );
    window.addEventListener("mouseleave", function () {
      mouse.active = false;
    });

    function draw() {
      ctx.clearRect(0, 0, width, height);
      var dark = isDarkTheme();
      var emerald = dark ? "16, 185, 129" : "5, 150, 105";
      var blue = dark ? "56, 189, 248" : "2, 132, 199";
      var maxDist = 145;

      for (var i = 0; i < nodes.length; i++) {
        var n = nodes[i];
        if (!prefersReducedMotion) {
          n.x += n.vx;
          n.y += n.vy;
          if (n.x < 0 || n.x > width) n.vx *= -1;
          if (n.y < 0 || n.y > height) n.vy *= -1;
        }

        ctx.beginPath();
        ctx.arc(n.x, n.y, n.radius, 0, Math.PI * 2);
        ctx.fillStyle =
          "rgba(" + (n.isEmerald ? emerald : blue) + ", " + (dark ? 0.36 : 0.26) + ")";
        ctx.fill();

        for (var j = i + 1; j < nodes.length; j++) {
          var o = nodes[j];
          var dist = Math.hypot(n.x - o.x, n.y - o.y);
          if (dist < maxDist) {
            var alpha = (1 - dist / maxDist) * (dark ? 0.14 : 0.1);
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(o.x, o.y);
            ctx.strokeStyle = "rgba(" + blue + ", " + alpha + ")";
            ctx.lineWidth = 0.75;
            ctx.stroke();
          }
        }

        if (mouse.active && !prefersReducedMotion) {
          var md = Math.hypot(n.x - mouse.x, n.y - mouse.y);
          if (md < 170) {
            var mAlpha = (1 - md / 170) * (dark ? 0.26 : 0.18);
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.strokeStyle = "rgba(" + emerald + ", " + mAlpha + ")";
            ctx.lineWidth = 0.9;
            ctx.stroke();
          }
        }
      }

      if (!prefersReducedMotion) {
        window.requestAnimationFrame(draw);
      }
    }

    draw();
    window.addEventListener("portfolio-theme-updated", function () {
      if (prefersReducedMotion) draw();
    });
  }

  initNetworkCanvas();

  /* ========================================================================
     6. Scroll Reveal & Magnetic Buttons
     ======================================================================== */
  function initReveals() {
    var reveals = document.querySelectorAll(".reveal");
    if (!reveals.length) return;
    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      reveals.forEach(function (el) {
        el.classList.add("is-visible");
      });
      return;
    }

    var obs = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -60px 0px", threshold: 0.08 }
    );

    reveals.forEach(function (el) {
      obs.observe(el);
    });
  }

  function initMagnetic() {
    if (prefersReducedMotion) return;
    document.querySelectorAll(".magnetic-wrap").forEach(function (wrap) {
      wrap.addEventListener("mousemove", function (e) {
        var rect = wrap.getBoundingClientRect();
        var dx = (e.clientX - (rect.left + rect.width / 2)) * 0.22;
        var dy = (e.clientY - (rect.top + rect.height / 2)) * 0.22;
        wrap.style.transform = "translate(" + dx + "px, " + dy + "px)";
      });
      wrap.addEventListener("mouseleave", function () {
        wrap.style.transform = "";
      });
    });
  }

  /* ========================================================================
     7. Hero Dynamic Rendering & Animated Title Rotator
     ======================================================================== */
  function initHero() {
    var roleEl = document.getElementById("hero-animated-role");
    var resumeWrap = document.getElementById("hero-resume-wrap");
    var trustStrip = document.getElementById("hero-trust-strip");
    if (!roleEl) return;

    var titles = DATA.personal.animatedTitles;
    var idx = 0;
    if (!prefersReducedMotion && titles.length > 1) {
      window.setInterval(function () {
        roleEl.classList.add("is-switching");
        window.setTimeout(function () {
          idx = (idx + 1) % titles.length;
          roleEl.textContent = ">_ " + titles[idx];
          roleEl.classList.remove("is-switching");
        }, 220);
      }, 3400);
    }

    if (resumeWrap) {
      if (DATA.links.resumeUrl) {
        resumeWrap.innerHTML =
          '<a href="' +
          escapeHtml(DATA.links.resumeUrl) +
          '" download class="btn btn--secondary btn--lg">' +
          '<span style="color:var(--accent-emerald);display:inline-flex;">' +
          ICONS.download +
          "</span>Download Resume</a>";
      } else {
        resumeWrap.innerHTML =
          '<button type="button" class="btn btn--secondary btn--lg" disabled title="' +
          escapeHtml(DATA.links.resumeUnavailableNote) +
          '">' +
          ICONS.download +
          "Resume (Pending PDF)</button>";
      }
    }

    if (trustStrip) {
      var html =
        '<span class="trust-item"><span style="color:var(--accent-emerald);display:inline-flex;">' +
        ICONS.pin +
        "</span>" +
        escapeHtml(DATA.personal.location) +
        "</span>" +
        '<span class="trust-item"><span style="color:var(--accent-blue);display:inline-flex;">' +
        ICONS.grad +
        "</span>" +
        escapeHtml(DATA.personal.educationShort) +
        "</span>" +
        '<a href="' +
        escapeHtml(DATA.links.linkedin) +
        '" target="_blank" rel="noopener noreferrer" class="trust-link">LinkedIn ' +
        ICONS.external +
        "</a>";

      if (DATA.links.github) {
        html +=
          '<a href="' +
          escapeHtml(DATA.links.github) +
          '" target="_blank" rel="noopener noreferrer" class="trust-link">GitHub ' +
          ICONS.external +
          "</a>";
      }
      trustStrip.innerHTML = html;
    }
  }

  /* ========================================================================
     8. About Section
     ======================================================================== */
  function renderAbout() {
    var headingEl = document.getElementById("about-heading");
    var paraEl = document.getElementById("about-paragraphs");
    var factsEl = document.getElementById("about-facts");
    var principlesEl = document.getElementById("about-principles");
    if (!headingEl || !paraEl || !factsEl || !principlesEl) return;

    headingEl.textContent = DATA.about.heading;
    paraEl.innerHTML = DATA.about.paragraphs
      .map(function (p) {
        return "<p>" + escapeHtml(p) + "</p>";
      })
      .join("");

    factsEl.innerHTML =
      '<div class="glass-panel card-pad reveal">' +
      '<div style="color:var(--accent-emerald);margin-bottom:0.65rem;">' +
      ICONS.pin +
      "</div>" +
      '<p class="font-mono" style="margin:0;font-size:0.6875rem;color:var(--text-muted);text-transform:uppercase;letter-spacing:0.06em;">Based In</p>' +
      '<p class="font-display" style="margin:0.3rem 0 0;font-size:1rem;font-weight:600;">' +
      escapeHtml(DATA.personal.location) +
      "</p>" +
      '<p style="margin:0.45rem 0 0;font-size:0.78rem;color:var(--text-secondary);">Open to relocation or remote entry-level security opportunities.</p>' +
      "</div>" +
      '<div class="glass-panel card-pad reveal">' +
      '<div style="color:var(--accent-blue);margin-bottom:0.65rem;">' +
      ICONS.grad +
      "</div>" +
      '<p class="font-mono" style="margin:0;font-size:0.6875rem;color:var(--text-muted);text-transform:uppercase;letter-spacing:0.06em;">Education</p>' +
      '<p class="font-display" style="margin:0.3rem 0 0;font-size:1rem;font-weight:600;">BCA Graduate (2025)</p>' +
      '<p style="margin:0.45rem 0 0;font-size:0.78rem;color:var(--text-secondary);">Izee Business School, Bangalore University · Languages: ' +
      escapeHtml(DATA.personal.languages.join(", ")) +
      ".</p>" +
      "</div>" +
      '<div class="glass-panel card-pad bento-span-2 reveal">' +
      '<div style="display:flex;align-items:center;gap:0.5rem;margin-bottom:0.4rem;">' +
      '<span style="color:var(--accent-emerald);display:inline-flex;">' +
      ICONS.shield +
      "</span>" +
      '<span class="font-mono" style="font-size:0.6875rem;color:var(--text-muted);text-transform:uppercase;letter-spacing:0.06em;">Cybersecurity Training</span>' +
      "</div>" +
      '<p class="font-display" style="margin:0;font-size:1.1rem;font-weight:600;">' +
      escapeHtml(DATA.personal.trainingShort) +
      "</p>" +
      '<p style="margin:0.45rem 0 0;font-size:0.85rem;line-height:1.6;color:var(--text-secondary);">Hands-on training across network enumeration, Active Directory labs, Splunk SPL log monitoring, web vulnerabilities, and DIVA Android security testing.</p>' +
      "</div>";

    principlesEl.innerHTML = DATA.about.principles
      .map(function (pr) {
        return (
          '<div class="glass-panel glass-panel--hover card-pad reveal">' +
          '<h3 class="font-display" style="margin:0;font-size:0.95rem;font-weight:600;">' +
          escapeHtml(pr.title) +
          "</h3>" +
          '<p style="margin:0.55rem 0 0;font-size:0.82rem;line-height:1.6;color:var(--text-secondary);">' +
          escapeHtml(pr.detail) +
          "</p>" +
          "</div>"
        );
      })
      .join("");
  }

  /* ========================================================================
     9. Technical Skills Section
     ======================================================================== */
  function renderSkills() {
    var grid = document.getElementById("skills-grid");
    if (!grid) return;

    var catIcons = {
      cybersecurity: { svg: ICONS.shield, color: "var(--accent-emerald)" },
      tools: { svg: ICONS.wrench, color: "var(--accent-blue)" },
      programming: { svg: ICONS.code, color: "var(--accent-emerald)" },
      analytics: { svg: ICONS.chart, color: "var(--accent-blue)" },
      os: { svg: ICONS.cpu, color: "var(--accent-emerald)" },
    };

    grid.innerHTML = DATA.skillCategories
      .map(function (cat) {
        var colClass = cat.span === "half" ? "skill-col-half" : "skill-col-third";
        var ic = catIcons[cat.id] || catIcons.cybersecurity;
        var itemsHtml = cat.items
          .map(function (item) {
            return (
              '<div class="skill-item">' +
              '<div class="skill-item__top">' +
              '<span class="skill-item__name">' +
              escapeHtml(item.name) +
              "</span>" +
              '<span class="skill-item__prof skill-item__prof--' +
              cat.accent +
              '">' +
              escapeHtml(item.proficiency) +
              "</span>" +
              "</div>" +
              '<p class="skill-item__ctx">' +
              escapeHtml(item.context) +
              "</p>" +
              "</div>"
            );
          })
          .join("");

        return (
          '<div class="glass-panel glass-panel--hover skill-card reveal ' +
          colClass +
          '">' +
          '<div class="skill-card__head">' +
          "<div>" +
          '<div class="skill-card__title-row">' +
          '<span class="skill-card__icon" style="color:' +
          ic.color +
          ';">' +
          ic.svg +
          "</span>" +
          '<h3 class="font-display" style="margin:0;font-size:1.1rem;font-weight:600;">' +
          escapeHtml(cat.title) +
          "</h3>" +
          "</div>" +
          '<p style="margin:0;font-size:0.78rem;color:var(--text-secondary);">' +
          escapeHtml(cat.subtitle) +
          "</p>" +
          "</div>" +
          '<span class="badge font-mono" style="font-size:0.6875rem;">' +
          cat.items.length +
          "</span>" +
          "</div>" +
          '<div class="skill-list">' +
          itemsHtml +
          "</div>" +
          "</div>"
        );
      })
      .join("");
  }

  /* ========================================================================
     10. Featured Projects + Category Filter + 3D Card Tilt & Quick Expand
     ======================================================================== */
  var activeCategory = "All";

  function renderProjectCards() {
    var grid = document.getElementById("projects-grid");
    if (!grid) return;

    var list =
      activeCategory === "All"
        ? DATA.projects
        : DATA.projects.filter(function (p) {
            return p.category === activeCategory;
          });

    grid.innerHTML = list
      .map(function (project) {
        var isEmerald = project.accent === "emerald";
        var badgeClass = isEmerald ? "badge--emerald" : "badge--blue";
        var caseClass = isEmerald
          ? "case-study-link--emerald"
          : "case-study-link--blue";
        var caseUrl = "./project.html?slug=" + encodeURIComponent(project.slug);

        var toolsHtml = project.tools
          .map(function (t) {
            return '<span class="tool-pill">' + escapeHtml(t) + "</span>";
          })
          .join("");

        var findingsHtml = project.keyFindings
          .map(function (f) {
            return "<li>" + escapeHtml(f) + "</li>";
          })
          .join("");

        var lessonsHtml = project.lessonsLearned
          .map(function (l) {
            return "<li>" + escapeHtml(l) + "</li>";
          })
          .join("");

        var repoLinkHtml = project.githubUrl
          ? '<a href="' +
            escapeHtml(project.githubUrl) +
            '" target="_blank" rel="noopener noreferrer" style="font-size:0.75rem;color:var(--text-secondary);">Repo ↗</a>'
          : '<span style="font-size:0.75rem;color:var(--text-muted);opacity:0.75;">Lab Write-up</span>';

        return (
          '<article class="glass-panel glass-panel--hover project-card" data-accent="' +
          project.accent +
          '">' +
          '<div class="project-card__spotlight"></div>' +
          '<div class="project-card__top">' +
          '<div class="project-card__meta">' +
          '<span class="project-card__icon" style="color:' +
          (isEmerald ? "var(--accent-emerald)" : "var(--accent-blue)") +
          ';">' +
          ICONS.shield +
          "</span>" +
          "<div>" +
          '<span class="badge ' +
          badgeClass +
          '">' +
          escapeHtml(project.category) +
          "</span>" +
          '<p class="project-card__env">' +
          escapeHtml(project.environment) +
          "</p>" +
          "</div>" +
          "</div>" +
          '<a href="' +
          caseUrl +
          '" class="icon-btn" style="width:2rem;height:2rem;" aria-label="Open case study for ' +
          escapeHtml(project.title) +
          '">' +
          ICONS.arrowUpRight +
          "</a>" +
          "</div>" +
          '<h3 class="project-card__title"><a href="' +
          caseUrl +
          '">' +
          escapeHtml(project.title) +
          "</a></h3>" +
          '<p class="project-card__summary">' +
          escapeHtml(project.summary) +
          "</p>" +
          '<div class="tool-pills">' +
          toolsHtml +
          "</div>" +
          '<div class="project-card__expand">' +
          '<div><span class="font-mono" style="font-size:0.65rem;font-weight:600;color:var(--accent-emerald);text-transform:uppercase;">Objective</span><p style="margin:0.25rem 0 0;">' +
          escapeHtml(project.objective) +
          "</p></div>" +
          '<div><span class="font-mono" style="font-size:0.65rem;font-weight:600;color:var(--accent-blue);text-transform:uppercase;">Key Findings</span><ul>' +
          findingsHtml +
          "</ul></div>" +
          '<div><span class="font-mono" style="font-size:0.65rem;font-weight:600;color:var(--text-muted);text-transform:uppercase;">Lessons Learned</span><ul>' +
          lessonsHtml +
          "</ul></div>" +
          "</div>" +
          '<div class="project-card__footer">' +
          '<div style="display:flex;align-items:center;gap:0.5rem;">' +
          '<button type="button" class="expand-btn" aria-expanded="false">Quick Expand ▾</button>' +
          '<span style="color:var(--border-strong);">·</span>' +
          repoLinkHtml +
          "</div>" +
          '<a href="' +
          caseUrl +
          '" class="case-study-link ' +
          caseClass +
          '">Full Case Study ' +
          ICONS.arrowUpRight +
          "</a>" +
          "</div>" +
          "</article>"
        );
      })
      .join("");

    // Bind quick expand and 3D hover tilt
    grid.querySelectorAll(".project-card").forEach(function (card) {
      var expandBtn = card.querySelector(".expand-btn");
      var expandBox = card.querySelector(".project-card__expand");
      if (expandBtn && expandBox) {
        expandBtn.addEventListener("click", function () {
          var isOpen = expandBox.classList.toggle("is-open");
          expandBtn.setAttribute("aria-expanded", isOpen ? "true" : "false");
          expandBtn.textContent = isOpen ? "Hide Quick Brief ▴" : "Quick Expand ▾";
        });
      }

      if (!prefersReducedMotion) {
        var spot = card.querySelector(".project-card__spotlight");
        var isEm = card.getAttribute("data-accent") === "emerald";
        card.addEventListener("mousemove", function (e) {
          var rect = card.getBoundingClientRect();
          var xPct = ((e.clientX - rect.left) / rect.width) * 100;
          var yPct = ((e.clientY - rect.top) / rect.height) * 100;
          var rY = ((xPct - 50) / 50) * 3.2;
          var rX = -((yPct - 50) / 50) * 3.2;
          card.style.transform =
            "perspective(1000px) rotateX(" + rX + "deg) rotateY(" + rY + "deg)";
          if (spot) {
            spot.style.background =
              "radial-gradient(360px circle at " +
              xPct +
              "% " +
              yPct +
              "%, " +
              (isEm ? "rgba(16,185,129,0.12)" : "rgba(56,189,248,0.12)") +
              ", transparent 65%)";
          }
        });
        card.addEventListener("mouseleave", function () {
          card.style.transform = "";
        });
      }
    });
  }

  function initProjects() {
    var tabs = document.getElementById("project-filter-tabs");
    if (!tabs) return;

    tabs.innerHTML = DATA.projectCategories
      .map(function (cat) {
        return (
          '<button type="button" role="tab" aria-selected="' +
          (cat === activeCategory ? "true" : "false") +
          '" class="filter-tab ' +
          (cat === activeCategory ? "is-active" : "") +
          '" data-category="' +
          escapeHtml(cat) +
          '">' +
          escapeHtml(cat) +
          "</button>"
        );
      })
      .join("");

    tabs.querySelectorAll(".filter-tab").forEach(function (btn) {
      btn.addEventListener("click", function () {
        activeCategory = btn.getAttribute("data-category") || "All";
        tabs.querySelectorAll(".filter-tab").forEach(function (b) {
          var active = b.getAttribute("data-category") === activeCategory;
          b.classList.toggle("is-active", active);
          b.setAttribute("aria-selected", active ? "true" : "false");
        });
        renderProjectCards();
      });
    });

    renderProjectCards();
  }

  /* ========================================================================
     11. Interactive Cybersecurity Terminal (Read-only Safe Shell)
     ======================================================================== */
  function initTerminal() {
    var chipsBox = document.getElementById("terminal-chips");
    var bodyEl = document.getElementById("terminal-body");
    var formEl = document.getElementById("terminal-form");
    var inputEl = document.getElementById("portfolio-terminal-input");
    var resetBtn = document.getElementById("terminal-reset-btn");
    if (!chipsBox || !bodyEl || !formEl || !inputEl) return;

    var COMMANDS = [
      "help",
      "whoami",
      "skills",
      "projects",
      "education",
      "contact",
      "clear",
    ];
    var history = [];
    var historyIdx = -1;

    function buildOutput(raw) {
      var cmd = raw.trim().toLowerCase();
      switch (cmd) {
        case "help":
          return (
            '<div style="color:#cbd5e1;">' +
            '<p style="margin:0 0 0.45rem;color:#34d399;">Available informational commands (read-only portfolio shell):</p>' +
            '<div style="display:grid;gap:0.25rem;">' +
            '<div><span style="color:#38bdf8;">whoami</span> — Profile, location &amp; focus</div>' +
            '<div><span style="color:#38bdf8;">skills</span> — Categorized technical skillset</div>' +
            '<div><span style="color:#38bdf8;">projects</span> — Hands-on labs &amp; case studies</div>' +
            '<div><span style="color:#38bdf8;">education</span> — BCA &amp; Offenso Academy</div>' +
            '<div><span style="color:#38bdf8;">contact</span> — LinkedIn, GitHub &amp; contact channels</div>' +
            '<div><span style="color:#38bdf8;">clear</span> — Reset terminal buffer</div>' +
            "</div></div>"
          );
        case "whoami":
          return (
            '<p style="margin:0;"><span style="color:#34d399;">name:</span> ' +
            escapeHtml(DATA.personal.name) +
            "</p>" +
            '<p style="margin:0.2rem 0 0;"><span style="color:#34d399;">role:</span> ' +
            escapeHtml(DATA.personal.title) +
            "</p>" +
            '<p style="margin:0.2rem 0 0;"><span style="color:#34d399;">location:</span> ' +
            escapeHtml(DATA.personal.location) +
            "</p>" +
            '<p style="margin:0.2rem 0 0;"><span style="color:#34d399;">status:</span> ' +
            escapeHtml(DATA.personal.availabilityStatus) +
            "</p>" +
            '<p style="margin:0.2rem 0 0;"><span style="color:#34d399;">interests:</span> ' +
            escapeHtml(
              DATA.careerInterests
                .map(function (c) {
                  return c.title;
                })
                .join(" · ")
            ) +
            "</p>"
          );
        case "skills":
          return DATA.skillCategories
            .map(function (cat) {
              return (
                '<div style="margin-bottom:0.5rem;">' +
                '<div style="color:#38bdf8;font-weight:600;">[' +
                escapeHtml(cat.title) +
                "]</div>" +
                "<div>" +
                escapeHtml(
                  cat.items
                    .map(function (i) {
                      return i.name;
                    })
                    .join(" · ")
                ) +
                "</div></div>"
              );
            })
            .join("");
        case "projects":
          return DATA.projects
            .map(function (p, i) {
              return (
                '<div style="margin-bottom:0.35rem;">' +
                '<span style="color:#34d399;">0' +
                (i + 1) +
                ".</span> " +
                '<a href="./project.html?slug=' +
                encodeURIComponent(p.slug) +
                '" style="color:#38bdf8;text-decoration:underline;">' +
                escapeHtml(p.title) +
                "</a> " +
                '<span style="color:#94a3b8;font-size:0.75rem;">(' +
                escapeHtml(p.category) +
                ")</span></div>"
              );
            })
            .join("");
        case "education":
          return DATA.timeline
            .map(function (t) {
              return (
                '<div style="margin-bottom:0.5rem;">' +
                '<div style="color:#34d399;">' +
                escapeHtml(t.title) +
                " — " +
                escapeHtml(t.organization) +
                "</div>" +
                '<div style="color:#94a3b8;font-size:0.75rem;">' +
                escapeHtml(t.description) +
                "</div></div>"
              );
            })
            .join("");
        case "contact":
          return (
            '<p style="margin:0;"><span style="color:#34d399;">linkedin:</span> <a href="' +
            escapeHtml(DATA.links.linkedin) +
            '" target="_blank" rel="noopener noreferrer" style="color:#38bdf8;text-decoration:underline;">' +
            escapeHtml(DATA.links.linkedin) +
            "</a></p>" +
            '<p style="margin:0.2rem 0 0;"><span style="color:#34d399;">github:</span> ' +
            (DATA.links.github
              ? '<a href="' +
                escapeHtml(DATA.links.github) +
                '" target="_blank" rel="noopener noreferrer" style="color:#38bdf8;text-decoration:underline;">' +
                escapeHtml(DATA.links.github) +
                "</a>"
              : "Placeholder") +
            "</p>" +
            '<p style="margin:0.2rem 0 0;"><span style="color:#34d399;">email:</span> ' +
            escapeHtml(DATA.links.email || DATA.links.emailPlaceholder) +
            "</p>" +
            '<p style="margin:0.2rem 0 0;"><span style="color:#34d399;">location:</span> ' +
            escapeHtml(DATA.personal.location) +
            "</p>"
          );
        default:
          return (
            '<p style="margin:0;color:#fcd34d;">Unknown command: <strong>' +
            escapeHtml(raw) +
            '</strong>. Type <span style="color:#34d399;">help</span> to view supported commands.</p>'
          );
      }
    }

    function appendCommand(raw) {
      var trimmed = raw.trim();
      if (!trimmed) return;
      history.unshift(trimmed);
      if (history.length > 20) history.pop();
      historyIdx = -1;

      if (trimmed.toLowerCase() === "clear") {
        bodyEl.innerHTML =
          '<p style="margin:0;color:#64748b;">Terminal cleared. Type <span style="color:#34d399;">help</span> to list available commands.</p>';
        inputEl.value = "";
        return;
      }

      if (bodyEl.querySelector("[data-cleared-msg]")) {
        bodyEl.innerHTML = "";
      }

      var entry = document.createElement("div");
      entry.className = "terminal-entry";
      entry.innerHTML =
        '<div class="terminal-cmd-line"><span style="color:#34d399;">visitor@portfolio:~$</span><span>' +
        escapeHtml(trimmed) +
        '</span></div><div class="terminal-output">' +
        buildOutput(trimmed) +
        "</div>";
      bodyEl.appendChild(entry);
      bodyEl.scrollTop = bodyEl.scrollHeight;
      inputEl.value = "";
    }

    function resetTerminal() {
      bodyEl.innerHTML = "";
      appendCommand("whoami");
    }

    COMMANDS.forEach(function (cmd) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "term-chip";
      btn.textContent = cmd;
      btn.addEventListener("click", function () {
        if (cmd === "clear") {
          bodyEl.innerHTML =
            '<p data-cleared-msg="1" style="margin:0;color:#64748b;">Terminal cleared. Type <span style="color:#34d399;">help</span> to list available commands.</p>';
        } else {
          appendCommand(cmd);
        }
      });
      chipsBox.appendChild(btn);
    });

    formEl.addEventListener("submit", function (e) {
      e.preventDefault();
      appendCommand(inputEl.value);
    });

    inputEl.addEventListener("keydown", function (e) {
      if (e.key === "ArrowUp") {
        e.preventDefault();
        if (!history.length) return;
        historyIdx = Math.min(historyIdx + 1, history.length - 1);
        inputEl.value = history[historyIdx];
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        if (historyIdx <= 0) {
          historyIdx = -1;
          inputEl.value = "";
        } else {
          historyIdx -= 1;
          inputEl.value = history[historyIdx];
        }
      } else if (e.key === "Tab") {
        e.preventDefault();
        var q = inputEl.value.trim().toLowerCase();
        var match = COMMANDS.find(function (c) {
          return c.indexOf(q) === 0;
        });
        if (match) inputEl.value = match;
      }
    });

    bodyEl.addEventListener("click", function () {
      inputEl.focus();
    });

    if (resetBtn) {
      resetBtn.addEventListener("click", resetTerminal);
    }

    resetTerminal();
  }

  /* ========================================================================
     12. Journey, Certifications, Interests & Practical Labs
     ======================================================================== */
  function renderJourney() {
    var timelineEl = document.getElementById("timeline-list");
    var certsEl = document.getElementById("certifications-list");
    var interestsEl = document.getElementById("interests-list");
    var labsEl = document.getElementById("labs-grid");
    if (!timelineEl || !certsEl || !interestsEl || !labsEl) return;

    timelineEl.innerHTML = DATA.timeline
      .map(function (item, idx) {
        var hl = item.highlights
          .map(function (h) {
            return (
              '<li style="display:flex;align-items:flex-start;gap:0.5rem;">' +
              '<span style="margin-top:0.4rem;width:0.35rem;height:0.35rem;border-radius:9999px;background:#38bdf8;flex-shrink:0;"></span>' +
              "<span>" +
              escapeHtml(h) +
              "</span></li>"
            );
          })
          .join("");

        return (
          '<div class="timeline-item reveal">' +
          '<span class="timeline-item__dot" aria-hidden="true"></span>' +
          '<div class="glass-panel glass-panel--hover card-pad">' +
          '<div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:0.5rem;">' +
          '<span class="badge ' +
          (idx === 0 ? "badge--emerald" : "badge--blue") +
          '">' +
          escapeHtml(item.type) +
          "</span>" +
          '<span class="font-mono" style="font-size:0.75rem;color:var(--text-muted);">' +
          escapeHtml(item.period) +
          " · " +
          escapeHtml(item.location) +
          "</span>" +
          "</div>" +
          '<h4 class="font-display" style="margin:0.85rem 0 0;font-size:1.08rem;font-weight:600;">' +
          escapeHtml(item.title) +
          "</h4>" +
          '<p style="margin:0.2rem 0 0;font-size:0.875rem;font-weight:500;color:var(--accent-emerald);">' +
          escapeHtml(item.organization) +
          "</p>" +
          '<p style="margin:0.65rem 0 0;font-size:0.875rem;line-height:1.6;color:var(--text-secondary);">' +
          escapeHtml(item.description) +
          "</p>" +
          '<ul style="list-style:none;margin:0.9rem 0 0;padding:0.8rem 0 0;border-top:1px solid var(--border-subtle);display:flex;flex-direction:column;gap:0.4rem;font-size:0.78rem;color:var(--text-secondary);">' +
          hl +
          "</ul></div></div>"
        );
      })
      .join("");

    certsEl.innerHTML = DATA.certifications
      .map(function (c) {
        return (
          '<div class="glass-panel card-pad reveal" style="border-style:dashed;">' +
          '<span class="badge badge--amber">' +
          escapeHtml(c.status) +
          "</span>" +
          '<h4 class="font-display" style="margin:0.8rem 0 0;font-size:0.98rem;font-weight:600;">' +
          escapeHtml(c.title) +
          "</h4>" +
          '<p class="font-mono" style="margin:0.3rem 0 0;font-size:0.75rem;color:var(--text-secondary);">' +
          escapeHtml(c.issuer) +
          "</p>" +
          '<p style="margin:0.65rem 0 0;font-size:0.78rem;line-height:1.55;color:var(--text-muted);">' +
          escapeHtml(c.note) +
          "</p></div>"
        );
      })
      .join("");

    interestsEl.innerHTML = DATA.careerInterests
      .map(function (ci, i) {
        return (
          '<div style="padding:1rem 1.25rem;' +
          (i > 0 ? "border-top:1px solid var(--border-subtle);" : "") +
          '">' +
          '<p class="font-display" style="margin:0;font-size:0.875rem;font-weight:600;">' +
          escapeHtml(ci.title) +
          "</p>" +
          '<p style="margin:0.3rem 0 0;font-size:0.78rem;line-height:1.55;color:var(--text-secondary);">' +
          escapeHtml(ci.description) +
          "</p></div>"
        );
      })
      .join("");

    labsEl.innerHTML = DATA.practicalLabs
      .map(function (lab) {
        var tools = lab.tools
          .map(function (t) {
            return '<span class="tool-pill" style="font-size:0.65rem;padding:0.2rem 0.45rem;">' + escapeHtml(t) + "</span>";
          })
          .join("");
        return (
          '<div class="glass-panel glass-panel--hover card-pad reveal" style="display:flex;flex-direction:column;height:100%;">' +
          '<span class="font-mono" style="font-size:0.65rem;text-transform:uppercase;letter-spacing:0.06em;color:var(--accent-blue);">' +
          escapeHtml(lab.focus) +
          "</span>" +
          '<h4 class="font-display" style="margin:0.4rem 0 0;font-size:0.92rem;font-weight:600;">' +
          escapeHtml(lab.title) +
          "</h4>" +
          '<p style="margin:0.5rem 0 0;font-size:0.78rem;line-height:1.55;color:var(--text-secondary);">' +
          escapeHtml(lab.summary) +
          "</p>" +
          '<div class="tool-pills" style="margin-top:auto;padding-top:1rem;">' +
          tools +
          "</div></div>"
        );
      })
      .join("");
  }

  /* ========================================================================
     13. Contact Section & Inquiry Draft Composer
     ======================================================================== */
  function renderContact() {
    var channelsEl = document.getElementById("contact-channels");
    var hintEl = document.getElementById("composer-hint");
    var formEl = document.getElementById("contact-form");
    var submitBtn = document.getElementById("composer-submit-btn");
    var feedbackEl = document.getElementById("composer-feedback");
    if (!channelsEl) return;

    var email = DATA.links.email;
    var github = DATA.links.github;
    var resumeUrl = DATA.links.resumeUrl;

    channelsEl.innerHTML =
      '<div class="channel-row">' +
      '<div style="display:flex;gap:0.75rem;">' +
      '<span class="channel-icon" style="border:1px solid var(--accent-blue-border);background:var(--accent-blue-soft);color:var(--accent-blue);">' +
      ICONS.linkedin +
      "</span>" +
      '<div><p style="margin:0;font-size:0.875rem;font-weight:600;">LinkedIn</p><p style="margin:0.15rem 0 0;font-size:0.75rem;color:var(--text-muted);">Primary active networking profile</p></div>' +
      "</div>" +
      '<a href="' +
      escapeHtml(DATA.links.linkedin) +
      '" target="_blank" rel="noopener noreferrer" class="btn btn--blue btn--sm">Connect ' +
      ICONS.external +
      "</a></div>" +
      '<div class="channel-row">' +
      '<div style="display:flex;gap:0.75rem;">' +
      '<span class="channel-icon" style="border:1px solid var(--border-subtle);background:var(--bg-surface-solid);color:var(--text-secondary);">' +
      ICONS.github +
      "</span>" +
      '<div><p style="margin:0;font-size:0.875rem;font-weight:600;">GitHub</p><p style="margin:0.15rem 0 0;font-size:0.75rem;color:var(--text-muted);">' +
      escapeHtml(github ? "Code & security scripts" : DATA.links.githubPlaceholderLabel) +
      "</p></div></div>" +
      (github
        ? '<a href="' +
          escapeHtml(github) +
          '" target="_blank" rel="noopener noreferrer" class="btn btn--secondary btn--sm">View ' +
          ICONS.external +
          "</a>"
        : '<button type="button" class="btn btn--secondary btn--sm" disabled>Pending</button>') +
      "</div>" +
      '<div class="channel-row">' +
      '<div style="display:flex;gap:0.75rem;">' +
      '<span class="channel-icon" style="border:1px solid var(--accent-emerald-border);background:var(--accent-emerald-soft);color:var(--accent-emerald);">' +
      ICONS.mail +
      "</span>" +
      '<div><p style="margin:0;font-size:0.875rem;font-weight:600;">Email</p><p class="font-mono" style="margin:0.15rem 0 0;font-size:0.75rem;color:var(--text-muted);">' +
      escapeHtml(email || DATA.links.emailPlaceholder) +
      "</p></div></div>" +
      (email
        ? '<button type="button" id="copy-email-btn" class="btn btn--secondary btn--sm">Copy</button>'
        : '<button type="button" class="btn btn--secondary btn--sm" disabled>Placeholder</button>') +
      "</div>" +
      '<div class="channel-row">' +
      '<div style="display:flex;gap:0.75rem;">' +
      '<span class="channel-icon" style="border:1px solid var(--border-subtle);background:var(--bg-surface-solid);color:var(--text-secondary);">' +
      ICONS.download +
      "</span>" +
      '<div><p style="margin:0;font-size:0.875rem;font-weight:600;">Resume PDF</p><p style="margin:0.15rem 0 0;font-size:0.75rem;color:var(--text-muted);">' +
      (resumeUrl ? "Download latest CV" : "Disabled until resume PDF is added") +
      "</p></div></div>" +
      (resumeUrl
        ? '<a href="' +
          escapeHtml(resumeUrl) +
          '" download class="btn btn--primary btn--sm">Download</a>'
        : '<button type="button" class="btn btn--secondary btn--sm" disabled>Pending</button>') +
      "</div>" +
      '<div style="margin-top:1.25rem;padding-top:1rem;border-top:1px solid var(--border-subtle);display:flex;align-items:center;gap:0.45rem;font-size:0.78rem;color:var(--text-secondary);">' +
      '<span style="color:var(--accent-emerald);display:inline-flex;">' +
      ICONS.pin +
      "</span><span>" +
      escapeHtml(DATA.personal.location) +
      "</span></div>";

    var copyBtn = document.getElementById("copy-email-btn");
    if (copyBtn && email) {
      copyBtn.addEventListener("click", function () {
        if (navigator.clipboard) {
          navigator.clipboard.writeText(email);
        }
        copyBtn.textContent = "Copied ✓";
        window.setTimeout(function () {
          copyBtn.textContent = "Copy";
        }, 2000);
      });
    }

    if (hintEl && submitBtn) {
      hintEl.textContent = email
        ? "Composes a pre-filled message in your email app."
        : "Copies a formatted message to your clipboard so you can paste it directly on LinkedIn.";
      submitBtn.textContent = email ? "Open Email Draft" : "Copy Draft for LinkedIn";
    }

    if (formEl) {
      formEl.addEventListener("submit", function (e) {
        e.preventDefault();
        var name = document.getElementById("contact-name").value.trim();
        var org = document.getElementById("contact-org").value.trim();
        var msg = document.getElementById("contact-message").value.trim();
        var body =
          "Hello Abhimannyu,\n\n" +
          msg +
          "\n\nBest regards,\n" +
          (name || "Visitor") +
          (org ? "\n" + org : "");

        if (email) {
          var subject = encodeURIComponent(
            "Portfolio Inquiry from " +
              (name || "Recruiter") +
              (org ? " (" + org + ")" : "")
          );
          window.location.href =
            "mailto:" + email + "?subject=" + subject + "&body=" + encodeURIComponent(body);
          if (feedbackEl) {
            feedbackEl.style.display = "block";
            feedbackEl.textContent =
              "Opened your default email client with a drafted message.";
          }
        } else {
          if (navigator.clipboard) {
            navigator.clipboard.writeText(body);
          }
          if (feedbackEl) {
            feedbackEl.style.display = "block";
            feedbackEl.textContent =
              "Draft copied to clipboard—please paste it in your LinkedIn message.";
          }
        }
      });
    }
  }

  /* ========================================================================
     14. Footer Links
     ======================================================================== */
  function renderFooter() {
    var footerEl = document.getElementById("footer-links");
    if (!footerEl) return;
    var isProjectPage = !!document.getElementById("case-study-root");
    var prefix = isProjectPage ? "./index.html" : "";
    var html =
      '<a href="' + prefix + '#about">About</a>' +
      '<a href="' + prefix + '#skills">Skills</a>' +
      '<a href="' + prefix + '#projects">Projects</a>' +
      '<a href="' + prefix + '#terminal">Terminal</a>' +
      '<a href="' +
      escapeHtml(DATA.links.linkedin) +
      '" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>';

    if (DATA.links.github) {
      html +=
        '<a href="' +
        escapeHtml(DATA.links.github) +
        '" target="_blank" rel="noopener noreferrer">GitHub ↗</a>';
    }
    footerEl.innerHTML = html;
  }

  /* ========================================================================
     15. Keyboard-Accessible Command Palette (Ctrl+K / Cmd+K)
     ======================================================================== */
  function initCommandPalette() {
    var backdrop = document.getElementById("cmd-backdrop");
    var input = document.getElementById("cmd-input");
    var listEl = document.getElementById("cmd-list");
    var openBtn = document.getElementById("open-cmd-btn");
    var mobileOpenBtn = document.getElementById("mobile-cmd-btn");
    var closeBtn = document.getElementById("cmd-close-btn");
    if (!backdrop || !input || !listEl) return;

    var isProjectPage = !!document.getElementById("case-study-root");
    var prefix = isProjectPage ? "./index.html" : "";
    var selectedIdx = 0;
    var filtered = [];

    function buildItems() {
      var nav = [
        { group: "Navigation", label: "About Me", sub: "BCA background, Offenso training, mindset", href: prefix + "#about" },
        { group: "Navigation", label: "Technical Skills", sub: "Cybersecurity, Tools, Python/SQL, Analytics, OS", href: prefix + "#skills" },
        { group: "Navigation", label: "Featured Projects", sub: "6 hands-on labs, academic work & Hardware CTF", href: prefix + "#projects" },
        { group: "Navigation", label: "Interactive Terminal", sub: "Run safe portfolio commands", href: prefix + "#terminal" },
        { group: "Navigation", label: "Education, Labs & Certifications", sub: "Timeline, practical labs & cert slots", href: prefix + "#journey" },
        { group: "Navigation", label: "Contact & Links", sub: "LinkedIn, GitHub, email & draft composer", href: prefix + "#contact" },
      ];
      var projects = DATA.projects.map(function (p) {
        return {
          group: "Case Studies",
          label: p.title,
          sub: p.category + " · " + p.tools.slice(0, 3).join(", "),
          href: "./project.html?slug=" + encodeURIComponent(p.slug),
        };
      });
      var actions = [
        {
          group: "Quick Actions",
          label: "Toggle Dark / Light Theme",
          sub: "Switch visual appearance",
          run: function () {
            toggleTheme();
          },
        },
        {
          group: "Quick Actions",
          label: "Open LinkedIn Profile",
          sub: DATA.links.linkedin,
          run: function () {
            window.open(DATA.links.linkedin, "_blank", "noopener,noreferrer");
          },
        },
      ];
      if (DATA.links.github) {
        actions.push({
          group: "Quick Actions",
          label: "Open GitHub Profile",
          sub: DATA.links.github,
          run: function () {
            window.open(DATA.links.github, "_blank", "noopener,noreferrer");
          },
        });
      }
      if (DATA.links.resumeUrl) {
        actions.push({
          group: "Quick Actions",
          label: "Download Resume (PDF)",
          sub: "Open / download CV PDF",
          run: function () {
            window.open(DATA.links.resumeUrl, "_blank", "noopener,noreferrer");
          },
        });
      }
      return nav.concat(projects, actions);
    }

    function executeItem(item) {
      closePalette();
      if (item.run) {
        item.run();
      } else if (item.href) {
        window.location.href = item.href;
      }
    }

    function renderList() {
      var q = input.value.trim().toLowerCase();
      var all = buildItems();
      filtered = !q
        ? all
        : all.filter(function (it) {
            return (
              it.label.toLowerCase().indexOf(q) !== -1 ||
              it.sub.toLowerCase().indexOf(q) !== -1 ||
              it.group.toLowerCase().indexOf(q) !== -1
            );
          });

      if (selectedIdx >= filtered.length) selectedIdx = 0;

      if (!filtered.length) {
        listEl.innerHTML =
          '<p style="padding:2rem 1rem;text-align:center;font-size:0.85rem;color:var(--text-muted);margin:0;">No matching sections or projects found.</p>';
        return;
      }

      listEl.innerHTML = filtered
        .map(function (it, idx) {
          return (
            '<button type="button" class="cmd-item ' +
            (idx === selectedIdx ? "is-selected" : "") +
            '" data-cmd-idx="' +
            idx +
            '">' +
            '<div style="min-width:0;">' +
            '<div style="display:flex;align-items:center;gap:0.5rem;">' +
            '<span style="font-size:0.875rem;font-weight:500;color:var(--text-primary);">' +
            escapeHtml(it.label) +
            "</span>" +
            '<span class="kbd">' +
            escapeHtml(it.group) +
            "</span></div>" +
            '<div style="font-size:0.75rem;color:var(--text-muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">' +
            escapeHtml(it.sub) +
            "</div></div>" +
            '<span style="color:var(--accent-emerald);">→</span>' +
            "</button>"
          );
        })
        .join("");

      listEl.querySelectorAll(".cmd-item").forEach(function (btn) {
        btn.addEventListener("click", function () {
          var i = Number(btn.getAttribute("data-cmd-idx"));
          if (filtered[i]) executeItem(filtered[i]);
        });
      });
    }

    function openPalette() {
      closeMobileDrawer();
      input.value = "";
      selectedIdx = 0;
      renderList();
      backdrop.classList.add("is-open");
      window.setTimeout(function () {
        input.focus();
      }, 20);
    }

    function closePalette() {
      backdrop.classList.remove("is-open");
    }

    if (openBtn) openBtn.addEventListener("click", openPalette);
    if (mobileOpenBtn) mobileOpenBtn.addEventListener("click", openPalette);
    if (closeBtn) closeBtn.addEventListener("click", closePalette);
    backdrop.addEventListener("click", function (e) {
      if (e.target === backdrop) closePalette();
    });

    input.addEventListener("input", function () {
      selectedIdx = 0;
      renderList();
    });

    input.addEventListener("keydown", function (e) {
      if (e.key === "ArrowDown") {
        e.preventDefault();
        if (filtered.length) {
          selectedIdx = (selectedIdx + 1) % filtered.length;
          renderList();
        }
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        if (filtered.length) {
          selectedIdx = (selectedIdx - 1 + filtered.length) % filtered.length;
          renderList();
        }
      } else if (e.key === "Enter" && filtered[selectedIdx]) {
        e.preventDefault();
        executeItem(filtered[selectedIdx]);
      }
    });

    window.addEventListener("keydown", function (e) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (backdrop.classList.contains("is-open")) closePalette();
        else openPalette();
      } else if (e.key === "Escape") {
        closePalette();
      }
    });
  }

  /* ========================================================================
     Initialize Everything
     ======================================================================== */
  initHero();
  renderAbout();
  renderSkills();
  initProjects();
  initTerminal();
  renderJourney();
  renderContact();
  renderFooter();
  initReveals();
  initMagnetic();
  initCommandPalette();
})();

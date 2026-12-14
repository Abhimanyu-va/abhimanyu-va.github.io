(function () {
  "use strict";

  var DATA = window.PORTFOLIO_DATA;
  var root = document.getElementById("case-study-root");
  var escapeHtml =
    (window.PortfolioUtils && window.PortfolioUtils.escapeHtml) ||
    function (s) {
      return String(s == null ? "" : s);
    };

  if (!DATA || !root) return;

  var params = new URLSearchParams(window.location.search);
  var slug = params.get("slug");
  var projectIndex = DATA.projects.findIndex(function (p) {
    return p.slug === slug;
  });

  if (projectIndex === -1) {
    root.innerHTML =
      '<div class="glass-panel card-pad" style="max-width:34rem;margin:2rem auto;text-align:center;">' +
      '<span class="badge badge--blue badge--mono">Case Study Not Found</span>' +
      '<h1 class="font-display" style="margin:1rem 0 0.5rem;font-size:1.75rem;">Project not found</h1>' +
      '<p style="margin:0 0 1.5rem;color:var(--text-secondary);font-size:0.9rem;">Please select one of the featured lab projects from the portfolio.</p>' +
      '<a href="./index.html#projects" class="btn btn--primary">Back to All Projects</a>' +
      "</div>";
    return;
  }

  var project = DATA.projects[projectIndex];
  var prevProject = projectIndex > 0 ? DATA.projects[projectIndex - 1] : null;
  var nextProject =
    projectIndex < DATA.projects.length - 1
      ? DATA.projects[projectIndex + 1]
      : null;

  document.title = project.title + " — " + DATA.personal.name;

  var isEmerald = project.accent === "emerald";
  var badgeClass = isEmerald ? "badge--emerald" : "badge--blue";

  var toolsHtml = project.tools
    .map(function (t) {
      return '<span class="tool-pill" style="padding:0.4rem 0.85rem;font-size:0.75rem;">' + escapeHtml(t) + "</span>";
    })
    .join("");

  var methodHtml = project.methodology
    .map(function (step, idx) {
      return (
        '<li style="display:flex;align-items:flex-start;gap:0.75rem;font-size:0.9rem;line-height:1.6;color:var(--text-secondary);">' +
        '<span class="font-mono" style="margin-top:0.15rem;width:1.35rem;height:1.35rem;border-radius:9999px;border:1px solid var(--accent-blue-border);background:var(--accent-blue-soft);color:var(--accent-blue-text);display:inline-flex;align-items:center;justify-content:center;font-size:0.6875rem;font-weight:600;flex-shrink:0;">' +
        (idx + 1) +
        "</span><span>" +
        escapeHtml(step) +
        "</span></li>"
      );
    })
    .join("");

  var findingsHtml = project.keyFindings
    .map(function (f) {
      return (
        '<li style="display:flex;align-items:flex-start;gap:0.6rem;font-size:0.9rem;line-height:1.6;color:var(--text-secondary);">' +
        '<span style="margin-top:0.55rem;width:0.38rem;height:0.38rem;border-radius:9999px;background:var(--accent-emerald);flex-shrink:0;"></span>' +
        "<span>" +
        escapeHtml(f) +
        "</span></li>"
      );
    })
    .join("");

  var skillsHtml = project.skillsDemonstrated
    .map(function (s) {
      return (
        '<li style="display:flex;align-items:flex-start;gap:0.6rem;font-size:0.9rem;line-height:1.6;color:var(--text-secondary);">' +
        '<span style="color:var(--accent-emerald);font-weight:700;">✓</span>' +
        "<span>" +
        escapeHtml(s) +
        "</span></li>"
      );
    })
    .join("");

  var lessonsHtml = project.lessonsLearned
    .map(function (l) {
      return (
        '<li style="display:flex;align-items:flex-start;gap:0.6rem;font-size:0.9rem;line-height:1.6;color:var(--text-secondary);">' +
        '<span style="margin-top:0.55rem;width:0.38rem;height:0.38rem;border-radius:9999px;background:var(--accent-blue);flex-shrink:0;"></span>' +
        "<span>" +
        escapeHtml(l) +
        "</span></li>"
      );
    })
    .join("");

  var shotsHtml = project.screenshots
    .map(function (shot) {
      var visual = shot.src
        ? '<img src="' +
          escapeHtml(shot.src) +
          '" alt="' +
          escapeHtml(shot.title) +
          '" style="width:100%;height:100%;object-fit:cover;" />'
        : '<div class="screenshot-canvas bg-grid-pattern">' +
          '<p class="font-mono" style="margin:0;font-size:0.78rem;font-weight:600;color:#e2e8f0;">' +
          escapeHtml(shot.title) +
          "</p>" +
          '<p class="font-mono" style="margin:0.5rem 0 0;max-width:20rem;font-size:0.7rem;color:#94a3b8;">' +
          escapeHtml(shot.placeholderNote) +
          "</p></div>";

      return (
        '<div class="screenshot-frame">' +
        visual +
        '<div style="border-top:1px solid var(--border-subtle);padding:0.75rem 1rem;">' +
        '<p style="margin:0;font-size:0.78rem;font-weight:600;">' +
        escapeHtml(shot.title) +
        "</p>" +
        '<p style="margin:0.2rem 0 0;font-size:0.75rem;color:var(--text-muted);">' +
        escapeHtml(shot.caption) +
        "</p></div></div>"
      );
    })
    .join("");

  var githubBtn = project.githubUrl
    ? '<a href="' +
      escapeHtml(project.githubUrl) +
      '" target="_blank" rel="noopener noreferrer" class="btn btn--primary btn--sm">View Repository ↗</a>'
    : '<button type="button" class="btn btn--secondary btn--sm" disabled title="Repository link will be enabled once published">Repository Link Pending</button>';

  var reportBtn = project.reportUrl
    ? '<a href="' +
      escapeHtml(project.reportUrl) +
      '" target="_blank" rel="noopener noreferrer" class="btn btn--blue btn--sm">Read Lab Report ↗</a>'
    : '<button type="button" class="btn btn--secondary btn--sm" disabled title="Sanitized PDF report not yet uploaded">PDF Report Pending</button>';

  var paginationHtml =
    (prevProject
      ? '<a href="./project.html?slug=' +
        encodeURIComponent(prevProject.slug) +
        '" class="glass-panel glass-panel--hover" style="padding:1rem 1.25rem;display:flex;align-items:center;gap:0.75rem;">' +
        "<span>←</span><div>" +
        '<p class="font-mono" style="margin:0;font-size:0.65rem;color:var(--text-muted);text-transform:uppercase;">Previous Project</p>' +
        '<p style="margin:0.2rem 0 0;font-size:0.875rem;font-weight:600;">' +
        escapeHtml(prevProject.shortTitle) +
        "</p></div></a>"
      : "<div></div>") +
    (nextProject
      ? '<a href="./project.html?slug=' +
        encodeURIComponent(nextProject.slug) +
        '" class="glass-panel glass-panel--hover" style="padding:1rem 1.25rem;display:flex;align-items:center;gap:0.75rem;text-align:right;">' +
        '<div><p class="font-mono" style="margin:0;font-size:0.65rem;color:var(--text-muted);text-transform:uppercase;">Next Project</p>' +
        '<p style="margin:0.2rem 0 0;font-size:0.875rem;font-weight:600;">' +
        escapeHtml(nextProject.shortTitle) +
        "</p></div><span>→</span></a>"
      : "");

  root.innerHTML =
    '<a href="./index.html#projects" class="btn btn--secondary btn--sm">← Back to All Projects</a>' +
    '<header class="case-header">' +
    '<div style="display:flex;flex-wrap:wrap;align-items:center;gap:0.65rem;">' +
    '<span class="badge ' +
    badgeClass +
    '">' +
    escapeHtml(project.category) +
    "</span>" +
    '<span class="font-mono" style="font-size:0.75rem;color:var(--text-muted);">' +
    escapeHtml(project.environment) +
    "</span>" +
    "</div>" +
    '<h1 class="font-display" style="margin:1rem 0 0;font-size:clamp(1.85rem,4vw,3rem);font-weight:700;letter-spacing:-0.025em;line-height:1.15;">' +
    escapeHtml(project.title) +
    "</h1>" +
    '<p style="margin:1rem 0 0;max-width:46rem;font-size:1.05rem;line-height:1.65;color:var(--text-secondary);">' +
    escapeHtml(project.summary) +
    "</p>" +
    '<div style="margin-top:1.5rem;display:flex;flex-wrap:wrap;gap:0.75rem;">' +
    githubBtn +
    reportBtn +
    "</div></header>" +
    '<div class="case-grid">' +
    '<div class="glass-panel card-pad col-span-7">' +
    '<div class="font-mono" style="margin-bottom:0.75rem;font-size:0.75rem;font-weight:600;color:var(--accent-emerald);text-transform:uppercase;">Project Overview</div>' +
    '<p style="margin:0;font-size:0.95rem;line-height:1.7;color:var(--text-secondary);">' +
    escapeHtml(project.overview) +
    "</p></div>" +
    '<div class="glass-panel card-pad col-span-5">' +
    '<div class="font-mono" style="margin-bottom:0.75rem;font-size:0.75rem;font-weight:600;color:var(--accent-blue);text-transform:uppercase;">Objective</div>' +
    '<p style="margin:0;font-size:0.92rem;line-height:1.65;color:var(--text-secondary);">' +
    escapeHtml(project.objective) +
    "</p></div>" +
    '<div class="glass-panel card-pad col-span-12">' +
    '<div class="font-mono" style="margin-bottom:1rem;font-size:0.75rem;font-weight:600;text-transform:uppercase;">Tools &amp; Technologies</div>' +
    '<div class="tool-pills" style="margin-top:0;">' +
    toolsHtml +
    "</div></div>" +
    '<div class="glass-panel card-pad col-span-7">' +
    '<div class="font-mono" style="margin-bottom:1rem;font-size:0.75rem;font-weight:600;color:var(--accent-blue);text-transform:uppercase;">Methodology</div>' +
    '<ol style="list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:0.75rem;">' +
    methodHtml +
    "</ol></div>" +
    '<div class="glass-panel card-pad col-span-5">' +
    '<div class="font-mono" style="margin-bottom:1rem;font-size:0.75rem;font-weight:600;color:var(--accent-emerald);text-transform:uppercase;">Key Findings</div>' +
    '<ul style="list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:0.75rem;">' +
    findingsHtml +
    "</ul></div>" +
    '<div class="glass-panel card-pad col-span-6">' +
    '<div class="font-mono" style="margin-bottom:1rem;font-size:0.75rem;font-weight:600;color:var(--accent-emerald);text-transform:uppercase;">Skills Demonstrated</div>' +
    '<ul style="list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:0.65rem;">' +
    skillsHtml +
    "</ul></div>" +
    '<div class="glass-panel card-pad col-span-6">' +
    '<div class="font-mono" style="margin-bottom:1rem;font-size:0.75rem;font-weight:600;color:var(--accent-blue);text-transform:uppercase;">Lessons Learned</div>' +
    '<ul style="list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:0.65rem;">' +
    lessonsHtml +
    "</ul></div>" +
    '<div class="glass-panel card-pad col-span-12">' +
    '<div class="font-mono" style="margin-bottom:0.5rem;font-size:0.75rem;font-weight:600;text-transform:uppercase;">Screenshot Gallery</div>' +
    '<p style="margin:0 0 1.25rem;font-size:0.78rem;color:var(--text-muted);">Placeholder frames are shown until sanitized lab captures are added in <code class="kbd">js/portfolio-data.js</code>.</p>' +
    '<div class="screenshot-grid">' +
    shotsHtml +
    "</div></div></div>" +
    '<nav class="case-pagination" aria-label="Case study pagination">' +
    paginationHtml +
    "</nav>";
})();

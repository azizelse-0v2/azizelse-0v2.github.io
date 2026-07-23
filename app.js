/* ============================================================
   Site logic. You normally don't need to touch this file.
   It reads everything from projects.js and builds the page.
   (One exception: COUNTER_NAMESPACE near the bottom.)
   ============================================================ */

function escapeHtml(s) {
  const div = document.createElement("div");
  div.textContent = s;
  return div.innerHTML;
}

// ---------- Hero ----------

document.getElementById("site-name").textContent = SITE.name;
document.getElementById("site-role").textContent = SITE.role;
document.getElementById("site-tagline").textContent = SITE.tagline;
document.title = SITE.name + " — Projects";

// Rotating word animation ("I build robots / custom PCBs / ...")
const wordEl = document.getElementById("rotating-word");
let wordIndex = 0;
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
if (SITE.rotatingWords && SITE.rotatingWords.length > 1 && !reducedMotion) {
  wordEl.textContent = SITE.rotatingWords[0];
  setInterval(() => {
    wordIndex = (wordIndex + 1) % SITE.rotatingWords.length;
    wordEl.classList.add("switching");
    setTimeout(() => {
      wordEl.textContent = SITE.rotatingWords[wordIndex];
    }, 200);
    setTimeout(() => wordEl.classList.remove("switching"), 400);
  }, 2600);
} else {
  wordEl.textContent = (SITE.rotatingWords && SITE.rotatingWords[0]) || "things";
}

// Social links
const ICONS = {
  github: '<svg viewBox="0 0 16 16"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8z"/></svg>',
  email: '<svg viewBox="0 0 16 16"><path d="M0 4a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2V4zm2-.5a.5.5 0 0 0-.5.5v.4l6.5 3.9 6.5-3.9V4a.5.5 0 0 0-.5-.5H2zm12.5 2.6-4.7 2.8 4.7 2.9V6.1zm-.05 6.9L9.3 9.75l-1.3.78-1.3-.78-5.15 3.25a.5.5 0 0 0 .45.3h12a.5.5 0 0 0 .45-.3zM1.5 12.8l4.7-2.9-4.7-2.8v5.7z"/></svg>',
  instagram: '<svg viewBox="0 0 16 16"><path d="M8 0C5.83 0 5.55.01 4.7.05 3.85.09 3.27.22 2.76.42c-.53.2-.97.48-1.42.92-.44.45-.72.9-.92 1.42-.2.51-.33 1.09-.37 1.94C.01 5.55 0 5.83 0 8s.01 2.45.05 3.3c.04.85.17 1.43.37 1.94.2.53.48.97.92 1.42.45.44.9.72 1.42.92.51.2 1.09.33 1.94.37.85.04 1.13.05 3.3.05s2.45-.01 3.3-.05c.85-.04 1.43-.17 1.94-.37.53-.2.97-.48 1.42-.92.44-.45.72-.9.92-1.42.2-.51.33-1.09.37-1.94.04-.85.05-1.13.05-3.3s-.01-2.45-.05-3.3c-.04-.85-.17-1.43-.37-1.94-.2-.53-.48-.97-.92-1.42-.45-.44-.9-.72-1.42-.92-.51-.2-1.09-.33-1.94-.37C10.45.01 10.17 0 8 0zm0 1.44c2.14 0 2.39.01 3.23.05.78.04 1.2.17 1.49.28.37.14.64.32.92.6.28.28.45.54.6.92.11.28.24.7.28 1.49.04.84.05 1.09.05 3.22s-.01 2.39-.05 3.23c-.04.78-.17 1.2-.28 1.49-.14.37-.32.64-.6.92-.28.28-.54.45-.92.6-.28.11-.7.24-1.49.28-.84.04-1.09.05-3.23.05s-2.39-.01-3.23-.05c-.78-.04-1.2-.17-1.49-.28a2.5 2.5 0 0 1-.92-.6 2.5 2.5 0 0 1-.6-.92c-.11-.28-.24-.7-.28-1.49-.04-.84-.05-1.09-.05-3.22s.01-2.39.05-3.23c.04-.78.17-1.2.28-1.49.14-.37.32-.64.6-.92.28-.28.54-.45.92-.6.28-.11.7-.24 1.49-.28.84-.04 1.09-.05 3.22-.05zM8 3.89a4.11 4.11 0 1 0 0 8.22 4.11 4.11 0 0 0 0-8.22zm0 6.78a2.67 2.67 0 1 1 0-5.34 2.67 2.67 0 0 1 0 5.34zm5.23-6.94a.96.96 0 1 1-1.92 0 .96.96 0 0 1 1.92 0z"/></svg>',
};

document.getElementById("social-links").innerHTML = [
  { icon: "github", label: "GitHub", href: SITE.github },
  { icon: "email", label: "Email", href: "mailto:" + SITE.email },
  { icon: "instagram", label: "Instagram", href: SITE.instagram },
]
  .map((l) => `<a href="${l.href}" target="_blank" rel="noopener">${ICONS[l.icon]}${l.label}</a>`)
  .join("");

// Hero stats (years building + projects are automatic; rest from SITE.extraStats)
const years = new Date().getFullYear() - Math.min(...PROJECTS.map((p) => p.year || 9999));
const heroStats = [
  { number: years + "+", label: "years building things" },
  { number: String(PROJECTS.length), label: "projects completed" },
  ...(SITE.extraStats || []),
];

document.getElementById("hero-stats").innerHTML = heroStats
  .map(
    (s) => `<div class="hero-stat"><span class="num" data-target="${escapeHtml(s.number)}">0</span><span class="lbl">${escapeHtml(s.label)}</span></div>`
  )
  .join("");

// Count-up animation for hero numbers
function animateNumber(el) {
  const target = el.dataset.target;
  const num = parseInt(target, 10);
  if (isNaN(num) || reducedMotion) {
    el.textContent = target;
    return;
  }
  const suffix = target.replace(String(num), "");
  const duration = 900;
  const start = performance.now();
  function tick(now) {
    const t = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - t, 3);
    el.textContent = Math.round(num * eased) + suffix;
    if (t < 1) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}
document.querySelectorAll(".hero-stat .num").forEach(animateNumber);

// ---------- Featured work ----------

const featured = PROJECTS.filter((p) => p.featured);
document.getElementById("featured-grid").innerHTML = featured
  .map(
    (p) => `
    <article class="featured-card reveal">
      <div class="card-meta">
        <span class="tag">${escapeHtml(p.category)}</span>
        <span class="year-tag">${p.year || ""}</span>
        ${p.status ? `<span class="status">${escapeHtml(p.status)}</span>` : ""}
      </div>
      <h3>${escapeHtml(p.title)}</h3>
      ${p.impact ? `<div class="impact">★ ${escapeHtml(p.impact)}</div>` : ""}
      <p>${escapeHtml(p.description)}</p>
      <div class="tech-chips">${(p.tech || []).map((t) => `<span>${escapeHtml(t)}</span>`).join("")}</div>
      ${p.link ? `<a href="${p.link}" target="_blank" rel="noopener">View project →</a>` : ""}
    </article>`
  )
  .join("");
if (featured.length === 0)
  document.getElementById("featured-section").style.display = "none";

// ---------- Journey timeline ----------

document.getElementById("timeline").innerHTML = JOURNEY.map(
  (j) => `
  <div class="timeline-item reveal">
    <div class="timeline-year">${escapeHtml(j.year)}</div>
    <h3>${escapeHtml(j.title)}</h3>
    <p>${escapeHtml(j.text)}</p>
  </div>`
).join("");

// ---------- Skills ----------

document.getElementById("skills-grid").innerHTML = SKILLS.map(
  (g) => `
  <div class="skill-group reveal">
    <h3>${escapeHtml(g.group)}</h3>
    <div class="skill-chips">${g.items.map((i) => `<span>${escapeHtml(i)}</span>`).join("")}</div>
  </div>`
).join("");

// ---------- All projects (filterable) ----------

const grid = document.getElementById("projects-grid");
const filtersEl = document.getElementById("filters");
const categories = ["All", ...new Set(PROJECTS.map((p) => p.category))];
let activeCategory = "All";

function renderFilters() {
  filtersEl.innerHTML = categories
    .map(
      (c) => `<button class="${c === activeCategory ? "active" : ""}" data-cat="${escapeHtml(c)}">${escapeHtml(c)}</button>`
    )
    .join("");
}

function renderProjects() {
  const shown =
    activeCategory === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeCategory);

  grid.innerHTML = shown
    .map(
      (p) => `
      <article class="card">
        <div class="card-meta">
          <span class="tag">${escapeHtml(p.category)}</span>
          <span class="year-tag">${p.year || ""}</span>
          ${p.status ? `<span class="status">${escapeHtml(p.status)}</span>` : ""}
        </div>
        <h3>${escapeHtml(p.title)}</h3>
        <p>${escapeHtml(p.description)}</p>
        <div class="tech-chips">${(p.tech || []).map((t) => `<span>${escapeHtml(t)}</span>`).join("")}</div>
        ${p.link ? `<a href="${p.link}" target="_blank" rel="noopener">View project →</a>` : ""}
      </article>`
    )
    .join("");
}

filtersEl.addEventListener("click", (e) => {
  const btn = e.target.closest("button");
  if (!btn) return;
  activeCategory = btn.dataset.cat;
  renderFilters();
  renderProjects();
});

renderFilters();
renderProjects();

// ---------- Scroll-reveal ----------

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);
document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

// ---------- Dashboard ----------

document.getElementById("stat-projects").textContent = PROJECTS.length;

// "New since your last visit" - stored in the visitor's own browser.
try {
  const KEY = "lastSeenProjectCount";
  const lastSeen = localStorage.getItem(KEY);
  if (lastSeen !== null) {
    const diff = PROJECTS.length - parseInt(lastSeen, 10);
    if (diff > 0) {
      document.getElementById("stat-new").textContent = "+" + diff;
      document.getElementById("stat-new-wrap").hidden = false;
    }
  }
  localStorage.setItem(KEY, PROJECTS.length);
} catch (e) {
  /* localStorage blocked - just skip this stat */
}

// View counter - uses the free counterapi.dev service (no signup needed).
// Change "change-me-to-something-unique" to e.g. "johnsmith-portfolio-2026".
const COUNTER_NAMESPACE = "change-me-to-something-unique";

// Only count views on the real published site, not while editing locally.
const isLocal =
  location.hostname === "localhost" ||
  location.hostname === "127.0.0.1" ||
  location.protocol === "file:";

fetch(
  `https://api.counterapi.dev/v1/${COUNTER_NAMESPACE}/views` + (isLocal ? "" : "/up")
)
  .then((r) => r.json())
  .then((data) => {
    document.getElementById("stat-views").textContent =
      data.count.toLocaleString();
  })
  .catch(() => {
    /* counter service unreachable - leave the dash */
  });

import { PORTFOLIO_DATA } from "./data.js";
import { initAnalyticsCharts, switchBarChartMode, refreshChartsTheme } from "./charts.js";

/* --------------------------------------------------------------------------
   Helpers
   -------------------------------------------------------------------------- */
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

function showToast(message) {
  const toast = $("#toast");
  const text = $("#toast-text");
  if (!toast || !text) return;
  text.textContent = message;
  toast.classList.remove("is-hidden");
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => {
    toast.classList.add("is-hidden");
  }, 2600);
}

function escapeHtml(str) {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

/* --------------------------------------------------------------------------
   Theme Toggle (Persistent Dark / Light Mode)
   -------------------------------------------------------------------------- */
function initTheme() {
  const saved = localStorage.getItem("da-portfolio-theme");
  const shouldDark = saved ? saved === "dark" : true;
  document.documentElement.classList.toggle("dark", shouldDark);
  updateThemeIcons(shouldDark);

  const toggleBtns = $$("[data-theme-toggle]");
  toggleBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const isDark = document.documentElement.classList.toggle("dark");
      localStorage.setItem("da-portfolio-theme", isDark ? "dark" : "light");
      updateThemeIcons(isDark);
      refreshChartsTheme();
    });
  });
}

function updateThemeIcons(isDark) {
  $$("[data-theme-icon]").forEach((el) => {
    el.setAttribute("data-lucide", isDark ? "sun" : "moon");
  });
  $$("[data-theme-label]").forEach((el) => {
    el.textContent = isDark ? "Light" : "Dark";
  });
  if (window.lucide) window.lucide.createIcons();
}

/* --------------------------------------------------------------------------
   Render Dynamic Sections from PORTFOLIO_DATA
   -------------------------------------------------------------------------- */
function renderSkills() {
  const container = $("#skills-grid");
  if (!container) return;

  const accentStyles = {
    cyan: {
      iconBg: "bg-cyan-500/12 text-cyan-500 dark:text-cyan-400 border-cyan-500/25",
      pill: "bg-cyan-500/8 text-cyan-800 dark:text-cyan-200 border-cyan-500/25 hover:border-cyan-400/60"
    },
    blue: {
      iconBg: "bg-blue-500/12 text-blue-600 dark:text-sky-400 border-blue-500/25",
      pill: "bg-blue-500/8 text-blue-800 dark:text-sky-200 border-blue-500/25 hover:border-sky-400/60"
    },
    emerald: {
      iconBg: "bg-emerald-500/12 text-emerald-600 dark:text-emerald-400 border-emerald-500/25",
      pill: "bg-emerald-500/8 text-emerald-800 dark:text-emerald-200 border-emerald-500/25 hover:border-emerald-400/60"
    },
    indigo: {
      iconBg: "bg-indigo-500/12 text-indigo-600 dark:text-indigo-300 border-indigo-500/25",
      pill: "bg-indigo-500/8 text-indigo-800 dark:text-indigo-200 border-indigo-500/25 hover:border-indigo-400/60"
    }
  };

  container.innerHTML = PORTFOLIO_DATA.skillCategories
    .map((cat, idx) => {
      const style = accentStyles[cat.accent] || accentStyles.cyan;
      return `
        <article class="skill-card p-6 md:p-7 reveal reveal-delay-${Math.min(idx + 1, 3)}">
          <div class="flex items-start gap-4 mb-5">
            <div class="w-11 h-11 rounded-2xl border flex items-center justify-center shrink-0 ${style.iconBg}">
              <i data-lucide="${cat.icon}" class="w-5 h-5"></i>
            </div>
            <div>
              <h3 class="text-lg font-semibold tracking-tight leading-snug">${escapeHtml(cat.title)}</h3>
              <p class="text-sm opacity-75 mt-1 leading-relaxed">${escapeHtml(cat.description)}</p>
            </div>
          </div>
          <div class="flex flex-wrap gap-2">
            ${cat.skills
              .map(
                (skill) =>
                  `<span class="skill-pill inline-flex items-center px-3 py-1.5 rounded-full text-xs font-medium border ${style.pill}">${escapeHtml(skill)}</span>`
              )
              .join("")}
          </div>
        </article>
      `;
    })
    .join("");
}

function renderExperience() {
  const container = $("#experience-list");
  if (!container) return;

  container.innerHTML = PORTFOLIO_DATA.experience
    .map((item) => {
      const primaryCard = item.primary
        ? "border-cyan-500/35 bg-slate-900/75 shadow-[0_20px_50px_-24px_rgba(34,211,238,0.3)]"
        : "border-slate-700/60 bg-slate-900/45";
      const badgeCls = item.primary
        ? "bg-cyan-500/15 text-cyan-300 border-cyan-400/35"
        : "bg-slate-800/80 text-slate-300 border-slate-600/50";
      return `
        <article class="relative rounded-3xl border p-6 md:p-8 backdrop-blur-md transition-all duration-300 hover:border-cyan-400/45 reveal ${primaryCard}">
          <div class="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-4">
            <div>
              <span class="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider px-2.5 py-1 rounded-full border mb-3 ${badgeCls}">
                ${item.primary ? '<span class="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>' : ""}
                ${escapeHtml(item.badge)}
              </span>
              <h3 class="font-display text-2xl md:text-3xl font-semibold text-white tracking-tight">${escapeHtml(item.role)}</h3>
              <p class="text-cyan-300/90 font-medium mt-1">${escapeHtml(item.company)} <span class="text-slate-500">·</span> <span class="text-slate-300 font-normal">${escapeHtml(item.location)}</span></p>
            </div>
            <span class="inline-flex items-center self-start font-mono text-xs px-3 py-1.5 rounded-full bg-slate-950/80 border border-slate-700/80 text-slate-200 whitespace-nowrap">
              ${escapeHtml(item.period)}
            </span>
          </div>
          <p class="text-slate-300 text-sm md:text-base leading-relaxed mb-4">${escapeHtml(item.summary)}</p>
          <ul class="space-y-2.5 text-sm text-slate-300/95 mb-5">
            ${item.bullets
              .map(
                (b) => `
                  <li class="flex items-start gap-2.5">
                    <span class="mt-2 w-1.5 h-1.5 rounded-full shrink-0 ${item.primary ? "bg-cyan-400" : "bg-slate-400"}"></span>
                    <span>${escapeHtml(b)}</span>
                  </li>
                `
              )
              .join("")}
          </ul>
          <div class="flex flex-wrap gap-2 pt-4 border-t border-slate-800/90">
            ${item.tools
              .map(
                (t) =>
                  `<span class="font-mono text-[11px] px-2.5 py-1 rounded-lg bg-slate-950/70 border border-slate-700/60 text-slate-300">${escapeHtml(t)}</span>`
              )
              .join("")}
          </div>
        </article>
      `;
    })
    .join("");
}

function buildProjectVisual(project) {
  if (project.id === "olist") {
    return `
      <div class="project-visual-olist p-5 sm:p-6 md:p-7 flex flex-col justify-between gap-5 flex-1">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <span class="font-mono text-[11px] tracking-widest uppercase px-3 py-1 rounded-full bg-cyan-500/15 border border-cyan-400/30 text-cyan-300 whitespace-nowrap">
            Project ${project.number} · SQL + Python
          </span>
          <div class="inline-flex items-center gap-1.5 font-mono text-[11px] text-emerald-300/90 whitespace-nowrap">
            <span class="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
            Verified Metrics
          </div>
        </div>
        <div class="grid grid-cols-2 sm:grid-cols-3 gap-2.5 sm:gap-3">
          ${project.metrics
            .map(
              (m) => `
                <div class="rounded-2xl bg-slate-950/65 border border-cyan-400/20 p-3 sm:p-3.5 backdrop-blur-sm">
                  <div class="font-mono text-base sm:text-lg md:text-xl font-bold text-white tracking-tight">${escapeHtml(m.value)}</div>
                  <div class="text-[11px] text-slate-300/90 mt-0.5 leading-snug">${escapeHtml(m.label)}</div>
                </div>
              `
            )
            .join("")}
        </div>
        <div class="h-12 w-full flex items-end gap-1.5 opacity-50 pointer-events-none" aria-hidden="true">
          <div class="flex-1 rounded-t bg-cyan-400/50 h-[38%]"></div>
          <div class="flex-1 rounded-t bg-cyan-400/60 h-[55%]"></div>
          <div class="flex-1 rounded-t bg-sky-400/60 h-[48%]"></div>
          <div class="flex-1 rounded-t bg-cyan-300/75 h-[72%]"></div>
          <div class="flex-1 rounded-t bg-sky-400/70 h-[64%]"></div>
          <div class="flex-1 rounded-t bg-emerald-400/75 h-[88%]"></div>
          <div class="flex-1 rounded-t bg-cyan-400/80 h-[78%]"></div>
          <div class="flex-1 rounded-t bg-emerald-300/80 h-[94%]"></div>
        </div>
      </div>
    `;
  }

  if (project.id === "student-dashboard") {
    return `
      <div class="project-visual-powerbi p-5 sm:p-6 flex flex-col justify-between gap-4">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <span class="font-mono text-[11px] tracking-widest uppercase px-3 py-1 rounded-full bg-amber-500/15 border border-amber-400/35 text-amber-300 whitespace-nowrap">
            Project ${project.number} · Power BI
          </span>
          <span class="font-mono text-[10px] text-amber-200/80 uppercase whitespace-nowrap">Screenshot slot ready</span>
        </div>
        <div class="rounded-2xl border border-amber-400/20 bg-slate-950/60 p-3.5 sm:p-4 backdrop-blur-sm">
          <div class="flex items-center justify-between text-[11px] font-mono text-slate-300 mb-2.5 gap-2">
            <span>Attendance KPI Matrix</span>
            <span class="text-amber-300 whitespace-nowrap">5 KPIs Tracked</span>
          </div>
          <div class="grid grid-cols-5 gap-1.5 sm:gap-2">
            ${[1, 2, 3, 4, 5]
              .map(
                (i) => `
                  <div class="h-8 sm:h-9 rounded-lg bg-amber-500/12 border border-amber-400/25 flex items-center justify-center font-mono text-[10px] text-amber-200">
                    KPI ${i}
                  </div>
                `
              )
              .join("")}
          </div>
        </div>
      </div>
    `;
  }

  return `
    <div class="project-visual-healthcare p-5 sm:p-6 flex flex-col justify-between gap-4">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <span class="font-mono text-[11px] tracking-widest uppercase px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/35 text-emerald-300 whitespace-nowrap">
          Project ${project.number} · Applied AI
        </span>
        <span class="font-mono text-[10px] text-emerald-200/80 uppercase whitespace-nowrap">Medical Vision</span>
      </div>
      <div class="flex items-center gap-4 rounded-2xl border border-emerald-400/20 bg-slate-950/60 p-3.5 sm:p-4 backdrop-blur-sm">
        <svg viewBox="0 0 80 80" class="w-14 h-14 sm:w-16 sm:h-16 shrink-0" aria-hidden="true">
          <rect x="6" y="6" width="68" height="68" rx="12" fill="#041513" stroke="#10b981" stroke-opacity="0.45" stroke-width="1.5"/>
          <path d="M40 16 L40 64" stroke="#6ee7b7" stroke-width="6" stroke-linecap="round" stroke-opacity="0.75"/>
          <path d="M29 33 L51 47" stroke="#f59e0b" stroke-width="2.5" stroke-dasharray="4 3"/>
          <rect x="24" y="26" width="32" height="28" rx="4" fill="none" stroke="#22d3ee" stroke-width="1.5"/>
          <circle cx="40" cy="40" r="3" fill="#22d3ee"/>
        </svg>
        <div class="text-xs text-slate-300 space-y-1 font-mono">
          <div class="text-emerald-300">01. Image Preprocessing</div>
          <div class="text-cyan-300">02. Model Training</div>
          <div class="text-slate-200">03. Fracture Classification</div>
        </div>
      </div>
    </div>
  `;
}

function renderProjects() {
  const container = $("#projects-grid");
  if (!container) return;

  container.innerHTML = PORTFOLIO_DATA.projects
    .map((p, idx) => {
      return `
        <article class="project-card ${p.gridClass} flex flex-col justify-between reveal reveal-delay-${Math.min(idx + 1, 3)}">
          ${buildProjectVisual(p)}
          <div class="relative z-10 p-5 sm:p-6 md:p-7 bg-[#050a16]/95 border-t border-slate-800/80">
            <div class="flex flex-wrap items-center gap-2 mb-3">
              ${p.technologies
                .map(
                  (tech) =>
                    `<span class="font-mono text-[11px] px-2.5 py-1 rounded-full bg-slate-900 border border-slate-700/80 text-slate-200">${escapeHtml(tech)}</span>`
                )
                .join("")}
            </div>
            <h3 class="font-display ${p.featured ? "text-2xl md:text-4xl" : "text-xl md:text-2xl"} font-semibold text-white tracking-tight leading-tight">
              ${escapeHtml(p.title)}
            </h3>
            <p class="text-slate-300 text-sm mt-2 leading-relaxed ${p.featured ? "max-w-2xl" : ""}">
              ${escapeHtml(p.summary)}
            </p>
            <div class="mt-5 flex items-center gap-3">
              <button
                type="button"
                data-open-project="${p.id}"
                class="inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs font-semibold bg-cyan-400 text-slate-950 hover:bg-cyan-300 transition-colors cursor-pointer"
              >
                <span>View Project</span>
                <i data-lucide="arrow-up-right" class="w-4 h-4"></i>
              </button>
              <span class="text-[11px] font-mono text-slate-400">Case Study</span>
            </div>
          </div>
        </article>
      `;
    })
    .join("");

  $$("[data-open-project]", container).forEach((btn) => {
    btn.addEventListener("click", () => {
      openProjectModal(btn.getAttribute("data-open-project"));
    });
  });
}

function openProjectModal(projectId) {
  const project = PORTFOLIO_DATA.projects.find((p) => p.id === projectId);
  const modal = $("#project-modal");
  const content = $("#project-modal-content");
  if (!project || !modal || !content) return;

  content.innerHTML = `
    <div class="flex items-start justify-between gap-4 pb-5 border-b border-slate-800">
      <div>
        <span class="font-mono text-xs uppercase tracking-widest text-cyan-400">Case Study · Project ${escapeHtml(project.number)}</span>
        <h3 class="font-display text-2xl md:text-4xl font-semibold text-white mt-1.5">${escapeHtml(project.title)}</h3>
        <p class="text-slate-300 mt-2 text-sm md:text-base">${escapeHtml(project.subtitle)}</p>
      </div>
      <button type="button" data-close-modal aria-label="Close case study" class="w-10 h-10 rounded-full border border-slate-700 flex items-center justify-center text-slate-300 hover:text-white hover:border-cyan-400 transition-colors shrink-0 cursor-pointer">
        <i data-lucide="x" class="w-5 h-5"></i>
      </button>
    </div>

    <div class="flex flex-wrap gap-2 mt-5">
      ${project.technologies
        .map(
          (t) =>
            `<span class="font-mono text-xs px-3 py-1 rounded-full bg-cyan-500/12 border border-cyan-400/30 text-cyan-200">${escapeHtml(t)}</span>`
        )
        .join("")}
    </div>

    <div class="grid grid-cols-2 sm:grid-cols-3 gap-3 mt-6">
      ${project.metrics
        .map(
          (m) => `
            <div class="rounded-2xl bg-slate-900/90 border border-slate-800 p-4">
              <div class="font-mono text-lg md:text-2xl font-bold text-white">${escapeHtml(m.value)}</div>
              <div class="text-xs text-slate-400 mt-1">${escapeHtml(m.label)}</div>
            </div>
          `
        )
        .join("")}
    </div>

    ${
      project.screenshotPlaceholder
        ? `
          <div class="mt-6 rounded-2xl border border-dashed border-amber-400/45 bg-amber-500/8 p-4 flex items-start gap-3">
            <i data-lucide="image-plus" class="w-5 h-5 text-amber-400 shrink-0 mt-0.5"></i>
            <p class="text-xs md:text-sm text-amber-200/90 leading-relaxed">${escapeHtml(project.screenshotPlaceholder)}</p>
          </div>
        `
        : ""
    }

    <div class="grid md:grid-cols-2 gap-6 mt-7">
      <div>
        <h4 class="font-mono text-xs uppercase tracking-widest text-cyan-400 mb-3">Project Workflow</h4>
        <ul class="space-y-2.5 text-sm text-slate-300 leading-relaxed">
          ${project.workflow
            .map(
              (w) => `
                <li class="flex items-start gap-2.5">
                  <span class="mt-2 w-1.5 h-1.5 rounded-full bg-cyan-400 shrink-0"></span>
                  <span>${escapeHtml(w)}</span>
                </li>
              `
            )
            .join("")}
        </ul>
      </div>
      <div>
        <h4 class="font-mono text-xs uppercase tracking-widest text-emerald-400 mb-3">Key Findings & Impact</h4>
        <ul class="space-y-2.5 text-sm text-slate-300 leading-relaxed">
          ${project.keyFindings
            .map(
              (f) => `
                <li class="flex items-start gap-2.5">
                  <span class="mt-2 w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0"></span>
                  <span>${escapeHtml(f)}</span>
                </li>
              `
            )
            .join("")}
        </ul>
      </div>
    </div>

    <div class="mt-7 pt-5 border-t border-slate-800 flex flex-wrap items-center justify-between gap-4">
      <div class="flex flex-wrap gap-2">
        ${project.businessFocus
          .map(
            (b) =>
              `<span class="text-xs px-3 py-1 rounded-full bg-slate-800/90 text-slate-200">${escapeHtml(b)}</span>`
          )
          .join("")}
      </div>
      <a href="#contact" data-close-modal class="inline-flex items-center gap-2 text-sm font-semibold text-cyan-300 hover:text-cyan-200">
        Discuss this project <i data-lucide="arrow-right" class="w-4 h-4"></i>
      </a>
    </div>
  `;

  modal.classList.remove("hidden");
  document.body.style.overflow = "hidden";
  if (window.lucide) window.lucide.createIcons();

  $$("[data-close-modal]", modal).forEach((el) => {
    el.addEventListener("click", closeProjectModal);
  });
}

function closeProjectModal() {
  const modal = $("#project-modal");
  if (!modal) return;
  modal.classList.add("hidden");
  document.body.style.overflow = "";
}

function renderEducation() {
  const container = $("#education-grid");
  if (!container) return;

  container.innerHTML = PORTFOLIO_DATA.education
    .map(
      (edu, idx) => `
        <article class="skill-card p-6 md:p-8 flex flex-col justify-between reveal reveal-delay-${idx + 1}">
          <div>
            <div class="flex items-start justify-between gap-3 mb-5">
              <div class="w-12 h-12 rounded-2xl bg-cyan-500/12 border border-cyan-500/25 flex items-center justify-center text-cyan-500 dark:text-cyan-400">
                <i data-lucide="${edu.icon}" class="w-6 h-6"></i>
              </div>
              <span class="font-mono text-[11px] px-3 py-1 rounded-full ${
                edu.status === "In Progress"
                  ? "bg-cyan-500/15 text-cyan-700 dark:text-cyan-300 border border-cyan-500/30"
                  : "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30"
              }">${escapeHtml(edu.status)}</span>
            </div>
            <h3 class="font-display text-2xl font-semibold tracking-tight">${escapeHtml(edu.degree)}</h3>
            <p class="opacity-85 font-medium mt-1.5">${escapeHtml(edu.institution)}</p>
            <p class="font-mono text-xs opacity-65 mt-2">${escapeHtml(edu.period)}</p>
          </div>
          <div class="flex flex-wrap gap-2 mt-6 pt-4 border-t border-current/10">
            ${edu.tags
              .map(
                (t) =>
                  `<span class="font-mono text-[11px] px-2.5 py-1 rounded-full border border-current/15 opacity-80">${escapeHtml(t)}</span>`
              )
              .join("")}
          </div>
        </article>
      `
    )
    .join("");
}

function renderKpiCounters() {
  const container = $("#kpi-counters-grid");
  if (!container) return;

  container.innerHTML = PORTFOLIO_DATA.verifiedKpis
    .map(
      (k) => `
        <div class="rounded-2xl border border-slate-800/90 bg-slate-900/70 p-4 backdrop-blur-sm hover:border-cyan-400/40 transition-colors">
          <div class="text-[11px] font-mono uppercase tracking-wider text-slate-400 mb-2">${escapeHtml(k.label)}</div>
          <div class="font-mono text-xl sm:text-2xl xl:text-[1.4rem] font-bold text-white tracking-tight leading-none whitespace-nowrap">
            <span>${k.prefix || ""}</span><span data-counter-target="${k.value}" data-counter-decimals="${k.decimals}">0</span><span>${k.suffix || ""}</span>
          </div>
          <div class="text-xs text-slate-400 mt-2 leading-snug">${escapeHtml(k.detail)}</div>
          <div class="text-[10px] font-mono text-emerald-400/90 mt-2">Verified · ${escapeHtml(k.source)}</div>
        </div>
      `
    )
    .join("");
}

/* --------------------------------------------------------------------------
   Animations: Scroll Progress, Reveals, KPI Count-Up, SVG Timeline, Title Cycle
   -------------------------------------------------------------------------- */
function initScrollEffects() {
  const progressBar = $("#scroll-progress");
  const nav = $("#site-nav");
  const timelineWrap = $("#experience-timeline-wrap");
  const timelineLine = $("#timeline-progress-line");
  const timelineDot = $("#timeline-dot");

  let lineLength = 0;
  if (timelineLine && typeof timelineLine.getTotalLength === "function") {
    lineLength = timelineLine.getTotalLength();
    timelineLine.style.strokeDasharray = `${lineLength}`;
    timelineLine.style.strokeDashoffset = `${lineLength}`;
  }

  function onScroll() {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
    if (progressBar) progressBar.style.width = `${pct}%`;

    if (nav) {
      nav.classList.toggle("shadow-lg", scrollTop > 40);
      nav.classList.toggle("nav-dark", scrollTop > window.innerHeight * 0.65);
    }

    if (timelineWrap && timelineLine && timelineDot && lineLength > 0) {
      const rect = timelineWrap.getBoundingClientRect();
      const viewH = window.innerHeight;
      const start = viewH * 0.72;
      const total = Math.max(1, rect.height - 80);
      const progress = Math.min(1, Math.max(0, (start - rect.top) / total));
      timelineLine.style.strokeDashoffset = `${lineLength * (1 - progress)}`;
      timelineDot.setAttribute("cy", String(12 + progress * 276));
    }
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}

function initReveals() {
  const items = $$(".reveal");
  if (!items.length) return;

  if (!("IntersectionObserver" in window)) {
    items.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );

  items.forEach((el) => io.observe(el));
}

function initCounters() {
  const grid = $("#kpi-counters-grid");
  if (!grid) return;
  let started = false;

  const animate = () => {
    if (started) return;
    started = true;
    const counters = $$("[data-counter-target]", grid);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    counters.forEach((el) => {
      const target = parseFloat(el.getAttribute("data-counter-target") || "0");
      const decimals = parseInt(el.getAttribute("data-counter-decimals") || "0", 10);
      if (reduced) {
        el.textContent = target.toFixed(decimals);
        return;
      }
      const duration = 1100;
      const start = performance.now();
      function frame(now) {
        const t = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - t, 3);
        const val = target * eased;
        el.textContent = val.toFixed(decimals);
        if (t < 1) requestAnimationFrame(frame);
        else el.textContent = target.toFixed(decimals);
      }
      requestAnimationFrame(frame);
    });
  };

  if (!("IntersectionObserver" in window)) {
    animate();
    return;
  }
  const io = new IntersectionObserver(
    (entries) => {
      if (entries.some((e) => e.isIntersecting)) {
        animate();
        io.disconnect();
      }
    },
    { threshold: 0.25 }
  );
  io.observe(grid);
}

function initRotatingTitle() {
  const el = $("#rotating-title");
  if (!el) return;
  const titles = PORTFOLIO_DATA.profile.rotatingTitles;
  let idx = 0;

  setInterval(() => {
    el.classList.add("is-swapping");
    setTimeout(() => {
      idx = (idx + 1) % titles.length;
      el.textContent = titles[idx];
      el.classList.remove("is-swapping");
    }, 320);
  }, 2900);
}

function initActiveNav() {
  const links = $$(".nav-link[href^='#']");
  const sections = links
    .map((a) => document.getElementById(a.getAttribute("href").slice(1)))
    .filter(Boolean);

  if (!sections.length || !("IntersectionObserver" in window)) return;

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          links.forEach((a) => {
            a.classList.toggle("active", a.getAttribute("href") === `#${id}`);
          });
        }
      });
    },
    { rootMargin: "-35% 0px -55% 0px" }
  );

  sections.forEach((s) => io.observe(s));
}

function initMobileMenu() {
  const btn = $("#mobile-menu-btn");
  const drawer = $("#mobile-drawer");
  if (!btn || !drawer) return;

  const toggle = (open) => {
    const isOpen = open ?? drawer.classList.contains("hidden");
    drawer.classList.toggle("hidden", !isOpen);
    btn.setAttribute("aria-expanded", String(isOpen));
  };

  btn.addEventListener("click", () => toggle());
  $$("a", drawer).forEach((link) => {
    link.addEventListener("click", () => toggle(false));
  });
}

function initCustomCursor() {
  const ring = $("#cursor-ring");
  if (!ring || !window.matchMedia("(hover: hover) and (min-width: 1024px)").matches) return;

  let mx = -100, my = -100;
  let rx = -100, ry = -100;
  let active = false;

  document.addEventListener("mousemove", (e) => {
    mx = e.clientX;
    my = e.clientY;
    if (!active) {
      active = true;
      ring.classList.add("is-active");
    }
    const target = e.target;
    const isInteractive = target && target.closest("a, button, input, textarea, [data-open-project]");
    ring.classList.toggle("is-hovering", Boolean(isInteractive));
  });

  document.addEventListener("mouseleave", () => {
    active = false;
    ring.classList.remove("is-active");
  });

  function loop() {
    rx += (mx - rx) * 0.2;
    ry += (my - ry) * 0.2;
    ring.style.left = `${rx}px`;
    ring.style.top = `${ry}px`;
    requestAnimationFrame(loop);
  }
  requestAnimationFrame(loop);
}

/* --------------------------------------------------------------------------
   Copy Email & Functional Contact Form
   -------------------------------------------------------------------------- */
function initCopyEmail() {
  $$("[data-copy-email]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const email = PORTFOLIO_DATA.profile.email;
      try {
        await navigator.clipboard.writeText(email);
        showToast(`Copied ${email} to clipboard`);
      } catch {
        const tmp = document.createElement("input");
        tmp.value = email;
        document.body.appendChild(tmp);
        tmp.select();
        document.execCommand("copy");
        document.body.removeChild(tmp);
        showToast(`Copied ${email} to clipboard`);
      }
    });
  });
}

function initContactForm() {
  const form = $("#contact-form");
  const feedback = $("#form-feedback");
  if (!form || !feedback) return;

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const name = form.elements.name.value.trim();
    const email = form.elements.email.value.trim();
    const subject = form.elements.subject.value.trim();
    const message = form.elements.message.value.trim();

    if (!name || !email || !subject || !message) {
      feedback.className = "mt-4 rounded-xl border border-rose-500/40 bg-rose-500/10 p-4 text-sm text-rose-200";
      feedback.textContent = "Please fill in all four fields before sending your message.";
      feedback.classList.remove("hidden");
      return;
    }

    const endpoint = PORTFOLIO_DATA.profile.formspreeEndpoint;
    if (endpoint) {
      const submitBtn = $("#contact-submit-btn");
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = "Sending...";
      }
      try {
        const res = await fetch(endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({ name, email, subject, message })
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        feedback.className = "mt-4 rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-4 text-sm text-emerald-200";
        feedback.textContent = "Message sent successfully! Thank you for reaching out—Daanish will reply soon.";
        feedback.classList.remove("hidden");
        form.reset();
      } catch {
        feedback.className = "mt-4 rounded-xl border border-rose-500/40 bg-rose-500/10 p-4 text-sm text-rose-200";
        feedback.textContent = "Could not deliver via the configured form endpoint. Please email daanishazeez@outlook.com directly.";
        feedback.classList.remove("hidden");
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = "Send Message";
        }
      }
      return;
    }

    // Honest fallback: no fake success message when no backend endpoint is configured
    const mailBody = `Name: ${name}\nEmail: ${email}\n\n${message}`;
    const mailtoUrl = `mailto:${PORTFOLIO_DATA.profile.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(mailBody)}`;

    feedback.className = "mt-4 rounded-xl border border-amber-400/40 bg-amber-500/10 p-4 text-sm text-amber-100 space-y-3";
    feedback.innerHTML = `
      <p><strong>No form backend connected yet</strong> (so this message has not been sent automatically).</p>
      <p class="text-xs text-amber-200/85">Open your email client with this pre-filled draft, or add a Formspree endpoint in <code class="font-mono">js/data.js</code> (<code class="font-mono">formspreeEndpoint</code>) to enable direct sending.</p>
      <a href="${mailtoUrl}" class="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold bg-amber-400 text-slate-950 hover:bg-amber-300 transition-colors">
        Open Pre-filled Email Draft
      </a>
    `;
    feedback.classList.remove("hidden");
  });
}

function initChartTabs() {
  const tabs = $$("[data-chart-tab]");
  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const mode = tab.getAttribute("data-chart-tab");
      tabs.forEach((t) => t.classList.toggle("active", t === tab));
      switchBarChartMode(mode);
    });
  });
}

/* --------------------------------------------------------------------------
   Boot
   -------------------------------------------------------------------------- */
document.addEventListener("DOMContentLoaded", () => {
  initTheme();
  renderSkills();
  renderExperience();
  renderProjects();
  renderEducation();
  renderKpiCounters();

  if (window.lucide) window.lucide.createIcons();

  initAnalyticsCharts();
  initChartTabs();
  initScrollEffects();
  initReveals();
  initCounters();
  initRotatingTitle();
  initActiveNav();
  initMobileMenu();
  initCustomCursor();
  initCopyEmail();
  initContactForm();

  // Close modal with Escape or backdrop click
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeProjectModal();
  });
  const modal = $("#project-modal");
  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeProjectModal();
    });
  }
});

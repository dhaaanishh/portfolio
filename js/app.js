import { PORTFOLIO_DATA } from "./data.js";
import { initAnalyticsCharts, renderMainBarChart } from "./charts.js";

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

function escapeHtml(str) {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function showToast(msg) {
  const toast = $("#toast");
  const txt = $("#toast-text");
  if (!toast || !txt) return;
  txt.textContent = msg;
  toast.classList.remove("is-hidden");
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => toast.classList.add("is-hidden"), 2500);
}

/* --------------------------------------------------------------------------
   Hero: Interactive Spotlight, Character Glow, Backdrop Swatches & Live IST
   -------------------------------------------------------------------------- */
function initHero() {
  const hero = $("#hero");
  const glow = $("#hero-glow");
  const flash = $("#hero-flash");
  const nameEl = $("#hero-giant-name");
  const swatches = $$("[data-backdrop-btn]");

  if (nameEl) {
    const words = nameEl.textContent.trim().split(/\s+/);
    nameEl.innerHTML = words
      .map(
        (word) =>
          `<span class="inline-block whitespace-nowrap">${word
            .split("")
            .map((ch) => `<span class="hero-char">${escapeHtml(ch)}</span>`)
            .join("")}</span>`
      )
      .join('<span class="inline-block w-[0.26em]"> </span>');
  }

  const chars = $$(".hero-char");
  if (hero && glow) {
    hero.addEventListener("mousemove", (e) => {
      const rect = hero.getBoundingClientRect();
      glow.style.left = `${e.clientX - rect.left}px`;
      glow.style.top = `${e.clientY - rect.top}px`;

      chars.forEach((c) => {
        const cr = c.getBoundingClientRect();
        const cx = cr.left + cr.width / 2;
        const cy = cr.top + cr.height / 2;
        const dist = Math.hypot(e.clientX - cx, e.clientY - cy);
        c.classList.toggle("is-lit", dist < 175);
      });
    });
  }

  const order = ["bone", "tangerine", "ink"];
  function setBackdrop(mode) {
    if (!hero) return;
    if (flash) {
      flash.classList.add("is-flashing");
      setTimeout(() => flash.classList.remove("is-flashing"), 150);
    }
    hero.setAttribute("data-backdrop", mode);
    swatches.forEach((b) => b.classList.toggle("active", b.getAttribute("data-backdrop-btn") === mode));
  }

  swatches.forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      setBackdrop(btn.getAttribute("data-backdrop-btn"));
    });
  });

  if (hero) {
    hero.addEventListener("click", (e) => {
      if (e.target.closest("a, button")) return;
      const cur = hero.getAttribute("data-backdrop") || "bone";
      const next = order[(order.indexOf(cur) + 1) % order.length];
      setBackdrop(next);
    });
  }

  // Live IST Clock
  const clockEl = $("#live-clock");
  function updateClock() {
    if (!clockEl) return;
    try {
      const fmt = new Intl.DateTimeFormat("en-IN", {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
        hour12: true
      }).format(new Date());
      clockEl.textContent = `${fmt} IST`;
    } catch {
      clockEl.textContent = "IST";
    }
  }
  updateClock();
  setInterval(updateClock, 30000);
}

/* --------------------------------------------------------------------------
   Render 35mm Contact Sheet & Active Project Stage
   -------------------------------------------------------------------------- */
let activeProjectId = PORTFOLIO_DATA.projects[0].id;

function renderContactSheet() {
  const strip = $("#contact-sheet-strip");
  if (!strip) return;

  strip.innerHTML = PORTFOLIO_DATA.projects
    .map(
      (p) => `
      <button type="button" data-select-frame="${p.id}" class="film-frame ${p.id === activeProjectId ? "active" : ""}">
        <div class="flex items-center justify-between mono text-[10px] text-[#ff5b2e] mb-1.5">
          <span>${escapeHtml(p.frameCode)}</span>
          <span>EXP ${escapeHtml(p.number)}</span>
        </div>
        <div class="text-sm font-bold leading-snug text-[#f1ece4]">${escapeHtml(p.title)}</div>
        <div class="mono text-[10px] text-[#a79d93] mt-1">${escapeHtml(p.category)}</div>
      </button>
    `
    )
    .join("");

  $$("[data-select-frame]", strip).forEach((btn) => {
    btn.addEventListener("click", () => {
      activeProjectId = btn.getAttribute("data-select-frame");
      renderContactSheet();
      renderActiveProject();
    });
  });
}

function renderActiveProject() {
  const stage = $("#active-project-stage");
  const p = PORTFOLIO_DATA.projects.find((item) => item.id === activeProjectId);
  if (!stage || !p) return;

  stage.innerHTML = `
    <div class="flex items-start justify-between gap-4 pb-5 mb-5 border-b border-white/15">
      <div>
        <div class="mono text-[11px] text-[#ff5b2e]">${escapeHtml(p.category)}</div>
        <h3 class="text-2xl sm:text-4xl font-bold tracking-tight text-[#f1ece4] mt-1">${escapeHtml(p.title)}</h3>
      </div>
      <div class="font-mono text-3xl sm:text-5xl font-bold text-[#ff5b2e] leading-none shrink-0">${escapeHtml(p.number)}<span class="text-base text-[#a79d93]">/03</span></div>
    </div>

    <div class="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-6">
      ${p.metrics
        .map(
          (m) => `
          <div class="rounded bg-white/5 border border-white/10 p-3.5">
            <div class="font-mono text-lg sm:text-xl font-bold text-[#f1ece4]">${escapeHtml(m.value)}</div>
            <div class="text-xs text-[#a79d93] mt-0.5">${escapeHtml(m.label)}</div>
          </div>
        `
        )
        .join("")}
    </div>

    <p class="text-[#e6ded1]/90 text-sm sm:text-base leading-relaxed mb-5">${escapeHtml(p.summary)}</p>

    <div class="flex flex-wrap gap-2 mb-6">
      ${p.technologies
        .map((t) => `<span class="mono text-[11px] px-2.5 py-1 rounded bg-white/10 text-[#f1ece4]">${escapeHtml(t)}</span>`)
        .join("")}
    </div>

    <div class="flex flex-wrap items-center gap-3">
      <button type="button" data-open-modal="${p.id}" class="btn acc">
        <span class="btn-label"><span>View case study</span><span>View case study</span></span>
        <span class="btn-ico"><i data-lucide="arrow-up-right" class="w-4 h-4"></i></span>
      </button>
      <a href="#analytics" class="btn">
        <span class="btn-label"><span>Interactive charts</span><span>Interactive charts</span></span>
        <span class="btn-ico"><i data-lucide="bar-chart-3" class="w-4 h-4"></i></span>
      </a>
    </div>
  `;

  if (window.lucide) window.lucide.createIcons();
  const modalBtn = $("[data-open-modal]", stage);
  if (modalBtn) modalBtn.addEventListener("click", () => openProjectModal(p.id));
}

function openProjectModal(id) {
  const p = PORTFOLIO_DATA.projects.find((item) => item.id === id);
  const modal = $("#project-modal");
  const content = $("#project-modal-content");
  if (!p || !modal || !content) return;

  content.innerHTML = `
    <div class="flex items-start justify-between gap-4 pb-5 border-b border-white/15">
      <div>
        <div class="mono text-xs text-[#ff5b2e]">CASE STUDY · FRAME ${escapeHtml(p.number)}</div>
        <h3 class="text-2xl sm:text-4xl font-bold mt-1">${escapeHtml(p.title)}</h3>
        <p class="text-sm text-[#a79d93] mt-1">${escapeHtml(p.subtitle)}</p>
      </div>
      <button type="button" data-close-modal aria-label="Close" class="w-10 h-10 rounded border border-white/20 flex items-center justify-center hover:border-[#ff5b2e] cursor-pointer shrink-0">
        <i data-lucide="x" class="w-5 h-5"></i>
      </button>
    </div>

    <div class="grid grid-cols-2 sm:grid-cols-3 gap-3 my-6">
      ${p.metrics
        .map(
          (m) => `
          <div class="rounded bg-white/5 border border-white/10 p-3.5">
            <div class="font-mono text-lg font-bold text-[#ff5b2e]">${escapeHtml(m.value)}</div>
            <div class="text-xs text-[#a79d93] mt-0.5">${escapeHtml(m.label)}</div>
          </div>
        `
        )
        .join("")}
    </div>

    ${
      p.screenshotPlaceholder
        ? `<div class="rounded border border-dashed border-[#ff5b2e]/50 bg-[#ff5b2e]/10 p-4 text-xs text-[#f1ece4] mb-6">${escapeHtml(p.screenshotPlaceholder)}</div>`
        : ""
    }

    <div class="grid md:grid-cols-2 gap-6">
      <div>
        <h4 class="mono text-xs text-[#ff5b2e] mb-3">Workflow</h4>
        <ul class="space-y-2 text-sm text-[#e6ded1]/90">
          ${p.workflow.map((w) => `<li>• ${escapeHtml(w)}</li>`).join("")}
        </ul>
      </div>
      <div>
        <h4 class="mono text-xs text-[#3ddc84] mb-3">Verified Findings</h4>
        <ul class="space-y-2 text-sm text-[#e6ded1]/90">
          ${p.keyFindings.map((f) => `<li>• ${escapeHtml(f)}</li>`).join("")}
        </ul>
      </div>
    </div>
  `;

  modal.classList.remove("hidden");
  document.body.style.overflow = "hidden";
  if (window.lucide) window.lucide.createIcons();
  $$("[data-close-modal]", modal).forEach((el) => el.addEventListener("click", closeProjectModal));
}

function closeProjectModal() {
  const modal = $("#project-modal");
  if (!modal) return;
  modal.classList.add("hidden");
  document.body.style.overflow = "";
}

/* --------------------------------------------------------------------------
   Render Results, Capabilities, Process, Draggable Tools, Credits, FAQ
   -------------------------------------------------------------------------- */
function renderResults() {
  const grid = $("#results-grid");
  if (!grid) return;
  grid.innerHTML = PORTFOLIO_DATA.verifiedResults
    .map(
      (r, idx) => `
      <div class="py-8 md:px-7 min-w-0 ${idx > 0 ? "border-t md:border-t-0 md:border-l border-[var(--line)]" : ""} reveal">
        <div class="font-bold tracking-tight text-[#ff5b2e] leading-none" style="font-size: clamp(38px, 4.1vw, 66px);">${escapeHtml(r.metric)}</div>
        <div class="text-xl font-bold mt-4">${escapeHtml(r.title)}</div>
        <p class="text-sm text-[var(--dim)] mt-2 leading-relaxed">${escapeHtml(r.detail)}</p>
      </div>
    `
    )
    .join("");
}

function renderCapabilities() {
  const list = $("#capabilities-list");
  if (!list) return;

  list.innerHTML = PORTFOLIO_DATA.capabilities
    .map(
      (c, idx) => `
      <div class="cap-row ${idx === 0 ? "active" : ""}" data-cap-idx="${idx}" data-cap-chart="${c.chartMode}">
        <span class="cap-bar"></span>
        <div class="mono text-xs text-[var(--dim)] mb-1">${escapeHtml(c.num)}</div>
        <h3 class="text-2xl sm:text-3xl font-bold tracking-tight">${escapeHtml(c.title)}</h3>
        <p class="text-sm text-[var(--dim)] mt-2 leading-relaxed">${escapeHtml(c.desc)}</p>
        <div class="flex flex-wrap gap-1.5 mt-4">
          ${c.chips
            .map((ch) =>
              ch === c.hotChip
                ? `<span class="mono text-[10.5px] px-2.5 py-1 rounded bg-[#ff5b2e] text-[#171410] font-semibold">${escapeHtml(ch)}</span>`
                : `<span class="mono text-[10.5px] px-2.5 py-1 rounded border border-[#171410]/20 text-[#171410]/80">${escapeHtml(ch)}</span>`
            )
            .join("")}
        </div>
      </div>
    `
    )
    .join("");

  $$(".cap-row", list).forEach((row) => {
    row.addEventListener("click", () => {
      $$(".cap-row", list).forEach((r) => r.classList.remove("active"));
      row.classList.add("active");
      const mode = row.getAttribute("data-cap-chart") === "sample" ? "sample" : "verified";
      renderMainBarChart(mode);
      $$(".chart-mode-btn").forEach((b) => {
        b.classList.toggle("active", b.getAttribute("data-chart-mode") === mode);
      });
    });
  });
}

function renderProcess() {
  const wrap = $("#call-sheet-steps");
  if (!wrap) return;

  wrap.innerHTML = PORTFOLIO_DATA.processSteps
    .map(
      (s, idx) => `
      <div class="py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4" data-scene-idx="${idx}">
        <div class="flex items-start gap-4">
          <span class="mono text-xs font-semibold px-2 py-1 rounded bg-[#171410] text-[#f1ece4]">${escapeHtml(s.num)}</span>
          <div>
            <div class="text-lg font-bold">${escapeHtml(s.title)}</div>
            <p class="text-sm text-[#47413b] mt-1 max-w-md">${escapeHtml(s.desc)}</p>
          </div>
        </div>
        <div class="split-flap shrink-0">
          ${s.flap.split("").map((l) => `<span>${l}</span>`).join("")}
        </div>
      </div>
    `
    )
    .join("");
}

function renderToolBoard() {
  const board = $("#workbench-board");
  if (!board) return;

  board.innerHTML = PORTFOLIO_DATA.toolBoard
    .map(
      (col) => `
      <div class="p-6">
        <div class="flex items-center justify-between mb-5">
          <h3 class="text-lg font-bold">${escapeHtml(col.title)}</h3>
          <span class="mono text-xs px-2 py-0.5 rounded bg-[#ff5b2e] text-[#171410] font-semibold">${String(col.items.length).padStart(2, "0")}</span>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
          ${col.items
            .map(
              (item, idx) => `
              <div class="gear-tag ${col.tagStyle}" data-draggable-tag>
                <div class="text-xs sm:text-sm font-bold leading-snug">${escapeHtml(item.name)}</div>
                <div class="mono text-[9.5px] opacity-75 mt-2">${escapeHtml(item.cat)} · ${String(idx + 1).padStart(2, "0")}</div>
              </div>
            `
            )
            .join("")}
        </div>
      </div>
    `
    )
    .join("");

  // Lightweight drag/throw interaction
  $$("[data-draggable-tag]", board).forEach((tag) => {
    let startX = 0, startY = 0, curX = 0, curY = 0, dragging = false;
    tag.addEventListener("pointerdown", (e) => {
      dragging = true;
      startX = e.clientX - curX;
      startY = e.clientY - curY;
      tag.setPointerCapture(e.pointerId);
      tag.style.zIndex = "20";
    });
    tag.addEventListener("pointermove", (e) => {
      if (!dragging) return;
      curX = e.clientX - startX;
      curY = e.clientY - startY;
      tag.style.transform = `translate(${curX}px, ${curY}px) rotate(${curX * 0.05}deg)`;
    });
    tag.addEventListener("pointerup", () => {
      dragging = false;
      tag.style.zIndex = "";
    });
  });
}

function renderCredits() {
  const list = $("#credits-list");
  if (!list) return;

  const expRows = PORTFOLIO_DATA.experience
    .map(
      (e) => `
      <div class="grid sm:grid-cols-2 gap-2 sm:gap-8 items-baseline">
        <div class="sm:text-right">
          <div class="mono text-xs text-[#ff5b2e]">${escapeHtml(e.period)}</div>
          <div class="mono text-[11px] text-[#a79d93]">${escapeHtml(e.location)}</div>
        </div>
        <div>
          <div class="text-xl font-bold text-[#f1ece4]">${escapeHtml(e.role)} — ${escapeHtml(e.company)}</div>
          <p class="text-sm text-[#a79d93] mt-1">${escapeHtml(e.details)}</p>
        </div>
      </div>
    `
    )
    .join("");

  const eduRows = PORTFOLIO_DATA.education
    .map(
      (ed) => `
      <div class="grid sm:grid-cols-2 gap-2 sm:gap-8 items-baseline">
        <div class="sm:text-right">
          <div class="mono text-xs text-[#3ddc84]">${escapeHtml(ed.period)}</div>
          <div class="mono text-[11px] text-[#a79d93]">${escapeHtml(ed.status)}</div>
        </div>
        <div>
          <div class="text-xl font-bold text-[#f1ece4]">${escapeHtml(ed.degree)}</div>
          <p class="text-sm text-[#a79d93] mt-1">${escapeHtml(ed.institution)}</p>
        </div>
      </div>
    `
    )
    .join("");

  list.innerHTML = `
    <div>
      <div class="mono text-xs text-center text-[#a79d93] tracking-[0.2em] mb-6">EXPERIENCE</div>
      <div class="space-y-6">${expRows}</div>
    </div>
    <div class="pt-8 border-t border-white/10">
      <div class="mono text-xs text-center text-[#a79d93] tracking-[0.2em] mb-6">EDUCATION</div>
      <div class="space-y-6">${eduRows}</div>
    </div>
  `;
}

function renderFaq() {
  const list = $("#faq-list");
  if (!list) return;
  list.innerHTML = PORTFOLIO_DATA.faqs
    .map(
      (f, idx) => `
      <details class="faq-item" ${idx === 0 ? "open" : ""}>
        <summary>
          <span>${escapeHtml(f.q)}</span>
          <span class="faq-plus" aria-hidden="true">+</span>
        </summary>
        <p class="pb-6 text-[var(--dim)] text-sm sm:text-base max-w-[62ch] leading-relaxed">${escapeHtml(f.a)}</p>
      </details>
    `
    )
    .join("");
}

/* --------------------------------------------------------------------------
   Scroll Effects: Auto-Hiding Nav, Safelight Developing, ON SET, Reveals
   -------------------------------------------------------------------------- */
function initScrollBehaviors() {
  const progressBar = $("#scroll-progress");
  const nav = $("#site-nav");
  const safelight = $("#safelight-frame");
  const veil = $("#safelight-veil");
  const pctEl = $("#safelight-pct");
  const barEl = $("#safelight-bar");
  const tcEl = $("#credits-tc");

  let lastY = window.scrollY;

  function onScroll() {
    const y = window.scrollY;
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    if (progressBar) progressBar.style.width = `${(y / maxScroll) * 100}%`;

    if (nav) {
      if (y > 140 && y > lastY) nav.classList.add("is-hidden");
      else nav.classList.remove("is-hidden");
    }
    lastY = y;

    // Safelight darkroom developing progress
    if (safelight && veil && pctEl && barEl) {
      const r = safelight.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, (window.innerHeight * 0.85 - r.top) / (window.innerHeight * 0.55)));
      const pct = Math.round(20 + p * 80);
      veil.style.opacity = String(Math.max(0, 1 - p));
      barEl.style.width = `${pct}%`;
      pctEl.textContent = pct >= 98 ? "FIXED 100%" : `DEVELOPING ${pct}%`;
    }

    if (tcEl) {
      const sec = Math.floor((y / maxScroll) * 59);
      tcEl.textContent = `TC 00:01:36:${String(sec).padStart(2, "0")}`;
    }
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // ON SET active step observer
  const steps = $$("[data-scene-idx]");
  const onsetCounter = $("#onset-counter");
  const onsetTitle = $("#onset-title");
  const onsetBars = $$(".onset-bar");
  if (steps.length && "IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) {
            const idx = parseInt(en.target.getAttribute("data-scene-idx") || "0", 10);
            const step = PORTFOLIO_DATA.processSteps[idx];
            if (onsetCounter) onsetCounter.textContent = `0${idx + 1} / 04`;
            if (onsetTitle && step) onsetTitle.textContent = `Scene ${idx + 1}/4 · ${step.title}`;
            onsetBars.forEach((b, i) => {
              b.style.background = i <= idx ? "#ff5b2e" : "rgba(255,255,255,0.15)";
            });
          }
        });
      },
      { rootMargin: "-40% 0px -45% 0px" }
    );
    steps.forEach((s) => io.observe(s));
  }

  // Reveals + Mark wipes
  const reveals = $$(".reveal, mark.wipe");
  if ("IntersectionObserver" in window) {
    const rio = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-visible");
            rio.unobserve(e.target);
          }
        });
      },
      { threshold: 0.14 }
    );
    reveals.forEach((el) => rio.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("is-visible"));
  }
}

/* --------------------------------------------------------------------------
   Navigation, Contact Form, Copy Email & Chart Mode Tabs
   -------------------------------------------------------------------------- */
function initInteractions() {
  const menuBtn = $("#mobile-menu-btn");
  const drawer = $("#mobile-drawer");
  if (menuBtn && drawer) {
    const setOpen = (open) => {
      drawer.classList.toggle("is-open", open);
      drawer.setAttribute("aria-hidden", String(!open));
      menuBtn.setAttribute("aria-expanded", String(open));
      menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
      menuBtn.querySelector("span").textContent = open ? "Close" : "Menu";
    };
    menuBtn.addEventListener("click", () => setOpen(!drawer.classList.contains("is-open")));
    $$("a", drawer).forEach((a) => a.addEventListener("click", () => setOpen(false)));
  }

  // Chart mode toggle
  $$(".chart-mode-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const mode = btn.getAttribute("data-chart-mode");
      $$(".chart-mode-btn").forEach((b) => {
        b.classList.toggle("active", b === btn);
      });
      renderMainBarChart(mode);
    });
  });

  // Contact drawer + Cinema tickets
  const toggleFormBtn = $("#toggle-contact-form");
  const contactDrawer = $("#contact-drawer");
  const subjectInput = $("#contact-subject");
  if (toggleFormBtn && contactDrawer) {
    toggleFormBtn.addEventListener("click", () => contactDrawer.classList.toggle("is-open"));
  }
  $$("[data-ticket]").forEach((t) => {
    t.addEventListener("click", () => {
      if (contactDrawer) contactDrawer.classList.add("is-open");
      if (subjectInput) {
        subjectInput.value = t.getAttribute("data-ticket") || "";
        subjectInput.focus();
      }
    });
  });

  // Copy email
  $$("[data-copy-email]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(PORTFOLIO_DATA.profile.email);
      } catch {
        // Fallback ignored cleanly
      }
      const badge = $("[data-copy-badge]", btn);
      if (badge) {
        badge.textContent = "Copied!";
        setTimeout(() => {
          badge.textContent = "Copy";
        }, 2000);
      }
      showToast(`Copied ${PORTFOLIO_DATA.profile.email}`);
    });
  });

  // Honest Contact Form
  const form = $("#contact-form");
  const feedback = $("#form-feedback");
  if (form && feedback) {
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const name = form.elements.name.value.trim();
      const email = form.elements.email.value.trim();
      const subject = form.elements.subject.value.trim();
      const message = form.elements.message.value.trim();

      if (!name || !email || !subject || !message) {
        feedback.className = "mt-3 rounded border border-red-700/40 bg-red-600/15 p-3 text-xs text-[#171410]";
        feedback.textContent = "Please fill in all fields before sending.";
        feedback.classList.remove("hidden");
        return;
      }

      const endpoint = PORTFOLIO_DATA.profile.formspreeEndpoint;
      if (endpoint) {
        const res = await fetch(endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({ name, email, subject, message })
        });
        if (res.ok) {
          feedback.className = "mt-3 rounded border border-emerald-700/40 bg-emerald-500/20 p-3 text-xs text-[#171410]";
          feedback.textContent = "Message sent! Daanish will reply soon.";
          feedback.classList.remove("hidden");
          form.reset();
          return;
        }
      }

      const mailto = `mailto:${PORTFOLIO_DATA.profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(
        `Name: ${name}\nEmail: ${email}\n\n${message}`
      )}`;
      feedback.className = "mt-3 rounded border border-[#171410]/30 bg-[#171410] text-[#f1ece4] p-4 text-xs space-y-2";
      feedback.innerHTML = `
        <div><strong>No form backend configured yet</strong> (not sent automatically).</div>
        <a href="${mailto}" class="inline-block px-3 py-1.5 rounded bg-[#ff5b2e] text-[#171410] font-semibold">Open Pre-filled Email Draft ↗</a>
      `;
      feedback.classList.remove("hidden");
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeProjectModal();
  });
  const modal = $("#project-modal");
  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeProjectModal();
    });
  }
}

document.addEventListener("DOMContentLoaded", () => {
  initHero();
  renderContactSheet();
  renderActiveProject();
  renderResults();
  renderCapabilities();
  renderProcess();
  renderToolBoard();
  renderCredits();
  renderFaq();

  if (window.lucide) window.lucide.createIcons();
  initAnalyticsCharts();
  initScrollBehaviors();
  initInteractions();
});

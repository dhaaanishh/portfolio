/**
 * Interactive Chart.js visualizations for the Analytics Showcase section.
 * Strictly separates verified CV/project metrics from clearly labeled illustrative sample data.
 */

let deliveryChart = null;
let retentionChart = null;
let mainBarChart = null;
let activeBarMode = "verified";

function getThemeColors() {
  // #analytics intentionally stays a sleek dark editorial band in both modes
  // (matching the reference's crisp alternating contrast rhythm), so chart
  // inks and tracks always remain high-contrast against dark slate cards.
  return {
    text: "#cbd5e1",
    muted: "#94a3b8",
    grid: "rgba(148, 163, 184, 0.14)",
    tooltipBg: "#0b1224",
    tooltipTitle: "#f8fafc",
    tooltipBody: "#cbd5e1",
    tooltipBorder: "rgba(56, 189, 248, 0.4)",
    track: "rgba(148, 163, 184, 0.24)"
  };
}

function commonTooltip(c) {
  return {
    backgroundColor: c.tooltipBg,
    titleColor: c.tooltipTitle,
    bodyColor: c.tooltipBody,
    borderColor: c.tooltipBorder,
    borderWidth: 1,
    padding: 12,
    cornerRadius: 10,
    displayColors: true,
    titleFont: { family: "Inter, sans-serif", weight: "600", size: 12 },
    bodyFont: { family: "JetBrains Mono, monospace", size: 12 }
  };
}

function renderDeliveryDonut() {
  const canvas = document.getElementById("deliveryDonutChart");
  if (!canvas || typeof Chart === "undefined") return;
  const c = getThemeColors();

  if (deliveryChart) deliveryChart.destroy();
  deliveryChart = new Chart(canvas, {
    type: "doughnut",
    data: {
      labels: ["On-Time Delivery", "Outside Target SLA"],
      datasets: [
        {
          data: [91.89, 8.11],
          backgroundColor: ["#10b981", c.track],
          hoverBackgroundColor: ["#34d399", "rgba(245, 158, 11, 0.75)"],
          borderWidth: 0,
          borderRadius: 6,
          spacing: 2
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      cutout: "74%",
      animation: { duration: 950, easing: "easeOutQuart" },
      plugins: {
        legend: { display: false },
        tooltip: {
          ...commonTooltip(c),
          callbacks: {
            label: (ctx) => ` ${ctx.label}: ${ctx.parsed.toFixed(2)}%`
          }
        }
      }
    }
  });
}

function renderRetentionDonut() {
  const canvas = document.getElementById("retentionDonutChart");
  if (!canvas || typeof Chart === "undefined") return;
  const c = getThemeColors();

  if (retentionChart) retentionChart.destroy();
  retentionChart = new Chart(canvas, {
    type: "doughnut",
    data: {
      labels: ["Repeat Customers", "One-Time Customers"],
      datasets: [
        {
          data: [3, 97],
          backgroundColor: ["#22d3ee", c.track],
          hoverBackgroundColor: ["#38bdf8", "rgba(148, 163, 184, 0.45)"],
          borderWidth: 0,
          borderRadius: 6,
          spacing: 2
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      cutout: "74%",
      animation: { duration: 950, easing: "easeOutQuart" },
      plugins: {
        legend: { display: false },
        tooltip: {
          ...commonTooltip(c),
          callbacks: {
            label: (ctx) => ` ${ctx.label}: ${ctx.parsed}%`
          }
        }
      }
    }
  });
}

function renderMainBarChart(mode = "verified") {
  activeBarMode = mode;
  const canvas = document.getElementById("analyticsBarChart");
  if (!canvas || typeof Chart === "undefined") return;
  const c = getThemeColors();

  const isSample = mode === "sample";

  const verifiedConfig = {
    labels: [
      "Olist Analytical Reports",
      "Olist Relational Datasets",
      "Student Attendance KPIs",
      "BI / Analytics Tools Listed"
    ],
    datasetLabel: "Verified Count",
    data: [18, 9, 5, 5],
    colors: ["#22d3ee", "#38bdf8", "#f59e0b", "#10b981"],
    hoverColors: ["#67e8f9", "#7dd3fc", "#fbbf24", "#34d399"],
    notes: [
      "18 SQL analytical reports generated (Olist E-Commerce project)",
      "9 relational tables integrated in PostgreSQL (Olist project)",
      "5 key attendance KPIs tracked (Student Analytics Dashboard)",
      "5 core tools highlighted: Python, SQL, Excel, Power BI, Tableau"
    ]
  };

  // Clearly labeled illustrative sample dataset — NOT real project data
  const sampleConfig = {
    labels: ["Month 1", "Month 2", "Month 3", "Month 4", "Month 5", "Month 6"],
    datasetLabel: "Sample Revenue Index (Illustrative)",
    data: [62, 74, 68, 86, 94, 108],
    colors: [
      "rgba(245, 158, 11, 0.72)",
      "rgba(245, 158, 11, 0.78)",
      "rgba(245, 158, 11, 0.68)",
      "rgba(245, 158, 11, 0.85)",
      "rgba(245, 158, 11, 0.9)",
      "rgba(245, 158, 11, 1)"
    ],
    hoverColors: ["#fbbf24", "#fbbf24", "#fbbf24", "#fbbf24", "#fbbf24", "#fde68a"],
    notes: null
  };

  const cfg = isSample ? sampleConfig : verifiedConfig;

  const badgeEl = document.getElementById("bar-chart-badge");
  const subtitleEl = document.getElementById("bar-chart-subtitle");
  if (badgeEl && subtitleEl) {
    if (isSample) {
      badgeEl.textContent = "SAMPLE DATA — ILLUSTRATIVE ONLY";
      badgeEl.className =
        "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-mono font-semibold uppercase tracking-wider bg-amber-500/15 text-amber-400 border border-amber-500/35";
      subtitleEl.textContent =
        "Illustrative demo curve showing interactive chart styling and hover tooltips. Not actual project findings.";
    } else {
      badgeEl.textContent = "VERIFIED PROJECT METRICS";
      badgeEl.className =
        "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-mono font-semibold uppercase tracking-wider bg-emerald-500/15 text-emerald-400 border border-emerald-500/30";
      subtitleEl.textContent =
        "Exact deliverable and tool counts sourced directly from Daanish's verified projects and profile.";
    }
  }

  if (mainBarChart) mainBarChart.destroy();
  mainBarChart = new Chart(canvas, {
    type: isSample ? "line" : "bar",
    data: {
      labels: cfg.labels,
      datasets: [
        {
          label: cfg.datasetLabel,
          data: cfg.data,
          backgroundColor: isSample ? "rgba(245, 158, 11, 0.14)" : cfg.colors,
          borderColor: isSample ? "#f59e0b" : cfg.colors,
          hoverBackgroundColor: cfg.hoverColors,
          borderWidth: isSample ? 2.5 : 0,
          borderRadius: isSample ? 0 : 12,
          borderSkipped: false,
          maxBarThickness: 58,
          fill: isSample,
          tension: 0.38,
          pointBackgroundColor: "#fbbf24",
          pointRadius: isSample ? 5 : 0,
          pointHoverRadius: isSample ? 7 : 0
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      animation: { duration: 700, easing: "easeOutQuart" },
      plugins: {
        legend: { display: false },
        tooltip: {
          ...commonTooltip(c),
          callbacks: {
            label: (ctx) => {
              if (isSample) return ` Index: ${ctx.parsed.y} (Illustrative Sample)`;
              return ` Count: ${ctx.parsed.y}`;
            },
            afterLabel: (ctx) => {
              if (!isSample && cfg.notes && cfg.notes[ctx.dataIndex]) {
                return ` ${cfg.notes[ctx.dataIndex]}`;
              }
              return " Sample placeholder — not actual CV data";
            }
          }
        }
      },
      scales: {
        x: {
          grid: { display: false },
          border: { display: false },
          ticks: {
            color: c.text,
            font: { family: "Inter, sans-serif", size: 11, weight: "500" },
            maxRotation: 22,
            minRotation: 0
          }
        },
        y: {
          beginAtZero: true,
          grid: { color: c.grid },
          border: { display: false },
          ticks: {
            color: c.muted,
            font: { family: "JetBrains Mono, monospace", size: 11 },
            precision: 0
          }
        }
      }
    }
  });
}

export function initAnalyticsCharts() {
  renderDeliveryDonut();
  renderRetentionDonut();
  renderMainBarChart(activeBarMode);
}

export function switchBarChartMode(mode) {
  renderMainBarChart(mode);
}

export function refreshChartsTheme() {
  initAnalyticsCharts();
}

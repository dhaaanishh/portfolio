/**
 * Interactive Chart.js visualizations themed for the analog dark-ink / warm-paper palette.
 * Verified metrics are strictly separated from clearly labeled Sample Demo data.
 */

let deliveryChart = null;
let retentionChart = null;
let mainBarChart = null;

function commonTooltip() {
  return {
    backgroundColor: "#171410",
    titleColor: "#f1ece4",
    bodyColor: "#e6ded1",
    borderColor: "#ff5b2e",
    borderWidth: 1,
    padding: 11,
    cornerRadius: 6,
    titleFont: { family: "Mona Sans, sans-serif", weight: "700", size: 12 },
    bodyFont: { family: "Chivo Mono, monospace", size: 11.5 }
  };
}

export function renderDonutCharts() {
  const deliveryCanvas = document.getElementById("deliveryDonutChart");
  if (deliveryCanvas && typeof Chart !== "undefined") {
    if (deliveryChart) deliveryChart.destroy();
    deliveryChart = new Chart(deliveryCanvas, {
      type: "doughnut",
      data: {
        labels: ["On-Time Delivery", "Outside SLA"],
        datasets: [
          {
            data: [91.89, 8.11],
            backgroundColor: ["#3ddc84", "rgba(241, 236, 228, 0.16)"],
            borderWidth: 0
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        cutout: "72%",
        plugins: {
          legend: { display: false },
          tooltip: {
            ...commonTooltip(),
            callbacks: { label: (ctx) => ` ${ctx.label}: ${ctx.parsed.toFixed(2)}%` }
          }
        }
      }
    });
  }

  const retentionCanvas = document.getElementById("retentionDonutChart");
  if (retentionCanvas && typeof Chart !== "undefined") {
    if (retentionChart) retentionChart.destroy();
    retentionChart = new Chart(retentionCanvas, {
      type: "doughnut",
      data: {
        labels: ["Repeat Customers", "One-Time Buyers"],
        datasets: [
          {
            data: [3, 97],
            backgroundColor: ["#ff5b2e", "rgba(241, 236, 228, 0.16)"],
            borderWidth: 0
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        cutout: "72%",
        plugins: {
          legend: { display: false },
          tooltip: {
            ...commonTooltip(),
            callbacks: { label: (ctx) => ` ${ctx.label}: ${ctx.parsed}%` }
          }
        }
      }
    });
  }
}

export function renderMainBarChart(mode = "verified") {
  const canvas = document.getElementById("analyticsBarChart");
  if (!canvas || typeof Chart === "undefined") return;

  const isSample = mode === "sample";
  const badgeEl = document.getElementById("chart-badge");
  const captionEl = document.getElementById("chart-caption");

  if (badgeEl && captionEl) {
    if (isSample) {
      badgeEl.textContent = "SAMPLE DATA — ILLUSTRATIVE ONLY";
      badgeEl.className = "mono text-[11px] px-2.5 py-1 rounded bg-[#ff5b2e]/25 text-[#ff5b2e]";
      captionEl.textContent = "Illustrative demo trend showing interactive tooltip & styling. Not actual CV findings.";
    } else {
      badgeEl.textContent = "VERIFIED PROJECT METRICS";
      badgeEl.className = "mono text-[11px] px-2.5 py-1 rounded bg-[#1fae6b]/20 text-[#3ddc84]";
      captionEl.textContent = "Exact deliverable and tool counts sourced directly from Daanish's verified projects.";
    }
  }

  const config = isSample
    ? {
        type: "line",
        labels: ["M1", "M2", "M3", "M4", "M5", "M6"],
        data: [62, 74, 68, 86, 94, 108],
        colors: "#ff5b2e"
      }
    : {
        type: "bar",
        labels: ["Olist Reports", "Relational Tables", "Attendance KPIs", "Core BI Tools"],
        data: [18, 9, 5, 5],
        colors: ["#ff5b2e", "#e6ded1", "#3ddc84", "#f1ece4"]
      };

  if (mainBarChart) mainBarChart.destroy();
  mainBarChart = new Chart(canvas, {
    type: config.type,
    data: {
      labels: config.labels,
      datasets: [
        {
          label: isSample ? "Illustrative Index" : "Verified Count",
          data: config.data,
          backgroundColor: isSample ? "rgba(255, 91, 46, 0.18)" : config.colors,
          borderColor: isSample ? "#ff5b2e" : config.colors,
          borderWidth: isSample ? 2.5 : 0,
          borderRadius: isSample ? 0 : 6,
          maxBarThickness: 52,
          fill: isSample,
          tension: 0.35,
          pointBackgroundColor: "#ff5b2e",
          pointRadius: isSample ? 4 : 0
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
        tooltip: {
          ...commonTooltip(),
          callbacks: {
            label: (ctx) =>
              isSample
                ? ` Index: ${ctx.parsed.y} (Sample Demo)`
                : ` Verified Count: ${ctx.parsed.y}`
          }
        }
      },
      scales: {
        x: {
          grid: { display: false },
          border: { display: false },
          ticks: { color: "#e6ded1", font: { family: "Chivo Mono, monospace", size: 11 } }
        },
        y: {
          beginAtZero: true,
          grid: { color: "rgba(241, 236, 228, 0.1)" },
          border: { display: false },
          ticks: { color: "#a79d93", font: { family: "Chivo Mono, monospace", size: 11 }, precision: 0 }
        }
      }
    }
  });
}

export function initAnalyticsCharts() {
  renderDonutCharts();
  renderMainBarChart("verified");
}

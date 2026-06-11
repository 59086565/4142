function drawTrendChart() {
  const canvas = document.querySelector("#trendChart");
  drawLineChart(canvas);
}

function drawDetailTrendChart() {
  const canvas = document.querySelector("#detailTrendChart");
  drawLineChart(canvas);
}

function drawLineChart(canvas) {
  if (!canvas) return;

  const dpr = window.devicePixelRatio || 1;
  const rect = canvas.getBoundingClientRect();
  canvas.width = Math.max(1, Math.floor(rect.width * dpr));
  canvas.height = Math.max(1, Math.floor(rect.height * dpr));

  const ctx = canvas.getContext("2d");
  ctx.scale(dpr, dpr);

  const w = rect.width;
  const h = rect.height;
  const pad = { left: 46, right: 24, top: 22, bottom: 34 };
  const plotW = w - pad.left - pad.right;
  const plotH = h - pad.top - pad.bottom;
  const labels = ["12:00", "16:00", "20:00", "00:00", "04:00", "08:00", "12:00"];

  const series = [
    { color: "#ff963a", max: 120, values: [32, 40, 48, 42, 55, 68, 63] },
    { color: "#168cff", max: 20, values: [9, 11, 12, 10, 11, 8, 9] },
    { color: "#8f6fff", max: 20, values: [2, 4, 3, 5, 3, 4, 5] },
  ];

  ctx.clearRect(0, 0, w, h);
  ctx.font = "12px Microsoft YaHei";
  ctx.lineWidth = 1;

  ctx.strokeStyle = "rgba(70, 145, 255, 0.18)";
  ctx.fillStyle = "rgba(196, 214, 242, 0.72)";
  for (let i = 0; i <= 4; i += 1) {
    const y = pad.top + (plotH / 4) * i;
    ctx.beginPath();
    ctx.moveTo(pad.left, y);
    ctx.lineTo(w - pad.right, y);
    ctx.stroke();
    ctx.fillText(String(120 - i * 30), 10, y + 4);
  }

  labels.forEach((label, i) => {
    const x = pad.left + (plotW / (labels.length - 1)) * i;
    ctx.strokeStyle = "rgba(70, 145, 255, 0.13)";
    ctx.beginPath();
    ctx.moveTo(x, pad.top);
    ctx.lineTo(x, h - pad.bottom);
    ctx.stroke();
    ctx.fillStyle = "rgba(196, 214, 242, 0.72)";
    ctx.fillText(label, x - 16, h - 10);
  });

  series.forEach((item) => {
    const points = item.values.map((value, i) => ({
      x: pad.left + (plotW / (item.values.length - 1)) * i,
      y: pad.top + plotH - (value / item.max) * plotH,
    }));

    ctx.beginPath();
    points.forEach((p, i) => (i === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y)));
    ctx.lineWidth = 2.5;
    ctx.strokeStyle = item.color;
    ctx.shadowColor = item.color;
    ctx.shadowBlur = 10;
    ctx.stroke();
    ctx.shadowBlur = 0;

    points.forEach((p) => {
      ctx.beginPath();
      ctx.arc(p.x, p.y, 3, 0, Math.PI * 2);
      ctx.fillStyle = "#061f52";
      ctx.fill();
      ctx.lineWidth = 1.8;
      ctx.strokeStyle = item.color;
      ctx.stroke();
    });
  });
}

function openView(name) {
  const view = document.querySelector(`.view-layer[data-page="${name}"]`);
  if (!view) return;
  document.querySelectorAll(".view-layer").forEach((layer) => {
    layer.classList.remove("active");
    layer.setAttribute("aria-hidden", "true");
  });
  view.classList.add("active");
  view.setAttribute("aria-hidden", "false");
  if (name === "trend") {
    requestAnimationFrame(drawDetailTrendChart);
  }
}

function closeViews() {
  document.querySelectorAll(".view-layer").forEach((layer) => {
    layer.classList.remove("active");
    layer.setAttribute("aria-hidden", "true");
  });
}

document.addEventListener("click", (event) => {
  const trigger = event.target.closest("[data-view]");
  if (trigger) {
    openView(trigger.dataset.view);
    return;
  }

  if (event.target.closest(".back-btn")) {
    closeViews();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeViews();
    return;
  }

  if (event.key === "Enter") {
    const trigger = event.target.closest("[data-view]");
    if (trigger) openView(trigger.dataset.view);
  }
});

drawTrendChart();
window.addEventListener("resize", () => {
  drawTrendChart();
  drawDetailTrendChart();
});

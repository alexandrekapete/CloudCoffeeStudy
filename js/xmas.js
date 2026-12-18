/* =====================================================================
   CloudCoffeeStudy — xmas.js
   Neve animada no canvas do modal de login + efeitos natalinos globais.
   ===================================================================== */

(function () {
  "use strict";

  /* ---------- NEVE NO CANVAS DO MODAL ---------- */
  function initSnowCanvas() {
    const canvas = document.getElementById("xmas-canvas");
    if (!canvas) return;

    const parent = canvas.parentElement;
    const ctx = canvas.getContext("2d");

    function resize() {
      canvas.width  = parent.offsetWidth;
      canvas.height = parent.offsetHeight;
    }
    resize();

    const flakes = Array.from({ length: 60 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 3 + 1,
      speed: Math.random() * 0.8 + 0.3,
      wind: Math.random() * 0.4 - 0.2,
      alpha: Math.random() * 0.5 + 0.3
    }));

    function draw() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      flakes.forEach(f => {
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,255,255,${f.alpha})`;
        ctx.fill();

        f.y += f.speed;
        f.x += f.wind;

        if (f.y > canvas.height) { f.y = -4; f.x = Math.random() * canvas.width; }
        if (f.x > canvas.width)  { f.x = 0; }
        if (f.x < 0)             { f.x = canvas.width; }
      });
      requestAnimationFrame(draw);
    }

    draw();
    window.addEventListener("resize", resize);
  }

  /* Inicia quando o modal abrir pela primeira vez */
  const authModal = document.getElementById("auth-modal");
  if (authModal) {
    const obs = new MutationObserver(() => {
      if (!authModal.hidden) {
        initSnowCanvas();
        obs.disconnect();
      }
    });
    obs.observe(authModal, { attributes: true, attributeFilter: ["hidden"] });
  }

  /* ---------- NEVE LEVE NA PÁGINA PRINCIPAL ---------- */
  const pageCanvas = document.createElement("canvas");
  pageCanvas.id = "snow-bg";
  pageCanvas.style.cssText = `
    position: fixed; top: 0; left: 0; width: 100%; height: 100%;
    pointer-events: none; z-index: 0; opacity: 0.35;
  `;
  document.body.prepend(pageCanvas);

  const pCtx = pageCanvas.getContext("2d");

  function resizePage() {
    pageCanvas.width  = window.innerWidth;
    pageCanvas.height = window.innerHeight;
  }
  resizePage();
  window.addEventListener("resize", resizePage);

  const pageFlakes = Array.from({ length: 50 }, () => ({
    x: Math.random() * window.innerWidth,
    y: Math.random() * window.innerHeight,
    r: Math.random() * 2.5 + 0.5,
    speed: Math.random() * 0.5 + 0.2,
    wind: Math.random() * 0.3 - 0.15,
    alpha: Math.random() * 0.4 + 0.1
  }));

  function drawPage() {
    pCtx.clearRect(0, 0, pageCanvas.width, pageCanvas.height);
    pageFlakes.forEach(f => {
      pCtx.beginPath();
      pCtx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      pCtx.fillStyle = `rgba(200,220,255,${f.alpha})`;
      pCtx.fill();

      f.y += f.speed;
      f.x += f.wind;

      if (f.y > pageCanvas.height) { f.y = -4; f.x = Math.random() * pageCanvas.width; }
      if (f.x > pageCanvas.width)  { f.x = 0; }
      if (f.x < 0)                 { f.x = pageCanvas.width; }
    });
    requestAnimationFrame(drawPage);
  }
  drawPage();

  /* ---------- BANNER NATALINO NO TOPO ---------- */
  const banner = document.createElement("div");
  banner.id = "xmas-banner";
  banner.innerHTML = `
    <span>🎄</span>
    <span>Feliz Natal e Próspero Ano Novo! Bons estudos em 2025 — que as certificações venham! ☁️🎁</span>
    <span>🎄</span>
    <button id="xmas-banner-close" aria-label="Fechar">✕</button>
  `;
  document.body.prepend(banner);

  document.getElementById("xmas-banner-close")?.addEventListener("click", () => {
    banner.style.display = "none";
    sessionStorage.setItem("xmas-banner-closed", "1");
  });

  if (sessionStorage.getItem("xmas-banner-closed")) {
    banner.style.display = "none";
  }

})();

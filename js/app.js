/* =====================================================================
   CloudCoffeeStudy — app.js
   Melhorias: toast, scroll-to-top, animações, quiz aleatório,
   filtro de quiz por certificação, histórico de resultados,
   skeleton loading, search global, dark/light mode.
   ===================================================================== */

(function () {
  "use strict";

  const $ = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));

  /* ---------- chave de progresso por conta ---------- */
  function progressStoreKey() {
    const auth = window.CloudCoffeeStudyAuth || window.CloudCafeAuth;
    return auth && typeof auth.progressStoreKey === "function"
      ? auth.progressStoreKey()
      : "cloudcoffeestudy.progress.guest";
  }

  function loadProgress() {
    try {
      const key = progressStoreKey();
      let raw = localStorage.getItem(key);
      if (raw === null) {
        const legacy = localStorage.getItem(key.replace("cloudcoffeestudy.", "cloudcafe."));
        if (legacy !== null) { localStorage.setItem(key, legacy); raw = legacy; }
      }
      return raw ? JSON.parse(raw) || {} : {};
    } catch { return {}; }
  }
  function saveProgress(state) {
    try { localStorage.setItem(progressStoreKey(), JSON.stringify(state)); } catch {}
  }
  let progress = loadProgress();

  /* ===================================================================
     TEMA: dark / light mode
     =================================================================== */
  const THEME_KEY = "cloudcoffeestudy.theme";
  const themeToggle = $("#theme-toggle");

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem(THEME_KEY, theme);
    if (themeToggle) themeToggle.textContent = theme === "light" ? "🌙" : "☀️";
  }
  applyTheme(localStorage.getItem(THEME_KEY) || "dark");
  themeToggle?.addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme");
    applyTheme(current === "dark" ? "light" : "dark");
  });

  /* ===================================================================
     TOAST
     =================================================================== */
  function showToast(msg, type = "ok") {
    const existing = $(".toast");
    if (existing) existing.remove();
    const t = document.createElement("div");
    t.className = `toast toast-${type}`;
    t.textContent = msg;
    document.body.appendChild(t);
    requestAnimationFrame(() => t.classList.add("toast-show"));
    setTimeout(() => { t.classList.remove("toast-show"); setTimeout(() => t.remove(), 300); }, 2800);
  }

  /* ===================================================================
     SCROLL TO TOP
     =================================================================== */
  const scrollBtn = document.createElement("button");
  scrollBtn.className = "scroll-top-btn";
  scrollBtn.setAttribute("aria-label", "Voltar ao topo");
  scrollBtn.innerHTML = "↑";
  document.body.appendChild(scrollBtn);
  window.addEventListener("scroll", () => {
    scrollBtn.classList.toggle("visible", window.scrollY > 400);
  });
  scrollBtn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

  /* ===================================================================
     ANIMAÇÕES DE ENTRADA (Intersection Observer)
     =================================================================== */
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add("revealed"); observer.unobserve(e.target); } });
  }, { threshold: 0.08 });

  function observeElements() {
    $$(".cert-card, .tip-card, .track, .hero-feature, .hero-stat").forEach(el => {
      el.classList.add("reveal");
      observer.observe(el);
    });
  }

  /* ===================================================================
     NAV MOBILE
     =================================================================== */
  const menuToggle = $("#menu-toggle");
  const mainNav = $("#main-nav");
  if (menuToggle && mainNav) {
    menuToggle.addEventListener("click", () => {
      const open = mainNav.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", open);
    });
    $$("#main-nav a").forEach(a => a.addEventListener("click", () => mainNav.classList.remove("open")));
  }

  /* ===================================================================
     SEARCH GLOBAL
     =================================================================== */
  const globalSearch = $("#global-search");
  const globalResults = $("#global-results");

  function buildSearchIndex() {
    const index = [];
    CERTIFICATIONS.forEach(c => {
      index.push({ type: "cert", label: `${c.code} — ${c.name}`, anchor: "#certificacoes", tag: c.provider });
      c.domains.forEach(d => index.push({ type: "domain", label: `${c.code}: ${d.name}`, anchor: "#certificacoes", tag: c.provider }));
    });
    SERVICES.forEach(s => {
      index.push({ type: "service", label: `${s.azure} ↔ ${s.aws} (${s.cat})`, anchor: "#servicos", tag: "service" });
    });
    QUIZ_BANK.forEach((q, i) => {
      index.push({ type: "quiz", label: `Quiz: ${q.question.slice(0, 60)}…`, anchor: "#quiz", tag: q.tag });
    });
    return index;
  }
  const searchIndex = buildSearchIndex();

  globalSearch?.addEventListener("input", () => {
    const term = globalSearch.value.trim().toLowerCase();
    if (!term || term.length < 2) { globalResults.hidden = true; return; }
    const hits = searchIndex.filter(i => i.label.toLowerCase().includes(term)).slice(0, 8);
    if (!hits.length) { globalResults.hidden = true; return; }
    globalResults.innerHTML = hits.map(h =>
      `<a class="gr-item gr-${h.type}" href="${h.anchor}">${escapeHtml(h.label)}</a>`
    ).join("");
    globalResults.hidden = false;
  });
  document.addEventListener("click", e => {
    if (!globalSearch?.contains(e.target) && !globalResults?.contains(e.target))
      if (globalResults) globalResults.hidden = true;
  });
  globalResults?.addEventListener("click", () => {
    globalResults.hidden = true;
    if (globalSearch) globalSearch.value = "";
  });

  /* ===================================================================
     CERTIFICAÇÕES
     =================================================================== */
  const providerLabel = { azure: "Azure", aws: "AWS" };

  function renderCerts(filter) {
    const grid = $("#cert-grid");
    grid.innerHTML = "";

    const filtered = CERTIFICATIONS.filter(c => {
      if (filter === "all") return true;
      if (filter === "azure" || filter === "aws") return c.provider === filter;
      return c.level === filter;
    });

    /* skeleton */
    filtered.forEach(() => {
      const sk = document.createElement("div");
      sk.className = "cert-card skeleton-card";
      sk.innerHTML = `<div class="sk sk-title"></div><div class="sk sk-line"></div><div class="sk sk-line sk-short"></div>`;
      grid.appendChild(sk);
    });

    setTimeout(() => {
      grid.innerHTML = "";
      filtered.forEach(cert => {
        const card = document.createElement("article");
        card.className = `cert-card ${cert.provider} reveal`;

        const certDone = cert.domains.filter((_, i) => progress[`${cert.id}:${i}`]).length;
        const pct = Math.round((certDone / cert.domains.length) * 100);

        const domainsHtml = cert.domains.map((d, i) => {
          const key = `${cert.id}:${i}`;
          const checked = progress[key] ? "checked" : "";
          return `<li>
            <input type="checkbox" id="${key}" data-progress-key="${key}" ${checked} />
            <label for="${key}" class="${checked ? "done" : ""}">
              ${escapeHtml(d.name)} <span class="cert-weight">(${d.weight})</span>
            </label>
          </li>`;
        }).join("");

        card.innerHTML = `
          <div class="cert-top">
            <span class="cert-code">${cert.code}</span>
            <span class="cert-level">${providerLabel[cert.provider]} · ${cert.level}</span>
          </div>
          <h3 class="cert-name">${cert.name}</h3>
          <p class="cert-desc">${cert.description}</p>
          <div class="cert-progress-bar" title="${pct}% concluído">
            <div class="cert-progress-fill" data-cert-fill="${cert.id}" style="width:${pct}%"></div>
          </div>
          <span class="cert-pct-label">${pct}% concluído</span>
          <ul class="cert-domains">${domainsHtml}</ul>
          <div class="cert-foot">
            <span>⏱ ${cert.duration}</span>
            <span>📌 ${cert.prereq}</span>
            <a class="cert-link" href="${cert.link}" target="_blank" rel="noopener">Página oficial ↗</a>
          </div>`;

        grid.appendChild(card);
        requestAnimationFrame(() => card.classList.add("revealed"));
      });

      bindDomainCheckboxes();
      updateCertProgress();
      observeElements();
    }, 350);
  }

  function bindDomainCheckboxes() {
    $$("input[data-progress-key]").forEach(input => {
      input.addEventListener("change", () => {
        const key = input.dataset.progressKey;
        progress[key] = input.checked;
        saveProgress(progress);
        input.nextElementSibling?.classList.toggle("done", input.checked);
        updateCertProgress();
        showToast(input.checked ? "✅ Domínio marcado como estudado!" : "↩ Domínio desmarcado.", "ok");
      });
    });
  }

  function updateCertProgress() {
    let total = 0, done = 0;
    CERTIFICATIONS.forEach(cert => {
      const certDone = cert.domains.filter((_, i) => progress[`${cert.id}:${i}`]).length;
      total += cert.domains.length;
      done += certDone;
      const fill = $(`[data-cert-fill="${cert.id}"]`);
      if (fill) {
        const pct = Math.round((certDone / cert.domains.length) * 100);
        fill.style.width = `${pct}%`;
        const lbl = fill.closest(".cert-card")?.querySelector(".cert-pct-label");
        if (lbl) lbl.textContent = `${pct}% concluído`;
      }
    });
    const summary = $("#cert-progress");
    if (summary) {
      const pct = Math.round((done / total) * 100);
      summary.innerHTML = `Progresso geral: <strong>${done} de ${total} domínios</strong> estudados — <strong>${pct}%</strong> concluído.`;
    }
  }

  let currentFilter = "all";
  $$(".filter-bar .chip").forEach(chip => {
    chip.addEventListener("click", () => {
      $$(".filter-bar .chip").forEach(c => c.classList.remove("active"));
      chip.classList.add("active");
      currentFilter = chip.dataset.certFilter;
      renderCerts(currentFilter);
    });
  });

  /* ===================================================================
     SERVIÇOS
     =================================================================== */
  const serviceSearch = $("#service-search");
  const serviceCategory = $("#service-category");
  const servicesTbody = $("#services-table tbody");
  const servicesEmpty = $("#services-empty");

  (function fillCategories() {
    Array.from(new Set(SERVICES.map(s => s.cat))).sort().forEach(c => {
      const opt = document.createElement("option");
      opt.value = c; opt.textContent = c;
      serviceCategory.appendChild(opt);
    });
  })();

  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, ch =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch])
    );
  }

  function renderServices() {
    const term = (serviceSearch.value || "").trim().toLowerCase();
    const cat = serviceCategory.value;
    const rows = SERVICES.filter(s =>
      (cat === "all" || s.cat === cat) &&
      (!term || `${s.cat} ${s.azure} ${s.aws} ${s.purpose}`.toLowerCase().includes(term))
    );
    servicesTbody.innerHTML = rows.map(s => `
      <tr>
        <td>${escapeHtml(s.cat)}</td>
        <td class="col-azure svc-pair">${escapeHtml(s.azure)}</td>
        <td class="col-aws svc-pair">${escapeHtml(s.aws)}</td>
        <td>${escapeHtml(s.purpose)}</td>
      </tr>`).join("");
    servicesEmpty.hidden = rows.length > 0;
    $("#service-count").textContent = `${rows.length} de ${SERVICES.length} serviços`;
  }

  serviceSearch.addEventListener("input", renderServices);
  serviceCategory.addEventListener("change", renderServices);

  /* ===================================================================
     QUIZ
     =================================================================== */
  const quizBody       = $("#quiz-body");
  const quizNext       = $("#quiz-next");
  const quizRestart    = $("#quiz-restart");
  const quizProgressText = $("#quiz-progress-text");
  const quizScoreText  = $("#quiz-score-text");
  const quizFilterSel  = $("#quiz-filter");

  const HISTORY_KEY = "cloudcoffeestudy.quiz.history";
  function loadHistory() { try { return JSON.parse(localStorage.getItem(HISTORY_KEY)) || []; } catch { return []; } }
  function saveHistory(h) { try { localStorage.setItem(HISTORY_KEY, JSON.stringify(h.slice(-10))); } catch {} }

  function shuffleArray(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function getQuestions() {
    const tag = quizFilterSel?.value || "all";
    const pool = tag === "all" ? QUIZ_BANK : QUIZ_BANK.filter(q => q.tag === tag);
    return shuffleArray(pool);
  }

  let questions = getQuestions();
  let current = 0, score = 0, answered = false;

  quizFilterSel?.addEventListener("change", () => {
    questions = getQuestions();
    current = 0; score = 0;
    renderQuestion();
  });

  function renderQuestion() {
    answered = false;
    quizNext.hidden = true;
    quizRestart.hidden = true;

    if (!questions.length) {
      quizBody.innerHTML = `<p class="quiz-result-detail">Nenhuma pergunta disponível para esse filtro.</p>`;
      return;
    }

    const q = questions[current];
    const pct = Math.round((current / questions.length) * 100);
    quizProgressText.textContent = `Pergunta ${current + 1} de ${questions.length}`;
    quizScoreText.textContent = `Acertos: ${score}`;
    const fill = $("#quiz-progress-fill");
    if (fill) fill.style.width = Math.max(pct, 4) + "%";

    const letters = ["A", "B", "C", "D"];
    quizBody.innerHTML = `
      <span class="quiz-tag ${q.tag}">${q.tag === "geral" ? "Nuvem geral" : q.tag.toUpperCase()}</span>
      <p class="quiz-question">${escapeHtml(q.question)}</p>
      <div class="quiz-options">
        ${q.options.map((opt, i) => `
          <button type="button" class="quiz-option" data-index="${i}">
            <span class="opt-letter">${letters[i]}</span>
            <span>${escapeHtml(opt)}</span>
          </button>`).join("")}
      </div>`;

    $$(".quiz-option", quizBody).forEach(btn => {
      btn.addEventListener("click", () => {
        if (answered) return;
        answered = true;
        const chosen = Number(btn.dataset.index);
        $$(".quiz-option", quizBody).forEach(b => (b.disabled = true));
        $$(".quiz-option", quizBody)[q.answer].classList.add("correct");
        if (chosen !== q.answer) btn.classList.add("wrong");
        else score += 1;

        const feedback = document.createElement("p");
        feedback.className = "quiz-explanation";
        feedback.innerHTML = `<strong>${chosen === q.answer ? "✅ Correto!" : "❌ Incorreto."}</strong> ${escapeHtml(q.explanation)}`;
        quizBody.appendChild(feedback);

        quizScoreText.textContent = `Acertos: ${score}`;
        if (current < questions.length - 1) quizNext.hidden = false;
        else {
          quizRestart.hidden = false;
          renderFinalResult();
        }
      });
    });
  }

  function renderFinalResult() {
    const pct = Math.round((score / questions.length) * 100);
    const history = loadHistory();
    history.push({ date: new Date().toLocaleDateString("pt-BR"), score, total: questions.length, pct });
    saveHistory(history);

    let msg, color;
    if (pct >= 80) { msg = "🎉 Excelente! Você está no ritmo dos exames reais. Avance para as avaliações práticas oficiais."; color = "var(--ok)"; }
    else if (pct >= 60) { msg = "👍 Bom desempenho! Revise os domínios das perguntas erradas e refaça o quiz."; color = "var(--aws)"; }
    else { msg = "📚 Continue estudando! Comece pelo AZ-900 ou Cloud Practitioner e volte para o quiz depois."; color = "var(--err)"; }

    const histHtml = history.slice(-5).reverse().map(h =>
      `<span class="hist-item">${h.date}: <strong>${h.pct}%</strong> (${h.score}/${h.total})</span>`
    ).join("");

    quizBody.innerHTML = `
      <div class="quiz-final">
        <div class="quiz-final-score" style="color:${color}">${pct}%</div>
        <p class="quiz-result"><strong>${score} de ${questions.length}</strong> acertos</p>
        <p class="quiz-result-detail">${msg}</p>
        ${history.length > 1 ? `<div class="quiz-history"><strong>Histórico recente:</strong><div class="hist-list">${histHtml}</div></div>` : ""}
      </div>`;

    const fill = $("#quiz-progress-fill");
    if (fill) fill.style.width = "100%";
    quizProgressText.textContent = "Quiz concluído!";
  }

  quizNext.addEventListener("click", () => { current++; if (current < questions.length) renderQuestion(); });
  quizRestart.addEventListener("click", () => {
    questions = getQuestions();
    current = 0; score = 0;
    renderQuestion();
  });

  /* ===================================================================
     AUTH EVENT
     =================================================================== */
  document.addEventListener("cloudcoffeestudy:auth", () => {
    progress = loadProgress();
    current = 0; score = 0;
    questions = getQuestions();
    renderCerts(currentFilter);
    renderQuestion();
  });

  /* ===================================================================
     INICIALIZAÇÃO
     =================================================================== */
  observeElements();
  renderCerts(currentFilter);
  renderServices();
  renderQuestion();
})();

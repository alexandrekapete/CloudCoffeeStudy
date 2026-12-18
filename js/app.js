/* =====================================================================
   Lógica do portal: certificações com progresso salvo, tabela de
   serviços com busca e filtro, e quiz interativo.
   ===================================================================== */

(function () {
  "use strict";

  /* ---------------- util ---------------- */
  const $ = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));

  /* Chave de progresso: por conta quando logado; convidado quando não. */
  function progressStoreKey() {
    return window.CloudCafeAuth && typeof window.CloudCafeAuth.progressStoreKey === "function"
      ? window.CloudCafeAuth.progressStoreKey()
      : "cloudcoffeestudy.progress.guest";
  }

  function loadProgress() {
    try {
      const key = progressStoreKey();
      let raw = localStorage.getItem(key);
      /* Migração: reaproveita o progresso salvo pela versão CloudCafe. */
      if (raw === null) {
        const legacyKey = key.replace("cloudcoffeestudy.", "cloudcafe.");
        const legacyRaw = localStorage.getItem(legacyKey);
        if (legacyRaw !== null) {
          localStorage.setItem(key, legacyRaw);
          raw = legacyRaw;
        }
      }
      return raw ? JSON.parse(raw) || {} : {};
    } catch (e) {
      return {};
    }
  }
  function saveProgress(state) {
    try {
      localStorage.setItem(progressStoreKey(), JSON.stringify(state));
    } catch (e) {
      /* localStorage indisponível: ignora silenciosamente */
    }
  }
  let progress = loadProgress();

  /* ---------------- navegação mobile ---------------- */
  const menuToggle = $("#menu-toggle");
  const mainNav = $("#main-nav");
  if (menuToggle && mainNav) {
    menuToggle.addEventListener("click", () => mainNav.classList.toggle("open"));
    $$("#main-nav a").forEach((a) =>
      a.addEventListener("click", () => mainNav.classList.remove("open"))
    );
  }

  /* ================= CERTIFICAÇÕES ================= */
  const providerLabel = { azure: "Azure", aws: "AWS" };

  function renderCerts(filter) {
    const grid = $("#cert-grid");
    grid.innerHTML = "";

    CERTIFICATIONS.filter((c) => {
      if (filter === "all") return true;
      if (filter === "azure" || filter === "aws") return c.provider === filter;
      return c.level === filter; // fundamental | associate
    }).forEach((cert) => {
      const card = document.createElement("article");
      card.className = `cert-card ${cert.provider}`;

      const domainsHtml = cert.domains
        .map((d, i) => {
          const key = `${cert.id}:${i}`;
          const checked = progress[key] ? "checked" : "";
          return `
            <li>
              <input type="checkbox" id="${key}" data-progress-key="${key}" ${checked} />
              <label for="${key}" class="${checked ? "done" : ""}">
                ${d.name} <span class="cert-weight">(${d.weight})</span>
              </label>
            </li>`;
        })
        .join("");

      card.innerHTML = `
        <div class="cert-top">
          <span class="cert-code">${cert.code}</span>
          <span class="cert-level">${providerLabel[cert.provider]} · ${cert.level}</span>
        </div>
        <h3 class="cert-name">${cert.name}</h3>
        <p class="cert-desc">${cert.description}</p>
        <div class="cert-progress-bar">
          <div class="cert-progress-fill" data-cert-fill="${cert.id}"></div>
        </div>
        <ul class="cert-domains">${domainsHtml}</ul>
        <div class="cert-foot">
          <span>⏱ ${cert.duration}</span>
          <span>📌 ${cert.prereq}</span>
          <a class="cert-link" href="${cert.link}" target="_blank" rel="noopener">Página oficial ↗</a>
        </div>
      `;
      grid.appendChild(card);
    });

    bindDomainCheckboxes();
    updateCertProgress();
  }

  function bindDomainCheckboxes() {
    $$("input[data-progress-key]").forEach((input) => {
      input.addEventListener("change", () => {
        const key = input.dataset.progressKey;
        progress[key] = input.checked;
        saveProgress(progress);
        const label = input.nextElementSibling;
        if (label) label.classList.toggle("done", input.checked);
        updateCertProgress();
      });
    });
  }

  function updateCertProgress() {
    let total = 0;
    let done = 0;

    CERTIFICATIONS.forEach((cert) => {
      const certDone = cert.domains.filter((_, i) => progress[`${cert.id}:${i}`]).length;
      total += cert.domains.length;
      done += certDone;

      const fill = $(`[data-cert-fill="${cert.id}"]`);
      if (fill) fill.style.width = `${(certDone / cert.domains.length) * 100}%`;
    });

    const summary = $("#cert-progress");
    if (summary) {
      summary.innerHTML = `Progresso geral de estudos: <strong>${done} de ${total} domínios</strong> marcados como dominados.`;
    }
  }

  let currentFilter = "all";

  $$(".filter-bar .chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      $$(".filter-bar .chip").forEach((c) => c.classList.remove("active"));
      chip.classList.add("active");
      currentFilter = chip.dataset.certFilter;
      renderCerts(currentFilter);
    });
  });

  /* ================= SERVIÇOS ================= */
  const serviceSearch = $("#service-search");
  const serviceCategory = $("#service-category");
  const servicesTbody = $("#services-table tbody");
  const servicesEmpty = $("#services-empty");

  (function fillCategories() {
    const cats = Array.from(new Set(SERVICES.map((s) => s.cat))).sort();
    cats.forEach((c) => {
      const opt = document.createElement("option");
      opt.value = c;
      opt.textContent = c;
      serviceCategory.appendChild(opt);
    });
  })();

  function escapeHtml(s) {
    return s.replace(/[&<>"']/g, (ch) => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    }[ch]));
  }

  function renderServices() {
    const term = (serviceSearch.value || "").trim().toLowerCase();
    const cat = serviceCategory.value;
    const rows = SERVICES.filter(
      (s) =>
        (cat === "all" || s.cat === cat) &&
        (!term ||
          `${s.cat} ${s.azure} ${s.aws} ${s.purpose}`.toLowerCase().includes(term))
    );

    servicesTbody.innerHTML = rows
      .map(
        (s) => `
        <tr>
          <td>${escapeHtml(s.cat)}</td>
          <td class="col-azure svc-pair">${escapeHtml(s.azure)}</td>
          <td class="col-aws svc-pair">${escapeHtml(s.aws)}</td>
          <td>${escapeHtml(s.purpose)}</td>
        </tr>`
      )
      .join("");

    servicesEmpty.hidden = rows.length > 0;
    $("#service-count").textContent = `${rows.length} de ${SERVICES.length} serviços`;
  }

  serviceSearch.addEventListener("input", renderServices);
  serviceCategory.addEventListener("change", renderServices);

  /* ================= QUIZ ================= */
  const quizBody = $("#quiz-body");
  const quizNext = $("#quiz-next");
  const quizRestart = $("#quiz-restart");
  const quizProgressText = $("#quiz-progress-text");
  const quizScoreText = $("#quiz-score-text");

  const questions = QUIZ_BANK.slice(); // ordem fixa e determinística
  let current = 0;
  let score = 0;
  let answered = false;

  function renderQuestion() {
    answered = false;
    quizNext.hidden = true;
    quizRestart.hidden = true;

    const q = questions[current];
    const pct = Math.round(((current) / questions.length) * 100);
    quizProgressText.textContent = `Pergunta ${current + 1} de ${questions.length}`;
    quizScoreText.textContent = `Acertos: ${score}`;

    const fill = document.getElementById("quiz-progress-fill");
    if (fill) fill.style.width = Math.max(pct, 4) + "%";

    const letters = ["A", "B", "C", "D"];
    quizBody.innerHTML = `
      <span class="quiz-tag ${q.tag}">${q.tag === "geral" ? "Nuvem geral" : q.tag}</span>
      <p class="quiz-question">${escapeHtml(q.question)}</p>
      <div class="quiz-options">
        ${q.options
          .map(
            (opt, i) => `
          <button type="button" class="quiz-option" data-index="${i}">
            <span class="opt-letter">${letters[i]}</span>
            <span>${escapeHtml(opt)}</span>
          </button>`
          )
          .join("")}
      </div>
    `;

    $$(".quiz-option", quizBody).forEach((btn) => {
      btn.addEventListener("click", () => {
        if (answered) return;
        answered = true;

        const chosen = Number(btn.dataset.index);
        const options = $$(".quiz-option", quizBody);
        options.forEach((b) => (b.disabled = true));
        options[q.answer].classList.add("correct");
        if (chosen !== q.answer) btn.classList.add("wrong");
        else score += 1;

        const feedback = document.createElement("p");
        feedback.className = "quiz-explanation";
        feedback.textContent =
          (chosen === q.answer ? "Correto! " : "Não foi essa. ") + q.explanation;
        quizBody.appendChild(feedback);

        quizScoreText.textContent = `Acertos: ${score}`;
        if (current < questions.length - 1) quizNext.hidden = false;
        else quizRestart.hidden = false;
      });
    });
  }

  function renderFinalResult() {
    const pct = Math.round((score / questions.length) * 100);
    let message;
    if (pct >= 80) message = "Aprovado no ritmo dos exames reais. siga para as avaliações práticas oficiais.";
    else if (pct >= 50) message = "Bom caminho. Revise os domínios das perguntas erradas e refaça o quiz.";
    else message = "Comece pelas certificações Fundamentals (AZ-900 ou Cloud Practitioner) e revisite o quiz depois.";

    quizBody.innerHTML = `
      <p class="quiz-result">Resultado: ${score}/${questions.length} (${pct}%)</p>
      <p class="quiz-result-detail">${message}</p>
    `;
    quizProgressText.textContent = "Quiz concluído";
    quizNext.hidden = true;
    quizRestart.hidden = false;
  }

  quizNext.addEventListener("click", () => {
    current += 1;
    if (current < questions.length) renderQuestion();
  });

  quizRestart.addEventListener("click", () => {
    current = 0;
    score = 0;
    renderQuestion();
  });

  /* Ao entrar/sair da conta: recarrega o progresso da sessão atual
     e reinicia o quiz para refletir o usuário novo. */
  document.addEventListener("cloudcoffeestudy:auth", () => {
    progress = loadProgress();
    current = 0;
    score = 0;
    renderCerts(currentFilter);
    renderQuestion();
  });

  /* ---------------- inicialização ---------------- */
  renderCerts(currentFilter);
  renderServices();
  renderQuestion();
})();

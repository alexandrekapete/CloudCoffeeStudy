/* =====================================================================
   CloudCoffeeStudy — Autenticação
   -----------------------------------------------------------------------
   Suporta três modos de login:
     1. Google  — Google Identity Services (GSI), OAuth real no navegador.
                  Funciona em localhost e em qualquer domínio registrado no
                  Google Cloud Console (gratuito).
     2. LinkedIn — OAuth 2.0 requer backend obrigatório (LinkedIn não aceita
                  implicit flow). O botão redireciona para o perfil do usuário
                  com instruções; a integração real é feita quando o site for
                  publicado com servidor.
     3. Local   — e-mail + senha, hash SHA-256 com sal, apenas neste navegador.

   CONFIGURAÇÃO PARA PRODUÇÃO:
     - Troque GOOGLE_CLIENT_ID pelo Client ID real do seu projeto no
       Google Cloud Console (APIs & Services → Credentials → OAuth 2.0).
     - Para LinkedIn real: implante um endpoint /auth/linkedin no servidor,
       registre o app em linkedin.com/developers e troque a constante
       LINKEDIN_CLIENT_ID.
   ===================================================================== */

(function () {
  "use strict";

  /* ------------------------------------------------------------------ */
  /* CONFIGURAÇÃO — substitua pelos seus IDs reais ao publicar o site    */
  /* ------------------------------------------------------------------ */
  const GOOGLE_CLIENT_ID =
    "15532977068-bnibgn5fklljhp8s6794vr9e2hqd4pev.apps.googleusercontent.com";
  const DEMO_MODE = GOOGLE_CLIENT_ID.startsWith("SEU_");

  /* ------------------------------------------------------------------ */
  const USERS_KEY    = "cloudcoffeestudy.users.v1";
  const SESSION_KEY  = "cloudcoffeestudy.session.v1";
  const AUTH_EVENT   = "cloudcoffeestudy:auth";

  /* ---------- util ---------- */
  function readJson(key, fallback) {
    try { return JSON.parse(localStorage.getItem(key)) ?? fallback; }
    catch { return fallback; }
  }
  function writeJson(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch {}
  }

  /* ---------- migração de chaves antigas (versão CloudCafe) ---------- */
  (function migrate() {
    [
      [USERS_KEY,   "cloudcafe.users.v1"],
      [SESSION_KEY, "cloudcafe.session.v1"]
    ].forEach(([newKey, oldKey]) => {
      try {
        if (localStorage.getItem(newKey) === null) {
          const v = localStorage.getItem(oldKey);
          if (v !== null) localStorage.setItem(newKey, v);
        }
      } catch {}
    });
  })();

  /* ---------- hash de senha ---------- */
  function makeSalt() {
    const r = () => Math.random().toString(36).slice(2, 10);
    return r() + r();
  }
  async function sha256(text) {
    if (window.crypto?.subtle) {
      const buf = await crypto.subtle.digest(
        "SHA-256", new TextEncoder().encode(text)
      );
      return Array.from(new Uint8Array(buf))
        .map(b => b.toString(16).padStart(2, "0")).join("");
    }
    /* fallback sem crypto.subtle */
    let h = 0x811c9dc5;
    for (let i = 0; i < text.length; i++)
      h = ((h ^ text.charCodeAt(i)) * 16777619) >>> 0;
    return h.toString(16) + text.length.toString(16);
  }
  async function hashPwd(pwd, salt) { return sha256(salt + "::" + pwd); }

  function safeKey(email) {
    return String(email).toLowerCase().replace(/[^a-z0-9]/g, "_");
  }

  /* ---------- usuários locais ---------- */
  const getUsers  = () => readJson(USERS_KEY, {});
  const saveUsers = (u) => writeJson(USERS_KEY, u);

  /* ---------- sessão ---------- */
  let currentUser = null;

  function restoreSession() {
    const saved = readJson(SESSION_KEY, null);
    if (!saved) return;
    if (saved.provider === "google") {
      currentUser = saved;
      return;
    }
    /* sessão local */
    const users = getUsers();
    const u = users[saved.email?.toLowerCase()];
    if (u) currentUser = { email: u.email, name: u.name, provider: "local" };
    else   localStorage.removeItem(SESSION_KEY);
  }

  function setSession(user) {
    currentUser = user;
    if (user) writeJson(SESSION_KEY, user);
    else      localStorage.removeItem(SESSION_KEY);
    document.dispatchEvent(
      new CustomEvent(AUTH_EVENT, { detail: { user: currentUser } })
    );
  }

  /* ================================================================== */
  /* API pública                                                         */
  /* ================================================================== */
  const Auth = {
    currentUser() { return currentUser; },
    isLoggedIn()  { return currentUser !== null; },

    progressStoreKey() {
      return currentUser
        ? "cloudcoffeestudy.progress." + safeKey(currentUser.email)
        : "cloudcoffeestudy.progress.guest";
    },

    /* --- login/registro local --- */
    async register(name, email, password) {
      const key = String(email).toLowerCase().trim();
      if (!name || !key || !password) throw new Error("Preencha todos os campos.");
      if (password.length < 4)        throw new Error("Senha mínima: 4 caracteres.");
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(key))
        throw new Error("Informe um e-mail válido.");
      const users = getUsers();
      if (users[key]) throw new Error("Já existe uma conta com esse e-mail.");
      const salt = makeSalt();
      const hash = await hashPwd(password, salt);
      users[key] = { name: name.trim(), email: key, salt, hash };
      saveUsers(users);
      setSession({ email: key, name: users[key].name, provider: "local" });
      return currentUser;
    },

    async login(email, password) {
      const key  = String(email).toLowerCase().trim();
      const user = getUsers()[key];
      if (!user) throw new Error("Conta não encontrada.");
      const hash = await hashPwd(password, user.salt);
      if (hash !== user.hash) throw new Error("Senha incorreta.");
      setSession({ email: user.email, name: user.name, provider: "local" });
      return currentUser;
    },

    /* --- login Google (GSI) --- */
    handleGoogleCredential(response) {
      try {
        /* Decodifica o payload do JWT de identidade (sem verificar assinatura
           no cliente — a verificação real seria feita no servidor). */
        const payload = JSON.parse(
          atob(response.credential.split(".")[1].replace(/-/g,"+").replace(/_/g,"/"))
        );
        setSession({
          email:    payload.email,
          name:     payload.name || payload.email,
          picture:  payload.picture || null,
          provider: "google"
        });
        closeModal();
      } catch (e) {
        showError(document.getElementById("login-error"),
          "Não foi possível processar o login com o Google.");
      }
    },

    logout() { setSession(null); }
  };

  /* ================================================================== */
  /* Interface                                                           */
  /* ================================================================== */
  const modal    = () => document.getElementById("auth-modal");
  const authArea = () => document.getElementById("auth-area");

  function openModal()  { const m = modal(); if (m) m.hidden = false; }
  function closeModal() { const m = modal(); if (m) m.hidden = true;  }

  function showError(el, msg) {
    if (!el) return;
    el.textContent = msg;
    el.hidden = false;
  }
  function clearErrors() {
    ["login-error","register-error"].forEach(id => {
      const el = document.getElementById(id);
      if (el) { el.textContent = ""; el.hidden = true; }
    });
  }

  /* avatar: foto (Google) ou iniciais (local) */
  function avatarHtml(user) {
    if (user.picture) {
      return `<img class="user-avatar user-avatar-img"
                   src="${user.picture}" alt="${user.name}"
                   referrerpolicy="no-referrer" />`;
    }
    const initials = user.name.split(/\s+/).map(p => p[0]).slice(0,2).join("").toUpperCase();
    return `<span class="user-avatar">${initials}</span>`;
  }

  function providerBadge(provider) {
    if (provider === "google")
      return `<span class="provider-badge provider-google">Google</span>`;
    return "";
  }

  function renderAuthArea() {
    const area = authArea();
    if (!area) return;
    if (currentUser) {
      const initials = currentUser.name.split(/\s+/).map(p => p[0]).slice(0,2).join("").toUpperCase();
      const avatar = currentUser.picture
        ? `<img class="user-avatar user-avatar-img" src="${currentUser.picture}" alt="${currentUser.name}" referrerpolicy="no-referrer" />`
        : `<span class="user-avatar">${initials}</span>`;
      const badge = currentUser.provider === "google"
        ? `<span class="provider-badge provider-google">Google</span>`
        : `<span class="provider-badge provider-local">Local</span>`;
      const emailShort = currentUser.email.length > 20
        ? currentUser.email.slice(0,18) + "…" : currentUser.email;

      area.innerHTML = `
        <span class="user-chip" title="${currentUser.email}">
          ${avatar}
          <span class="user-info">
            <span class="user-name">${currentUser.name}</span>
            <span class="user-email-short">${emailShort}</span>
          </span>
          ${badge}
        </span>
        <button type="button" class="btn btn-ghost btn-small" id="logout-btn">Sair</button>
      `;
      document.getElementById("logout-btn")?.addEventListener("click", () => Auth.logout());
    } else {
      area.innerHTML = `
        <button type="button" class="btn btn-primary btn-small" data-open-auth>Entrar</button>
      `;
    }
  }

  function switchTab(which) {
    document.querySelectorAll(".auth-tabs .tab").forEach(t =>
      t.classList.toggle("active", t.dataset.authTab === which)
    );
    const lf = document.getElementById("auth-form-login");
    const rf = document.getElementById("auth-form-register");
    if (lf) lf.hidden = which !== "login";
    if (rf) rf.hidden = which !== "register";
    clearErrors();
  }

  /* Carrega o SDK do Google Identity Services de forma assíncrona. */
  function loadGsi() {
    if (DEMO_MODE) return; /* sem Client ID real, não carrega */
    if (document.getElementById("gsi-script")) return;
    const s = document.createElement("script");
    s.id  = "gsi-script";
    s.src = "https://accounts.google.com/gsi/client";
    s.async = true;
    s.defer = true;
    s.onload = () => {
      if (!window.google?.accounts) return;
      google.accounts.id.initialize({
        client_id:        GOOGLE_CLIENT_ID,
        callback:         r => Auth.handleGoogleCredential(r),
        auto_select:      false,
        cancel_on_tap_outside: true,
        ux_mode:          "popup"
      });
      /* Renderiza o botão dentro do placeholder */
      const container = document.getElementById("google-signin-btn");
      if (container) {
        google.accounts.id.renderButton(container, {
          theme: "filled_black", size: "large",
          text: "continue_with", shape: "rectangular",
          width: container.offsetWidth || 340
        });
      }
    };
    document.head.appendChild(s);
  }

  function wireAuthUi() {
    renderAuthArea();
    loadGsi();

    document.getElementById("auth-close")
      ?.addEventListener("click", closeModal);

    modal()?.addEventListener("click", e => {
      if (e.target === modal()) closeModal();
    });

    document.addEventListener("keydown", e => {
      if (e.key === "Escape" && modal() && !modal().hidden) closeModal();
    });

    document.querySelectorAll(".auth-tabs .tab").forEach(tab =>
      tab.addEventListener("click", () => switchTab(tab.dataset.authTab))
    );

    document.getElementById("auth-form-login")
      ?.addEventListener("submit", async e => {
        e.preventDefault(); clearErrors();
        try {
          await Auth.login(
            document.getElementById("login-email").value,
            document.getElementById("login-pass").value
          );
          closeModal();
        } catch (err) {
          showError(document.getElementById("login-error"), err.message);
        }
      });

    document.getElementById("auth-form-register")
      ?.addEventListener("submit", async e => {
        e.preventDefault(); clearErrors();
        try {
          await Auth.register(
            document.getElementById("reg-name").value,
            document.getElementById("reg-email").value,
            document.getElementById("reg-pass").value
          );
          closeModal();
        } catch (err) {
          showError(document.getElementById("register-error"), err.message);
        }
      });

    /* Qualquer [data-open-auth] abre o modal */
    document.addEventListener("click", e => {
      if (e.target.closest("[data-open-auth]")) {
        clearErrors(); openModal();
        /* Re-renderiza o botão Google caso o SDK já tenha carregado */
        setTimeout(() => {
          if (!DEMO_MODE && window.google?.accounts) {
            const c = document.getElementById("google-signin-btn");
            if (c && !c.firstChild)
              google.accounts.id.renderButton(c, {
                theme: "filled_black", size: "large",
                text: "continue_with", shape: "rectangular",
                width: c.offsetWidth || 340
              });
          }
        }, 80);
      }
    });

    document.addEventListener(AUTH_EVENT, renderAuthArea);
  }

  restoreSession();
  if (document.readyState === "loading")
    document.addEventListener("DOMContentLoaded", wireAuthUi);
  else
    wireAuthUi();

  window.CloudCoffeeStudyAuth = Auth;
  window.CloudCafeAuth        = Auth; /* compatibilidade */
})();

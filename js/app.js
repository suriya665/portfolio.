/* ============================================================================
   P. Suriya Priya — Portfolio Interactive Engine
   Shared navigation, themes, animations, uploads, CRUD modals, and persistence
   ============================================================================ */

(function () {
  "use strict";

  const STORAGE_KEY = "sp_portfolio_v1";
  const THEME_KEY = "sp_theme_v1";

  const NAV_ITEMS = [
    { href: "index.html", label: "Home", page: "home" },
    { href: "about.html", label: "About Me", page: "about" },
    { href: "skills.html", label: "Skills", page: "skills" },
    { href: "education.html", label: "Education", page: "education" },
    { href: "projects.html", label: "Projects", page: "projects" },
    { href: "certifications.html", label: "Certifications", page: "certifications" },
    { href: "interests.html", label: "Interests", page: "interests" },
    { href: "contact.html", label: "Contact", page: "contact" }
  ];

  const ICONS = {
    sun: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>`,
    moon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>`,
    menu: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 6h16M4 12h16M4 18h16"/></svg>`,
    close: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg>`,
    upload: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>`,
    download: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>`,
    github: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 .5a12 12 0 0 0-3.79 23.39c.6.11.82-.26.82-.58v-2.04c-3.34.73-4.04-1.61-4.04-1.61a3.18 3.18 0 0 0-1.33-1.75c-1.09-.75.08-.73.08-.73a2.52 2.52 0 0 1 1.84 1.24 2.56 2.56 0 0 0 3.5 1 2.56 2.56 0 0 1 .76-1.61c-2.67-.3-5.47-1.33-5.47-5.93a4.64 4.64 0 0 1 1.24-3.22 4.3 4.3 0 0 1 .12-3.18s1-.32 3.3 1.23a11.38 11.38 0 0 1 6 0c2.28-1.55 3.29-1.23 3.29-1.23a4.3 4.3 0 0 1 .12 3.18 4.64 4.64 0 0 1 1.24 3.22c0 4.61-2.81 5.62-5.48 5.92a2.86 2.86 0 0 1 .81 2.22v3.29c0 .32.22.7.83.58A12 12 0 0 0 12 .5Z"/></svg>`,
    linkedin: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z"/></svg>`,
    mail: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>`,
    phone: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92Z"/></svg>`,
    mapPin: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>`,
    external: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/></svg>`,
    edit: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>`,
    trash: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/></svg>`,
    plus: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>`,
    image: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="18" x="3" y="3" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.09-3.09a2 2 0 0 0-2.82 0L6 21"/></svg>`,
    award: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/></svg>`,
    settings: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z"/></svg>`,
    code: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>`,
    layers: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>`,
    sparkles: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3Z"/></svg>`,
    cpu: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M9 1v3m6-3v3M9 20v3m6-3v3M20 9h3M20 14h3M1 9h3M1 14h3"/></svg>`,
    rocket: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09Z"/><path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2Z"/><path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0"/><path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"/></svg>`
  };

  /* ---------- Utilities ---------- */
  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function safeUrl(url) {
    const trimmed = String(url ?? "").trim();
    if (!trimmed) return "";
    if (/^(https?:|mailto:|data:image\/|assets\/)/i.test(trimmed)) return trimmed;
    if (/^[a-z0-9.-]+\.[a-z]{2,}/i.test(trimmed)) return "https://" + trimmed;
    return "";
  }

  function uid(prefix = "id") {
    return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
  }

  function deepClone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  /* ---------- State Persistence ---------- */
  function loadState() {
    const base = deepClone(window.DEFAULT_PORTFOLIO_DATA || {});
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return base;
      const saved = JSON.parse(raw);
      const mergedProfile = { ...base.profile, ...(saved.profile || {}) };
      if (!mergedProfile.heroPhoto) mergedProfile.heroPhoto = base.profile.heroPhoto;
      if (!mergedProfile.aboutPhoto) mergedProfile.aboutPhoto = base.profile.aboutPhoto;
      const mergedContact = { ...base.contact, ...(saved.contact || {}) };
      if (!mergedContact.email || mergedContact.email.includes("example.com")) mergedContact.email = base.contact.email;
      if (!mergedContact.phone) mergedContact.phone = base.contact.phone;
      if (!mergedContact.linkedin || mergedContact.linkedin.includes("your-profile")) mergedContact.linkedin = base.contact.linkedin;
      if (!mergedContact.github || mergedContact.github.includes("your-username")) mergedContact.github = base.contact.github;
      const mergedEducation = Array.isArray(saved.education)
        ? saved.education.map(item => {
            const def = (base.education || []).find(b => b.id === item.id);
            return def && !item.image && def.image ? { ...item, image: def.image } : item;
          })
        : base.education;
      return {
        ...base,
        ...saved,
        profile: mergedProfile,
        contact: mergedContact,
        education: mergedEducation
      };
    } catch (e) {
      return base;
    }
  }

  function saveState(nextState) {
    state = nextState;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      return true;
    } catch (e) {
      showToast("Storage limit reached — try uploading a smaller image.", "error");
      return false;
    }
  }

  let state = loadState();

  /* ---------- Theme ---------- */
  function applyTheme(theme) {
    const resolved = theme === "light" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", resolved);
    try { localStorage.setItem(THEME_KEY, resolved); } catch (_) {}
    document.querySelectorAll("[data-theme-toggle]").forEach(btn => {
      btn.innerHTML = resolved === "light" ? ICONS.moon : ICONS.sun;
      btn.setAttribute("aria-label", resolved === "light" ? "Switch to dark mode" : "Switch to light mode");
      btn.title = resolved === "light" ? "Switch to Dark Mode" : "Switch to Light Mode";
    });
  }

  function getInitialTheme() {
    try {
      const saved = localStorage.getItem(THEME_KEY);
      if (saved === "light" || saved === "dark") return saved;
    } catch (_) {}
    return "dark";
  }

  /* ---------- Toasts ---------- */
  function showToast(message, type = "info") {
    let container = document.querySelector(".toast-container");
    if (!container) {
      container = document.createElement("div");
      container.className = "toast-container";
      document.body.appendChild(container);
    }
    const el = document.createElement("div");
    el.className = `toast ${type}`;
    el.innerHTML = `<span>${escapeHtml(message)}</span>`;
    container.appendChild(el);
    setTimeout(() => {
      el.style.opacity = "0";
      el.style.transform = "translateY(10px)";
      el.style.transition = "all 260ms ease";
      setTimeout(() => el.remove(), 280);
    }, 3400);
  }

  /* ---------- Image Upload Helper (Zero Facial/Color Distortion) ---------- */
  function readImageFile(file, maxDim = 1280) {
    return new Promise((resolve, reject) => {
      if (!file || !file.type.startsWith("image/")) {
        reject(new Error("Please select a valid image file (JPG, PNG, WebP)."));
        return;
      }
      const reader = new FileReader();
      reader.onerror = () => reject(new Error("Could not read image file."));
      reader.onload = () => {
        const img = new Image();
        img.onerror = () => reject(new Error("Invalid image data."));
        img.onload = () => {
          let { naturalWidth: w, naturalHeight: h } = img;
          // Preserve exact aspect ratio and natural appearance; only cap extreme dimensions
          if (w > maxDim || h > maxDim) {
            const scale = maxDim / Math.max(w, h);
            w = Math.round(w * scale);
            h = Math.round(h * scale);
          }
          const canvas = document.createElement("canvas");
          canvas.width = w;
          canvas.height = h;
          const ctx = canvas.getContext("2d");
          ctx.drawImage(img, 0, 0, w, h);
          const mime = file.type === "image/png" ? "image/png" : "image/jpeg";
          resolve(canvas.toDataURL(mime, 0.9));
        };
        img.src = reader.result;
      };
      reader.readAsDataURL(file);
    });
  }

  function readPdfFile(file) {
    return new Promise((resolve, reject) => {
      if (!file) return reject(new Error("No file selected."));
      if (file.size > 2.2 * 1024 * 1024) {
        reject(new Error("PDF must be under 2.2 MB for browser storage (or place it in assets/resume.pdf)."));
        return;
      }
      const reader = new FileReader();
      reader.onload = () => resolve({ name: file.name, dataUrl: reader.result });
      reader.onerror = () => reject(new Error("Could not read PDF file."));
      reader.readAsDataURL(file);
    });
  }

  /* ---------- Modal Helper ---------- */
  function openModal({ title, bodyHtml, wide = false, onMount }) {
    closeModal();
    const backdrop = document.createElement("div");
    backdrop.className = "modal-backdrop open";
    backdrop.setAttribute("role", "dialog");
    backdrop.setAttribute("aria-modal", "true");
    backdrop.innerHTML = `
      <div class="modal-dialog ${wide ? "wide" : ""}">
        <div class="modal-header">
          <h3>${escapeHtml(title)}</h3>
          <button type="button" class="icon-btn" data-modal-close aria-label="Close modal">${ICONS.close}</button>
        </div>
        <div class="modal-body">${bodyHtml}</div>
      </div>
    `;
    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop || e.target.closest("[data-modal-close]")) closeModal();
    });
    document.body.appendChild(backdrop);
    document.body.style.overflow = "hidden";
    if (typeof onMount === "function") onMount(backdrop);
  }

  function closeModal() {
    document.querySelectorAll(".modal-backdrop").forEach(el => el.remove());
    document.body.style.overflow = "";
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeModal();
  });

  /* ---------- Resume Action ---------- */
  function handleDownloadResume() {
    if (state.uploadedResume && state.uploadedResume.dataUrl) {
      const a = document.createElement("a");
      a.href = state.uploadedResume.dataUrl;
      a.download = state.uploadedResume.name || "P_Suriya_Priya_Resume.pdf";
      a.click();
      showToast("Downloading your uploaded resume!", "success");
      return;
    }
    if (state.profile.resumeFile) {
      const a = document.createElement("a");
      a.href = state.profile.resumeFile;
      a.download = "P_Suriya_Priya_Resume.pdf";
      a.click();
      return;
    }
    // Otherwise open the clean printable resume builder page
    window.open("resume.html", "_blank", "noopener");
    showToast("Opened your printable resume template — click 'Print / Save PDF'!", "info");
  }

  /* ---------- Portfolio Data Manager Modal ---------- */
  function openSettingsModal() {
    const resumeStatus = state.uploadedResume?.name
      ? `Uploaded: ${escapeHtml(state.uploadedResume.name)}`
      : "Using built-in printable template (resume.html)";

    openModal({
      title: "Customize & Manage Portfolio",
      bodyHtml: `
        <p style="color:var(--text-secondary);font-size:0.92rem;margin-bottom:20px;">
          Every change you make in the browser (photos, projects, certificates, skill levels, contact links) is saved automatically in your browser. Use the tools below to upload your PDF resume or back up your data.
        </p>
        <div class="glass-card glass-card-static" style="padding:18px;margin-bottom:16px;">
          <h4 style="font-family:var(--font-display);margin-bottom:6px;">Resume PDF</h4>
          <p style="font-size:0.84rem;color:var(--text-muted);margin-bottom:12px;">${resumeStatus}</p>
          <div class="btn-group">
            <label class="btn btn-primary btn-sm" style="cursor:pointer;">
              ${ICONS.upload} Upload Resume PDF
              <input type="file" id="settings-resume-input" accept="application/pdf" class="sr-only">
            </label>
            <a href="resume.html" target="_blank" class="btn btn-secondary btn-sm">Open Template</a>
            ${state.uploadedResume ? `<button type="button" id="settings-resume-clear" class="btn btn-danger btn-sm">Remove PDF</button>` : ""}
          </div>
        </div>
        <div class="glass-card glass-card-static" style="padding:18px;margin-bottom:16px;">
          <h4 style="font-family:var(--font-display);margin-bottom:6px;">Backup / Restore</h4>
          <p style="font-size:0.84rem;color:var(--text-muted);margin-bottom:12px;">Export your customized portfolio JSON before moving devices or deploying.</p>
          <div class="btn-group">
            <button type="button" id="settings-export-json" class="btn btn-secondary btn-sm">${ICONS.download} Export JSON</button>
            <label class="btn btn-ghost btn-sm" style="cursor:pointer;">
              ${ICONS.upload} Import JSON
              <input type="file" id="settings-import-json" accept="application/json" class="sr-only">
            </label>
          </div>
        </div>
        <div style="display:flex;justify-content:space-between;align-items:center;padding-top:10px;border-top:1px solid var(--border-subtle);">
          <button type="button" id="settings-reset" class="btn btn-danger btn-sm">Reset All to Defaults</button>
          <button type="button" class="btn btn-ghost btn-sm" data-modal-close>Done</button>
        </div>
      `,
      onMount(modal) {
        modal.querySelector("#settings-resume-input")?.addEventListener("change", async (e) => {
          const file = e.target.files?.[0];
          if (!file) return;
          try {
            const pdf = await readPdfFile(file);
            if (saveState({ ...state, uploadedResume: pdf })) {
              showToast("Resume PDF saved! Download Resume will now serve your file.", "success");
              closeModal();
            }
          } catch (err) {
            showToast(err.message, "error");
          }
        });

        modal.querySelector("#settings-resume-clear")?.addEventListener("click", () => {
          const next = { ...state };
          delete next.uploadedResume;
          saveState(next);
          showToast("Removed custom resume PDF. Switched back to template.", "info");
          closeModal();
        });

        modal.querySelector("#settings-export-json")?.addEventListener("click", () => {
          const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
          const url = URL.createObjectURL(blob);
          const a = document.createElement("a");
          a.href = url;
          a.download = "suriya-priya-portfolio-backup.json";
          a.click();
          URL.revokeObjectURL(url);
          showToast("Portfolio backup exported!", "success");
        });

        modal.querySelector("#settings-import-json")?.addEventListener("change", (e) => {
          const file = e.target.files?.[0];
          if (!file) return;
          const reader = new FileReader();
          reader.onload = () => {
            try {
              const parsed = JSON.parse(reader.result);
              if (!parsed || !parsed.profile) throw new Error("Invalid backup file.");
              saveState(parsed);
              showToast("Portfolio data imported! Reloading...", "success");
              setTimeout(() => location.reload(), 650);
            } catch (err) {
              showToast("Could not import JSON file.", "error");
            }
          };
          reader.readAsText(file);
        });

        modal.querySelector("#settings-reset")?.addEventListener("click", () => {
          if (confirm("Reset all browser edits (uploaded photos, projects, certificates, contact edits) back to the default template?")) {
            localStorage.removeItem(STORAGE_KEY);
            showToast("Reset complete. Reloading...", "info");
            setTimeout(() => location.reload(), 500);
          }
        });
      }
    });
  }

  /* ---------- Ambient Background Stage ---------- */
  function injectBackground() {
    if (document.querySelector(".bg-stage")) return;
    const stage = document.createElement("div");
    stage.className = "bg-stage";
    stage.setAttribute("aria-hidden", "true");
    stage.innerHTML = `
      <div class="orb orb-1"></div>
      <div class="orb orb-2"></div>
      <div class="orb orb-3"></div>
      <div class="bg-grid"></div>
      <canvas id="bg-canvas"></canvas>
    `;
    document.body.prepend(stage);

    const progress = document.createElement("div");
    progress.className = "scroll-progress";
    progress.setAttribute("aria-hidden", "true");
    document.body.prepend(progress);

    initCanvasParticles();
  }

  function initCanvasParticles() {
    const canvas = document.getElementById("bg-canvas");
    if (!canvas) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = canvas.getContext("2d");
    let width = 0, height = 0, particles = [];
    const mouse = { x: null, y: null };

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.min(Math.floor((width * height) / 24000), 58);
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.42,
        vy: (Math.random() - 0.5) * 0.42,
        r: Math.random() * 1.9 + 1.0,
        hue: Math.random() > 0.5 ? 255 : 200
      }));
    }

    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    }, { passive: true });
    window.addEventListener("mouseleave", () => { mouse.x = null; mouse.y = null; });

    resize();

    function draw() {
      const isLight = document.documentElement.getAttribute("data-theme") === "light";
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = isLight
          ? `hsla(${p.hue}, 78%, 52%, 0.34)`
          : `hsla(${p.hue}, 90%, 72%, 0.58)`;
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 135) {
            const alpha = (1 - dist / 135) * (isLight ? 0.14 : 0.22);
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = isLight
              ? `rgba(79, 70, 229, ${alpha})`
              : `rgba(125, 160, 255, ${alpha})`;
            ctx.lineWidth = 0.85;
            ctx.stroke();
          }
        }

        if (mouse.x !== null) {
          const md = Math.hypot(p.x - mouse.x, p.y - mouse.y);
          if (md < 165) {
            const alpha = (1 - md / 165) * (isLight ? 0.22 : 0.36);
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.strokeStyle = isLight
              ? `rgba(37, 99, 235, ${alpha})`
              : `rgba(56, 189, 248, ${alpha})`;
            ctx.lineWidth = 0.9;
            ctx.stroke();
          }
        }
      }
      requestAnimationFrame(draw);
    }
    requestAnimationFrame(draw);
  }

  /* ---------- Header & Footer Injection ---------- */
  function renderLayout() {
    const currentPage = document.body.dataset.page || "home";
    const skip = document.createElement("a");
    skip.href = "#main-content";
    skip.className = "skip-link";
    skip.textContent = "Skip to main content";
    document.body.prepend(skip);

    const header = document.createElement("header");
    header.className = "site-header";
    header.innerHTML = `
      <div class="container nav-inner">
        <a href="index.html" class="brand" aria-label="${escapeHtml(state.profile.name)} Home">
          <span class="brand-mark">${escapeHtml(state.profile.initials)}</span>
          <span class="brand-text">
            ${escapeHtml(state.profile.name)}
            <span>B.Tech IT · Developer</span>
          </span>
        </a>
        <nav class="nav-links" aria-label="Primary navigation">
          ${NAV_ITEMS.map(item => `
            <a href="${item.href}" class="nav-link ${item.page === currentPage ? "active" : ""}" ${item.page === currentPage ? 'aria-current="page"' : ""}>
              ${item.label}
            </a>
          `).join("")}
        </nav>
        <div class="nav-actions">
          <button type="button" class="icon-btn" data-settings-open aria-label="Customize portfolio and resume" title="Customize & Manage Data">${ICONS.settings}</button>
          <button type="button" class="icon-btn" data-theme-toggle aria-label="Toggle theme"></button>
          <button type="button" class="icon-btn menu-toggle" data-menu-toggle aria-label="Toggle menu" aria-expanded="false">${ICONS.menu}</button>
        </div>
      </div>
    `;
    const mobileNav = document.createElement("nav");
    mobileNav.className = "mobile-nav";
    mobileNav.setAttribute("aria-label", "Mobile navigation");
    mobileNav.innerHTML = NAV_ITEMS.map(item => `
      <a href="${item.href}" class="nav-link ${item.page === currentPage ? "active" : ""}">${item.label}</a>
    `).join("");

    document.body.insertBefore(header, document.querySelector("main"));
    document.body.insertBefore(mobileNav, document.querySelector("main"));

    const footer = document.createElement("footer");
    footer.className = "site-footer";
    const gh = safeUrl(state.contact.github);
    const li = safeUrl(state.contact.linkedin);
    const mail = state.contact.email && !state.contact.email.includes("example.com")
      ? `mailto:${escapeHtml(state.contact.email)}`
      : "contact.html";

    footer.innerHTML = `
      <div class="container">
        <div class="footer-grid">
          <div class="footer-col">
            <a href="index.html" class="brand" style="margin-bottom:14px;">
              <span class="brand-mark">${escapeHtml(state.profile.initials)}</span>
              <span class="brand-text">
                ${escapeHtml(state.profile.name)}
                <span>${escapeHtml(state.profile.headline)}</span>
              </span>
            </a>
            <p style="color:var(--text-secondary);font-size:0.9rem;max-width:340px;margin-bottom:16px;">
              ${escapeHtml(state.profile.degree)} student at ${escapeHtml(state.profile.college)}. Focused on building modern web applications and growing as a Full Stack Developer.
            </p>
            <div class="social-row" style="margin-top:0;">
              <a href="${gh || "contact.html"}" ${gh ? 'target="_blank" rel="noopener noreferrer"' : ""} class="social-btn" aria-label="GitHub">${ICONS.github}</a>
              <a href="${li || "contact.html"}" ${li ? 'target="_blank" rel="noopener noreferrer"' : ""} class="social-btn" aria-label="LinkedIn">${ICONS.linkedin}</a>
              <a href="${mail}" class="social-btn" aria-label="Email">${ICONS.mail}</a>
            </div>
          </div>
          <div class="footer-col">
            <h4>Navigation</h4>
            <div class="footer-links">
              ${NAV_ITEMS.slice(0, 4).map(i => `<a href="${i.href}">${i.label}</a>`).join("")}
            </div>
          </div>
          <div class="footer-col">
            <h4>Portfolio</h4>
            <div class="footer-links">
              ${NAV_ITEMS.slice(4).map(i => `<a href="${i.href}">${i.label}</a>`).join("")}
              <button type="button" data-download-resume>Download Resume</button>
              <button type="button" data-settings-open>Customize &amp; Backup</button>
            </div>
          </div>
        </div>
        <div class="footer-bottom">
          <span>&copy; ${new Date().getFullYear()} ${escapeHtml(state.profile.name)}. All rights reserved.</span>
          <span>Built with HTML, CSS &amp; JavaScript · Ready for Deployment</span>
        </div>
      </div>
    `;
    document.body.appendChild(footer);

    // Wire actions
    const toggleBtn = header.querySelector("[data-menu-toggle]");
    toggleBtn?.addEventListener("click", () => {
      const open = mobileNav.classList.toggle("open");
      toggleBtn.setAttribute("aria-expanded", String(open));
      toggleBtn.innerHTML = open ? ICONS.close : ICONS.menu;
    });

    document.querySelectorAll("[data-theme-toggle]").forEach(btn => {
      btn.addEventListener("click", () => {
        const current = document.documentElement.getAttribute("data-theme") || "dark";
        applyTheme(current === "dark" ? "light" : "dark");
      });
    });

    document.querySelectorAll("[data-settings-open]").forEach(btn => {
      btn.addEventListener("click", openSettingsModal);
    });

    document.querySelectorAll("[data-download-resume]").forEach(btn => {
      btn.addEventListener("click", handleDownloadResume);
    });

    applyTheme(getInitialTheme());
  }

  /* ---------- Scroll, Reveal, Transitions & Spotlight ---------- */
  function initInteractions() {
    const header = document.querySelector(".site-header");
    const bar = document.querySelector(".scroll-progress");

    const onScroll = () => {
      const y = window.scrollY;
      header?.classList.toggle("scrolled", y > 24);
      if (bar) {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        bar.style.width = max > 0 ? `${Math.min(100, (y / max) * 100)}%` : "0%";
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    // Reveal Observer
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -30px 0px" });

    document.querySelectorAll(".reveal").forEach(el => observer.observe(el));

    // Cursor spotlight glow on cards
    document.addEventListener("pointermove", (e) => {
      const card = e.target.closest?.(".glass-card");
      if (!card) return;
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${((e.clientX - rect.left) / rect.width) * 100}%`);
      card.style.setProperty("--my", `${((e.clientY - rect.top) / rect.height) * 100}%`);
    }, { passive: true });

    // Smooth page fade transitions for internal .html links
    document.addEventListener("click", (e) => {
      const link = e.target.closest?.("a[href]");
      if (!link) return;
      const href = link.getAttribute("href") || "";
      if (
        link.target === "_blank" ||
        e.metaKey || e.ctrlKey || e.shiftKey || e.altKey ||
        !href.endsWith(".html") ||
        href.startsWith("http") ||
        href === "resume.html"
      ) return;
      const currentFile = location.pathname.split("/").pop() || "index.html";
      if (href === currentFile) return;
      e.preventDefault();
      document.body.classList.add("page-leaving");
      setTimeout(() => { location.href = href; }, 180);
    });

    document.body.classList.add("page-ready");
  }

  /* ---------- Profile Photo Upload Widgets ---------- */
  function initPhotoSlots() {
    document.querySelectorAll("[data-photo-slot]").forEach(slot => {
      const slotKey = slot.dataset.photoSlot; // "heroPhoto" or "aboutPhoto"
      const input = slot.querySelector("input[type='file']");
      const renderPhoto = () => {
        const ownSrc = state.profile[slotKey] || "";
        const src = ownSrc || (slotKey === "aboutPhoto" ? state.profile.heroPhoto : "");
        const existingImg = slot.querySelector("img.profile-photo-img");
        const emptyUi = slot.querySelector(".photo-empty-ui");
        const removeBtn = slot.querySelector("[data-photo-remove]");
        const labelEl = slot.querySelector(".photo-upload-overlay span");

        if (src) {
          slot.classList.remove("no-photo");
          if (existingImg) {
            existingImg.src = src;
          } else {
            const img = document.createElement("img");
            img.src = src;
            img.alt = `${state.profile.name} portrait`;
            img.className = "profile-photo-img";
            slot.prepend(img);
          }
          if (emptyUi) emptyUi.style.display = "none";
          if (removeBtn) removeBtn.style.display = ownSrc ? "inline-flex" : "none";
          if (labelEl) labelEl.textContent = ownSrc ? "Original Photo" : "Using Home Photo";
        } else {
          slot.classList.add("no-photo");
          existingImg?.remove();
          if (emptyUi) emptyUi.style.display = "flex";
          if (removeBtn) removeBtn.style.display = "none";
        }
      };

      renderPhoto();

      input?.addEventListener("change", async (e) => {
        const file = e.target.files?.[0];
        if (!file) return;
        try {
          const dataUrl = await readImageFile(file, 1200);
          const next = { ...state, profile: { ...state.profile, [slotKey]: dataUrl } };
          if (saveState(next)) {
            renderPhoto();
            showToast("Photo added with original appearance preserved!", "success");
          }
        } catch (err) {
          showToast(err.message, "error");
        }
        e.target.value = "";
      });

      slot.querySelectorAll("[data-photo-trigger]").forEach(btn => {
        btn.addEventListener("click", () => input?.click());
      });

      slot.querySelector("[data-photo-remove]")?.addEventListener("click", () => {
        const next = { ...state, profile: { ...state.profile, [slotKey]: "" } };
        saveState(next);
        renderPhoto();
        showToast("Photo removed.", "info");
      });
    });
  }

  /* ---------- Home Typing Animation ---------- */
  function initTyping() {
    const target = document.getElementById("typed-role");
    if (!target) return;
    const roles = state.profile.roles || ["Full Stack Developer", "Programmer", "Tech Enthusiast"];
    let rIdx = 0, cIdx = 0, deleting = false;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      target.textContent = roles.join(" | ");
      return;
    }

    function tick() {
      const current = roles[rIdx];
      target.textContent = deleting ? current.slice(0, cIdx--) : current.slice(0, cIdx++);
      let delay = deleting ? 42 : 78;
      if (!deleting && cIdx > current.length) {
        deleting = true;
        delay = 1650;
      } else if (deleting && cIdx < 0) {
        deleting = false;
        cIdx = 0;
        rIdx = (rIdx + 1) % roles.length;
        delay = 340;
      }
      setTimeout(tick, delay);
    }
    tick();
  }

  /* ---------- Skills Page ---------- */
  function initSkillsPage() {
    const langGrid = document.getElementById("languages-grid");
    const techGrid = document.getElementById("tech-interests-grid");
    if (!langGrid || !techGrid) return;

    function buildSkillCard(skill, groupKey) {
      const hasValue = typeof skill.levelPercent === "number" && skill.levelPercent >= 0;
      const pctText = hasValue ? `${skill.levelPercent}%` : escapeHtml(skill.levelLabel || "Editable · Set Your Level");
      const barHtml = hasValue
        ? `<div class="skill-track-fill set-value" style="--bar-width:${skill.levelPercent}%;"></div>`
        : `<div class="skill-track-fill indeterminate"></div>`;

      return `
        <article class="glass-card skill-card reveal visible">
          <div class="skill-top">
            <div class="skill-brand">
              <div class="skill-badge">${escapeHtml(skill.badge)}</div>
              <div>
                <h3>${escapeHtml(skill.name)}</h3>
              </div>
            </div>
            <button type="button" class="btn btn-ghost btn-sm" data-edit-skill="${groupKey}:${skill.id}" aria-label="Edit ${escapeHtml(skill.name)} level">
              ${ICONS.edit} Set Level
            </button>
          </div>
          <p>${escapeHtml(skill.summary)}</p>
          ${skill.tags ? `<div class="chip-list">${skill.tags.map(t => `<span class="chip chip-purple">${escapeHtml(t)}</span>`).join("")}</div>` : ""}
          <div class="skill-track-wrap">
            <div class="skill-track-label">
              <span>${hasValue ? "Self-Assessed Level" : "Progress Indicator (No Invented %)"}</span>
              <strong style="color:var(--text-primary);">${pctText}</strong>
            </div>
            <div class="skill-track" role="progressbar" aria-label="${escapeHtml(skill.name)} indicator" ${hasValue ? `aria-valuenow="${skill.levelPercent}" aria-valuemin="0" aria-valuemax="100"` : ""}>
              ${barHtml}
            </div>
          </div>
        </article>
      `;
    }

    function render() {
      langGrid.innerHTML = state.languages.map(s => buildSkillCard(s, "languages")).join("");
      techGrid.innerHTML = state.technicalInterests.map(s => buildSkillCard(s, "technicalInterests")).join("");

      document.querySelectorAll("[data-edit-skill]").forEach(btn => {
        btn.addEventListener("click", () => {
          const [groupKey, id] = btn.dataset.editSkill.split(":");
          const item = state[groupKey].find(x => x.id === id);
          if (!item) return;
          openModal({
            title: `Update ${item.name} Level`,
            bodyHtml: `
              <form id="skill-edit-form">
                <p style="font-size:0.9rem;color:var(--text-secondary);margin-bottom:16px;">
                  Choose your own self-assessed label, or optionally enter a percentage if you wish to display one. Leave the percentage blank to keep the clean animated focus indicator.
                </p>
                <div class="form-group">
                  <label for="sk-stage">Stage / Label</label>
                  <select id="sk-stage" class="form-control">
                    <option value="Exploring">Exploring</option>
                    <option value="Fundamentals">Fundamentals</option>
                    <option value="Hands-On Practice">Hands-On Practice</option>
                    <option value="Intermediate">Intermediate</option>
                    <option value="Confident">Confident</option>
                    <option value="Editable · Set Your Level">Editable · Set Your Level</option>
                  </select>
                </div>
                <div class="form-group">
                  <label for="sk-pct">Optional Self-Assessed % (0–100, leave blank for none)</label>
                  <input type="number" id="sk-pct" class="form-control" min="0" max="100" placeholder="Leave blank for no percentage" value="${item.levelPercent ?? ""}">
                </div>
                <div class="btn-group" style="justify-content:flex-end;margin-top:20px;">
                  <button type="button" class="btn btn-ghost" data-modal-close>Cancel</button>
                  <button type="submit" class="btn btn-primary">Save Level</button>
                </div>
              </form>
            `,
            onMount(modal) {
              const sel = modal.querySelector("#sk-stage");
              if ([...sel.options].some(o => o.value === item.levelLabel)) sel.value = item.levelLabel;
              modal.querySelector("#skill-edit-form").addEventListener("submit", (e) => {
                e.preventDefault();
                const rawPct = modal.querySelector("#sk-pct").value.trim();
                const pct = rawPct === "" ? null : Math.max(0, Math.min(100, Number(rawPct)));
                const updatedList = state[groupKey].map(x =>
                  x.id === id ? { ...x, levelLabel: sel.value, levelPercent: Number.isNaN(pct) ? null : pct } : x
                );
                saveState({ ...state, [groupKey]: updatedList });
                render();
                closeModal();
                showToast(`${item.name} updated!`, "success");
              });
            }
          });
        });
      });
    }
    render();
  }

  /* ---------- Education Page ---------- */
  function initEducationPage() {
    const timeline = document.getElementById("education-timeline");
    if (!timeline) return;

    function render() {
      timeline.innerHTML = state.education.map(edu => `
        <article class="timeline-item">
          <span class="timeline-node ${edu.primary ? "primary" : ""}" aria-hidden="true"></span>
          <div class="glass-card glass-card-static">
            <div class="timeline-card-head">
              <div>
                <span class="chip ${edu.primary ? "chip-success" : "chip-placeholder"}" style="margin-bottom:10px;">
                  ${escapeHtml(edu.status || "Education")}
                </span>
                <h2 class="timeline-degree">${escapeHtml(edu.degree)}</h2>
                <p class="timeline-inst">${escapeHtml(edu.institution)}</p>
              </div>
              <div style="text-align:right;display:flex;flex-direction:column;align-items:flex-end;gap:10px;">
                <span class="chip chip-purple">${escapeHtml(edu.period)}</span>
                <div style="display:flex;gap:8px;">
                  <button type="button" class="btn btn-ghost btn-sm" data-edu-edit="${edu.id}">${ICONS.edit} Edit</button>
                  ${!edu.primary ? `<button type="button" class="btn btn-danger btn-sm" data-edu-del="${edu.id}" aria-label="Delete">${ICONS.trash}</button>` : ""}
                </div>
              </div>
            </div>
            <div class="${edu.image ? "edu-content-with-photo" : ""}">
              ${edu.image ? `
                <button type="button" class="edu-photo-frame" data-edu-zoom="${escapeHtml(edu.image)}" data-edu-zoom-title="${escapeHtml(edu.degree)}" aria-label="View full photo for ${escapeHtml(edu.degree)}">
                  <img src="${escapeHtml(edu.image)}" alt="${escapeHtml(edu.institution)} photo" loading="lazy">
                </button>
              ` : ""}
              <div class="edu-text-col">
                <p style="color:var(--text-secondary);margin-bottom:16px;">${escapeHtml(edu.description)}</p>
                <div class="chip-list">
                  ${(edu.highlights || []).map(h => `<span class="chip">${escapeHtml(h)}</span>`).join("")}
                </div>
              </div>
            </div>
          </div>
        </article>
      `).join("");

      timeline.querySelectorAll("[data-edu-zoom]").forEach(btn => {
        btn.addEventListener("click", () => {
          openModal({
            title: btn.dataset.eduZoomTitle || "Education Photo",
            wide: true,
            bodyHtml: `<img class="lightbox-img" src="${escapeHtml(btn.dataset.eduZoom)}" alt="Education photograph preview">`
          });
        });
      });

      timeline.querySelectorAll("[data-edu-edit]").forEach(btn => {
        btn.addEventListener("click", () => openEduModal(state.education.find(x => x.id === btn.dataset.eduEdit)));
      });
      timeline.querySelectorAll("[data-edu-del]").forEach(btn => {
        btn.addEventListener("click", () => {
          if (confirm("Remove this timeline entry?")) {
            saveState({ ...state, education: state.education.filter(x => x.id !== btn.dataset.eduDel) });
            render();
            showToast("Timeline entry removed.", "info");
          }
        });
      });
    }

    function openEduModal(existing = null) {
      let tempImg = existing?.image || "";
      openModal({
        title: existing ? "Edit Education Entry" : "Add Academic Milestone",
        bodyHtml: `
          <form id="edu-form">
            <div class="form-group">
              <label for="edu-degree">Degree / Milestone Title</label>
              <input id="edu-degree" class="form-control" required value="${escapeHtml(existing?.degree || "")}" placeholder="e.g. Semester Mini-Project / Specialization">
            </div>
            <div class="form-group">
              <label for="edu-inst">Institution</label>
              <input id="edu-inst" class="form-control" required value="${escapeHtml(existing?.institution || state.profile.college)}">
            </div>
            <div class="form-grid">
              <div class="form-group">
                <label for="edu-period">Period / Year</label>
                <input id="edu-period" class="form-control" value="${escapeHtml(existing?.period || "")}" placeholder="e.g. 2023 – 2027">
              </div>
              <div class="form-group">
                <label for="edu-status">Badge Label</label>
                <input id="edu-status" class="form-control" value="${escapeHtml(existing?.status || "Milestone")}">
              </div>
            </div>
            <div class="form-group">
              <label for="edu-desc">Description</label>
              <textarea id="edu-desc" class="form-control" placeholder="Key focus areas, coursework, or highlights...">${escapeHtml(existing?.description || "")}</textarea>
            </div>
            <div class="form-group">
              <label for="edu-tags">Highlights (comma-separated)</label>
              <input id="edu-tags" class="form-control" value="${escapeHtml((existing?.highlights || []).join(", "))}" placeholder="C++, Web Dev, OOP">
            </div>
            <div class="form-group">
              <label>Photo (Optional)</label>
              <label class="upload-dropzone" style="display:block;">
                <span style="font-size:0.88rem;color:var(--text-secondary);">Click to upload/replace photo (JPG, PNG, WebP)</span>
                <input type="file" id="edu-img-input" accept="image/*" class="sr-only">
                <img id="edu-img-preview" class="upload-preview ${tempImg ? "has-img" : ""}" src="${escapeHtml(tempImg)}" alt="Education photo preview">
              </label>
            </div>
            <div class="btn-group" style="justify-content:flex-end;">
              <button type="button" class="btn btn-ghost" data-modal-close>Cancel</button>
              <button type="submit" class="btn btn-primary">${existing ? "Save Changes" : "Add Milestone"}</button>
            </div>
          </form>
        `,
        onMount(modal) {
          const preview = modal.querySelector("#edu-img-preview");
          modal.querySelector("#edu-img-input")?.addEventListener("change", async (e) => {
            const file = e.target.files?.[0];
            if (!file) return;
            try {
              tempImg = await readImageFile(file, 1200);
              preview.src = tempImg;
              preview.classList.add("has-img");
            } catch (err) {
              showToast(err.message, "error");
            }
          });
          modal.querySelector("#edu-form").addEventListener("submit", (e) => {
            e.preventDefault();
            const entry = {
              id: existing?.id || uid("edu"),
              degree: modal.querySelector("#edu-degree").value.trim(),
              institution: modal.querySelector("#edu-inst").value.trim(),
              period: modal.querySelector("#edu-period").value.trim() || "Editable Date",
              status: modal.querySelector("#edu-status").value.trim() || "Milestone",
              primary: existing?.primary || false,
              image: tempImg,
              description: modal.querySelector("#edu-desc").value.trim(),
              highlights: modal.querySelector("#edu-tags").value.split(",").map(s => s.trim()).filter(Boolean)
            };
            const next = existing
              ? state.education.map(x => x.id === existing.id ? entry : x)
              : [...state.education, entry];
            saveState({ ...state, education: next });
            render();
            closeModal();
            showToast(existing ? "Education entry updated!" : "Milestone added!", "success");
          });
        }
      });
    }

    document.getElementById("add-edu-btn")?.addEventListener("click", () => openEduModal(null));
    render();
  }

  /* ---------- Projects Page ---------- */
  function initProjectsPage() {
    const grid = document.getElementById("projects-grid");
    const tabsWrap = document.getElementById("project-filters");
    if (!grid) return;

    let activeFilter = "All";

    function render() {
      const cats = ["All", ...new Set(state.projects.map(p => p.category || "Project"))];
      if (!cats.includes(activeFilter)) activeFilter = "All";
      if (tabsWrap) {
        tabsWrap.innerHTML = cats.map(cat => `
          <button type="button" class="filter-tab ${cat === activeFilter ? "active" : ""}" data-cat="${escapeHtml(cat)}">${escapeHtml(cat)}</button>
        `).join("");
        tabsWrap.querySelectorAll("[data-cat]").forEach(btn => {
          btn.addEventListener("click", () => { activeFilter = btn.dataset.cat; render(); });
        });
      }

      const items = activeFilter === "All"
        ? state.projects
        : state.projects.filter(p => p.category === activeFilter);

      if (!items.length) {
        grid.innerHTML = `<div class="glass-card" style="grid-column:1/-1;text-align:center;padding:48px;">
          <p style="color:var(--text-secondary);margin-bottom:16px;">No projects in this category yet.</p>
          <button type="button" class="btn btn-primary" data-add-first>${ICONS.plus} Add Project</button>
        </div>`;
        grid.querySelector("[data-add-first]")?.addEventListener("click", () => openProjectModal(null));
        return;
      }

      grid.innerHTML = items.map(p => {
        const gh = safeUrl(p.githubUrl);
        const live = safeUrl(p.liveUrl);
        return `
          <article class="glass-card media-card">
            <div class="media-thumb">
              <span class="chip media-badge ${p.isPlaceholder ? "chip-placeholder" : "chip-purple"}">
                ${p.isPlaceholder ? "Editable Template" : escapeHtml(p.category)}
              </span>
              ${p.screenshot
                ? `<img src="${escapeHtml(p.screenshot)}" alt="${escapeHtml(p.title)} screenshot" loading="lazy">`
                : `<div class="media-thumb-placeholder">
                    ${ICONS.image}
                    <span>Click Edit to upload screenshot</span>
                  </div>`}
            </div>
            <div class="media-body">
              <h3>${escapeHtml(p.title)}</h3>
              <p>${escapeHtml(p.description)}</p>
              <div class="chip-list">
                ${(p.technologies || []).map(t => `<span class="chip">${escapeHtml(t)}</span>`).join("")}
              </div>
              <div class="media-footer">
                <div style="display:flex;gap:8px;flex-wrap:wrap;">
                  ${gh
                    ? `<a href="${gh}" target="_blank" rel="noopener noreferrer" class="btn btn-ghost btn-sm">${ICONS.github} GitHub</a>`
                    : `<button type="button" class="btn btn-ghost btn-sm" data-proj-edit="${p.id}">${ICONS.github} Add Link</button>`}
                  ${live ? `<a href="${live}" target="_blank" rel="noopener noreferrer" class="btn btn-ghost btn-sm">${ICONS.external} Live</a>` : ""}
                </div>
                <div style="display:flex;gap:6px;">
                  <button type="button" class="btn btn-ghost btn-sm" data-proj-edit="${p.id}" aria-label="Edit project">${ICONS.edit} Edit</button>
                  <button type="button" class="btn btn-danger btn-sm" data-proj-del="${p.id}" aria-label="Delete project">${ICONS.trash}</button>
                </div>
              </div>
            </div>
          </article>
        `;
      }).join("");

      grid.querySelectorAll("[data-proj-edit]").forEach(btn => {
        btn.addEventListener("click", () => openProjectModal(state.projects.find(x => x.id === btn.dataset.projEdit)));
      });
      grid.querySelectorAll("[data-proj-del]").forEach(btn => {
        btn.addEventListener("click", () => {
          if (confirm("Delete this project card?")) {
            saveState({ ...state, projects: state.projects.filter(x => x.id !== btn.dataset.projDel) });
            render();
            showToast("Project deleted.", "info");
          }
        });
      });
    }

    function openProjectModal(existing = null) {
      let tempShot = existing?.screenshot || "";
      openModal({
        title: existing ? "Edit Project" : "Add New Project",
        bodyHtml: `
          <form id="project-form">
            <div class="form-group">
              <label for="proj-title">Project Title</label>
              <input id="proj-title" class="form-control" required value="${escapeHtml(existing?.title || "")}" placeholder="e.g. Task Manager Web App">
            </div>
            <div class="form-grid">
              <div class="form-group">
                <label for="proj-cat">Category</label>
                <select id="proj-cat" class="form-control">
                  <option value="Full Stack">Full Stack</option>
                  <option value="Frontend">Frontend</option>
                  <option value="Backend">Backend</option>
                  <option value="Core Programming">Core Programming</option>
                  <option value="Web App">Web App</option>
                </select>
              </div>
              <div class="form-group">
                <label for="proj-tech">Technologies (comma-separated)</label>
                <input id="proj-tech" class="form-control" value="${escapeHtml((existing?.technologies || []).join(", "))}" placeholder="HTML, CSS, JavaScript, Python">
              </div>
            </div>
            <div class="form-group">
              <label for="proj-desc">Description</label>
              <textarea id="proj-desc" class="form-control" required placeholder="What does this project do and what did you build?">${escapeHtml(existing?.description || "")}</textarea>
            </div>
            <div class="form-grid">
              <div class="form-group">
                <label for="proj-gh">GitHub Repository URL</label>
                <input id="proj-gh" class="form-control" value="${escapeHtml(existing?.githubUrl || "")}" placeholder="https://github.com/username/repo">
              </div>
              <div class="form-group">
                <label for="proj-live">Live Demo URL (optional)</label>
                <input id="proj-live" class="form-control" value="${escapeHtml(existing?.liveUrl || "")}" placeholder="https://your-project.netlify.app">
              </div>
            </div>
            <div class="form-group">
              <label>Project Screenshot (Optional)</label>
              <label class="upload-dropzone" style="display:block;">
                <span style="font-size:0.88rem;color:var(--text-secondary);">Click to upload screenshot (JPG, PNG, WebP)</span>
                <input type="file" id="proj-shot-input" accept="image/*" class="sr-only">
                <img id="proj-shot-preview" class="upload-preview ${tempShot ? "has-img" : ""}" src="${escapeHtml(tempShot)}" alt="Screenshot preview">
              </label>
            </div>
            <label style="display:flex;align-items:center;gap:8px;font-size:0.86rem;color:var(--text-secondary);margin-bottom:18px;cursor:pointer;">
              <input type="checkbox" id="proj-tpl" ${existing ? (existing.isPlaceholder ? "checked" : "") : ""}>
              Keep "Editable Template" badge (uncheck once this is a real project)
            </label>
            <div class="btn-group" style="justify-content:flex-end;">
              <button type="button" class="btn btn-ghost" data-modal-close>Cancel</button>
              <button type="submit" class="btn btn-primary">${existing ? "Save Project" : "Add Project"}</button>
            </div>
          </form>
        `,
        onMount(modal) {
          const catSel = modal.querySelector("#proj-cat");
          if (existing?.category && [...catSel.options].some(o => o.value === existing.category)) {
            catSel.value = existing.category;
          }
          const preview = modal.querySelector("#proj-shot-preview");
          modal.querySelector("#proj-shot-input").addEventListener("change", async (e) => {
            const file = e.target.files?.[0];
            if (!file) return;
            try {
              tempShot = await readImageFile(file, 1100);
              preview.src = tempShot;
              preview.classList.add("has-img");
            } catch (err) {
              showToast(err.message, "error");
            }
          });
          modal.querySelector("#project-form").addEventListener("submit", (e) => {
            e.preventDefault();
            const entry = {
              id: existing?.id || uid("proj"),
              title: modal.querySelector("#proj-title").value.trim(),
              category: catSel.value,
              description: modal.querySelector("#proj-desc").value.trim(),
              technologies: modal.querySelector("#proj-tech").value.split(",").map(s => s.trim()).filter(Boolean),
              githubUrl: modal.querySelector("#proj-gh").value.trim(),
              liveUrl: modal.querySelector("#proj-live").value.trim(),
              screenshot: tempShot,
              isPlaceholder: modal.querySelector("#proj-tpl").checked
            };
            const next = existing
              ? state.projects.map(x => x.id === existing.id ? entry : x)
              : [entry, ...state.projects];
            if (saveState({ ...state, projects: next })) {
              render();
              closeModal();
              showToast(existing ? "Project updated!" : "Project added to your portfolio!", "success");
            }
          });
        }
      });
    }

    document.getElementById("add-project-btn")?.addEventListener("click", () => openProjectModal(null));
    render();
  }

  /* ---------- Certifications & Achievements Page ---------- */
  function initCertificationsPage() {
    const container = document.getElementById("cert-sections");
    if (!container) return;

    const SECTIONS = [
      { key: "certifications", title: "Certifications" },
      { key: "workshops", title: "Workshops" },
      { key: "achievements", title: "Achievements" },
      { key: "events", title: "Technical Events" }
    ];

    function render() {
      container.innerHTML = SECTIONS.map(sec => {
        const items = state.credentials.filter(c => c.section === sec.key);
        return `
          <section class="cert-section-block" id="sec-${sec.key}">
            <div class="cert-section-head">
              <h2>${ICONS.award} ${sec.title}</h2>
              <button type="button" class="btn btn-secondary btn-sm" data-add-cred="${sec.key}">
                ${ICONS.plus} Add ${sec.title.replace(/s$/, "")}
              </button>
            </div>
            <div class="grid grid-3">
              ${items.length ? items.map(item => {
                const link = safeUrl(item.link);
                return `
                  <article class="glass-card media-card">
                    <div class="media-thumb" ${item.image ? `style="cursor:zoom-in;" data-zoom-img="${escapeHtml(item.image)}" data-zoom-title="${escapeHtml(item.title)}"` : ""}>
                      <span class="chip media-badge ${item.isPlaceholder ? "chip-placeholder" : "chip-success"}">
                        ${item.isPlaceholder ? "Placeholder" : escapeHtml(sec.title)}
                      </span>
                      ${item.image
                        ? `<img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.title)} certificate" loading="lazy">`
                        : `<div class="media-thumb-placeholder">
                            ${ICONS.upload}
                            <span>Click Edit to upload certificate image</span>
                          </div>`}
                    </div>
                    <div class="media-body">
                      <h3>${escapeHtml(item.title)}</h3>
                      <p style="font-family:var(--font-mono);font-size:0.78rem;color:var(--accent-electric);margin-top:-6px;">
                        ${escapeHtml(item.issuer)} · ${escapeHtml(item.date)}
                      </p>
                      <p>${escapeHtml(item.description)}</p>
                      <div class="media-footer">
                        ${link
                          ? `<a href="${link}" target="_blank" rel="noopener noreferrer" class="btn btn-ghost btn-sm">${ICONS.external} Verify</a>`
                          : `<span style="font-size:0.76rem;color:var(--text-muted);">${item.image ? "Click image to zoom" : "No file uploaded yet"}</span>`}
                        <div style="display:flex;gap:6px;">
                          <button type="button" class="btn btn-ghost btn-sm" data-cred-edit="${item.id}">${ICONS.edit} Edit</button>
                          <button type="button" class="btn btn-danger btn-sm" data-cred-del="${item.id}" aria-label="Delete">${ICONS.trash}</button>
                        </div>
                      </div>
                    </div>
                  </article>
                `;
              }).join("") : `
                <div class="glass-card" style="grid-column:1/-1;text-align:center;color:var(--text-secondary);">
                  No entries in ${sec.title} yet. Click "Add" to upload your first certificate image!
                </div>
              `}
            </div>
          </section>
        `;
      }).join("");

      container.querySelectorAll("[data-add-cred]").forEach(btn => {
        btn.addEventListener("click", () => openCredModal(null, btn.dataset.addCred));
      });
      container.querySelectorAll("[data-cred-edit]").forEach(btn => {
        btn.addEventListener("click", () => {
          const item = state.credentials.find(x => x.id === btn.dataset.credEdit);
          if (item) openCredModal(item, item.section);
        });
      });
      container.querySelectorAll("[data-cred-del]").forEach(btn => {
        btn.addEventListener("click", () => {
          if (confirm("Remove this certificate/achievement entry?")) {
            saveState({ ...state, credentials: state.credentials.filter(x => x.id !== btn.dataset.credDel) });
            render();
            showToast("Entry removed.", "info");
          }
        });
      });
      container.querySelectorAll("[data-zoom-img]").forEach(el => {
        el.addEventListener("click", () => {
          openModal({
            title: el.dataset.zoomTitle || "Certificate Preview",
            wide: true,
            bodyHtml: `<img class="lightbox-img" src="${escapeHtml(el.dataset.zoomImg)}" alt="Full size certificate preview">`
          });
        });
      });
    }

    function openCredModal(existing = null, defaultSection = "certifications") {
      let tempImg = existing?.image || "";
      openModal({
        title: existing ? "Edit Entry" : "Add Certificate / Achievement",
        bodyHtml: `
          <form id="cred-form">
            <div class="form-grid">
              <div class="form-group">
                <label for="cred-sec">Section</label>
                <select id="cred-sec" class="form-control">
                  <option value="certifications">Certifications</option>
                  <option value="workshops">Workshops</option>
                  <option value="achievements">Achievements</option>
                  <option value="events">Technical Events</option>
                </select>
              </div>
              <div class="form-group">
                <label for="cred-date">Date</label>
                <input id="cred-date" class="form-control" value="${escapeHtml(existing?.date || "")}" placeholder="e.g. March 2026">
              </div>
            </div>
            <div class="form-group">
              <label for="cred-title">Title</label>
              <input id="cred-title" class="form-control" required value="${escapeHtml(existing?.title || "")}" placeholder="e.g. Python Programming Certificate">
            </div>
            <div class="form-group">
              <label for="cred-issuer">Issuer / Organizer</label>
              <input id="cred-issuer" class="form-control" value="${escapeHtml(existing?.issuer || "")}" placeholder="e.g. Coursera / Tagore Engineering College">
            </div>
            <div class="form-group">
              <label for="cred-desc">Short Description</label>
              <textarea id="cred-desc" class="form-control" style="min-height:90px;" placeholder="What did you learn or achieve?">${escapeHtml(existing?.description || "")}</textarea>
            </div>
            <div class="form-group">
              <label for="cred-link">Verification URL (optional)</label>
              <input id="cred-link" class="form-control" value="${escapeHtml(existing?.link || "")}" placeholder="https://...">
            </div>
            <div class="form-group">
              <label>Upload Certificate Image</label>
              <label class="upload-dropzone" style="display:block;">
                <span style="font-size:0.88rem;color:var(--text-secondary);">Click to choose certificate image (JPG, PNG, WebP)</span>
                <input type="file" id="cred-img-input" accept="image/*" class="sr-only">
                <img id="cred-img-preview" class="upload-preview ${tempImg ? "has-img" : ""}" src="${escapeHtml(tempImg)}" alt="Certificate preview">
              </label>
            </div>
            <label style="display:flex;align-items:center;gap:8px;font-size:0.86rem;color:var(--text-secondary);margin-bottom:18px;cursor:pointer;">
              <input type="checkbox" id="cred-tpl" ${existing ? (existing.isPlaceholder ? "checked" : "") : ""}>
              Mark as placeholder until finalized
            </label>
            <div class="btn-group" style="justify-content:flex-end;">
              <button type="button" class="btn btn-ghost" data-modal-close>Cancel</button>
              <button type="submit" class="btn btn-primary">${existing ? "Save Entry" : "Add Entry"}</button>
            </div>
          </form>
        `,
        onMount(modal) {
          modal.querySelector("#cred-sec").value = existing?.section || defaultSection;
          const preview = modal.querySelector("#cred-img-preview");
          modal.querySelector("#cred-img-input").addEventListener("change", async (e) => {
            const file = e.target.files?.[0];
            if (!file) return;
            try {
              tempImg = await readImageFile(file, 1280);
              preview.src = tempImg;
              preview.classList.add("has-img");
            } catch (err) {
              showToast(err.message, "error");
            }
          });
          modal.querySelector("#cred-form").addEventListener("submit", (e) => {
            e.preventDefault();
            const entry = {
              id: existing?.id || uid("cred"),
              section: modal.querySelector("#cred-sec").value,
              title: modal.querySelector("#cred-title").value.trim(),
              issuer: modal.querySelector("#cred-issuer").value.trim() || "Issuer",
              date: modal.querySelector("#cred-date").value.trim() || "Editable Date",
              description: modal.querySelector("#cred-desc").value.trim(),
              link: modal.querySelector("#cred-link").value.trim(),
              image: tempImg,
              isPlaceholder: modal.querySelector("#cred-tpl").checked
            };
            const next = existing
              ? state.credentials.map(x => x.id === existing.id ? entry : x)
              : [entry, ...state.credentials];
            if (saveState({ ...state, credentials: next })) {
              render();
              closeModal();
              showToast(existing ? "Entry updated!" : "Certificate uploaded!", "success");
            }
          });
        }
      });
    }

    document.getElementById("add-cert-top-btn")?.addEventListener("click", () => openCredModal(null, "certifications"));
    render();
  }

  /* ---------- Interests Page ---------- */
  function initInterestsPage() {
    const grid = document.getElementById("interests-grid");
    if (!grid) return;
    const iconList = [ICONS.layers, ICONS.code, ICONS.cpu, ICONS.rocket, ICONS.sparkles];
    grid.innerHTML = state.interests.map((item, idx) => `
      <article class="glass-card interest-card ${item.featured ? "featured" : ""} reveal visible">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;">
          <div class="preview-icon">${iconList[idx % iconList.length]}</div>
          <span class="interest-number">${escapeHtml(item.num)}</span>
        </div>
        <h3>${escapeHtml(item.title)}</h3>
        <p>${escapeHtml(item.description)}</p>
        <div class="chip-list" style="margin-top:auto;">
          ${(item.tags || []).map(t => `<span class="chip chip-purple">${escapeHtml(t)}</span>`).join("")}
        </div>
      </article>
    `).join("");
  }

  /* ---------- Contact Page ---------- */
  function initContactPage() {
    const infoList = document.getElementById("contact-info-list");
    const socialWrap = document.getElementById("contact-social-row");
    const form = document.getElementById("contact-form");
    if (!infoList) return;

    function renderInfo() {
      const c = state.contact;
      const gh = safeUrl(c.github);
      const li = safeUrl(c.linkedin);
      infoList.innerHTML = `
        ${c.phone ? `
        <a href="tel:${escapeHtml(c.phone)}" class="contact-item">
          <span class="contact-item-icon">${ICONS.phone}</span>
          <div>
            <span class="contact-item-label">Mobile</span>
            <div class="contact-item-value">${escapeHtml(c.phone)}</div>
          </div>
        </a>` : ""}
        <a href="mailto:${escapeHtml(c.email)}" class="contact-item">
          <span class="contact-item-icon">${ICONS.mail}</span>
          <div>
            <span class="contact-item-label">Email ${c.email.includes("example.com") ? "(Placeholder)" : ""}</span>
            <div class="contact-item-value">${escapeHtml(c.email)}</div>
          </div>
        </a>
        <a href="${li || "#"}" ${li ? 'target="_blank" rel="noopener noreferrer"' : ""} class="contact-item">
          <span class="contact-item-icon">${ICONS.linkedin}</span>
          <div>
            <span class="contact-item-label">LinkedIn ${c.linkedin.includes("your-profile") ? "(Placeholder)" : ""}</span>
            <div class="contact-item-value">${escapeHtml(c.linkedin.replace(/^https?:\/\//, ""))}</div>
          </div>
        </a>
        <a href="${gh || "#"}" ${gh ? 'target="_blank" rel="noopener noreferrer"' : ""} class="contact-item">
          <span class="contact-item-icon">${ICONS.github}</span>
          <div>
            <span class="contact-item-label">GitHub ${c.github.includes("your-username") ? "(Placeholder)" : ""}</span>
            <div class="contact-item-value">${escapeHtml(c.github.replace(/^https?:\/\//, ""))}</div>
          </div>
        </a>
        <div class="contact-item">
          <span class="contact-item-icon">${ICONS.mapPin}</span>
          <div>
            <span class="contact-item-label">Location</span>
            <div class="contact-item-value">${escapeHtml(c.location)}</div>
          </div>
        </div>
      `;

      if (socialWrap) {
        socialWrap.innerHTML = `
          ${c.phone ? `<a href="tel:${escapeHtml(c.phone)}" class="social-btn" aria-label="Call Mobile">${ICONS.phone}</a>` : ""}
          <a href="${gh || "#"}" ${gh ? 'target="_blank" rel="noopener noreferrer"' : ""} class="social-btn" aria-label="GitHub">${ICONS.github}</a>
          <a href="${li || "#"}" ${li ? 'target="_blank" rel="noopener noreferrer"' : ""} class="social-btn" aria-label="LinkedIn">${ICONS.linkedin}</a>
          <a href="mailto:${escapeHtml(c.email)}" class="social-btn" aria-label="Email">${ICONS.mail}</a>
        `;
      }
    }

    document.getElementById("edit-contact-btn")?.addEventListener("click", () => {
      const c = state.contact;
      openModal({
        title: "Edit Contact Details",
        bodyHtml: `
          <form id="contact-edit-form">
            <div class="form-group">
              <label for="c-phone">Mobile Number</label>
              <input type="tel" id="c-phone" class="form-control" value="${escapeHtml(c.phone || "")}" placeholder="e.g. 6381173257">
            </div>
            <div class="form-group">
              <label for="c-email">Email Address</label>
              <input type="email" id="c-email" class="form-control" required value="${escapeHtml(c.email)}">
            </div>
            <div class="form-group">
              <label for="c-linkedin">LinkedIn Profile URL</label>
              <input id="c-linkedin" class="form-control" value="${escapeHtml(c.linkedin)}" placeholder="https://linkedin.com/in/your-name">
            </div>
            <div class="form-group">
              <label for="c-github">GitHub Profile URL</label>
              <input id="c-github" class="form-control" value="${escapeHtml(c.github)}" placeholder="https://github.com/your-username">
            </div>
            <div class="form-group">
              <label for="c-loc">Location / Availability</label>
              <input id="c-loc" class="form-control" value="${escapeHtml(c.location)}">
            </div>
            <div class="btn-group" style="justify-content:flex-end;">
              <button type="button" class="btn btn-ghost" data-modal-close>Cancel</button>
              <button type="submit" class="btn btn-primary">Save Details</button>
            </div>
          </form>
        `,
        onMount(modal) {
          modal.querySelector("#contact-edit-form").addEventListener("submit", (e) => {
            e.preventDefault();
            saveState({
              ...state,
              contact: {
                ...state.contact,
                phone: modal.querySelector("#c-phone").value.trim(),
                email: modal.querySelector("#c-email").value.trim(),
                linkedin: modal.querySelector("#c-linkedin").value.trim(),
                github: modal.querySelector("#c-github").value.trim(),
                location: modal.querySelector("#c-loc").value.trim(),
                isPlaceholder: false
              }
            });
            renderInfo();
            closeModal();
            showToast("Contact details updated!", "success");
          });
        }
      });
    });

    form?.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = form.querySelector("#msg-name").value.trim();
      const email = form.querySelector("#msg-email").value.trim();
      const subject = form.querySelector("#msg-subject").value.trim();
      const message = form.querySelector("#msg-body").value.trim();
      if (!name || !email || !subject || !message) {
        showToast("Please fill in all fields before sending.", "error");
        return;
      }
      const feedback = document.getElementById("form-feedback");
      const recipient = state.contact.email;
      const isPlaceholderEmail = !recipient || recipient.includes("example.com");
      const mailto = `mailto:${encodeURIComponent(recipient)}?subject=${encodeURIComponent(`[Portfolio] ${subject}`)}&body=${encodeURIComponent(`From: ${name} (${email})\n\n${message}`)}`;

      if (feedback) {
        feedback.style.display = "block";
        feedback.innerHTML = isPlaceholderEmail
          ? `<strong>Thank you, ${escapeHtml(name)}!</strong> Your message was validated. Update the placeholder email in <em>Edit Contact Info</em> (or <code>js/data.js</code>) to connect this form to your real inbox.`
          : `<strong>Message ready for ${escapeHtml(recipient)}!</strong> <a href="${mailto}" style="color:var(--accent-electric);text-decoration:underline;margin-left:6px;">Open in your Email App</a> to complete sending.`;
      }
      showToast("Form validated successfully!", "success");
      form.reset();
    });

    renderInfo();
  }

  /* ---------- Boot ---------- */
  document.addEventListener("DOMContentLoaded", () => {
    injectBackground();
    renderLayout();
    initPhotoSlots();
    initTyping();
    initSkillsPage();
    initEducationPage();
    initProjectsPage();
    initCertificationsPage();
    initInterestsPage();
    initContactPage();
    initInteractions();
  });
})();

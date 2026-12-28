const THEME_KEY = "color-scheme";
const DESIGN_KEY = "att-design";
const LANG_KEY = "att-lang";

export type ThemeMode = "system" | "light" | "dark";
export type DesignId = "flightdeck" | "editorial" | "neo";

function resolveTheme(mode: ThemeMode): "light" | "dark" {
  if (mode === "light" || mode === "dark") return mode;
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

export function applyTheme(mode: ThemeMode, persist = true): void {
  const root = document.documentElement;
  root.dataset.themeMode = mode;
  if (mode === "system") {
    root.removeAttribute("data-theme");
    const meta = document.querySelector<HTMLMetaElement>('meta[name="color-scheme"]');
    if (meta) meta.content = "light dark";
  } else {
    root.dataset.theme = mode;
    const meta = document.querySelector<HTMLMetaElement>('meta[name="color-scheme"]');
    if (meta) meta.content = mode;
  }
  const resolved = resolveTheme(mode);
  const tc = resolved === "dark" ? "#0c121b" : "#f7f5f0";
  document.querySelectorAll<HTMLMetaElement>('meta[name="theme-color"]').forEach((m) => {
    m.content = tc;
  });
  if (persist) {
    try {
      if (mode === "system") localStorage.removeItem(THEME_KEY);
      else localStorage.setItem(THEME_KEY, mode);
    } catch {}
  }
}

export function applyDesign(design: DesignId, persist = true): void {
  document.documentElement.dataset.design = design;
  if (persist) {
    try {
      localStorage.setItem(DESIGN_KEY, design);
    } catch {}
  }
  document.querySelectorAll<HTMLInputElement>('input[name="att-design-pick"]').forEach((inp) => {
    inp.checked = inp.value === design;
  });
}

export function initPrefs(): void {
  // Header scroll state
  const header = document.querySelector<HTMLElement>(".site-header");
  if (header) {
    const syncScroll = () => {
      header.classList.toggle("is-scrolled", window.scrollY > 24);
    };
    syncScroll();
    window.addEventListener("scroll", syncScroll, { passive: true });
  }

  // Tri-state theme toggle: system -> light -> dark -> system
  const themeBtn = document.getElementById("theme-toggle");
  if (themeBtn) {
    const updateLabel = (mode: ThemeMode) => {
      const label =
        mode === "light"
          ? themeBtn.dataset.labelLight || "Theme: Light"
          : mode === "dark"
            ? themeBtn.dataset.labelDark || "Theme: Dark"
            : themeBtn.dataset.labelSystem || "Theme: System";
      themeBtn.setAttribute("aria-label", label);
      themeBtn.title = label;
    };
    const current = (document.documentElement.dataset.themeMode as ThemeMode) || "system";
    updateLabel(current);
    themeBtn.addEventListener("click", () => {
      const cur = (document.documentElement.dataset.themeMode as ThemeMode) || "system";
      const next: ThemeMode = cur === "system" ? "light" : cur === "light" ? "dark" : "system";
      applyTheme(next, true);
      updateLabel(next);
    });
  }

  // Design switcher (TEMP: remove after user picks a design)
  const curDesign = (document.documentElement.dataset.design as DesignId) || "flightdeck";
  document.querySelectorAll<HTMLInputElement>('input[name="att-design-pick"]').forEach((inp) => {
    inp.checked = inp.value === curDesign;
    inp.addEventListener("change", () => {
      if (inp.checked) applyDesign(inp.value as DesignId, true);
    });
  });

  // Language menu dropdown
  const langBtn = document.getElementById("lang-toggle");
  const langMenu = document.getElementById("lang-menu");
  if (langBtn && langMenu) {
    const setOpen = (open: boolean) => {
      langBtn.setAttribute("aria-expanded", String(open));
      langMenu.hidden = !open;
    };
    langBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      setOpen(langMenu.hidden);
    });
    document.addEventListener("click", (e) => {
      if (!langMenu.hidden && !langMenu.contains(e.target as Node) && e.target !== langBtn) {
        setOpen(false);
      }
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !langMenu.hidden) {
        setOpen(false);
        langBtn.focus();
      }
    });
    langMenu.querySelectorAll<HTMLAnchorElement>("a[data-lang-pick]").forEach((a) => {
      a.addEventListener("click", () => {
        try {
          localStorage.setItem(LANG_KEY, a.dataset.langPick || "en");
        } catch {}
      });
    });
  }

  // Mobile nav dialog
  const menuBtn = document.getElementById("mobile-menu-open");
  const menuClose = document.getElementById("mobile-menu-close");
  const menuDialog = document.getElementById("mobile-nav-dialog") as HTMLDialogElement | null;
  if (menuBtn && menuDialog) {
    menuBtn.addEventListener("click", () => {
      menuDialog.showModal();
    });
    menuClose?.addEventListener("click", () => {
      menuDialog.close();
    });
    menuDialog.addEventListener("click", (e) => {
      if (e.target === menuDialog) menuDialog.close();
    });
    menuDialog.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => menuDialog.close());
    });
  }
}

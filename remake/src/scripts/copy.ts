import { showToast } from "./toast";

export async function copyText(text: string): Promise<boolean> {
  if (navigator.clipboard && window.isSecureContext) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {}
  }
  try {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand("copy");
    ta.remove();
    return ok;
  } catch {
    return false;
  }
}

export function initCopyButtons(): void {
  document.addEventListener("click", async (e) => {
    const btn = (e.target as HTMLElement | null)?.closest<HTMLButtonElement>("[data-copy-btn]");
    if (!btn) return;
    let text = btn.dataset.copyText || "";
    if (!text && btn.dataset.copyTarget) {
      const target = document.getElementById(btn.dataset.copyTarget);
      text = target?.textContent ?? "";
    }
    if (!text) return;
    const ok = await copyText(text);
    if (!ok) return;
    const labelEl = btn.querySelector<HTMLElement>("[data-copy-label]");
    const orig = labelEl?.textContent || btn.textContent || "Copy";
    const done = btn.dataset.copiedLabel || "Copied";
    if (labelEl) labelEl.textContent = done;
    btn.classList.add("is-copied");
    showToast(done);
    window.setTimeout(() => {
      if (labelEl) labelEl.textContent = orig;
      btn.classList.remove("is-copied");
    }, 1800);
  });
}

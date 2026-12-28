import { showToast } from "./toast";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const COOLDOWN_MS = 30_000;

export function initAskPage(): void {
  // FAQ filter + search
  const filterBtns = [...document.querySelectorAll<HTMLButtonElement>("[data-qa-filter]")];
  const searchInput = document.getElementById("qa-search") as HTMLInputElement | null;
  const items = [...document.querySelectorAll<HTMLDetailsElement>("[data-qa-item]")];
  const emptyEl = document.getElementById("qa-empty");

  let activeCat = "all";

  function filterQa() {
    const q = (searchInput?.value || "").trim().toLowerCase();
    let shown = 0;
    for (const el of items) {
      const catOk = activeCat === "all" || el.dataset.qaCategory === activeCat;
      const textOk = !q || (el.textContent || "").toLowerCase().includes(q);
      const vis = catOk && textOk;
      el.hidden = !vis;
      if (vis) shown++;
    }
    if (emptyEl) emptyEl.hidden = shown > 0;
  }

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      activeCat = btn.dataset.qaFilter || "all";
      filterBtns.forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
      filterQa();
    });
  });
  searchInput?.addEventListener("input", filterQa);

  // Ask form
  const form = document.getElementById("ask-form") as HTMLFormElement | null;
  if (!form) return;

  const fieldsWrap = document.getElementById("ask-fields");
  const confirmWrap = document.getElementById("ask-confirm");
  const confirmDetail = document.getElementById("ask-confirm-detail");
  const errorBanner = document.getElementById("ask-error");
  const submitBtn = document.getElementById("ask-submit") as HTMLButtonElement | null;
  const anotherBtn = document.getElementById("ask-another");
  const contactInput = document.getElementById("asker-contact") as HTMLInputElement | null;
  const contactErr = document.getElementById("err-contact");
  const questionInput = document.getElementById("asker-question") as HTMLTextAreaElement | null;
  const questionErr = document.getElementById("err-question");
  const counterEl = document.getElementById("question-counter");

  const ds = form.dataset;
  let cooldownUntil = 0;
  let timerId = 0;

  function updateCounter() {
    if (counterEl && questionInput) {
      counterEl.textContent = `${questionInput.value.length} / 500`;
    }
  }
  questionInput?.addEventListener("input", updateCounter);
  updateCounter();

  function tickCooldown() {
    const rem = Math.ceil((cooldownUntil - Date.now()) / 1000);
    if (!submitBtn) return;
    if (rem > 0) {
      submitBtn.disabled = true;
      submitBtn.textContent = (ds.cooldownTpl || "Wait {s}s").replace("{s}", String(rem));
      timerId = window.setTimeout(tickCooldown, 500);
    } else {
      submitBtn.disabled = false;
      submitBtn.textContent = ds.sendLabel || "Send question";
      timerId = 0;
    }
  }

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (Date.now() < cooldownUntil) return;

    const fd = new FormData(form);
    const website = String(fd.get("website") || "");
    const name = String(fd.get("name") || "").trim();
    const contact = String(fd.get("contact") || "").trim();
    const topic = String(fd.get("topic") || "General");
    const question = String(fd.get("question") || "").trim();

    let valid = true;
    if (contactErr) contactErr.hidden = contact.length >= 3;
    if (contact.length < 3) {
      valid = false;
      contactInput?.focus();
    }
    if (questionErr) questionErr.hidden = question.length >= 8;
    if (question.length < 8) {
      if (valid) questionInput?.focus();
      valid = false;
    }
    if (!valid) return;

    if (errorBanner) errorBanner.hidden = true;
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = ds.sendingLabel || "Sending...";
    }

    try {
      const res = await fetch("/api/ask", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, contact, topic, question, website })
      });
      const json = await res.json().catch(() => ({ ok: false }));
      if (!res.ok || !json.ok) throw new Error(json.error || "Send failed");

      const tpl = EMAIL_RE.test(contact) ? (ds.confirmEmailTpl || "") : (ds.confirmHandleTpl || "");
      if (confirmDetail) confirmDetail.textContent = tpl.replace("{c}", contact);
      if (fieldsWrap) fieldsWrap.hidden = true;
      if (confirmWrap) confirmWrap.hidden = false;
      showToast(ds.confirmTitle || "Question sent");
      cooldownUntil = Date.now() + COOLDOWN_MS;
      form.reset();
      updateCounter();
    } catch {
      if (errorBanner) {
        errorBanner.textContent = ds.errSend || "Could not deliver your message.";
        errorBanner.hidden = false;
      }
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = ds.retryLabel || "Try again";
      }
    }
  });

  anotherBtn?.addEventListener("click", () => {
    if (confirmWrap) confirmWrap.hidden = true;
    if (fieldsWrap) fieldsWrap.hidden = false;
    if (errorBanner) errorBanner.hidden = true;
    if (timerId) clearTimeout(timerId);
    tickCooldown();
  });
}

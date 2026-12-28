export interface ComparePair {
  id: string;
  title: string;
  afterSrc: string;
  beforeSrc: string;
  alt: string;
}

export function initCompare(pairs: ComparePair[]): void {
  const stage = document.getElementById("compare-stage");
  const range = document.getElementById("compare-range") as HTMLInputElement | null;
  const afterImg = document.getElementById("compare-after-img") as HTMLImageElement | null;
  const beforeImg = document.getElementById("compare-before-img") as HTMLImageElement | null;
  const btns = [...document.querySelectorAll<HTMLButtonElement>("[data-compare-id]")];

  if (!stage || !range || !pairs.length) return;

  const sync = () => {
    stage.style.setProperty("--pos", `${range.value}%`);
  };

  range.addEventListener("input", sync);
  sync();

  btns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.compareId;
      const pair = pairs.find((p) => p.id === id);
      if (!pair) return;
      btns.forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
      if (afterImg) {
        afterImg.src = pair.afterSrc;
        afterImg.alt = pair.alt;
      }
      if (beforeImg) beforeImg.src = pair.beforeSrc;
    });
  });
}

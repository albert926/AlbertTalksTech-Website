export interface HomelabNodeData {
  id: string;
  node: string;
  name: string;
  role: string;
  badge: string;
  statusText: string;
  summary: string;
  why: string;
  specs: string[];
}

export function initHomelab(nodes: HomelabNodeData[]): void {
  const tabs = [...document.querySelectorAll<HTMLButtonElement>("[data-rack-tab]")];
  const svgNodes = [...document.querySelectorAll<SVGGElement>("[data-topo-target]")];
  const panelBadge = document.getElementById("rack-panel-badge");
  const panelStatus = document.getElementById("rack-panel-status");
  const panelTitle = document.getElementById("rack-panel-title");
  const panelSummary = document.getElementById("rack-panel-summary");
  const panelWhy = document.getElementById("rack-panel-why");
  const panelSpecs = document.getElementById("rack-panel-specs");

  if (!tabs.length || !nodes.length) return;

  function select(id: string, updateHash = true) {
    const item = nodes.find((n) => n.id === id) ?? nodes[0];
    if (!item) return;

    tabs.forEach((btn) => {
      const active = btn.dataset.rackTab === item.id;
      btn.setAttribute("aria-selected", String(active));
      btn.tabIndex = active ? 0 : -1;
    });

    svgNodes.forEach((g) => {
      const match = g.dataset.topoTarget === item.id || g.dataset.topoGroup === item.node;
      g.classList.toggle("is-active", match);
    });

    if (panelBadge) panelBadge.textContent = item.badge;
    if (panelStatus) panelStatus.textContent = item.statusText;
    if (panelTitle) panelTitle.textContent = item.name;
    if (panelSummary) panelSummary.textContent = item.summary;
    if (panelWhy) panelWhy.textContent = item.why;
    if (panelSpecs) {
      panelSpecs.replaceChildren();
      for (const spec of item.specs) {
        const li = document.createElement("li");
        li.className = "rack-spec mono";
        li.textContent = spec;
        panelSpecs.append(li);
      }
    }
    if (updateHash) history.replaceState(null, "", `#node-${item.id}`);
  }

  tabs.forEach((btn, idx) => {
    btn.addEventListener("click", () => {
      if (btn.dataset.rackTab) select(btn.dataset.rackTab);
    });
    btn.addEventListener("keydown", (e) => {
      let next = idx;
      if (e.key === "ArrowDown" || e.key === "ArrowRight") next = (idx + 1) % tabs.length;
      else if (e.key === "ArrowUp" || e.key === "ArrowLeft") next = (idx - 1 + tabs.length) % tabs.length;
      else if (e.key === "Home") next = 0;
      else if (e.key === "End") next = tabs.length - 1;
      else return;
      e.preventDefault();
      tabs[next].focus();
      if (tabs[next].dataset.rackTab) select(tabs[next].dataset.rackTab!);
    });
  });

  svgNodes.forEach((g) => {
    const activate = () => {
      const target = g.dataset.topoTarget;
      if (target) {
        select(target);
        document.getElementById("inspector")?.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }
    };
    g.addEventListener("click", activate);
    g.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        activate();
      }
    });
  });

  const initial = location.hash.startsWith("#node-") ? location.hash.slice(6) : nodes[0].id;
  select(initial, false);
}

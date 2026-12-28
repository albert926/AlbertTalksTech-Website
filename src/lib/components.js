/**
 * Trimmed subset of gentpan/liquidglass components.js v1.0.0 (MIT License).
 * Keeps only the 4 components used by AlbertTalksTech:
 *   <lg-segmented>, <lg-button>, <lg-panel>, <lg-toast> + toast().
 * Removed unused: LgSwitch, LgSlider, LgNavbar, LgMenubar, LgMenu, LgDock, LgLens.
 *
 * Elements render into light DOM (no shadow root) so SVG filter references resolve against the
 * document and the page's fonts and tokens apply. Toast icons are from Lucide (ISC license).
 */
import { createGlass, createSpring, engine, reducedMotion } from './liquid-glass.js';

export { createGlass, createSpring, renderLensMap, engine, DEFAULTS } from './liquid-glass.js';

/* ------------------------------------------------------------------------------------------------ */
/* Styles                                                                                             */
/* ------------------------------------------------------------------------------------------------ */

const CSS = `
:where(:root) {
  --lg-accent: #0a84ff;
  --lg-surface: #ffffff;
  --lg-track: #e5e7eb;
  --lg-text: #111827;
  --lg-text-muted: #6b7280;
  --lg-on-glass: #ffffff;
  --lg-tint: rgb(255 255 255 / 0.14);
  --lg-tint-strong: rgb(255 255 255 / 0.5);
  --lg-shadow-1: 0 1px 3px rgba(0, 0, 0, 0.08);
  --lg-shadow-2: 0 4px 12px rgba(0, 0, 0, 0.1);
  --lg-radius-sm: 8px;
  --lg-radius: 12px;
  --lg-fallback: blur(16px) saturate(1.6);
  --lg-focus: #0a84ff;
}
lg-segmented, lg-button, lg-panel, lg-toast { box-sizing: border-box; }
:is(lg-segmented, lg-button, lg-panel, lg-toast) *,
:is(lg-segmented, lg-button, lg-panel, lg-toast) *::before,
:is(lg-segmented, lg-button, lg-panel, lg-toast) *::after { box-sizing: border-box; }

/* glass body over a backdrop */
.lg-surface { position: absolute; inset: calc(var(--lg-edge-t, 0px) - var(--lg-bleed, 16px)) calc(var(--lg-edge-r, 0px) - var(--lg-bleed, 16px)) calc(var(--lg-edge-b, 0px) - var(--lg-bleed, 16px)) calc(var(--lg-edge-l, 0px) - var(--lg-bleed, 16px)); pointer-events: none; z-index: 0; }
.lg-surface__glass { position: absolute; inset: calc(-1 * var(--lg-edge-t, 0px)) calc(-1 * var(--lg-edge-r, 0px)) calc(-1 * var(--lg-edge-b, 0px)) calc(-1 * var(--lg-edge-l, 0px)); overflow: hidden; }
.lg-surface__glass--fallback { inset: auto; left: calc(-1 * var(--lg-edge-l, 0px)); top: calc(-1 * var(--lg-edge-t, 0px)); overflow: visible; backdrop-filter: var(--lg-fallback); -webkit-backdrop-filter: var(--lg-fallback); }
.lg-surface__copy { position: absolute; left: 0; top: 0; display: block; max-width: none; max-height: none; margin: 0; }
.lg-surface__shadow, .lg-surface__tint { position: absolute; left: calc(-1 * var(--lg-edge-l, 0px)); top: calc(-1 * var(--lg-edge-t, 0px)); }
.lg-surface__shadow { box-shadow: var(--lg-shadow-2); }
.lg-surface__tint { background: var(--lg-tint); }

/* overlay-copy controls */
.lg-refract { position: absolute; pointer-events: none; z-index: 1; background: var(--lg-surface); }
.lg-lens-shadow { position: absolute; left: 0; top: 0; box-shadow: var(--lg-shadow-2); pointer-events: none; z-index: 2; opacity: 0; }

/* segmented control */
lg-segmented { position: relative; display: inline-flex; padding: 4px; gap: 4px; border-radius: var(--lg-radius); background: var(--lg-track); vertical-align: middle; }
.lg-seg__option { position: relative; z-index: 0; display: inline-flex; align-items: center; justify-content: center; gap: 8px; min-width: 64px; height: 32px; padding: 0 12px;
  border: 0; border-radius: var(--lg-radius-sm); background: transparent; color: var(--lg-text-muted); font: inherit; font-size: 14px; font-weight: 500; line-height: 32px; white-space: nowrap; cursor: pointer; }
.lg-seg__option:focus-visible { outline: 2px solid var(--lg-focus); outline-offset: 2px; }
lg-segmented .lg-refract { inset: 0; display: flex; padding: 4px; gap: 4px; border-radius: var(--lg-radius); background: var(--lg-surface); }
lg-segmented .lg-refract .lg-seg__option { color: var(--lg-accent); cursor: default; }
lg-segmented .lg-lens-shadow { opacity: 1; box-shadow: var(--lg-shadow-1); }

/* button */
lg-button { display: inline-flex; vertical-align: middle; }
.lg-button__el { position: relative; isolation: isolate; display: inline-flex; text-decoration: none; align-items: center; justify-content: center; gap: 8px; min-height: 44px; padding: 0 20px;
  border: 0; border-radius: 22px; background: transparent; color: var(--lg-on-glass); font: inherit; font-size: 16px; font-weight: 600; white-space: nowrap; cursor: pointer; -webkit-tap-highlight-color: transparent; }
.lg-button__el:hover { text-decoration: none; }
.lg-button__el:focus-visible { outline: 2px solid var(--lg-focus); outline-offset: 4px; }
.lg-button__el:disabled { opacity: 0.5; cursor: default; }
.lg-button__label { position: relative; z-index: 1; display: inline-flex; align-items: center; gap: 8px; }
lg-button[tone="tinted"] .lg-surface__tint { background: color-mix(in srgb, var(--lg-accent) 55%, transparent); }
lg-button[tone="light"] .lg-button__el { color: var(--lg-text); }
lg-button[tone="light"] .lg-surface__tint { background: var(--lg-tint-strong); }

/* panel */
lg-panel { position: relative; isolation: isolate; display: block; color: var(--lg-on-glass); }
.lg-panel__body { position: relative; z-index: 1; }
lg-panel[tone="light"] { color: var(--lg-text); }
lg-panel[tone="light"] .lg-surface__tint { background: var(--lg-tint-strong); }

/* toast */
.lg-toast-region { position: fixed; top: var(--lg-toast-top, 16px); left: 50%; z-index: 1000; display: flex; flex-direction: column; align-items: center; gap: 8px; transform: translateX(-50%); pointer-events: none; }
.lg-toast-region--local { position: absolute; }
lg-toast { position: relative; isolation: isolate; display: inline-flex; align-items: center; gap: 8px; min-height: 44px; padding: 0 20px 0 14px; color: var(--lg-on-glass); font-size: 14px; font-weight: 500; pointer-events: auto; }
lg-toast[tone="light"] { color: var(--lg-text); }
lg-toast[tone="light"] .lg-surface__tint { background: var(--lg-tint-strong); }
.lg-toast__icon, .lg-toast__text { position: relative; z-index: 1; display: inline-flex; }
.lg-toast__icon svg { width: 20px; height: 20px; }

@media (prefers-reduced-transparency: reduce) {
  .lg-surface__tint { background: rgb(255 255 255 / 0.85); }
  lg-button, lg-panel, lg-toast { color: var(--lg-text); }
}
`;

let styled = false;
function injectStyles() {
  if (styled || typeof document === 'undefined') return;
  styled = true;
  const style = document.createElement('style');
  style.id = 'liquid-glass-components';
  style.textContent = CSS;
  document.head.prepend(style);
}

/* ------------------------------------------------------------------------------------------------ */
/* Helpers                                                                                            */
/* ------------------------------------------------------------------------------------------------ */

const lerp = (a, b, t) => a + (b - a) * t;
const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));

function el(tag, className, attrs) {
  const n = document.createElement(tag);
  if (className) n.className = className;
  if (attrs) for (const k in attrs) n.setAttribute(k, attrs[k]);
  return n;
}

function place(node, x, y, w, h, r) {
  node.style.width = `${w}px`;
  node.style.height = `${h}px`;
  node.style.borderRadius = `${r}px`;
  node.style.transform = `translate(${x}px, ${y}px)`;
}

const OPTIC_ATTRS = { refraction: 'refraction', bezel: 'bezel', curvature: 'curvature', ior: 'ior', chroma: 'chroma', blur: 'blur', specular: 'specular', 'specular-width': 'specularWidth', 'light-angle': 'lightAngle' };
function optics(host, defaults) {
  const out = { ...defaults };
  for (const [attr, key] of Object.entries(OPTIC_ATTRS)) {
    const v = host.getAttribute(attr);
    if (v !== null && v !== '' && !Number.isNaN(Number(v))) out[key] = Number(v);
  }
  return out;
}

function radiusOf(host, fallback) {
  const v = host.getAttribute('radius');
  if (v === 'capsule') return Infinity;
  return v !== null && !Number.isNaN(Number(v)) ? Number(v) : fallback;
}

function isOpaque(node) {
  const bg = getComputedStyle(node).backgroundColor;
  if (!bg || bg === 'transparent') return false;
  const m = bg.match(/rgba?\(([^)]+)\)/);
  if (!m) return true;
  const parts = m[1].split(/[\s,/]+/).filter(Boolean);
  return parts.length < 4 || parseFloat(parts[3]) >= 1;
}

const ICONS = {
  check: '<path d="M20 6 9 17l-5-5"/>',
  info: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>',
  alert: '<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/>',
  bell: '<path d="M10.268 21a2 2 0 0 0 3.464 0"/><path d="M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326"/>',
};
function icon(name) {
  const body = ICONS[name];
  if (!body) return name ?? '';
  return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>`;
}

/* ------------------------------------------------------------------------------------------------ */
/* Surface                                                                                            */
/* ------------------------------------------------------------------------------------------------ */

function resolveBackdrop(host) {
  const selector = host.getAttribute('backdrop');
  if (selector === 'none') return null;
  if (selector) return document.querySelector(selector);
  const scope = host.parentElement?.closest('[data-lg-backdrop]');
  if (!scope) return null;
  const inner = scope.getAttribute('data-lg-backdrop');
  return inner ? scope.querySelector(inner) : scope;
}

function cloneBackdrop(source) {
  let copy;
  if (source instanceof HTMLImageElement) {
    copy = source.cloneNode(false);
    copy.removeAttribute('id');
    copy.removeAttribute('class');
    copy.removeAttribute('data-lg-backdrop');
    copy.alt = '';
    copy.loading = 'eager';
    const cs = getComputedStyle(source);
    copy.style.objectFit = cs.objectFit;
    copy.style.objectPosition = cs.objectPosition;
  } else {
    copy = document.createElement('span');
    const cs = getComputedStyle(source);
    for (const k of ['backgroundColor', 'backgroundImage', 'backgroundSize', 'backgroundPosition', 'backgroundRepeat', 'backgroundOrigin', 'backgroundClip']) {
      copy.style[k] = cs[k];
    }
  }
  copy.classList.add('lg-surface__copy');
  copy.setAttribute('aria-hidden', 'true');
  return copy;
}

const surfaces = new Set();

function syncAll(list) {
  const page = readPage();
  const metrics = list.map((s) => s.measure(page));
  list.forEach((s, i) => s.apply(metrics[i]));
}

function readPage() {
  const d = document.documentElement;
  return {
    viewport: d.clientWidth,
    width: Math.max(d.clientWidth, d.offsetWidth),
    height: Math.max(d.clientHeight, d.offsetHeight),
    rtl: getComputedStyle(d).direction === 'rtl',
  };
}

const SHADOW_ROOM = 64;
function edgeInsets(rect, bleed, page) {
  const cut = (room) => (room >= 0 && room < bleed ? bleed - room : 0);
  const e = { t: 0, r: 0, b: 0, l: 0, x: false, y: false };
  const side = page.rtl ? cut(rect.left + scrollX - (page.viewport - page.width)) : cut(page.width - rect.right - scrollX);
  if (side) {
    e.x = true;
    if (page.rtl) [e.l, e.r] = [side, -SHADOW_ROOM];
    else [e.l, e.r] = [-SHADOW_ROOM, side];
  }
  const bottom = cut(page.height - rect.bottom - scrollY);
  if (bottom) [e.y, e.t, e.b] = [true, -SHADOW_ROOM, bottom];
  return e;
}

let syncFrame = 0;
function requestSync() {
  if (syncFrame) return;
  syncFrame = requestAnimationFrame(() => {
    syncFrame = 0;
    syncAll([...surfaces]);
  });
}

const observed = new WeakMap();
let resizer = null;
function observeHost(surface) {
  resizer ??= new ResizeObserver((entries) => syncAll(entries.map((e) => observed.get(e.target)).filter(Boolean)));
  observed.set(surface.host, surface);
  resizer.observe(surface.host, { box: 'border-box' });
}
function unobserveHost(surface) {
  observed.delete(surface.host);
  resizer?.unobserve(surface.host);
}
if (typeof window !== 'undefined') {
  addEventListener('scroll', requestSync, { capture: true, passive: true });
  addEventListener('resize', requestSync);
}

class Surface {
  constructor(host, { radius = 16, bleed = 16, optics: o = {}, owner = host } = {}) {
    this.host = host;
    this.owner = owner;
    this.radius = radius;
    this.bleed = bleed;
    this.optics = o;
    this.delta = { x: 0, y: 0, w: 0, h: 0 };
    this.root = el('span', 'lg-surface', { 'aria-hidden': 'true' });
    this.root.style.setProperty('--lg-bleed', `${bleed}px`);
    this.edgeKey = '';
    this.shadow = el('span', 'lg-surface__shadow');
    this.layer = el('span', 'lg-surface__glass');
    this.tint = el('span', 'lg-surface__tint');
    this.root.append(this.shadow, this.layer, this.tint);
    host.prepend(this.root);
  }

  attach() {
    requestSync();
    this.source = resolveBackdrop(this.owner);
    if (this.source) {
      this.mode = 'copy';
      this.copy = cloneBackdrop(this.source);
      this.layer.replaceChildren(this.copy);
      this.glass = createGlass(this.layer, { ...this.optics, clip: true });
      if (this.source instanceof HTMLImageElement && !this.source.complete) this.source.addEventListener('load', requestSync, { once: true });
    } else if (engine === 'blink') {
      this.mode = 'backdrop';
      this.glass = createGlass(this.layer, { ...this.optics, chroma: 0, mode: 'backdrop', clip: true });
    } else {
      this.mode = 'fallback';
      this.layer.classList.add('lg-surface__glass--fallback');
    }
    observeHost(this);
    surfaces.add(this);
  }

  detach() {
    this.glass?.destroy();
    this.glass = null;
    unobserveHost(this);
    surfaces.delete(this);
    this.layer.classList.remove('lg-surface__glass--fallback');
    this.layer.removeAttribute('style');
    this.layer.replaceChildren();
    this.copy = null;
    this.mode = null;
    this.lastKey = this.alignKey = null;
    this.setEdge(null);
  }

  setDelta(d) {
    Object.assign(this.delta, d);
    this.update();
  }

  update() {
    this.apply(this.measure());
  }

  measure(page = readPage()) {
    const W = this.host.offsetWidth;
    const H = this.host.offsetHeight;
    if (!W || !H) return null;
    const m = { W, H, edge: edgeInsets(this.host.getBoundingClientRect(), this.bleed, page) };
    if (this.mode === 'copy') {
      m.layer = this.layer.getBoundingClientRect();
      m.source = this.source.getBoundingClientRect();
    }
    return m;
  }

  setEdge(e) {
    const key = e && (e.x || e.y) ? `${e.t}|${e.r}|${e.b}|${e.l}|${e.x}|${e.y}` : '';
    if (key === this.edgeKey) return;
    this.edgeKey = key;
    const s = this.root.style;
    for (const k of ['t', 'r', 'b', 'l']) {
      if (key) s.setProperty(`--lg-edge-${k}`, `${e[k]}px`);
      else s.removeProperty(`--lg-edge-${k}`);
    }
    s.overflowX = key && e.x ? 'clip' : '';
    s.overflowY = key && e.y ? 'clip' : '';
  }

  apply(m) {
    if (!m) return;
    const { W, H } = m;
    this.setEdge(m.edge);
    const d = this.delta;
    const x = this.bleed + d.x;
    const y = this.bleed + d.y;
    const w = Math.max(1, W + d.w);
    const h = Math.max(1, H + d.h);
    const r = Math.min(this.radius, w / 2, h / 2);
    const key = `${x}|${y}|${w}|${h}|${r}`;
    if (key !== this.lastKey) {
      this.lastKey = key;
      place(this.shadow, x, y, w, h, r);
      place(this.tint, x, y, w, h, r);
      if (this.mode === 'fallback') place(this.layer, x, y, w, h, r);
      else this.glass?.update({ x, y, width: w, height: h, radius: r });
    }
    if (this.mode === 'copy') this.align(m.layer, m.source);
  }

  align(lr, sr) {
    const key = `${sr.width}|${sr.height}|${sr.left - lr.left}|${sr.top - lr.top}`;
    if (key === this.alignKey) return;
    this.alignKey = key;
    this.copy.style.width = `${sr.width}px`;
    this.copy.style.height = `${sr.height}px`;
    this.copy.style.transform = `translate(${sr.left - lr.left}px, ${sr.top - lr.top}px)`;
  }
}

/* ------------------------------------------------------------------------------------------------ */
/* Base element                                                                                       */
/* ------------------------------------------------------------------------------------------------ */

class LgElement extends HTMLElement {
  connectedCallback() {
    injectStyles();
    if (!this._built) {
      this._built = true;
      this.build();
    }
    this.attach();
  }
  disconnectedCallback() {
    this.detach();
  }
  build() {}
  attach() {}
  detach() {}
}

function pressSpring(target, onUpdate) {
  const spring = createSpring(0, onUpdate, { stiffness: 600, damping: 36 });
  target.addEventListener('pointerdown', () => spring.set(1));
  for (const type of ['pointerup', 'pointercancel', 'pointerleave']) target.addEventListener(type, () => spring.set(0));
  return spring;
}

/* ------------------------------------------------------------------------------------------------ */
/* <lg-segmented>                                                                                     */
/* ------------------------------------------------------------------------------------------------ */

class LgSegmented extends LgElement {
  build() {
    this.setAttribute('role', 'radiogroup');
    if (this.hasAttribute('label')) this.setAttribute('aria-label', this.getAttribute('label'));
    this.buttons = [...this.querySelectorAll(':scope > button')];
    const copy = el('span', 'lg-refract', { 'aria-hidden': 'true' });
    for (const b of this.buttons) {
      b.type = 'button';
      b.classList.add('lg-seg__option');
      b.setAttribute('role', 'radio');
      b.addEventListener('click', () => this.select(this.buttons.indexOf(b), { emit: true }));
    }
    this.refract = copy;
    this.fillCopy();
    this.shadow = el('span', 'lg-lens-shadow', { 'aria-hidden': 'true' });
    this.append(copy, this.shadow);
    this.addEventListener('keydown', (e) => {
      const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
      if (!step) return;
      e.preventDefault();
      this.select(this.index + step, { emit: true, focus: true });
    });
    const initial = this.getAttribute('value');
    const i = this.buttons.findIndex((b) => (initial !== null ? (b.value || b.textContent.trim()) === initial : b.getAttribute('aria-checked') === 'true'));
    this.index = Math.max(0, i);
    this.x = 0;
    this.v = 0;
    this.xs = createSpring(0, (val, vel) => {
      this.x = val;
      this.v = vel;
      this.render();
    }, { stiffness: 380, damping: 28 });
  }

  attach() {
    this.glass = createGlass(this.refract, { clip: true, ...optics(this, { refraction: 5, bezel: 0.35, curvature: 4, chroma: isOpaque(this.refract) ? 0.2 : 0, specular: 0.6, specularWidth: 1.5 }) });
    this.observer = new ResizeObserver(() => this.select(this.index, { immediate: true }));
    this.observer.observe(this);
    this.select(this.index, { immediate: true });
  }

  detach() {
    this.glass?.destroy();
    this.glass = null;
    this.observer?.disconnect();
  }

  fillCopy() {
    this.refract.replaceChildren(
      ...this.buttons.map((b) => {
        const c = el('span', 'lg-seg__option');
        c.innerHTML = b.innerHTML;
        return c;
      }),
    );
  }

  refresh() {
    this.fillCopy();
    this.select(this.index, { immediate: true });
  }

  get value() {
    const b = this.buttons?.[this.index];
    return b ? b.value || b.textContent.trim() : this.getAttribute('value');
  }
  set value(v) {
    const i = this.buttons.findIndex((b) => (b.value || b.textContent.trim()) === String(v));
    if (i >= 0) this.select(i);
  }

  select(i, { emit = false, focus = false, immediate = false } = {}) {
    const n = this.buttons.length;
    if (!n) return;
    const next = (i + n) % n;
    const changed = next !== this.index;
    this.index = next;
    this.buttons.forEach((b, j) => {
      b.setAttribute('aria-checked', String(j === next));
      b.tabIndex = j === next ? 0 : -1;
    });
    if (focus) this.buttons[next].focus();
    this.xs.set(this.buttons[next].offsetLeft, { immediate });
    if (emit && changed) this.dispatchEvent(new CustomEvent('change', { bubbles: true, detail: { value: this.value, index: next } }));
  }

  widthAt(pos) {
    const lefts = this.buttons.map((b) => b.offsetLeft);
    if (lefts.length < 2) return this.buttons[0].offsetWidth;
    let i = 0;
    while (i < lefts.length - 2 && pos > lefts[i + 1]) i++;
    const f = clamp((pos - lefts[i]) / (lefts[i + 1] - lefts[i] || 1), 0, 1);
    return lerp(this.buttons[i].offsetWidth, this.buttons[i + 1].offsetWidth, f);
  }

  render() {
    if (!this.glass) return;
    const first = this.buttons[0];
    const stretch = Math.min(12, Math.abs(this.v) * 0.02);
    const w = this.widthAt(this.x) + stretch;
    const h = first.offsetHeight - stretch * 0.25;
    const left = this.x - stretch / 2;
    const top = first.offsetTop + (first.offsetHeight - h) / 2;
    const r = parseFloat(getComputedStyle(first).borderTopLeftRadius) || 8;
    this.glass.update({ x: left, y: top, width: w, height: h, radius: r });
    place(this.shadow, left, top, w, h, r);
  }
}

/* ------------------------------------------------------------------------------------------------ */
/* <lg-button>                                                                                        */
/* ------------------------------------------------------------------------------------------------ */

class LgButton extends LgElement {
  static observedAttributes = ['disabled'];

  build() {
    const href = this.getAttribute('href');
    this.button = href ? el('a', 'lg-button__el', { href }) : el('button', 'lg-button__el', { type: this.getAttribute('type') ?? 'button' });
    if (href && this.hasAttribute('target')) this.button.setAttribute('target', this.getAttribute('target'));
    if (!href) this.button.disabled = this.hasAttribute('disabled');
    if (this.hasAttribute('aria-label')) this.button.setAttribute('aria-label', this.getAttribute('aria-label'));
    const label = el('span', 'lg-button__label');
    label.append(...this.childNodes);
    this.button.append(label);
    this.replaceChildren(this.button);
    this.surface = new Surface(this.button, { owner: this, radius: radiusOf(this, Infinity), bleed: 12, optics: optics(this, { refraction: 14, bezel: 0.8, curvature: 3, chroma: 0.12, specular: 0.6, specularWidth: 1.5 }) });
    pressSpring(this.button, (p) => this.surface.setDelta({ x: -5 * p, y: 2 * p, w: 10 * p, h: -4 * p }));
  }
  attach() {
    this.surface.attach();
  }
  detach() {
    this.surface.detach();
  }
  attributeChangedCallback() {
    if (this.button) this.button.disabled = this.hasAttribute('disabled');
  }
}

/* ------------------------------------------------------------------------------------------------ */
/* <lg-panel>                                                                                         */
/* ------------------------------------------------------------------------------------------------ */

class LgPanel extends LgElement {
  build() {
    const body = el('div', 'lg-panel__body');
    body.append(...this.childNodes);
    this.append(body);
    this.surface = new Surface(this, { radius: radiusOf(this, 24), bleed: 4, optics: optics(this, { refraction: 24, bezel: 0.3, curvature: 4, chroma: 0.1, blur: 2, specular: 0.5, specularWidth: 2 }) });
  }
  attach() {
    this.surface.attach();
  }
  detach() {
    this.surface.detach();
  }
}

/* ------------------------------------------------------------------------------------------------ */
/* <lg-toast> and toast()                                                                             */
/* ------------------------------------------------------------------------------------------------ */

class LgToast extends LgElement {
  build() {
    this.setAttribute('role', 'status');
    const text = el('span', 'lg-toast__text');
    text.append(...this.childNodes);
    const children = [text];
    const name = this.getAttribute('icon');
    if (name) {
      const i = el('span', 'lg-toast__icon');
      i.innerHTML = icon(name);
      children.unshift(i);
    }
    this.replaceChildren(...children);
    this.surface = new Surface(this, { radius: radiusOf(this, Infinity), bleed: 16, optics: optics(this, { refraction: 14, bezel: 0.8, curvature: 3, chroma: 0.15, blur: 1, specular: 0.6, specularWidth: 1.5 }) });
  }
  attach() {
    this.surface.attach();
  }
  detach() {
    this.surface.detach();
  }
}

const regions = new WeakMap();
function regionFor(container) {
  let region = regions.get(container);
  if (region?.isConnected) return region;
  region = el('div', 'lg-toast-region', { 'aria-live': 'polite' });
  if (container !== document.body) {
    region.classList.add('lg-toast-region--local');
    if (getComputedStyle(container).position === 'static') container.style.position = 'relative';
  }
  container.append(region);
  regions.set(container, region);
  return region;
}

export function toast(message, { icon: name = 'check', duration = 2600, container = document.body, tone, backdrop } = {}) {
  injectStyles();
  const region = regionFor(container);
  const t = el('lg-toast', null, name ? { icon: name } : {});
  if (tone) t.setAttribute('tone', tone);
  if (backdrop) t.setAttribute('backdrop', backdrop);
  t.textContent = message;
  region.prepend(t);

  let y = -64;
  const placeToast = (val, vel) => {
    y = val;
    t.style.transform = `translateY(${val}px)`;
    t.style.opacity = String(clamp(1 + val / 64, 0, 1));
    const stretch = Math.min(16, Math.abs(vel) * 0.03);
    t.surface?.setDelta({ x: -stretch / 2, w: stretch, h: -stretch * 0.3, y: stretch * 0.15 });
  };
  const spring = createSpring(y, placeToast, { stiffness: 380, damping: 22 });
  placeToast(y, 0);
  requestAnimationFrame(() => spring.set(0));

  let closed = false;
  const close = () => {
    if (closed) return;
    closed = true;
    spring.set(-64);
    setTimeout(() => t.remove(), reducedMotion.matches ? 0 : 600);
  };
  if (duration > 0) setTimeout(close, duration);
  t.addEventListener('click', close);
  return { close, element: t };
}

/* ------------------------------------------------------------------------------------------------ */

const ELEMENTS = {
  'lg-segmented': LgSegmented,
  'lg-button': LgButton,
  'lg-panel': LgPanel,
  'lg-toast': LgToast,
};
if (typeof customElements !== 'undefined') {
  for (const [name, ctor] of Object.entries(ELEMENTS)) if (!customElements.get(name)) customElements.define(name, ctor);
}

export { LgSegmented, LgButton, LgPanel, LgToast, Surface };

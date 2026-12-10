import "./styles.css";
import { SOON, PROJECTS, type SoonVenture } from "./data";

const REDUCED = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Année dans le footer
const yearEl = document.getElementById("y");
if (yearEl) yearEl.textContent = String(new Date().getFullYear());

function $(id: string): HTMLElement {
  const el = document.getElementById(id);
  if (!el) throw new Error(`Élément introuvable : #${id}`);
  return el;
}

/* ============================================================
   MONDES : clic sur une carte -> révélation circulaire depuis
   la carte, comme si on entrait dans une pièce. Retour : bouton
   "Hub", Échap, ou le bouton retour du navigateur.
   ============================================================ */

let openedWorld: HTMLElement | null = null;
let origin = { x: 0, y: 0 };

function edgeRadius(x: number, y: number): number {
  return Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y)) * 1.1;
}

function openWorld(key: string, fromEl: HTMLElement): void {
  const w = document.getElementById("world-" + key);
  if (!w || openedWorld) return;
  const r = fromEl.getBoundingClientRect();
  origin = { x: r.left + r.width / 2, y: r.top + r.height / 2 };

  openedWorld = w;
  w.scrollTop = 0;
  w.classList.add("open");
  w.setAttribute("aria-hidden", "false");
  document.body.classList.add("locked");
  history.pushState({ world: key }, "");

  if (REDUCED) {
    w.classList.add("in");
    return;
  }
  w.style.transition = "none";
  w.style.clipPath = `circle(0px at ${origin.x}px ${origin.y}px)`;
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      w.style.transition = "clip-path .8s cubic-bezier(.33,.75,.25,1)";
      w.style.clipPath = `circle(${edgeRadius(origin.x, origin.y)}px at ${origin.x}px ${origin.y}px)`;
      w.classList.add("in");
    });
  });
  window.setTimeout(() => {
    w.style.clipPath = "";
    w.style.transition = "";
  }, 850);
}

function closeWorld(): void {
  const w = openedWorld;
  if (!w) return;
  openedWorld = null;

  const done = (): void => {
    w.classList.remove("open", "in");
    w.setAttribute("aria-hidden", "true");
    w.style.clipPath = "";
    w.style.transition = "";
    document.body.classList.remove("locked");
  };

  if (REDUCED) {
    done();
    return;
  }
  w.style.transition = "none";
  w.style.clipPath = `circle(${edgeRadius(origin.x, origin.y)}px at ${origin.x}px ${origin.y}px)`;
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      w.style.transition = "clip-path .55s cubic-bezier(.55,.06,.55,.95)";
      w.style.clipPath = `circle(0px at ${origin.x}px ${origin.y}px)`;
    });
  });
  window.setTimeout(done, 600);
}

document.querySelectorAll<HTMLElement>("[data-world]").forEach((el) => {
  el.addEventListener("click", () => {
    const key = el.dataset.world;
    if (key) openWorld(key, el);
  });
});
document.querySelectorAll<HTMLElement>("[data-close]").forEach((el) => {
  el.addEventListener("click", () => history.back());
});
window.addEventListener("popstate", () => {
  if (openedWorld) closeWorld();
});

/* ============================================================
   PORTFOLIO : grille de projets générée depuis data.ts
   ============================================================ */

const grid = document.getElementById("projGrid");
if (grid) {
  grid.innerHTML = PROJECTS.map(
    (p) =>
      `<a class="w-proj" href="${p.href}" target="_blank" rel="noopener">` +
      `<span class="w-proj-top"><b>${p.name}</b>${p.star ? `<span class="star">${p.star}</span>` : ""}</span>` +
      `<p>${p.desc}</p>` +
      `<span class="w-tags">${p.tags.map((t) => `<span>${t}</span>`).join("")}</span>` +
      `</a>`,
  ).join("");
}

/* ============================================================
   SHEET : fiches des cartes "À venir"
   ============================================================ */

const sheet = $("sheet");
const scrim = $("scrim");
const sheetClose = $("sheetClose") as HTMLButtonElement;
let lastFocus: HTMLElement | null = null;

function openSheet(key: string): void {
  const d: SoonVenture | undefined = SOON[key];
  if (!d) return;
  lastFocus = document.activeElement as HTMLElement | null;

  const hero = $("shHero");
  hero.className = "sheet-hero " + d.cls;
  $("shGhost").textContent = d.letter;
  $("shLabel").textContent = d.label;
  $("shHeroName").textContent = d.name;

  const logo = $("shLogo");
  logo.className = "sheet-logo " + d.cls;
  logo.textContent = d.letter;

  $("shName").textContent = d.name;
  $("shTags").innerHTML = d.tags.map((t) => `<span class="chip">${t}</span>`).join("");
  $("shDesc").textContent = d.desc;
  $("shActions").innerHTML = `<div class="sheet-note">${d.note}</div>`;

  scrim.classList.add("open");
  sheet.classList.add("open");
  document.body.classList.add("locked");
  sheet.scrollTop = 0;
  sheetClose.focus();
}

function closeSheet(): void {
  scrim.classList.remove("open");
  sheet.classList.remove("open");
  if (!openedWorld) document.body.classList.remove("locked");
  if (lastFocus) lastFocus.focus();
}

document.querySelectorAll<HTMLElement>("[data-key]").forEach((el) => {
  el.addEventListener("click", () => {
    const key = el.dataset.key;
    if (key) openSheet(key);
  });
});
sheetClose.addEventListener("click", closeSheet);
scrim.addEventListener("click", closeSheet);
document.addEventListener("keydown", (e) => {
  if (e.key !== "Escape") return;
  if (sheet.classList.contains("open")) closeSheet();
  else if (openedWorld) history.back();
});

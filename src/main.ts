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
  document.getElementById("projPanel")?.classList.remove("open");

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
   PORTFOLIO : la pièce. Des étagères, un bloc = un projet.
   ============================================================ */

const HUES = ["#4da3ff", "#2ee6d6", "#8ab8ff", "#49e3a6", "#5fd4ff", "#b48bff", "#ffd166", "#ff8fa3"];
const SHELF_TOPS = ["30%", "58%", "86%"];
const PER_SHELF = 3;

const shelvesEl = document.getElementById("roomShelves");
if (shelvesEl) {
  let html = "";
  for (let s = 0; s * PER_SHELF < PROJECTS.length; s++) {
    const items = PROJECTS.slice(s * PER_SHELF, (s + 1) * PER_SHELF);
    html +=
      `<div class="shelf" style="top:${SHELF_TOPS[s] ?? "76%"}">` +
      `<span class="plank" aria-hidden="true"></span>` +
      items
        .map((p, i) => {
          const idx = s * PER_SHELF + i;
          return (
            `<button class="block" data-proj="${idx}" style="--h:${HUES[idx % HUES.length]}">` +
            `<b>${p.name}</b>` +
            `<small><span>${p.tags[0] ?? ""}</span>${p.star ? `<span class="bstar">${p.star}</span>` : ""}</small>` +
            `</button>`
          );
        })
        .join("") +
      `</div>`;
  }
  shelvesEl.innerHTML = html;
}

const panel = document.getElementById("projPanel");

function openProj(idx: number): void {
  const p = PROJECTS[idx];
  if (!p || !panel) return;
  $("ppName").textContent = p.name;
  $("ppStar").textContent = p.star ?? "";
  $("ppDesc").textContent = p.desc;
  $("ppTags").innerHTML = p.tags.map((t) => `<span>${t}</span>`).join("");
  ($("ppLink") as HTMLAnchorElement).href = p.href;
  panel.classList.add("open");
  panel.setAttribute("aria-hidden", "false");
}
function closeProj(): void {
  if (!panel) return;
  panel.classList.remove("open");
  panel.setAttribute("aria-hidden", "true");
}
document.querySelectorAll<HTMLElement>("[data-proj]").forEach((el) => {
  el.addEventListener("click", () => openProj(Number(el.dataset.proj)));
});
document.getElementById("ppClose")?.addEventListener("click", closeProj);

// parallaxe : chaque pièce suit légèrement la souris
if (!REDUCED && window.matchMedia("(pointer:fine)").matches) {
  const BX = 2, BY = -7; // inclinaison de base des pièces
  document.querySelectorAll<HTMLElement>(".world").forEach((w) => {
    const r = w.querySelector<HTMLElement>(".room");
    if (!r) return;
    w.addEventListener("mousemove", (e) => {
      const ry = BY + (e.clientX / innerWidth - 0.5) * 9;
      const rx = BX - (e.clientY / innerHeight - 0.5) * 6;
      r.style.transform = `rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
    });
  });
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
  if (panel && panel.classList.contains("open")) closeProj();
  else if (sheet.classList.contains("open")) closeSheet();
  else if (openedWorld) history.back();
});

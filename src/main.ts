import "./styles.css";
import { VENTURES, ICON, ICBG, type Venture } from "./data";

// Année dans le footer
const yearEl = document.getElementById("y");
if (yearEl) yearEl.textContent = String(new Date().getFullYear());

const sheet = document.getElementById("sheet") as HTMLElement;
const scrim = document.getElementById("scrim") as HTMLElement;
const sheetClose = document.getElementById("sheetClose") as HTMLButtonElement;
let lastFocus: HTMLElement | null = null;

const CHEVRON =
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6l6 6-6 6"/></svg>';

function $(id: string): HTMLElement {
  const el = document.getElementById(id);
  if (!el) throw new Error(`Élément introuvable : #${id}`);
  return el;
}

function renderActions(d: Venture): string {
  if (d.actions && d.actions.length) {
    return d.actions
      .map(
        (a) =>
          `<a class="row" href="${a.href}" target="_blank" rel="noopener">` +
          `<span class="ic" style="background:${ICBG[a.k]}">${ICON[a.k]}</span>` +
          `<span class="meta"><div class="t">${a.t}</div><div class="s">${a.s}</div></span>` +
          `<span class="chev">${CHEVRON}</span></a>`,
      )
      .join("");
  }
  return `<div class="sheet-note">${d.note ?? ""}</div>`;
}

function openSheet(key: string): void {
  const d = VENTURES[key];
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

  const url = $("shUrl") as HTMLAnchorElement;
  if (d.url && d.href) {
    url.style.display = "inline-flex";
    url.href = d.href;
    url.innerHTML = d.url + " " + ICON.ext;
  } else {
    url.style.display = "none";
  }

  $("shTags").innerHTML = d.tags.map((t) => `<span class="chip">${t}</span>`).join("");
  $("shDesc").textContent = d.desc;
  $("shActions").innerHTML = renderActions(d);

  scrim.classList.add("open");
  sheet.classList.add("open");
  document.body.classList.add("locked");
  sheet.scrollTop = 0;
  sheetClose.focus();
}

function closeSheet(): void {
  scrim.classList.remove("open");
  sheet.classList.remove("open");
  document.body.classList.remove("locked");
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
  if (e.key === "Escape" && sheet.classList.contains("open")) closeSheet();
});

// Page behaviour: header state, mobile menu, format tabs, route nodes, sticky contact dock.
// Everything here is progressive: the page is complete without it.

const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const hasIO = "IntersectionObserver" in window;

/* Header: blue over the hero, paper after it. */
const header = document.querySelector<HTMLElement>("[data-header]");
const hero = document.getElementById("hero");
const contacts = document.getElementById("contacts");
const dock = document.querySelector<HTMLElement>("[data-dock]");

let heroVisible = true;
let contactsVisible = false;
const syncChrome = () => {
  header?.classList.toggle("is-paper", !heroVisible && !contactsVisible);
  dock?.classList.toggle("is-on", !heroVisible && !contactsVisible);
};

if (hasIO && hero) {
  new IntersectionObserver(([e]) => {
    heroVisible = e.isIntersecting;
    syncChrome();
  }, { rootMargin: "-64px 0px 0px 0px", threshold: 0 }).observe(hero);
}
if (hasIO && contacts) {
  new IntersectionObserver(([e]) => {
    contactsVisible = e.isIntersecting;
    syncChrome();
  }, { rootMargin: "0px 0px -30% 0px", threshold: 0 }).observe(contacts);
}
if (!hasIO) dock?.classList.add("is-on");

/* Mobile menu: full screen dialog, closes on link, close button and Esc; focus returns to the button. */
const menu = document.querySelector<HTMLElement>("[data-menu]");
const openBtn = document.querySelector<HTMLButtonElement>("[data-menu-open]");
const closeBtn = document.querySelector<HTMLButtonElement>("[data-menu-close]");

const focusables = () =>
  Array.from(menu?.querySelectorAll<HTMLElement>("a[href], button, [tabindex='0']") ?? []);

function openMenu() {
  if (!menu || !openBtn) return;
  menu.hidden = false;
  openBtn.setAttribute("aria-expanded", "true");
  document.documentElement.classList.add("menu-open");
  requestAnimationFrame(() => menu.classList.add("is-open"));
  closeBtn?.focus();
}
function closeMenu(restoreFocus = true) {
  if (!menu || !openBtn || menu.hidden) return;
  menu.classList.remove("is-open");
  menu.hidden = true;
  openBtn.setAttribute("aria-expanded", "false");
  document.documentElement.classList.remove("menu-open");
  if (restoreFocus) openBtn.focus();
}
openBtn?.addEventListener("click", openMenu);
closeBtn?.addEventListener("click", () => closeMenu());
menu?.querySelectorAll("[data-menu-link]").forEach((a) => a.addEventListener("click", () => closeMenu(false)));
document.addEventListener("keydown", (e) => {
  if (!menu || menu.hidden) return;
  if (e.key === "Escape") { closeMenu(); return; }
  if (e.key === "Tab") {
    const f = focusables();
    if (!f.length) return;
    const first = f[0];
    const last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }
});
window.matchMedia("(min-width: 1200px)").addEventListener("change", (m) => { if (m.matches) closeMenu(false); });

/* Formats: tabs on phones (effect 3). Columns on wider screens, CSS decides. */
const tablist = document.querySelector<HTMLElement>("[data-tabs]");
if (tablist) {
  const tabs = Array.from(tablist.querySelectorAll<HTMLButtonElement>("[role='tab']"));
  const panels = tabs.map((t) => document.getElementById(t.getAttribute("aria-controls") ?? ""));
  tablist.hidden = false;
  document.querySelector("[data-tracks]")?.classList.add("has-tabs");

  const select = (i: number, focus = false) => {
    tabs.forEach((t, j) => {
      const on = i === j;
      t.setAttribute("aria-selected", String(on));
      t.tabIndex = on ? 0 : -1;
      const p = panels[j];
      if (p) {
        p.setAttribute("role", "tabpanel");
        p.setAttribute("aria-labelledby", t.id);
        p.classList.toggle("is-active", on);
      }
    });
    tablist.style.setProperty("--tab-index", String(i));
    if (focus) tabs[i].focus();
  };
  tabs.forEach((t, i) => {
    t.addEventListener("click", () => select(i));
    t.addEventListener("keydown", (e) => {
      if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
        e.preventDefault();
        const next = (i + (e.key === "ArrowRight" ? 1 : -1) + tabs.length) % tabs.length;
        select(next, true);
      }
      if (e.key === "Home") { e.preventDefault(); select(0, true); }
      if (e.key === "End") { e.preventDefault(); select(tabs.length - 1, true); }
    });
  });
  select(0);
}

/* Route nodes fill as their section reaches a third of the screen (effect 2). */
const nodes = document.querySelectorAll<HTMLElement>("[data-node]");
if (reduce || !hasIO) {
  nodes.forEach((n) => n.classList.add("is-on"));
} else {
  document.documentElement.classList.add("nodes-armed");
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (e.isIntersecting) {
        e.target.classList.add("is-on");
        io.unobserve(e.target);
      }
    }
  }, { rootMargin: "0px 0px -33% 0px", threshold: 0 });
  nodes.forEach((n) => io.observe(n));
}

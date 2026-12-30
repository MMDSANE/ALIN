import { file } from "../utils/routes";
const menu = document.querySelector<HTMLElement>("#menu")!;
const toggle = document.querySelector<HTMLAnchorElement>(".menuLink")!;
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
const panels = menu.querySelectorAll<HTMLElement>("[data-panel]");
function preview(section: string) {
  panels.forEach((panel) =>
    panel.classList.toggle("selected", panel.dataset.panel === section),
  );
}
for (const a of menu.querySelectorAll<HTMLElement>("[data-section]")) {
  a.onpointerenter = a.onfocus = () => preview(a.dataset.section!);
}
function show(open: boolean) {
  menu.classList.toggle("open", open);
  toggle.setAttribute("aria-expanded", String(open));
  document
    .querySelectorAll<HTMLElement>("header,main,footer,.skip")
    .forEach((el) => (el.inert = open));
  if (open) {
    let current = "#index";
    for (const s of document.querySelectorAll("section[id],footer"))
      if (
        s.getClientRects().length &&
        s.getBoundingClientRect().top < innerHeight / 2
      )
        current = "#" + s.id;
    menu
      .querySelectorAll("a")
      .forEach((a) =>
        a.hash === current
          ? a.setAttribute("aria-current", "location")
          : a.removeAttribute("aria-current"),
      );
    preview(
      menu.querySelector<HTMLElement>("[aria-current]")?.dataset.section || "0",
    );
    menu.querySelector("a")!.focus();
  } else toggle.focus({ preventScroll: true });
}
toggle.onclick = (e) => {
  e.preventDefault();
  show(true);
};
menu.onclick = (e) => {
  if ((e.target as Element).closest("a")) {
    if ((e.target as Element).closest(".close")) e.preventDefault();
    show(false);
  }
};
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && menu.classList.contains("open")) show(false);
});
const covers = Array.from(
  document.querySelectorAll<HTMLAnchorElement>("[data-cover]"),
);
let index = 0;
const entrance = document.querySelector<HTMLElement>(".hero");
const trace = document.querySelector<HTMLButtonElement>(".drawToggle");
const drawing = document.querySelector<SVGElement>(".tracing");
function toggleTrace(on: boolean) {
  entrance?.classList.toggle("traced", on);
  trace?.setAttribute("aria-pressed", String(on));
  if (trace) trace.querySelector("span")!.textContent = on ? "Photo" : "Trace";
}
if (trace && drawing) {
  trace.onclick = () => toggleTrace(!entrance?.classList.contains("traced"));
  const align = () => {
    const narrow =
      matchMedia("(max-aspect-ratio:3/4)").matches &&
      document.querySelector(".scene source");
    const width = narrow ? 472 : 1250;
    const box = entrance!.getBoundingClientRect();
    const visibleWidth = Math.min(width, (626 * box.width) / box.height);
    const offset = innerWidth <= 760 ? 0.44 : 0.5;
    drawing.setAttribute(
      "viewBox",
      [
        (narrow ? 310 : 0) + (width - visibleWidth) * offset,
        0,
        visibleWidth,
        626,
      ].join(" "),
    );
  };
  align();
  addEventListener("resize", align);
  addEventListener("slidechange", align);
}
if (matchMedia("(any-pointer:fine)").matches)
  import("../animations/pointer").then((m) => m.pointer());

document.querySelectorAll<HTMLButtonElement>("[data-slide]").forEach(
  (btn) =>
    (btn.onclick = () => {
      covers[index].hidden = true;
      index =
        (index + Number(btn.dataset.slide) + covers.length) % covers.length;
      const link = covers[index];
      link.hidden = false;
      const pic = document.querySelector<HTMLImageElement>(".scene img")!;
      const source = document.querySelector<HTMLSourceElement>(".scene source");
      if (source)
        source.media = index === 0 ? "(max-aspect-ratio:3/4)" : "not all";
      pic.removeAttribute("srcset");
      pic.src = file(link.dataset.cover!);
      pic.alt = link.dataset.alt!;
      toggleTrace(false);
      entrance?.classList.toggle("alternate", index !== 0);
      dispatchEvent(new Event("slidechange"));
      document.querySelector("#current")!.textContent = String(
        index + 1,
      ).padStart(2, "0");
      document.querySelector<HTMLElement>(".track div")!.style.width =
        ((index + 1) * 100) / covers.length + "%";
      if (!reduced)
        pic.animate(
          [{ clipPath: "inset(0 0 0 100%)" }, { clipPath: "inset(0)" }],
          { duration: 480, easing: "ease-out" },
        );
    }),
);

const cut = document.querySelector<HTMLElement>(".cut");
if (!reduced && cut) {
  const hero = document.querySelector<HTMLElement>(".hero")!;
  const controls = document.querySelector<HTMLElement>(".controls")!;
  let object = false;
  const scroll = () => {
    const progress = Math.min(
      1,
      Math.max(0, (scrollY / innerHeight - 0.09) / 0.46),
    );
    const t = progress * progress * (3 - 2 * progress);
    const gap = 1 - t;
    cut.style.clipPath =
      "inset(" +
      gap * 46 +
      "% " +
      gap * 44 +
      "% " +
      gap * 54 +
      "% " +
      gap * 56 +
      "% round " +
      gap * 54 +
      "vw " +
      gap * 54 +
      "vw 0 0)";
    cut.style.setProperty("--focus", String(1 + 0.22 * gap));
    hero.classList.toggle("departing", progress > 0.01 && progress < 0.96);
    if (object !== progress > 0.55) {
      object = !object;
      hero.classList.toggle("object", object);
      controls.inert = object;
      covers.forEach((a, i) => (a.hidden = i !== (object ? 8 : index)));
    }
  };
  addEventListener("scroll", scroll, { passive: true });
  scroll();
}
if (!reduced && matchMedia("(min-width:761px)").matches)
  import("../animations/motion").then((m) => m.start());
const header = document.querySelector("header")!;
new IntersectionObserver(
  ([entry]) => header.classList.toggle("floating", !entry.isIntersecting),
  { rootMargin: "120px 0px" },
).observe(document.querySelector(".sentinel")!);
if (!reduced)
  import("../animations/exhibition").then(({ exhibition }) => exhibition());

const meter = document.querySelector<HTMLElement>(".journey")!;
function measure() {
  const distance = document.documentElement.scrollHeight - innerHeight;
  meter.style.transform =
    "scaleX(" + Math.min(1, Math.max(0, scrollY / Math.max(1, distance))) + ")";
}
addEventListener("scroll", measure, { passive: true });
new ResizeObserver(measure).observe(document.body);
if (entrance) {
  let start: Touch | undefined;
  entrance.addEventListener(
    "touchstart",
    (e) => {
      start =
        e.touches.length === 1 && !entrance.classList.contains("object")
          ? e.touches[0]
          : undefined;
    },
    { passive: true },
  );
  entrance.addEventListener(
    "touchend",
    (e) => {
      if (!start) return;
      const dx = e.changedTouches[0].clientX - start.clientX;
      const dy = e.changedTouches[0].clientY - start.clientY;
      if (Math.abs(dx) > 65 && Math.abs(dx) > Math.abs(dy) * 2)
        entrance
          .querySelector<HTMLButtonElement>(
            '[data-slide="' + (dx < 0 ? 1 : -1) + '"]',
          )
          ?.click();
      start = undefined;
    },
    { passive: true },
  );
}

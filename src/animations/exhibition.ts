import { sculpture } from "./sculpture";
const clamp = (t: number) => Math.max(0, Math.min(1, t));
function ease(t: number) {
  const v = clamp(t);
  return v * v * (3 - 2 * v);
}
type Draw = (progress: number) => void;
export function exhibition() {
  const painters = new Map<HTMLElement, Draw>();
  const active = new Set<HTMLElement>();
  const add = (selector: string, init: (el: HTMLElement) => Draw) => {
    document
      .querySelectorAll<HTMLElement>(selector)
      .forEach((el) => painters.set(el, init(el)));
  };
  add(".shutters", (el) => {
    const fins = el.querySelectorAll<HTMLElement>(".fin");
    return (t) =>
      fins.forEach((fin, i) => {
        const r = ease((t - i * 0.039) / 0.565);
        fin.style.transform =
          "translateZ(" +
          Math.sin(r * Math.PI) * 42 +
          "px) rotateY(" +
          r * 180 +
          "deg)";
        fin.style.setProperty("--shade", String(0.54 * Math.sin(r * Math.PI)));
      });
  });
  add(".sculpture", (el) => {
    const draw = sculpture(el.querySelector("canvas")!);
    const texts = el.querySelectorAll<HTMLElement>(".kineticText");
    const ruler = el.querySelector<HTMLElement>(".ruler")!;
    return (t) => {
      draw?.(t);
      ruler.style.setProperty("--cursor", 100 * t + "%");
      texts.forEach((text, i) => {
        const distance = t * 2 - i;
        text.style.opacity = String(1 - ease((Math.abs(distance) - 0.2) / 0.4));
        text.style.transform = "translateY(" + -distance * 70 + "px)";
      });
    };
  });
  add(".frame", (el) => {
    const n = Number(el.dataset.index);
    const feature = el.classList.contains("feature");
    const work = el.querySelector<HTMLElement>(".work")!;
    const first = el.querySelector<HTMLElement>(".work>div>img")!;
    const next = el.querySelector<HTMLElement>(".second")!;
    const title = el.querySelector<HTMLElement>("h3")!;
    const side = n % 2 ? -1 : 1;
    return (t) => {
      if (
        matchMedia(
          "(max-width:760px),(max-width:1024px) and (orientation:portrait)",
        ).matches
      ) {
        work.style.removeProperty("transform");
        first.style.removeProperty("transform");
        title.style.removeProperty("transform");
        next.removeAttribute("style");
        first.style.removeProperty("filter");
        return;
      }
      const entry = ease(t * 2.9);
      const swap =
        n === 6
          ? 1 - ease((t - 0.08) / 0.74)
          : feature
            ? ease((t - 0.23) / 0.55)
            : ease((t - 0.45) / 0.44);
      if (!feature) {
        work.style.transform =
          "rotateY(" +
          side * 31 * (1 - entry) +
          "deg) translateZ(" +
          -140 * (1 - entry) +
          "px)";
        title.style.transform = "translateY(" + 28 * (1 - entry) + "px)";
      } else {
        title.style.transform = "translateX(" + side * swap * 2 + "vw)";
      }
      first.style.transform =
        "scale(" +
        (n === 6 ? 1.35 - 0.35 * t : 1 + (feature ? 0.32 : 0.17) * t) +
        ")";
      if (n === 0) {
        const r = swap * 79;
        next.style.clipPath =
          "inset(" +
          (100 - 100 * swap) +
          "% " +
          (50 - 50 * swap) +
          "% 0 round " +
          (80 - r) +
          "vw " +
          (80 - r) +
          "vw 0 0)";
      } else if ([1, 6, 8].includes(n)) {
        next.style.clipPath = "circle(" + swap * 76 + "% at 50% 50%)";
      } else if ([2, 4, 9].includes(n)) {
        next.style.clipPath = "inset(0)";
        next.style.opacity = String(swap);
        next.style.transform = "scale(" + (1.15 - 0.15 * swap) + ")";
      } else {
        const x = (1 - swap) * 115;
        next.style.clipPath =
          "polygon(" + x + "% 0, 100% 0,100% 100%," + (x - 15) + "% 100%)";
      }
      if (n === 9)
        first.style.filter = "brightness(" + (0.34 + entry * 0.9) + ")";
      if (n === 1) first.style.filter = "saturate(" + (1 + t * 2) + ")";
    };
  });
  add(
    ".collections section>h2,#research h2,#recognition h2,#about h2,footer h2",
    (el) => (t) => {
      const amount = 1 - ease(t * 1.78);
      el.style.transform =
        "perspective(900px) rotateX(" +
        amount * 55 +
        "deg) translateY(" +
        amount * 55 +
        "px)";
      el.style.letterSpacing = -0.065 + 0.055 * amount + "em";
    },
  );
  add(
    "#recognition>a,article .story>*,article .plates .plate:not(.active),.next,#research .split>*,#about .split>div",
    (el) => (t) => {
      const amount = 1 - ease(t * 2.65);
      const side = el.matches(":nth-child(even)") ? 1 : -1;
      el.style.transform =
        "perspective(1100px) translateY(" +
        amount * 38 +
        "px) rotateY(" +
        side * amount * 19 +
        "deg) translateZ(" +
        -amount * 88 +
        "px)";
      el.style.opacity = String(1 - 0.72 * amount);
    },
  );
  let raf = 0;
  const render = () => {
    raf = 0;
    const vh = innerHeight;
    const frames = Array.from(active, (el) => {
      const { top, height } = el.getBoundingClientRect();
      const sticky = el.matches(".feature,.sculpture,.shutters");
      // The glass panels turn while the window is centred in the viewport.
      if (el.classList.contains("shutters")) {
        const inset = (vh - el.firstElementChild!.clientHeight) / 2;
        return { el, t: clamp((inset - top) / (height - vh + inset)) };
      }
      const t = sticky
        ? -top / Math.max(1, height - el.firstElementChild!.clientHeight)
        : (vh - top) / (vh + height);
      return { el, t: clamp(t) };
    });
    for (const { el, t } of frames) painters.get(el)!(t);
  };
  const request = () => {
    if (!raf) raf = requestAnimationFrame(render);
  };
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        const el = entry.target as HTMLElement;
        if (entry.isIntersecting) active.add(el);
        else active.delete(el);
      }
      request();
    },
    { rootMargin: "15% 0px" },
  );
  painters.forEach((_, el) => observer.observe(el));
  addEventListener("scroll", request, { passive: true });
  addEventListener("resize", request);
  addEventListener("hashchange", request);
}

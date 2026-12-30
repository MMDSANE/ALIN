// The portrait and gallery share the same vanishing point during the reveal.
export function entrance() {
  const intro = document.querySelector<HTMLElement>(".prologue")!;
  const portrait = intro.querySelector<HTMLElement>(".portrait")!;
  const photo = portrait.querySelector("img")!;
  const hero = document.querySelector<HTMLElement>(".hero")!;
  const gallery = hero.parentElement!;
  const ribs = Array.from(intro.querySelectorAll<HTMLElement>(".rib"));
  const mobile = matchMedia("(max-aspect-ratio:1/1), (max-width:760px)");
  const clamp = (n: number) => Math.max(0, Math.min(1, n));
  const smooth = (n: number) => {
    const a = clamp(n);
    return a * a * (3 - 2 * a);
  };
  const value = (key: string, n: number) =>
    intro.style.setProperty("--" + key, String(n));
  let heroHeight = 0,
    height = 0,
    width = 0,
    startX = 0,
    startY = 0,
    range = 0,
    last = -1,
    frame = 0;
  function measure() {
    heroHeight = hero.clientHeight;
    height = intro.clientHeight - portrait.offsetHeight;
    width = intro.clientWidth;
    const screen = Math.round(height / 1.16);
    const overflow = Math.max(0, portrait.offsetHeight - screen);
    portrait.style.top = -overflow + "px";
    range = height;
    // Optical centre of the glasses in the original portrait.
    const iw = photo.offsetWidth,
      ih = photo.offsetHeight;
    const scale = Math.max(iw / 2730, ih / 1536);
    const x =
      (iw - 2730 * scale) * (mobile.matches ? 0.51 : 0.49) +
      0.44 * 2730 * scale;
    const y =
      (ih - 1536 * scale) * (mobile.matches ? 0.3 : 0.26) + 0.26 * 1536 * scale;
    photo.style.transformOrigin = x + "px " + y + "px";
    startX = x + photo.offsetLeft;
    startY = y + photo.offsetTop - overflow;
    intro.style.setProperty("--screen", screen + "px");
    last = -1;
    render();
  }
  function render() {
    frame = 0;
    const remaining = gallery.getBoundingClientRect().top;
    const t = remaining < 1 ? 1 : clamp(1 - remaining / range);
    if (t === last) return;
    last = t;
    const drift = smooth(t / 0.65);
    const x = startX + (0.5 * width - startX) * drift;
    const y = startY + (0.5 * (range / 1.16) - startY) * drift;
    const fade = smooth(t / 0.28);
    const open = smooth((t - 0.36) / 0.64);
    const reach = Math.min(width * 0.38, range * 0.24);
    const radius =
      reach * smooth((t - 0.31) / 0.44) +
      (Math.max(width * 0.52, range * 0.58) - reach) * Math.pow(open, 4);
    const top = y - radius * 1.48;
    const bottom = y + radius * 2.35;
    value("veil", smooth((t - 0.05) / 0.45));
    value("leave", fade);
    value("zoom", 1 + 2.7 * Math.min(0.51, t) ** 2);
    value("words", smooth((t - 0.22) / 0.16) * (1 - smooth((t - 0.54) / 0.17)));
    value("depth", smooth((t - 0.12) / 0.74));
    photo.style.translate = x - startX + "px " + (y - startY) + "px";
    const rimOpacity =
      smooth((t - 0.09) / 0.14) * (1 - smooth((t - 0.76) / 0.21));
    ribs.forEach((rib, i) => {
      const distance = clamp((t - 0.08 - i * 0.019) / 0.8);
      const r =
        radius + Math.pow(distance, 2.1) * Math.max(width, height) * 0.58;
      rib.style.transform =
        "translate3d(" +
        (x - r) +
        "px," +
        (y - r * 1.48) +
        "px,0) scale(" +
        r / 100 +
        ")";
      rib.style.opacity = String(rimOpacity * clamp(distance * 10));
    });
    hero.classList.toggle("emerging", t < 1);
    intro.classList.toggle("pastBio", t > 0.3);
    hero.style.translate = t > 0 && t < 1 ? "0 " + -remaining + "px" : "";
    hero.style.clipPath =
      t >= 1
        ? ""
        : radius < 1
          ? "inset(100%)"
          : "inset(" +
            Math.min(y, top) +
            "px " +
            (width - x - radius) +
            "px " +
            (heroHeight - bottom) +
            "px " +
            (x - radius) +
            "px round " +
            radius +
            "px " +
            radius +
            "px 0 0)";
    hero.style.setProperty("--arrival", String(smooth((t - 0.8) / 0.2)));
    if (t >= 1) {
      hero.style.removeProperty("--arrival");
    }
  }
  function request() {
    if (!frame) frame = requestAnimationFrame(render);
  }
  const link = intro.querySelector<HTMLAnchorElement>(".profileCopy a")!;
  link.onclick = (e) => {
    if (!e.detail || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    gallery.scrollIntoView({ behavior: "smooth" });
  };
  intro.classList.add("cinematic");
  new ResizeObserver(measure).observe(portrait);
  addEventListener("resize", measure);
  addEventListener("scroll", request, { passive: true });
  measure();
}

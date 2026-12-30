import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
export function start() {
  gsap.registerPlugin(ScrollTrigger);
  if (matchMedia("(pointer:fine)").matches) {
    const lenis = new Lenis({
      prevent: (node) => node.id === "menu" || node.tagName === "DIALOG",
    });
    const enter = document.querySelector<HTMLAnchorElement>(".profileCopy a");
    if (enter)
      enter.onclick = (e) => {
        if (!e.detail || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey)
          return;
        e.preventDefault();
        lenis.scrollTo("#exhibition", {
          duration: 1.55,
          easing: (t: number) => t * t * (3 - 2 * t),
        });
      };
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add((t) => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
    window.addEventListener("hashchange", () => {
      lenis.resize();
      ScrollTrigger.refresh();
    });
  }
  if (
    document.querySelector(".hero") &&
    !matchMedia("(max-width:1024px) and (orientation:portrait)").matches
  ) {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: "#exhibition",
        start: "top top",
        end: "bottom bottom",
        scrub: true,
        invalidateOnRefresh: true,
      },
    });
    tl.to(
      ".scene",
      { scale: 1.72, transformOrigin: "55% 48%", duration: 1 },
      0,
    ).to(".subtitle", { x: "2vw", duration: 0.6 }, 0.35);
  }
  for (const el of document.querySelectorAll(".study")) {
    const clipPath = el.closest(".roundpong")
      ? "circle(18% at center)"
      : el.closest(".escapewithin")
        ? "inset(0 20% 0 round 50% 50% 0 0)"
        : "inset(12% 0 0)";
    gsap.fromTo(
      el,
      { clipPath },
      {
        clipPath: clipPath.startsWith("circle")
          ? "circle(75% at center)"
          : "inset(0% 0% 0 round 0% 0% 0 0)",
        scrollTrigger: {
          trigger: el,
          start: "top bottom",
          end: "top 55%",
          scrub: true,
        },
      },
    );
  }
  document.fonts.ready.then(() => ScrollTrigger.refresh());
}

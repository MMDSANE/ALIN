export function pointer() {
  const media = matchMedia(
    "(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference) and (forced-colors:none)",
  );
  const cursor = document.createElement("div");
  cursor.id = "pointer";
  cursor.setAttribute("aria-hidden", "true");
  cursor.innerHTML =
    '<div class="reticle"><span></span></div><div class="peek"><img alt=""></div>';
  document.body.append(cursor);
  const label = cursor.querySelector("span")!;
  const thumb = cursor.querySelector("img")!;
  const hero = document.querySelector<HTMLElement>(".hero");
  const scene = hero?.querySelector<HTMLElement>(".scene");
  let x = 0,
    y = 0,
    frame = 0,
    visible = false,
    lastTarget: Element | null = null;
  function hide() {
    visible = false;
    document.documentElement.classList.remove("customPointer");
    hero?.classList.remove("inspect");
    lastTarget = null;
  }
  function draw() {
    frame = 0;
    if (!visible) return;
    const target = document.elementFromPoint(x, y);
    if (
      !target ||
      target.closest("dialog,input,textarea,select,[contenteditable]")
    ) {
      hide();
      return;
    }
    const action = target.closest("a,button,summary");
    const inspect =
      !!scene &&
      !action &&
      target.closest(".hero") &&
      !hero?.matches(".object,.alternate,.traced") &&
      !target.closest(".heroBody>div:first-child,.controls,.heroFoot") &&
      hero!.getBoundingClientRect().top >= 0 &&
      !hero!.classList.contains("departing");
    const mode = inspect
      ? "inspect"
      : action?.matches("[data-preview]")
        ? "peek"
        : action?.matches(".work,.next")
          ? "view"
          : action?.matches(".plate")
            ? "zoom"
            : action
              ? "link"
              : "idle";
    if (lastTarget !== target || cursor.dataset.mode !== mode) {
      cursor.dataset.mode = mode;
      label.textContent =
        mode === "view" ? "View ↗" : mode === "zoom" ? "Zoom +" : "";
      hero?.classList.toggle("inspect", !!inspect);
      if (mode === "peek") thumb.src = action!.getAttribute("data-preview")!;
      lastTarget = target;
    }
    if (inspect && scene) {
      const rect = scene.getBoundingClientRect();
      scene.style.setProperty(
        "--mx",
        (100 * (x - rect.left)) / rect.width + "%",
      );
      scene.style.setProperty(
        "--my",
        (100 * (y - rect.top)) / rect.height + "%",
      );
    }
    if (mode === "peek") {
      cursor.style.setProperty("--dx", x > innerWidth * 0.63 ? "-108%" : "8%");
      cursor.style.setProperty(
        "--dy",
        y > innerHeight * 0.67 ? "-110%" : "10%",
      );
    }
    cursor.style.transform = "translate3d(" + x + "px," + y + "px,0)";
    document.documentElement.classList.add("customPointer");
  }
  function request() {
    if (visible && !frame) frame = requestAnimationFrame(draw);
  }
  addEventListener(
    "pointermove",
    (e) => {
      if (e.pointerType !== "mouse" || !media.matches) {
        hide();
        return;
      }
      visible = true;
      x = e.clientX;
      y = e.clientY;
      request();
    },
    { passive: true },
  );
  addEventListener("scroll", request, { passive: true });
  addEventListener("pointerdown", () => cursor.classList.add("pressed"));
  addEventListener("pointerup", () => {
    cursor.classList.remove("pressed");
    request();
  });
  document.addEventListener("pointerleave", hide);
  addEventListener("blur", hide);
  addEventListener("keydown", hide);
  addEventListener("pagehide", hide);
  media.addEventListener("change", hide);
}

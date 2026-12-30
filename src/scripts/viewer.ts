const plates = [...document.querySelectorAll<HTMLButtonElement>(".plate")];
const steps = [...document.querySelectorAll<HTMLButtonElement>("[data-step]")];
steps.forEach(
  (btn) =>
    (btn.onclick = () => {
      steps.forEach((b) => b.setAttribute("aria-pressed", String(btn === b)));
      plates.forEach((b) => {
        if (steps.some((s) => s.dataset.step === b.dataset.image)) {
          b.hidden = b.dataset.image !== btn.dataset.step;
          b.classList.toggle("active", !b.hidden);
        }
      });
    }),
);
steps[0]?.click();
const light = document.querySelector<HTMLInputElement>(".study input");
if (light)
  light.oninput = () => {
    const img = plates[0].querySelector("img")!;
    const t = Number(light.value) / 100;
    plates[0].style.setProperty("--beam", String(Math.max(0, (t - 0.5) * 1.5)));
    img.style.filter = document.querySelector(".spectral-pulse")
      ? "sepia(" +
        Math.abs(t - 0.5) +
        ") hue-rotate(" +
        (t - 0.5) * 190 +
        "deg) saturate(" +
        (1 + t) +
        ")"
      : "brightness(" + (0.42 + t * 1.16) + ")";
  };
const dialog = document.querySelector("dialog")!;
const stage = dialog.querySelector<HTMLElement>(".stage")!;
const img = stage.querySelector("img")!;
let current = 0,
  x = 0,
  y = 0,
  z = 1;
const apply = () =>
  (img.style.transform = "translate(" + x + "px," + y + "px) scale(" + z + ")");
function zoom(n: number) {
  z = Math.max(1, Math.min(10, n));
  if (z === 1) x = y = 0;
  apply();
}
function view(i: number) {
  current = (i + plates.length) % plates.length;
  const source = plates[current].querySelector("img")!;
  img.src = source.src;
  img.alt = source.alt;
  dialog.querySelector("small")!.textContent =
    current + 1 + " / " + plates.length + " — " + img.alt;
  zoom(1);
}
plates.forEach(
  (b, i) =>
    (b.onclick = () => {
      dialog.showModal();
      view(i);
    }),
);
const actions = [
  () => view(current - 1),
  () => zoom(z / 1.35),
  () => zoom(1),
  () => zoom(z * 1.35),
  () =>
    document.fullscreenElement
      ? document.exitFullscreen()
      : document.documentElement.requestFullscreen(),
  () => view(current + 1),
  () => dialog.close(),
];
dialog.querySelectorAll("button").forEach((b, i) => {
  b.onclick = actions[i];
  if (i === 4 && !document.fullscreenEnabled) b.hidden = true;
});
dialog.onclose = () => {
  if (document.fullscreenElement) document.exitFullscreen();
};
dialog.onkeydown = (e) => {
  const keys = ["ArrowLeft", "-", "0", "+", "f", "ArrowRight", "Escape"];
  if (e.shiftKey && e.key.startsWith("Arrow")) {
    x += e.key === "ArrowRight" ? 35 : e.key === "ArrowLeft" ? -35 : 0;
    y += e.key === "ArrowDown" ? 35 : e.key === "ArrowUp" ? -35 : 0;
    apply();
    e.preventDefault();
    return;
  }
  const action = actions[keys.indexOf(e.key)];
  if (action) {
    e.preventDefault();
    action();
  }
};
stage.onwheel = (e) => {
  e.preventDefault();
  zoom(z * Math.exp(-e.deltaY * 0.002));
};
const pointers = new Map<number, PointerEvent>();
function distance() {
  const [a, b] = pointers.values();
  return b ? Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY) : 0;
}
stage.onpointerdown = (e) => {
  stage.setPointerCapture(e.pointerId);
  pointers.set(e.pointerId, e);
};
stage.onpointermove = (e) => {
  const prev = pointers.get(e.pointerId);
  if (!prev) return;
  const d = distance();
  pointers.set(e.pointerId, e);
  if (d) zoom((z * distance()) / d);
  else {
    x += e.clientX - prev.clientX;
    y += e.clientY - prev.clientY;
    apply();
  }
};
stage.onlostpointercapture = (e) => {
  pointers.delete(e.pointerId);
};

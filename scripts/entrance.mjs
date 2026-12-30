import { chromium, webkit } from "playwright";
import assert from "node:assert/strict";
for (const [type, width, height] of [
  [chromium, 1440, 900],
  [webkit, 390, 844],
]) {
  const b = await type.launch(type === chromium ? { channel: "chrome" } : {});
  try {
    const p = await b.newPage({
      viewport: { width, height },
      hasTouch: width < 600,
    });
    p.on("pageerror", console.error);
    await p.goto(process.env.QA_URL || "http://localhost:4398/");
    await p.waitForTimeout(1000);
    for (const t of [0, 0.24, 0.46, 0.64, 0.84, 1, 0]) {
      await p.evaluate((t) => {
        const target = document.querySelector("#exhibition");
        scrollTo(0, target.offsetTop - innerHeight * 1.16 * (1 - t));
      }, t);
      await p.waitForTimeout(350);
      await p.screenshot({ path: "/tmp/enter-" + width + "-" + t + ".jpg" });
    }
    await p.locator(".profileCopy a").click({ timeout: 4000 });
    await p.waitForTimeout(2100);
    console.log(
      width,
      await p
        .locator("#exhibition")
        .evaluate((el) => el.getBoundingClientRect().top),
    );
    assert(
      await p
        .locator(".hero")
        .evaluate((el) => !el.classList.contains("emerging")),
    );
    await p.emulateMedia({ reducedMotion: "reduce" });
    await p.reload();
    assert(!(await p.locator(".passage").isVisible()));
  } finally {
    await b.close();
  }
}

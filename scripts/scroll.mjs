import { chromium, webkit } from "playwright";
for (const [type, width, height] of [
  [chromium, 1280, 800],
  [webkit, 390, 844],
]) {
  const browser = await type.launch(
    type === chromium ? { channel: "chrome" } : {},
  );
  try {
    const p = await browser.newPage({ viewport: { width, height } });
    p.on("pageerror", (e) => console.error(e.message));
    await p.goto("http://localhost:4321/");
    await p.waitForTimeout(900);
    for (const [id, t] of [
      ["w0", 0.5],
      ["w2", 0.3],
      ["sculpture", 0],
      ["sculpture", 0.5],
      ["sculpture", 0.95],
      ["w6", 0.4],
      ["w10", 0.7],
      ["w8", 0.45],
      ["shutters", 0.5],
      ["shutters", 1],
    ]) {
      await p.locator("." + id).evaluate((el, t) => {
        const rect = el.getBoundingClientRect();
        scrollTo(0, scrollY + rect.top + (rect.height - innerHeight) * t);
      }, t);
      await p.waitForTimeout(510);
      console.log(
        width,
        id,
        t,
        await p.evaluate(() => [
          document.body.scrollWidth,
          scrollY,
          document.querySelector("canvas").width,
        ]),
      );
      await p.screenshot({ path: "/tmp/test-" + width + id + t + ".jpg" });
    }
  } finally {
    await browser.close();
  }
}

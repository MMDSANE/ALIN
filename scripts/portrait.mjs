import { chromium, webkit } from "playwright";
import assert from "node:assert/strict";
for (const [type, width, height] of [
  [chromium, 1440, 900],
  [webkit, 390, 844],
  [chromium, 360, 740],
  [chromium, 1024, 768],
]) {
  const b = await type.launch(type === chromium ? { channel: "chrome" } : {});
  try {
    const p = await b.newPage({
      viewport: { width, height },
      hasTouch: width < 600,
    });
    p.setDefaultTimeout(5000);
    p.on("pageerror", console.error);
    await p.goto(process.env.QA_URL || "http://localhost:4321/");
    const shot = async (n) => {
      await p.waitForTimeout(600);
      await p.screenshot({ path: "/tmp/portrait-" + width + n + ".jpg" });
    };
    await p.waitForTimeout(450);
    assert(
      await p.locator(".portrait img").evaluate((i) => i.naturalWidth === 2730),
    );
    await shot("intro");
    await p.locator(".profileCopy a").click();
    await p.locator(".hero:not(.emerging)").waitFor();
    await shot("show");
    await p.locator(".drawToggle").click();
    await shot("trace");
    if (width < 600) {
      for (let i = 0; i < 11; i++) {
        assert(
          await p
            .locator(".scene img")
            .evaluate((i) => getComputedStyle(i).objectFit === "contain"),
        );
        await p.locator('[data-slide="1"]').click();
      }
      await p.locator(".w0").scrollIntoViewIfNeeded();
      await shot("gallery");
      for (const f of await p.locator(".frame .work>div>img").all()) {
        await f.scrollIntoViewIfNeeded();
        await f.evaluate((i) => i.decode());
        assert(
          await f.evaluate(
            (i) =>
              Math.abs(
                i.clientWidth / i.clientHeight -
                  i.naturalWidth / i.naturalHeight,
              ) < 0.02,
          ),
        );
      }
    }
    assert(await p.evaluate(() => document.body.scrollWidth <= innerWidth));
    console.log("passed", width);
  } finally {
    await b.close();
  }
}

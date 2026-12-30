import { chromium, webkit } from "playwright";
import assert from "node:assert/strict";
for (const [type, width, height] of [
  [chromium, 1366, 850],
  [webkit, 390, 844],
]) {
  const b = await type.launch(type === chromium ? { channel: "chrome" } : {});
  try {
    const p = await b.newPage({
      viewport: { width, height },
      hasTouch: width < 600,
    });
    p.setDefaultTimeout(4500);
    p.on("pageerror", console.error);
    await p.goto(process.env.QA_URL || "http://localhost:4321/");
    await p.locator(".profileCopy a").click();
    await p.locator(".hero:not(.emerging)").waitFor();
    await p.waitForTimeout(1000);
    const shot = async (n) => {
      await p.waitForTimeout(820);
      await p.screenshot({ path: "/tmp/alin-" + width + n + ".jpg" });
    };
    await p.mouse.move(770, 230);
    await shot("inspect");
    if (width > 600)
      assert.equal(
        await p.locator("#pointer").getAttribute("data-mode"),
        "inspect",
      );
    await p.locator(".drawToggle").click();
    await shot("trace");
    await p.locator('[data-slide="1"]').click();
    assert(!(await p.locator(".drawToggle").isVisible()));
    await p.locator('[data-slide="-1"]').click();
    await p.locator(".menuLink").click();
    await p.locator('#menu [data-section="1"]').hover();
    await shot("menu");
    await p.keyboard.press("Escape");
    await p.evaluate(() =>
      scrollTo(
        0,
        document.querySelector("#exhibition").offsetTop + innerHeight * 0.32,
      ),
    );
    await shot("arch");
    await p.evaluate(() => scrollTo(0, 0));
    await p.waitForTimeout(500);
    await p.locator(".archiveLink").click();
    await p.locator(".rows a").nth(1).hover();
    await shot("archive");
    await p.locator(".rows a").nth(1).click();
    await p.waitForURL("**/projects/spectral-pulse/");
    await p.waitForTimeout(850);
    await p.locator(".study button").hover();
    await shot("zoom");
    await p.locator(".study button").click();
    await p.keyboard.press("Escape");
    assert(!(await p.locator("dialog").isVisible()));
    console.log("passed", width);
  } finally {
    await b.close();
  }
}

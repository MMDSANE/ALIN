import { chromium, webkit } from "playwright";
const base = process.env.QA_URL || "http://localhost:4321/";
const failures = [];
for (const [browser, width, height] of [
  [chromium, 1440, 900],
  [webkit, 390, 844],
]) {
  const b = await browser.launch(
    browser === chromium ? { channel: "chrome" } : {},
  );
  try {
    const p = await b.newPage({
      viewport: { width, height },
      hasTouch: width < 600,
    });
    p.setDefaultTimeout(4000);
    p.on("pageerror", (e) => failures.push(e.message));
    p.on("response", (r) => {
      if (r.status() >= 400) failures.push(r.url());
    });
    await p.goto(base);
    await p.waitForTimeout(1400);
    await p.screenshot({ path: "/tmp/home" + width + ".jpg" });
    await p.locator(".profileCopy a").click();
    await p.locator(".hero:not(.emerging)").waitFor();
    await p.locator('[data-slide="1"]').click();
    await p.locator('[data-slide="-1"]').click();
    await p.locator(".menuLink").click();
    await p.keyboard.press("Escape");
    await p.evaluate(() =>
      scrollTo(
        0,
        document.querySelector("#exhibition").offsetTop + innerHeight * 0.57,
      ),
    );
    await p.waitForTimeout(300);
    await p.screenshot({ path: "/tmp/object" + width + ".jpg" });
    await p.evaluate(() => scrollTo(0, 0));
    await p.waitForTimeout(400);
    await p.locator(".archiveLink").click();
    await p.waitForTimeout(450);
    await p.screenshot({ path: "/tmp/archive" + width + ".jpg" });
    const links = await p
      .locator(".rows a")
      .evaluateAll((as) => as.map((a) => a.href));
    if (links.length !== 11) failures.push("archive");
    await p.locator(".switch a").first().click();
    for (const name of [
      "architecture",
      "objects",
      "research",
      "recognition",
      "about",
      "contact",
      "index",
    ]) {
      await p.waitForTimeout(450);
      if (name === "objects")
        await p.screenshot({ path: "/tmp/collection" + width + ".jpg" });
      await p.locator(".menuLink").click();
      await p.locator('#menu a[href$="#' + name + '"]').click();
      await p.waitForTimeout(250);
      if (!p.url().endsWith("#" + name)) failures.push("navigation " + name);
    }
    await p.emulateMedia({ reducedMotion: "reduce" });
    for (const url of [base, ...links]) {
      await p.goto(url);
      const errors = await p.evaluate(async () => {
        const imgs = [...document.querySelectorAll("img[src]")];
        await Promise.all(
          imgs.map((i) => {
            i.loading = "eager";
            return i.decode().catch(() => null);
          }),
        );
        return [
          document.body.scrollWidth > innerWidth ? "overflow" : "",
          ...imgs.filter((i) => !i.naturalWidth).map((i) => i.src),
          ...[...document.links]
            .filter(
              (a) =>
                a.pathname === location.pathname &&
                a.hash &&
                !document.getElementById(a.hash.slice(1)),
            )
            .map((a) => a.href),
        ].filter(Boolean);
      });
      if (errors.length) failures.push([url, errors]);
      if (url === base) continue;
      await p
        .locator(".steps button")
        .last()
        .evaluateAll((a) => a[0]?.click());
      await p
        .locator("input")
        .evaluateAll((a) => a[0]?.dispatchEvent(new Event("input")));
      if (url.includes("spectral"))
        await p.screenshot({ path: "/tmp/study" + width + ".jpg" });
      await p.locator(".study button").click();
      await p.keyboard.press("+");
      await p.keyboard.press("ArrowRight");
      await p.keyboard.press("Escape");
      if (await p.locator("dialog").isVisible()) failures.push("dialog " + url);
    }
    console.log(width, links.length, failures);
  } finally {
    await b.close();
  }
}
if (failures.length) process.exitCode = 1;

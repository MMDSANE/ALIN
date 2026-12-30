import sharp from "sharp";
import { writeFileSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
const dir = mkdtempSync(tmpdir() + "/arch-");
execFileSync("pdfimages", ["-j", "Arch+Obj.pdf", dir + "/p"]);
// Page coordinates in 262 × 370 proof space
const crops = {
  3: [
    [13, 199, 249, 331],
    [13, 199, 249, 317],
  ],
  4: [
    [14, 197, 130, 262],
    [131, 197, 247, 262],
    [14, 266, 129, 330],
    [132, 266, 247, 330],
  ],
  5: [[14, 199, 248, 330]],
  6: [
    [13, 205, 74, 265],
    [78, 205, 182, 266],
    [189, 205, 248, 265],
    [12, 270, 119, 331],
    [152, 271, 248, 331],
  ],
  7: [
    [13, 209, 248, 331],
    [170, 62, 249, 224],
  ],
  8: [
    [13, 60, 119, 103],
    [13, 126, 248, 197],
    [111, 202, 248, 250],
    [13, 259, 248, 331],
  ],
  9: [
    [18, 216, 125, 330],
    [136, 216, 244, 330],
    [20, 104, 121, 207],
  ],
  10: [
    [13, 166, 130, 330],
    [145, 59, 228, 111],
    [145, 113, 228, 164],
    [145, 166, 228, 228],
  ],
  11: [
    [13, 208, 248, 331],
    [134, 76, 246, 139],
    [134, 141, 246, 199],
  ],
  12: [
    [30, 69, 145, 199],
    [148, 69, 232, 199],
    [33, 201, 116, 259],
    [33, 264, 116, 298],
    [30, 301, 121, 332],
    [145, 201, 232, 263],
    [145, 267, 232, 332],
  ],
  13: [[14, 215, 248, 331]],
  14: [
    [14, 160, 65, 210],
    [75, 160, 125, 210],
    [136, 160, 185, 210],
    [195, 160, 246, 210],
    [14, 220, 248, 282],
    [14, 284, 248, 330],
  ],
  16: [[14, 229, 248, 331]],
  17: [
    [13, 198, 248, 333],
    [13, 218, 101, 323],
    [101, 218, 162, 326],
    [163, 208, 248, 330],
  ],
  18: [[13, 199, 249, 330]],
  19: [
    [13, 99, 249, 313],
    [24, 100, 129, 169],
    [130, 100, 248, 169],
    [24, 170, 129, 241],
    [130, 170, 248, 241],
    [24, 242, 196, 312],
  ],
  20: [[13, 207, 249, 330]],
  21: [
    [14, 163, 121, 270],
    [141, 163, 248, 270],
    [14, 275, 121, 330],
    [141, 275, 248, 330],
  ],
  22: [[14, 199, 248, 330]],
  23: [
    [13, 173, 92, 251],
    [97, 172, 164, 252],
    [170, 173, 248, 251],
    [13, 258, 248, 330],
  ],
  24: [[13, 209, 248, 330]],
  25: [
    [13, 258, 248, 330],
    [17, 166, 244, 253],
    [19, 166, 80, 252],
    [81, 166, 155, 252],
    [155, 166, 244, 252],
  ],
};
const sizes = {};
for (const [page, list] of Object.entries(crops)) {
  const input = sharp(dir + "/p-" + String(page - 1).padStart(3, "0") + ".jpg");
  const m = await input.metadata();
  for (const [i, [x, y, r, b]] of list.entries()) {
    const name = page + "-" + i,
      left = Math.round((x * m.width) / 262),
      top = Math.round((y * m.height) / 370),
      width = Math.round((r * m.width) / 262) - left,
      height = Math.round((b * m.height) / 370) - top;
    const img = input.clone().extract({ left, top, width, height });
    sizes[name] = { width, height };
    for (const w of width > 720 ? [640, width] : [width])
      await img
        .clone()
        .resize(w)
        .webp({ quality: 92 })
        .toFile("public/images/" + name + (w === width ? "" : "-sm") + ".webp");
  }
}
writeFileSync("src/data/sizes.json", JSON.stringify(sizes, null, 2));
await sharp("public/images/3-1.webp")
  .extract({ left: 310, top: 0, width: 472, height: 626 })
  .webp({ quality: 86 })
  .toFile("public/images/entry.webp");

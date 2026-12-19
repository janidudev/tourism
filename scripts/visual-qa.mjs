import { chromium } from "playwright";
import { AxeBuilder } from "@axe-core/playwright";
import sharp from "sharp";
import fs from "node:fs";
import assert from "node:assert/strict";
const base = "http://127.0.0.1:3489";
const refs = fs.readdirSync("public/Seren-Isle-Desktop-UI").sort();
const urls = fs
  .readFileSync("docs/UI_REFERENCE_MAP.md", "utf8")
  .split("\n")
  .filter((s) => /^\|\d\d-/.test(s))
  .map((s) => s.split("|")[3]);
const out = "docs/screenshots";
fs.mkdirSync(out, { recursive: true });
const browser = await chromium.launch({
  channel: "chrome",
  args: ["--disable-gpu"],
});
const context = await browser.newContext({
  viewport: { width: 1440, height: 900 },
  reducedMotion: "reduce",
});
const issues = [],
  links = new Set(),
  scores = [],
  checks = [];
async function visit(i, p) {
  const url = urls[i];
  const response = await p.goto(base + url, { waitUntil: "domcontentloaded" });
  assert.equal(response.status(), i === 46 ? 404 : 200, url);
  await p.locator("h1").first().waitFor({ timeout: 12000 });
  if (i === 41) await p.locator(".reference").waitFor();
  await p.evaluate(() => document.fonts.ready);
  await p.waitForTimeout(180);
}
async function prepare(i, p) {
  const filters = p.locator(".filters select");
  if (i === 47 || i === 52) {
    await filters
      .nth(i === 47 ? 1 : 0)
      .selectOption(i === 47 ? "1–2 days" : "Wildlife");
    await filters.nth(2).selectOption(i === 47 ? "Ella" : "Yala");
    await p.click(".filters button");
    await p.waitForSelector(
      i === 47 ? ".recovery" : ".tourGrid article:only-child",
    );
  }
  if (i === 48 || i === 49) {
    await p.route("**/api/tours", async (r) => {
      if (i === 49) await r.fulfill({ status: 503 });
      else
        await new Promise((resolve) => setTimeout(resolve, 6500))
          .then(() => r.continue())
          .catch(() => {});
    });
    await p.click(".filters button");
    await p.waitForSelector(i === 48 ? ".skeleton" : ".recovery");
  }
  if ([40, 50, 51].includes(i)) {
    await p.fill("[name=name]", "Alex Morgan");
    await p.fill("[name=email]", i === 50 ? "alex@" : "alex@example.com");
    await p.check("[name=privacy]");
    if (i !== 40) {
      if (i === 51)
        await p.route("**/api/enquiries", (r) => r.fulfill({ status: 503 }));
      await p.click("button[type=submit]");
      await p.waitForSelector(i === 50 ? ".invalid" : ".alert");
    }
  }
  if (i === 53) await p.getByRole("button", { name: /Expand all/ }).click();
  if (i === 36) {
    for (const v of ["Culture", "Tea & rail", "Beach time"])
      await p.locator(".choices button").filter({ hasText: v }).click();
    for (const name of ["Kandy", "Nuwara Eliya", "Ella", "Galle"])
      await p.locator(".planFields select").selectOption(name);
  }
  if (i === 41) {
    await p.goto(base + "/contact");
    await p.getByText(/Demo only/).waitFor();
    await p.fill("[name=name]", "Demo Guest");
    await p.fill("[name=email]", "qa@example.com");
    await p.fill("textarea", "Please suggest a short holiday.");
    await p.check("[name=privacy]");
    await p.click("button[type=submit]");
    await p.waitForURL("**/thank-you");
    await p
      .getByRole("dialog", { name: "Demo enquiry saved" })
      .getByRole("button", { name: "Done" })
      .click();
    await p.waitForSelector(".reference");
  }
}
async function capture(i) {
  const p = await context.newPage();
  p.setDefaultTimeout(10000);
  p.on("pageerror", (e) => issues.push([i, e.message.slice(0, 120)]));
  p.on("console", (m) => {
    if (
      m.type() === "error" &&
      !(
        [46, 49, 51].includes(i) && m.text().includes("Failed to load resource")
      )
    )
      issues.push([i, m.text().slice(0, 160)]);
  });
  try {
    if (i !== 41) await visit(i, p);
    await prepare(i, p);
    await p.evaluate(async () => {
      window.scrollTo(0, 0);
      await document.fonts.ready;
      await Promise.all(
        [...document.images].map((img) => {
          img.loading = "eager";
          return img.decode().catch(() => null);
        }),
      );
    });
    const stats = await p.evaluate(() => ({
      bad: [...document.images]
        .filter((img) => !img.naturalWidth)
        .map((img) => img.alt),
      links: [...document.links].map((a) => a.href),
      headings: document.querySelectorAll("h1").length,
    }));
    if (stats.bad.length || stats.headings !== 1)
      issues.push([i, stats.bad, stats.headings]);
    stats.links.forEach((href) => {
      if (!(i === 46 && href.startsWith(base + "/missing#"))) links.add(href);
    });
    const file = refs[i].replace(".png", ".webp");
    let screen;
    for (let n = 0; n < 3; n++) {
      await p.bringToFront();
      screen = await p.screenshot({
        fullPage: true,
        animations: "disabled",
        timeout: 30000,
      });
      const { height: h } = await sharp(screen).metadata();
      const pixel = await sharp(screen)
        .extract({ left: 2, top: h - 10, width: 1, height: 1 })
        .raw()
        .toBuffer();
      if (Math.abs(pixel[1] - 47) < 4) break;
      if (n === 2) throw Error("Incomplete screenshot");
    }
    const saved = await sharp(screen)
      .webp({ quality: 85 })
      .toFile(out + "/" + file);
    const ref = sharp("public/Seren-Isle-Desktop-UI/" + refs[i]);
    const { height } = await ref.metadata();
    const sample = (im) =>
      im
        .resize(90, Math.round(height / 16), { fit: "fill" })
        .removeAlpha()
        .raw()
        .toBuffer();
    const [a, b] = await Promise.all([sample(sharp(screen)), sample(ref)]);
    const diff =
      a.reduce((total, v, j) => total + Math.abs(v - b[j]), 0) / a.length;
    scores[i] = {
      file,
      reference: height,
      actual: saved.height,
      delta: saved.height - height,
      meanRGB: Math.round(diff * 10) / 10,
    };
    if ([0, 1, 2, 7, 11, 33, 34, 38, 40, 45].includes(i)) {
      const { violations } = await new AxeBuilder({ page: p })
        .withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"])
        .analyze();
      checks[i] = violations.map((v) => [
        v.id,
        v.nodes.length,
        v.nodes.slice(0, 2).map((n) => n.target),
      ]);
    }
    for (const width of [1920, 1280, 1024, 768, 430, 390, 320]) {
      await p.setViewportSize({ width, height: 900 });
      const over = await p.evaluate(
        () => document.documentElement.scrollWidth - innerWidth,
      );
      if (over > 1) issues.push([i, "overflow", width, over]);
      if (
        (width === 390 || width === 768) &&
        [0, 1, 2, 7, 11, 33, 34, 38, 40].includes(i)
      ) {
        await p.evaluate(async () => {
          await Promise.all(
            [...document.images].map((img) => img.decode().catch(() => null)),
          );
        });
        await sharp(await p.screenshot({ fullPage: true }))
          .webp({ quality: 80 })
          .toFile(out + "/" + width + "-" + file);
      }
    }
    console.log(i, scores[i].delta, checks[i] || "");
  } catch (e) {
    issues.push([i, String(e).slice(0, 240)]);
    console.log(i, String(e).slice(0, 240));
  } finally {
    await p.close();
  }
}
for (const slug of [
  "services",
  "services/discovery",
  "services/identity",
  "services/website",
]) {
  const p = await context.newPage();
  assert.equal((await p.goto(base + "/" + slug)).status(), 200);
  await p.evaluate(async () => {
    await document.fonts.ready;
    await Promise.all(
      [...document.images].map((img) => {
        img.loading = "eager";
        return img.decode();
      }),
    );
  });
  await sharp(await p.screenshot({ fullPage: true }))
    .webp({ quality: 82 })
    .toFile(out + "/" + slug.replace("/", "-") + ".webp");
  await p.close();
}
const queue =
  process.argv.length > 2
    ? process.argv.slice(2).map(Number)
    : urls.map((_, i) => i);
await Promise.all(
  Array.from({ length: 2 }, async () => {
    while (queue.length) await capture(queue.shift());
  }),
);
for (const link of new Set(
  [...links].filter((h) => h.startsWith(base)).map((h) => h.split("#")[0]),
)) {
  const response = await fetch(link);
  if (!response.ok) issues.push(["link", link, response.status]);
}
console.log({ issues, count: links.size });
fs.writeFileSync(
  "docs/visual-results.json",
  JSON.stringify({ scores, checks, issues, links: links.size }, null, 2),
);
await browser.close();
if (issues.length || checks.some((a) => a?.length)) process.exitCode = 1;

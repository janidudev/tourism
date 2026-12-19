import sharp from "sharp";
import { existsSync, readdirSync, mkdirSync, writeFileSync } from "node:fs";
const inventory = [
  "# Photography inventory",
  "",
  "Each sheet was checked visually. Boundaries use peaks in mean absolute RGB differences near the expected seams. Two pixels are trimmed on each side. The named subject identifies the primary use. All photos are also available to galleries.",
  "",
  "|Source|WebP in public/assets/images|Pixels|Use|KiB|",
  "|---|---|---|---|---|",
];
const sets = [
  [
    "culture/anuradhapura-stupa",
    "destinations/mirissa-palms",
    "destinations/nuwara-eliya-bungalow",
    "wildlife/minneriya-reservoir",
    "culture/polonnaruwa-buddha",
    "destinations/tangalle-coast",
  ],
  [
    "experiences/estate-tea",
    "wildlife/jeep-safari",
    "culture/rice-and-curry",
    "wellness/garden-spa",
    "team/travel-planning",
    "heroes/sunset-outrigger",
  ],
  [
    "heroes/tea-hills",
    "tours/ella-train",
    "tours/south-coast",
    "tours/wild-elephants",
    "tours/ancient-ruins",
    "accommodation/pool-villa",
  ],
  [
    "destinations/sigiriya-rock",
    "destinations/ella-gap",
    "destinations/galle-lighthouse",
    "wildlife/yala-leopard",
    "destinations/kandy-temple",
    "culture/galle-lane",
  ],
];
async function save(source, path, pic, use) {
  const file = "public/assets/images/" + path + ".webp";
  mkdirSync(file.slice(0, file.lastIndexOf("/")), { recursive: true });
  const { width, height, size } = await pic.webp({ quality: 86 }).toFile(file);
  inventory.push(
    [
      source,
      path + ".webp",
      width + " × " + height,
      use,
      Math.ceil(size / 1024),
    ].join("|"),
  );
}
for (const name of readdirSync("public/Images")) {
  const paths = sets[{ 4: 0, 3: 1, 1: 2, 2: 3 }[name.at(-5)]];
  const img = sharp("public/Images/" + name).removeAlpha();
  const {
    data,
    info: { width: w, height: h },
  } = await img.clone().raw().toBuffer({ resolveWithObject: true });
  function seam(row, near) {
    let peak = 0,
      pos;
    for (let v = Math.round(near) - 12; v <= Math.round(near) + 12; v++) {
      let diff = 0;
      for (let u = 0; u < (row ? w : h); u++)
        for (let c = 0; c < 3; c++) {
          const k = (row ? v * w + u : u * w + v) * 3 + c;
          diff += Math.abs(data[k] - data[k - (row ? w : 1) * 3]);
        }
      if (diff > peak) {
        pos = v;
        peak = diff;
      }
    }
    return pos;
  }
  const x = [0, seam(false, w / 2), w],
    y = [0, seam(true, h / 3), seam(true, (2 * h) / 3), h];
  console.log(x, y);
  for (let i = 0; i < 6; i++) {
    const a = i % 2,
      b = i >> 1;
    await save(
      name,
      paths[i],
      img.clone().extract({
        left: x[a] + 2,
        top: y[b] + 2,
        width: x[a + 1] - x[a] - 4,
        height: y[b + 1] - y[b] - 4,
      }),
      paths[i].split("/")[1].replaceAll("-", " "),
    );
  }
}
// Assemble the central scenic strip with clean sky and forest samples from its margins.
// Only photographic pixels are sampled. No UI elements are part of the exported asset.
const src = "00-Homepage.png";
const raw = await sharp("public/Seren-Isle-Desktop-UI/" + src)
  .removeAlpha()
  .raw()
  .toBuffer();
const width = 1440,
  height = 846;
const rgb = Buffer.alloc(width * height * 3);
const blend = (a, b, f) => a + (b - a) * Math.max(0, Math.min(1, f));
for (let y = 0; y < height; y++)
  for (let x = 0; x < width; x++)
    for (let c = 0; c < 3; c++) {
      const sample = (u, v) => raw[(v * width + u) * 3 + c];
      let value = sample(x, y);
      if (y < 336) {
        const sky = blend(sample(15, y), sample(1420, y), x / 1440);
        value = blend(sky, value, (y - 307) / 29);
      }
      if (y >= 606 && y < 777 && x > 298 && x < 1140) {
        const forest = sample(30 + Math.abs(((x + 190) % 450) - 225), y) * 0.85;
        value = blend(
          value,
          forest,
          Math.min(
            (y - 606) / 23,
            (777 - y) / 22,
            (x - 298) / 24,
            (1140 - x) / 21,
          ),
        );
      }
      if (y >= 765 && y < 835 && (x < 245 || x > 1180)) {
        const u = x < 245 ? x + 248 : x - 300;
        value = blend(
          value,
          sample(u, y),
          Math.min(
            (y - 765) / 10,
            (835 - y) / 13,
            Math.abs(x - (x < 245 ? 245 : 1180)) / 15,
          ),
        );
      }
      rgb[(y * width + x) * 3 + c] = Math.round(value);
    }
await save(
  src,
  "heroes/sigiriya-dawn",
  sharp(rgb, { raw: { width, height, channels: 3 } }),
  "Homepage scenery, sky and forest extended from clean samples",
);
// Clean subject-only rectangles measured on the home design, excluding captions and controls.
for (const [name, alt, left, top, width, height] of [
  ["nine-arch", "Train crossing Nine Arch Bridge", 528, 1296, 384, 348],
  [
    "palm-sunset",
    "Palm trees on a south coast beach at sunset",
    17,
    1363,
    229,
    298,
  ],
  ["elephant", "Elephant walking through grass", 252, 1335, 270, 326],
  ["dagoba", "White dagoba framed by stone pillars", 918, 1334, 268, 326],
  ["villa-pool", "Palm trees beside a private pool", 1192, 1362, 229, 299],
  ["sigiriya", "Sigiriya from above", 65, 2409, 314, 403],
  ["ella", "A train crossing a bridge through the forest", 402, 2409, 309, 402],
  ["galle", "Lighthouse on the ramparts", 733, 2409, 309, 402],
  ["yala", "Leopard in the shade", 1064, 2409, 312, 402],
  [
    "minneriya",
    "Elephant family crossing grassland at sunset",
    58,
    3004,
    669,
    480,
  ],
  ["hill-stay", "Hill country terrace and pool", 594, 4399, 755, 385],
  ["palm-bay", "Boulders along the shore", 79, 5185, 405, 217],
  [
    "train-view",
    "Looking towards a viaduct from the train",
    522,
    5185,
    395,
    217,
  ],
  [
    "fort-street",
    "Galle Fort lighthouse at the end of a lane",
    955,
    5185,
    405,
    217,
  ],
]) {
  await save(
    src,
    "home/" + name,
    sharp("public/Seren-Isle-Desktop-UI/" + src).extract({
      left,
      top,
      width,
      height,
    }),
    alt,
  );
}
const original = "public/assets/images/heroes/sigiriya-panorama.webp";
if (existsSync(original)) {
  const { width, height } = await sharp(original).metadata();
  inventory.push(
    "",
    `Additional file preserved in place at \`${original}\` (${width} × ${height}). This separate photograph is outside the export workflow and is unused in the frontend.`,
  );
}
writeFileSync("docs/ASSET_INVENTORY.md", inventory.join("\n") + "\n");

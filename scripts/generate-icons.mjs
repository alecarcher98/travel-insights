/**
 * Generates PNG app icons from public/icons/icon.svg
 * Run: node scripts/generate-icons.mjs
 */
import { readFileSync, writeFileSync, mkdirSync } from "fs";
import { dirname, join } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, "..");
const outDir = join(root, "public", "icons");

async function main() {
  let sharp;
  try {
    sharp = (await import("sharp")).default;
  } catch {
    console.warn("Install sharp to generate PNG icons: pnpm add -D sharp");
    process.exit(0);
  }

  const svg = readFileSync(join(outDir, "icon.svg"));
  mkdirSync(outDir, { recursive: true });

  const sizes = [
    { name: "icon-72.png", size: 72 },
    { name: "icon-192.png", size: 192 },
    { name: "icon-512.png", size: 512 },
    { name: "icon-maskable-512.png", size: 512, padding: 64 },
  ];

  for (const { name, size, padding = 0 } of sizes) {
    const inner = size - padding * 2;
    await sharp(svg)
      .resize(inner, inner)
      .extend({
        top: padding,
        bottom: padding,
        left: padding,
        right: padding,
        background: { r: 13, g: 148, b: 136 },
      })
      .png()
      .toFile(join(outDir, name));
    console.log("Wrote", name);
  }

  await sharp(svg).resize(180, 180).png().toFile(join(root, "public", "apple-touch-icon.png"));
  console.log("Wrote apple-touch-icon.png");
}

main().catch(console.error);

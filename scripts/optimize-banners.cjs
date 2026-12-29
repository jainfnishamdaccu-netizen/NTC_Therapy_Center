const sharp = require("sharp");
const fs = require("fs");
const path = require("path");

const dir = "public/images/banners";
const out = path.join(dir, "webp");

fs.mkdirSync(out, { recursive: true });

async function run() {
  for (const file of fs.readdirSync(dir).filter(f => f.endsWith(".jpeg"))) {
    const src = path.join(dir, file);
    const dest = path.join(out, file.replace(".jpeg", ".webp"));

    await sharp(src)
      .resize({ width: 1920, withoutEnlargement: true })
      .webp({ quality: 82 })
      .toFile(dest);

    console.log(`${file} -> ${dest}`);
  }
}

run().catch(console.error);

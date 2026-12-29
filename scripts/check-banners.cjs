const sharp = require("sharp");
const fs = require("fs");
const path = "public/images/banners/webp";

(async () => {
  for (const file of fs.readdirSync(path)) {
    const full = `${path}/${file}`;
    const meta = await sharp(full).metadata();
    console.log(`${file} | ${meta.width}x${meta.height} | ${Math.round(fs.statSync(full).size / 1024)} KB`);
  }
})();

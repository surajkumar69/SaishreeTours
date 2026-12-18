import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";

const root = process.cwd();
const pkgFile = fs.readFileSync(path.join(root, "src", "lib", "promotionalPackages.ts"), "utf8");
const imagesFile = fs.readFileSync(path.join(root, "src", "lib", "images.ts"), "utf8");

let errors = 0;
const fail = (msg) => {
  console.error("FAIL:", msg);
  errors++;
};

// 1. Verify all 10 package slugs & unique images
const slugs = [...pkgFile.matchAll(/slug:\s*"([^"]+)"/g)].map((m) => m[1]);
if (slugs.length !== 10) fail(`Expected 10 packages, found ${slugs.length}`);
if (new Set(slugs).size !== 10) fail("Duplicate package slugs detected");

// 2. Verify all PACKAGE_IMAGES files exist and have unique SHA256
const pkgImgPaths = [...imagesFile.matchAll(/\/images\/packages\/[^"]+\.webp/g)].map((m) => m[0]);
const shaSet = new Set();
for (const rel of pkgImgPaths) {
  const full = path.join(root, "public", rel.replace(/^\//, ""));
  if (!fs.existsSync(full)) fail(`Missing WebP file: ${rel}`);
  else {
    const sha = crypto.createHash("sha256").update(fs.readFileSync(full)).digest("hex");
    if (shaSet.has(sha)) fail(`Duplicate SHA256 among package WebPs: ${rel}`);
    shaSet.add(sha);
  }
}

// 3. Verify Kia Carens image exists
const kiaPath = path.join(root, "public", "images", "fleet-kia-carens.webp");
if (!fs.existsSync(kiaPath)) fail("Missing /images/fleet-kia-carens.webp");

// 4. Verify each of the 10 packages references a distinct PACKAGE_IMAGES key
const primaryKeys = [...pkgFile.matchAll(/image:\s*(PACKAGE_IMAGES\.[a-zA-Z0-9_]+)/g)].map((m) => m[1]);
if (primaryKeys.length !== 10) fail(`Expected 10 primary package images, got ${primaryKeys.length}`);
if (new Set(primaryKeys).size !== 10) fail("Duplicate primary image key across package cards");

console.log(`Verified ${slugs.length} packages, ${primaryKeys.length} unique primary images, ${pkgImgPaths.length} WebP assets.`);
if (errors > 0) process.exit(1);
console.log("VERIFICATION PASSED.");

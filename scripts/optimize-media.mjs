import fs from "node:fs";
import path from "node:path";
import { execSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, "..");

const srcBaseDir = path.join(rootDir, "media-src");
const outBaseDir = path.join(rootDir, "public", "media");

const CHAPTERS = ["ai-ads", "websites", "digital-cards", "trading"];
const IMAGE_WIDTHS = [640, 1280, 1920];
const MAX_VIDEO_BYTES = 8 * 1024 * 1024; // 8 MB

async function processImage(srcPath, outDir, baseName) {
  console.log(`  Processing image: ${path.basename(srcPath)}`);

  const imageBuffer = fs.readFileSync(srcPath);
  const metadata = await sharp(imageBuffer).metadata();

  // Generate responsive WebP versions
  for (const width of IMAGE_WIDTHS) {
    if (metadata.width && metadata.width < width && width !== 640) {
      continue; // Don't upscale smaller originals
    }

    const outName = `${baseName}-${width}.webp`;
    const outPath = path.join(outDir, outName);

    await sharp(imageBuffer)
      .resize({ width, withoutEnlargement: true })
      .webp({ quality: 82, effort: 5 })
      .toFile(outPath);

    console.log(`    ✓ Wrote ${outName}`);
  }

  // Also write default/full WebP
  const defaultWebpPath = path.join(outDir, `${baseName}.webp`);
  await sharp(imageBuffer)
    .webp({ quality: 84, effort: 5 })
    .toFile(defaultWebpPath);
  console.log(`    ✓ Wrote ${baseName}.webp`);

  // Generate tiny blur placeholder base64
  const blurBuffer = await sharp(imageBuffer)
    .resize(16)
    .webp({ quality: 20 })
    .toBuffer();
  const blurDataURL = `data:image/webp;base64,${blurBuffer.toString("base64")}`;

  const blurPath = path.join(outDir, `${baseName}-blur.txt`);
  fs.writeFileSync(blurPath, blurDataURL, "utf-8");
  console.log(`    ✓ Wrote blur placeholder data URL (${blurDataURL.length} chars)`);
}

function processVideo(srcPath, outDir, baseName) {
  console.log(`  Processing video: ${path.basename(srcPath)}`);

  const outVideoPath = path.join(outDir, `${baseName}.mp4`);
  const outPosterPath = path.join(outDir, `${baseName}-poster.webp`);

  let crf = 26;
  let success = false;

  while (crf <= 32 && !success) {
    console.log(`    Encoding with CRF ${crf}...`);
    const cmd = `ffmpeg -y -i "${srcPath}" -vf "scale=-2:720" -c:v libx264 -crf ${crf} -preset slow -pix_fmt yuv420p -movflags +faststart -an "${outVideoPath}"`;
    try {
      execSync(cmd, { stdio: "ignore" });
    } catch (err) {
      console.error(`    ✖ ffmpeg error on ${baseName}:`, err.message);
      return;
    }

    const stats = fs.statSync(outVideoPath);
    if (stats.size <= MAX_VIDEO_BYTES) {
      const mb = (stats.size / (1024 * 1024)).toFixed(2);
      console.log(`    ✓ Wrote ${baseName}.mp4 (${mb} MB, target <= 8 MB)`);
      success = true;
    } else {
      const mb = (stats.size / (1024 * 1024)).toFixed(2);
      console.warn(`    ⚠ Video size ${mb} MB exceeds 8 MB with CRF ${crf}. Raising CRF...`);
      crf += 2;
    }
  }

  if (!success) {
    const stats = fs.statSync(outVideoPath);
    const mb = (stats.size / (1024 * 1024)).toFixed(2);
    console.warn(`    ⚠ Video remains ${mb} MB after CRF 32. Consider trimming the loop.`);
  }

  // Extract poster frame at 1 second
  console.log(`    Extracting poster frame at 1s...`);
  const posterCmd = `ffmpeg -y -ss 00:00:01 -i "${srcPath}" -frames:v 1 -c:v libwebp "${outPosterPath}"`;
  try {
    execSync(posterCmd, { stdio: "ignore" });
    console.log(`    ✓ Wrote ${baseName}-poster.webp`);
  } catch (err) {
    console.error(`    ✖ Error generating poster:`, err.message);
  }
}

async function main() {
  console.log("=== Media Optimization Pipeline ===\n");

  if (!fs.existsSync(srcBaseDir)) {
    fs.mkdirSync(srcBaseDir, { recursive: true });
    CHAPTERS.forEach((c) => fs.mkdirSync(path.join(srcBaseDir, c), { recursive: true }));
    console.log(`Created empty media-src directory structure at ${srcBaseDir}`);
  }

  for (const chapter of CHAPTERS) {
    const chapterSrcDir = path.join(srcBaseDir, chapter);
    const chapterOutDir = path.join(outBaseDir, chapter);

    if (!fs.existsSync(chapterSrcDir)) {
      fs.mkdirSync(chapterSrcDir, { recursive: true });
    }
    if (!fs.existsSync(chapterOutDir)) {
      fs.mkdirSync(chapterOutDir, { recursive: true });
    }

    const files = fs.readdirSync(chapterSrcDir);
    if (files.length === 0) {
      continue;
    }

    console.log(`\nProcessing chapter: ${chapter} (${files.length} source file(s))`);

    for (const file of files) {
      const ext = path.extname(file).toLowerCase();
      const baseName = path.basename(file, ext);
      const filePath = path.join(chapterSrcDir, file);

      if ([".jpg", ".jpeg", ".png", ".webp", ".avif"].includes(ext)) {
        await processImage(filePath, chapterOutDir, baseName);
      } else if ([".mp4", ".mov", ".m4v", ".webm"].includes(ext)) {
        processVideo(filePath, chapterOutDir, baseName);
      }
    }
  }

  console.log("\nMedia optimization pipeline complete.");
}

main().catch((err) => {
  console.error("Fatal error during media optimization:", err);
  process.exit(1);
});

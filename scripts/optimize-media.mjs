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
const MAX_FULL_VIDEO_BYTES = 20 * 1024 * 1024; // 20 MB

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

function toSlug(name) {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function probeVideo(srcPath) {
  const raw = execSync(
    `ffprobe -v quiet -print_format json -show_format -show_streams "${srcPath}"`
  ).toString();
  const parsed = JSON.parse(raw);
  const videoStream = parsed.streams.find((s) => s.codec_type === "video");
  const audioStream = parsed.streams.find((s) => s.codec_type === "audio");
  return {
    width: videoStream?.width || 1280,
    height: videoStream?.height || 720,
    duration: Number(parsed.format?.duration || 0),
    hasAudio: Boolean(audioStream),
  };
}

function processVideo(srcPath, outDir, baseName) {
  const slug = toSlug(baseName);
  console.log(`  Processing video: ${path.basename(srcPath)} -> ${slug}.mp4`);

  const info = probeVideo(srcPath);
  const isVertical = info.height > info.width;
  const scaleFilter = isVertical ? "scale=720:-2" : "scale=-2:720";
  let trimmed = info.duration > 20;

  const outVideoPath = path.join(outDir, `${slug}.mp4`);
  const outPosterPath = path.join(outDir, `${slug}-poster.webp`);
  const outFullVideoPath = path.join(outDir, `${slug}-full.mp4`);

  if (!fs.existsSync(outVideoPath)) {
    let crf = 26;
    let success = false;

    while (crf <= 30 && !success) {
      const trimFlag = trimmed ? "-t 15" : "";
      console.log(`    Encoding (${isVertical ? "vertical" : "horizontal"}, CRF ${crf}${trimmed ? ", trimmed 15s" : ""})...`);
      const cmd = `ffmpeg -y -i "${srcPath}" ${trimFlag} -vf "${scaleFilter}" -c:v libx264 -crf ${crf} -preset slow -pix_fmt yuv420p -movflags +faststart -an "${outVideoPath}"`;
      try {
        execSync(cmd, { stdio: "ignore" });
      } catch (err) {
        console.error(`    ✖ ffmpeg error on ${slug}:`, err.message);
        return;
      }

      const stats = fs.statSync(outVideoPath);
      if (stats.size <= MAX_VIDEO_BYTES) {
        const mb = (stats.size / (1024 * 1024)).toFixed(2);
        console.log(`    ✓ Wrote ${slug}.mp4 (${mb} MB, target <= 8 MB)`);
        success = true;
      } else if (crf < 30) {
        const mb = (stats.size / (1024 * 1024)).toFixed(2);
        console.warn(`    ⚠ Video size ${mb} MB exceeds 8 MB with CRF ${crf}. Raising CRF...`);
        crf += 1;
      } else if (!trimmed) {
        console.warn(`    ⚠ Video exceeds 8 MB at CRF 30. Trimming to first 15 seconds...`);
        trimmed = true;
        crf = 26;
      } else {
        break;
      }
    }

    if (!success) {
      const stats = fs.statSync(outVideoPath);
      const mb = (stats.size / (1024 * 1024)).toFixed(2);
      console.warn(`    ⚠ Video remains ${mb} MB after CRF 30 and 15s trim.`);
    }
  } else {
    console.log(`    ✓ Keeping existing silent preview ${slug}.mp4`);
  }

  // Extract poster frame at 1 second (0.5s if video is shorter) if not already present
  if (!fs.existsSync(outPosterPath)) {
    const posterTs = info.duration < 1 ? "00:00:00.500" : "00:00:01";
    console.log(`    Extracting poster frame at ${posterTs}...`);
    const posterCmd = `ffmpeg -y -ss ${posterTs} -i "${srcPath}" -frames:v 1 -vf "${scaleFilter}" -c:v libwebp "${outPosterPath}"`;
    try {
      execSync(posterCmd, { stdio: "ignore" });
      console.log(`    ✓ Wrote ${slug}-poster.webp`);
    } catch (err) {
      console.error(`    ✖ Error generating poster:`, err.message);
    }
  }

  // Full sound version (<slug>-full.mp4) when source has audio, max 20 MB, CRF 24..30, no trimming
  if (info.hasAudio) {
    let fullCrf = 24;
    let fullSuccess = false;

    while (fullCrf <= 30 && !fullSuccess) {
      console.log(`    Encoding full sound version (CRF ${fullCrf})...`);
      const fullCmd = `ffmpeg -y -i "${srcPath}" -vf "${scaleFilter}" -c:v libx264 -crf ${fullCrf} -preset slow -pix_fmt yuv420p -movflags +faststart -c:a aac -b:a 128k "${outFullVideoPath}"`;
      try {
        execSync(fullCmd, { stdio: "ignore" });
      } catch (err) {
        console.error(`    ✖ ffmpeg error on ${slug}-full:`, err.message);
        break;
      }

      const fullStats = fs.statSync(outFullVideoPath);
      const fullMb = (fullStats.size / (1024 * 1024)).toFixed(2);
      if (fullStats.size <= MAX_FULL_VIDEO_BYTES) {
        console.log(`    ✓ Wrote ${slug}-full.mp4 (${fullMb} MB, target <= 20 MB)`);
        fullSuccess = true;
      } else {
        console.warn(`    ⚠ Full video size ${fullMb} MB exceeds 20 MB with CRF ${fullCrf}. Raising CRF...`);
        fullCrf += 1;
      }
    }

    if (!fullSuccess) {
      if (fs.existsSync(outFullVideoPath)) {
        fs.unlinkSync(outFullVideoPath);
      }
      console.warn(`    ✖ Skipped ${slug}-full.mp4 (exceeds 20 MB even at CRF 30; no trimming allowed)`);
    }
  } else {
    console.log(`    - No audio track in source; skipping ${slug}-full.mp4`);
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

    const files = fs.readdirSync(chapterSrcDir).sort();
    if (files.length === 0) {
      continue;
    }

    console.log(`\nProcessing chapter: ${chapter} (${files.length} source file(s))`);

    let videoCount = 0;
    for (const file of files) {
      const ext = path.extname(file).toLowerCase();
      const baseName = path.basename(file, ext);
      const filePath = path.join(chapterSrcDir, file);

      if ([".jpg", ".jpeg", ".png", ".webp", ".avif"].includes(ext)) {
        await processImage(filePath, chapterOutDir, baseName);
      } else if ([".mp4", ".mov", ".m4v", ".webm", ".mkv"].includes(ext)) {
        if (videoCount >= 8) {
          console.log(`  Skipping extra video (>8): ${file}`);
          continue;
        }
        videoCount += 1;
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

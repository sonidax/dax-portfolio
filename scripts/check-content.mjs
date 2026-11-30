import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, "..");
const publicDir = path.join(rootDir, "public");

const isStrict = process.argv.includes("--strict");

async function checkContent() {
  console.log("Checking content and media assets...");
  if (isStrict) {
    console.log("Running in STRICT mode (will fail build on any warning/TODO).");
  } else {
    console.log("Running in standard mode (warnings will be reported).");
  }

  const { projects } = await import("../content/projects.ts");

  const errors = [];
  const warnings = [];

  const MAX_VIDEO_BYTES = 8 * 1024 * 1024; // 8 MB

  function checkMedia(proj, media, context) {
    if (!media) return;

    // Check alt text
    if (!media.alt || media.alt.trim() === "") {
      errors.push(`[${proj.slug}] ${context}: 'alt' text is empty or missing`);
    } else if (media.alt.includes("TODO")) {
      warnings.push(`[${proj.slug}] ${context}: 'alt' contains TODO ("${media.alt}")`);
    }

    // Check media file path
    const cleanSrc = media.src.startsWith("/") ? media.src.slice(1) : media.src;
    const filePath = path.join(publicDir, cleanSrc);

    if (!fs.existsSync(filePath)) {
      errors.push(`[${proj.slug}] ${context}: Media file does not exist at "${media.src}"`);
    } else {
      // Check file size if video
      if (media.type === "video") {
        try {
          const stats = fs.statSync(filePath);
          if (stats.size > MAX_VIDEO_BYTES) {
            const mb = (stats.size / (1024 * 1024)).toFixed(2);
            errors.push(
              `[${proj.slug}] ${context}: Video is over 8 MB (${mb} MB) at "${media.src}"`
            );
          }
        } catch (err) {
          errors.push(`[${proj.slug}] ${context}: Could not stat video file "${media.src}": ${err.message}`);
        }
      }
    }

    // Check poster if video
    if (media.type === "video") {
      if (!media.poster || media.poster.trim() === "") {
        errors.push(`[${proj.slug}] ${context}: Video is missing a required poster image`);
      } else {
        const cleanPoster = media.poster.startsWith("/") ? media.poster.slice(1) : media.poster;
        const posterPath = path.join(publicDir, cleanPoster);
        if (!fs.existsSync(posterPath)) {
          errors.push(
            `[${proj.slug}] ${context}: Poster file does not exist at "${media.poster}"`
          );
        }
      }
    }
  }

  for (const proj of projects) {
    // Check for TODO in string fields
    if (proj.title && proj.title.includes("TODO")) {
      warnings.push(`[${proj.slug}] Title contains TODO: "${proj.title}"`);
    }
    if (proj.summary && proj.summary.includes("TODO")) {
      warnings.push(`[${proj.slug}] Summary contains TODO: "${proj.summary}"`);
    }
    if (proj.role && proj.role.includes("TODO")) {
      warnings.push(`[${proj.slug}] Role contains TODO: "${proj.role}"`);
    }

    // Check cover
    checkMedia(proj, proj.cover, "Cover");

    // Check gallery media
    if (Array.isArray(proj.media)) {
      proj.media.forEach((item, idx) => {
        checkMedia(proj, item, `Media item #${idx + 1}`);
      });
    }
  }

  console.log("\n--- Content Check Results ---");

  if (warnings.length > 0) {
    console.log(`\nWarnings / Missing Real Data (${warnings.length}):`);
    warnings.forEach((w) => console.log(`  ⚠ ${w}`));
  }

  if (errors.length > 0) {
    console.log(`\nMissing Files or Schema Violations (${errors.length}):`);
    errors.forEach((e) => console.log(`  ✖ ${e}`));
  }

  if (warnings.length === 0 && errors.length === 0) {
    console.log("\n✓ All content checks passed: media files exist, sizes <= 8 MB, posters present, alt text valid, and no TODOs found.");
    process.exit(0);
  }

  if (isStrict) {
    console.error(`\nStrict check failed with ${errors.length} error(s) and ${warnings.length} warning(s).`);
    process.exit(1);
  } else {
    console.log(`\nFound ${errors.length} issue(s) and ${warnings.length} warning(s). (Pass --strict to fail build).`);
    process.exit(0);
  }
}

checkContent().catch((err) => {
  console.error("Fatal error running check-content:", err);
  process.exit(1);
});

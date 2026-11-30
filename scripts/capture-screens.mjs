import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";
import sharp from "sharp";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, "..");
const outDir = path.join(rootDir, "public", "media", "websites");

async function captureScreens() {
  console.log("=== Capture Website Screenshots ===\n");

  const { projects } = await import("../content/projects.ts");
  const websiteProjects = projects.filter(
    (p) => p.chapter === "websites" && p.liveUrl
  );

  if (websiteProjects.length === 0) {
    console.log("No website projects with liveUrl found.");
    return;
  }

  if (!fs.existsSync(outDir)) {
    fs.mkdirSync(outDir, { recursive: true });
  }

  console.log(`Found ${websiteProjects.length} website project(s) with liveUrl.`);

  const browser = await chromium.launch({ headless: true });

  try {
    for (const proj of websiteProjects) {
      console.log(`\nChecking project: ${proj.title} (${proj.liveUrl})`);

      const desktopFile = path.join(outDir, `${proj.slug}-desktop.webp`);
      const defaultFile = path.join(outDir, `${proj.slug}.webp`);
      const mobileFile = path.join(outDir, `${proj.slug}-mobile.webp`);

      // Skip if screenshot files already exist (hand-made or captured)
      const hasDesktop = fs.existsSync(desktopFile) || fs.existsSync(defaultFile);
      const hasMobile = fs.existsSync(mobileFile);

      if (hasDesktop && hasMobile) {
        console.log(`  ✓ Screenshots already exist for ${proj.slug}. Skipping.`);
        continue;
      }

      console.log(`  Launching browser for ${proj.liveUrl}...`);

      // Desktop capture: 1440 x 900
      if (!hasDesktop) {
        try {
          const desktopContext = await browser.newContext({
            viewport: { width: 1440, height: 900 },
            deviceScaleFactor: 1,
          });
          const page = await desktopContext.newPage();
          await page.goto(proj.liveUrl, { waitUntil: "networkidle", timeout: 30000 });
          // Short delay for client fonts and layout settling
          await page.waitForTimeout(1000);

          const pngBuffer = await page.screenshot({ type: "png" });
          await desktopContext.close();

          await sharp(pngBuffer)
            .webp({ quality: 85 })
            .toFile(desktopFile);

          // Also save as default .webp if not present
          if (!fs.existsSync(defaultFile)) {
            await sharp(pngBuffer)
              .webp({ quality: 85 })
              .toFile(defaultFile);
          }

          console.log(`  ✓ Saved desktop screenshot: ${proj.slug}-desktop.webp (1440x900)`);
        } catch (err) {
          console.error(`  ✖ Failed to capture desktop for ${proj.slug}:`, err.message);
        }
      }

      // Mobile capture: 390 x 844
      if (!hasMobile) {
        try {
          const mobileContext = await browser.newContext({
            viewport: { width: 390, height: 844 },
            deviceScaleFactor: 2,
            isMobile: true,
            hasTouch: true,
          });
          const page = await mobileContext.newPage();
          await page.goto(proj.liveUrl, { waitUntil: "networkidle", timeout: 30000 });
          await page.waitForTimeout(1000);

          const pngBuffer = await page.screenshot({ type: "png" });
          await mobileContext.close();

          await sharp(pngBuffer)
            .webp({ quality: 85 })
            .toFile(mobileFile);

          console.log(`  ✓ Saved mobile screenshot: ${proj.slug}-mobile.webp (390x844)`);
        } catch (err) {
          console.error(`  ✖ Failed to capture mobile for ${proj.slug}:`, err.message);
        }
      }
    }
  } finally {
    await browser.close();
  }

  console.log("\nScreenshot capture process complete.");
}

captureScreens().catch((err) => {
  console.error("Fatal error during screenshot capture:", err);
  process.exit(1);
});

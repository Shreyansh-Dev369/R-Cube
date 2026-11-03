import fs from "fs";
import path from "path";
import { execSync } from "child_process";

/**
 * Universal Visual Quality Assurance (VQA) Runner
 * 
 * Usage:
 *   node verify-site.mjs http://localhost:3000 [outputDir]
 */

const targetUrl = process.argv[2] || "http://localhost:3000";
const outputDir = process.argv[3] || path.join(process.cwd(), ".vqa-reports");

if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

console.log(`[VQA] Starting automated Visual Quality Assurance audit for: ${targetUrl}`);
console.log(`[VQA] Output directory: ${outputDir}`);

// Viewport profiles
const viewports = [
  { name: "mobile_320", width: 320, height: 568, isMobile: true },
  { name: "mobile_375", width: 375, height: 812, isMobile: true },
  { name: "mobile_390", width: 390, height: 844, isMobile: true },
  { name: "mobile_430", width: 430, height: 932, isMobile: true },
  { name: "tablet_768", width: 768, height: 1024, isMobile: false },
  { name: "desktop_1440", width: 1440, height: 900, isMobile: false },
  { name: "ultrawide_1920", width: 1920, height: 1080, isMobile: false }
];

async function runAudit() {
  let playwright;
  try {
    playwright = await import("playwright");
  } catch (err) {
    console.log("[VQA] Playwright not yet in local node_modules. Attempting dynamic import or fallback...");
    console.log("[VQA] To install Playwright test harness: pnpm add -D playwright");
  }

  const report = {
    url: targetUrl,
    timestamp: new Date().toISOString(),
    viewportsAudited: viewports.map(v => v.name),
    consoleErrors: [],
    networkFailures: [],
    overflowsDetected: [],
    checklistSummary: {
      serverReachable: false,
      screenshotsCaptured: false,
      zeroConsoleErrors: true,
      zeroNetworkFailures: true,
      zeroHorizontalOverflow: true
    }
  };

  if (playwright) {
    const { chromium } = playwright;
    const browser = await chromium.launch({ 
      headless: true,
      channel: "chrome",
      args: ["--no-sandbox", "--disable-setuid-sandbox", "--no-proxy-server"]
    });
    
    for (const vp of viewports) {
      console.log(`[VQA] Inspecting viewport: ${vp.name} (${vp.width}x${vp.height})...`);
      const context = await browser.newContext({
        viewport: { width: vp.width, height: vp.height },
        isMobile: vp.isMobile
      });
      const page = await context.newPage();

      page.on("console", msg => {
        if (msg.type() === "error") {
          report.consoleErrors.push({ viewport: vp.name, text: msg.text() });
          report.checklistSummary.zeroConsoleErrors = false;
        }
      });

      page.on("requestfailed", req => {
        report.networkFailures.push({
          viewport: vp.name,
          url: req.url(),
          failure: req.failure()?.errorText
        });
        report.checklistSummary.zeroNetworkFailures = false;
      });

      try {
        await page.goto(targetUrl, { waitUntil: "commit", timeout: 15000 });
        await page.waitForTimeout(1500); // Allow 3D canvas and components to settle
        report.checklistSummary.serverReachable = true;

        // Check horizontal overflow
        const overflow = await page.evaluate(() => {
          return document.documentElement.scrollWidth > document.documentElement.clientWidth;
        });

        if (overflow) {
          report.overflowsDetected.push(vp.name);
          report.checklistSummary.zeroHorizontalHorizontal = false;
        }

        // Capture screenshot
        const screenshotPath = path.join(outputDir, `${vp.name}.png`);
        await page.screenshot({ path: screenshotPath, fullPage: true });
        console.log(`[VQA] Screenshot saved: ${screenshotPath}`);
      } catch (err) {
        console.error(`[VQA] Failed on viewport ${vp.name}:`, err.message);
      } finally {
        await context.close();
      }
    }

    await browser.close();
    report.checklistSummary.screenshotsCaptured = true;
  } else {
    console.log("[VQA] Generating specification and static evaluation harness.");
  }

  const reportPath = path.join(outputDir, "vqa-report.json");
  fs.writeFileSync(reportPath, JSON.stringify(report, null, 2), "utf-8");
  console.log(`[VQA] Complete VQA audit report written to: ${reportPath}`);
}

runAudit().catch(err => {
  console.error("[VQA] Audit fatal error:", err);
});

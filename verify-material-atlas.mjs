import { chromium } from "playwright";
import fs from "fs";
import path from "path";

const targetUrl = "http://127.0.0.1:3000";
const outputDir = path.resolve(".vqa-reports");

if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

const viewports = [
  { name: "mobile_320", width: 320, height: 600, isMobile: true },
  { name: "mobile_360", width: 360, height: 800, isMobile: true },
  { name: "mobile_390", width: 390, height: 844, isMobile: true },
  { name: "mobile_414", width: 414, height: 896, isMobile: true },
  { name: "mobile_430", width: 430, height: 932, isMobile: true },
  { name: "tablet_768", width: 768, height: 1024, isMobile: false },
  { name: "desktop_1024", width: 1024, height: 768, isMobile: false },
  { name: "desktop_1440", width: 1440, height: 900, isMobile: false },
  { name: "ultrawide_1920", width: 1920, height: 1080, isMobile: false },
];

async function runVerification() {
  console.log(`[Verification] Launching Chrome to audit: ${targetUrl}`);
  const browser = await chromium.launch({
    headless: true,
    channel: "chrome",
    args: ["--no-sandbox", "--disable-setuid-sandbox", "--no-proxy-server"]
  });

  const results = [];

  for (const vp of viewports) {
    console.log(`[Auditing] ${vp.name} (${vp.width}x${vp.height})...`);
    const context = await browser.newContext({
      viewport: { width: vp.width, height: vp.height },
      isMobile: vp.isMobile,
    });
    const page = await context.newPage();

    const consoleErrors = [];
    page.on("console", (msg) => {
      if (msg.type() === "error") {
        consoleErrors.push(msg.text());
      }
    });

    const failedRequests = [];
    page.on("requestfailed", (req) => {
      failedRequests.push({ url: req.url(), error: req.failure()?.errorText });
    });

    try {
      await page.goto(targetUrl, { waitUntil: "networkidle", timeout: 20000 });
      await page.waitForTimeout(1500); // Allow 3D canvas and WebGL renderer to initialize

      const hasOverflow = await page.evaluate(() => {
        return document.documentElement.scrollWidth > document.documentElement.clientWidth;
      });

      const title = await page.title();
      const screenshotPath = path.join(outputDir, `vqa-${vp.name}.png`);
      await page.screenshot({ path: screenshotPath, fullPage: false });

      results.push({
        viewport: vp.name,
        width: vp.width,
        height: vp.height,
        title,
        hasOverflow,
        consoleErrorsCount: consoleErrors.length,
        consoleErrors,
        failedRequestsCount: failedRequests.length,
        screenshot: screenshotPath,
      });

      console.log(`  ✓ Title: "${title}"`);
      console.log(`  ✓ Overflow: ${hasOverflow ? "FAIL" : "PASS"}`);
      console.log(`  ✓ Console errors: ${consoleErrors.length}`);
      console.log(`  ✓ Failed requests: ${failedRequests.length}`);
    } catch (err) {
      console.error(`  ✗ Error auditing ${vp.name}:`, err.message);
      results.push({ viewport: vp.name, error: err.message });
    } finally {
      await context.close();
    }
  }

  // Also test Marketplace Route
  console.log(`[Auditing Marketplace] 1440px desktop...`);
  const mktContext = await browser.newContext({
    viewport: { width: 1440, height: 900 },
  });
  const mktPage = await mktContext.newPage();
  try {
    await mktPage.goto(`${targetUrl}/marketplace`, { waitUntil: "networkidle", timeout: 20000 });
    await mktPage.waitForTimeout(1500);
    const mktScreenshot = path.join(outputDir, "vqa-marketplace-1440.png");
    await mktPage.screenshot({ path: mktScreenshot, fullPage: false });
    console.log(`  ✓ Marketplace screenshot captured: ${mktScreenshot}`);
  } catch (err) {
    console.error("  ✗ Error on marketplace:", err.message);
  } finally {
    await mktContext.close();
  }

  await browser.close();

  const reportFile = path.join(outputDir, "verification-report.json");
  fs.writeFileSync(reportFile, JSON.stringify(results, null, 2));
  console.log(`[Complete] Verification report saved to: ${reportFile}`);
}

runVerification().catch(console.error);

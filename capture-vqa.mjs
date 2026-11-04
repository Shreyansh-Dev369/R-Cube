import { chromium } from "playwright";
import fs from "fs";
import path from "path";

const targetUrl = "http://localhost:3000";
const outputDir = path.resolve(".vqa-reports");

if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

async function captureVqaScreenshots() {
  console.log("Capturing Comprehensive Warm Industrial Editorial VQA Screenshots...");
  const browser = await chromium.launch({ channel: "chrome", headless: true });

  const pagesToCapture = [
    { name: "home_desktop_1440", path: "/", width: 1440, height: 900, fullPage: false },
    { name: "home_tablet_768", path: "/", width: 768, height: 1024, fullPage: false },
    { name: "home_mobile_375", path: "/", width: 375, height: 812, fullPage: false },
    { name: "marketplace_desktop_1440", path: "/marketplace", width: 1440, height: 900, fullPage: false },
    { name: "marketplace_mobile_375", path: "/marketplace", width: 375, height: 812, fullPage: false },
    { name: "categories_desktop_1440", path: "/categories", width: 1440, height: 900, fullPage: false },
    { name: "material_detail_desktop_1440", path: "/materials/lot-cu-9921", width: 1440, height: 900, fullPage: false },
    { name: "buyers_desktop_1440", path: "/buyers", width: 1440, height: 900, fullPage: false },
    { name: "suppliers_desktop_1440", path: "/suppliers", width: 1440, height: 900, fullPage: false },
    { name: "how_it_works_desktop_1440", path: "/how-it-works", width: 1440, height: 900, fullPage: false },
  ];

  for (const item of pagesToCapture) {
    const page = await browser.newPage({ viewport: { width: item.width, height: item.height } });
    await page.goto(`${targetUrl}${item.path}`, { waitUntil: "domcontentloaded" });
    await page.waitForTimeout(1500);

    const screenshotPath = path.join(outputDir, `vqa-${item.name}.png`);
    await page.screenshot({ path: screenshotPath, fullPage: item.fullPage });
    console.log(`✓ Saved ${screenshotPath}`);
    await page.close();
  }

  await browser.close();
  console.log("VQA Screenshot capture complete!");
}

captureVqaScreenshots();

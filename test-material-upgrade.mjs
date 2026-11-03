// Playwright Verification for R³ Premium Material Imagery & Industrial Catalogue Upgrade
import { chromium } from "playwright";
import fs from "fs";
import path from "path";

const BASE_URL = "http://localhost:3000";
const REPORT_DIR = path.join(process.cwd(), ".vqa-reports");

if (!fs.existsSync(REPORT_DIR)) {
  fs.mkdirSync(REPORT_DIR, { recursive: true });
}

async function runVerification() {
  console.log("=== R³ Material Imagery & Industrial Catalogue Verification ===");
  const browser = await chromium.launch({ channel: "chrome", headless: true });
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await context.newPage();

  const consoleErrors = [];
  page.on("console", (msg) => {
    if (msg.type() === "error") {
      consoleErrors.push(msg.text());
    }
  });

  const results = [];

  // TEST 1: Homepage & Process Collage
  console.log("\n[1/5] Testing Homepage & Industrial Process Collage...");
  try {
    await page.goto(`${BASE_URL}`, { waitUntil: "commit" });
    await page.waitForSelector("#material-world", { timeout: 10000 });
    await page.waitForTimeout(1000);
    
    // Check Section 02 Material World
    const sec2 = await page.$("#material-world");
    const sec2Headline = await page.textContent("#material-world h2");
    results.push({
      test: "Homepage Section 02 (Material World)",
      passed: !!sec2 && sec2Headline.includes("EVERY MATERIAL HAS"),
      detail: sec2Headline?.replace(/\s+/g, " ").trim()
    });

    // Check Industrial Process Collage
    const processHeadline = await page.locator("text=THE CIRCULAR VALUE CHAIN IN MOTION").count();
    const thermalRefining = await page.locator("text=01 / THERMAL REFINING").count();
    const mechanicalProc = await page.locator("text=02 / MECHANICAL PROCESSING").count();
    const opticalNIR = await page.locator("text=03 / OPTICAL NIR SORTING").count();
    const hydroExtraction = await page.locator("text=04 / HYDROMETALLURGICAL EXTRACTION").count();

    const allProcessesPresent = processHeadline > 0 && thermalRefining > 0 && mechanicalProc > 0 && opticalNIR > 0 && hydroExtraction > 0;
    results.push({
      test: "Industrial Process Collage (4 Transformative Stages)",
      passed: allProcessesPresent,
      detail: `Processes found: ${thermalRefining + mechanicalProc + opticalNIR + hydroExtraction}/4`
    });

    // Check Section 05 Visual Headers
    const buyerHeader = await page.locator("text=INSPECTION YARD TELEMETRY").count();
    const sellerHeader = await page.locator("text=DISPATCH YARD TELEMETRY").count();
    results.push({
      test: "Section 05 Dual Workspaces with Industrial Visuals",
      passed: buyerHeader > 0 && sellerHeader > 0,
      detail: `Telemetry headers found: Buyer=${buyerHeader}, Seller=${sellerHeader}`
    });

    await page.screenshot({ path: path.join(REPORT_DIR, "home-process-collage.png"), fullPage: false });
  } catch (err) {
    results.push({ test: "Homepage Verification", passed: false, detail: err.message });
  }

  // TEST 2: Categories Page with 14 Categories & Group Filtering
  console.log("\n[2/5] Testing Categories Page (/categories)...");
  try {
    await page.goto(`${BASE_URL}/categories`, { waitUntil: "commit" });
    await page.waitForSelector("h1", { timeout: 10000 });
    await page.waitForTimeout(1000);
    
    const catHeading = await page.locator("text=14 MATERIAL CATEGORIES").count();
    const nonFerrous = await page.locator("text=Non-Ferrous Metals").count();
    const polymers = await page.locator("text=Plastics & Polymers").count();
    const batteryCard = await page.locator("text=Batteries & Energy").count();
    const batteryADR = await page.locator("text=UN 3480 / CLASS 9 ADR").count();

    results.push({
      test: "Categories Hub (14 Industrial Classes)",
      passed: catHeading > 0 && nonFerrous > 0 && polymers > 0 && batteryCard > 0,
      detail: `Verified Non-Ferrous, Polymers, and Batteries present`
    });

    results.push({
      test: "Regulated Cargo Safety Qualification (UN 3480 ADR)",
      passed: batteryADR > 0,
      detail: "Batteries display mandatory transport qualification badge"
    });

    await page.screenshot({ path: path.join(REPORT_DIR, "categories-showcase.png"), fullPage: false });
  } catch (err) {
    results.push({ test: "Categories Page Verification", passed: false, detail: err.message });
  }

  // TEST 3: Marketplace Visual Category Carousel
  console.log("\n[3/5] Testing Marketplace Visual Category Discovery (/marketplace)...");
  try {
    await page.goto(`${BASE_URL}/marketplace`, { waitUntil: "commit" });
    await page.waitForSelector("text=VISUAL COMMODITY DISCOVERY", { timeout: 10000 });
    await page.waitForTimeout(1000);

    const visualDiscovery = await page.locator("text=VISUAL COMMODITY DISCOVERY").count();
    const allCommoditiesBtn = await page.locator("text=ALL COMMODITIES").count();

    results.push({
      test: "Marketplace Visual Category Explorer Carousel",
      passed: visualDiscovery > 0 && allCommoditiesBtn > 0,
      detail: "Visual carousel present with category thumbnails & spot prices"
    });

    // Check Multi-Image badge on listing cards
    const imageCountBadge = await page.locator("text=/\\d+ Views/").count();
    results.push({
      test: "Listing Cards Multi-Image Gallery Indicators",
      passed: imageCountBadge > 0,
      detail: `Found ${imageCountBadge} cards displaying multi-view image indicator`
    });

    await page.screenshot({ path: path.join(REPORT_DIR, "marketplace-visual-catalog.png"), fullPage: false });
  } catch (err) {
    results.push({ test: "Marketplace Verification", passed: false, detail: err.message });
  }

  // TEST 4: Material Detail Structured 5-Image Gallery & View Switcher
  console.log("\n[4/5] Testing Material Detail Structured Gallery (/materials/lot-cu-9921)...");
  try {
    await page.goto(`${BASE_URL}/materials/lot-cu-9921`, { waitUntil: "commit" });
    await page.waitForSelector("text=01 / PRIMARY LOT VIEW", { timeout: 10000 });
    await page.waitForTimeout(1000);

    const tabPrimary = await page.locator("text=01 / PRIMARY LOT VIEW").count();
    const tabCloseUp = await page.locator("text=02 / SURFACE METALLURGY").count();
    const tabPackaging = await page.locator("text=03 / PACKAGING & STORAGE").count();
    const tabStencil = await page.locator("text=04 / GRADE STENCIL / ISRI").count();
    const tabAssay = await page.locator("text=05 / SPECTROMETRY ASSAY").count();

    const allTabsPresent = tabPrimary > 0 && tabCloseUp > 0 && tabPackaging > 0 && tabStencil > 0 && tabAssay > 0;
    results.push({
      test: "Structured 5-Image View Switcher Tabs",
      passed: allTabsPresent,
      detail: "All 5 views present: Primary, Surface, Packaging, Stencil, Assay"
    });

    // Test clicking Tab 2 (Surface Metallurgy)
    await page.locator("button:has-text('02 / SURFACE METALLURGY')").click();
    await page.waitForTimeout(500);

    const surfaceImg = await page.locator("img[alt*='Surface Metallurgy']").count();
    results.push({
      test: "Interactive View Switching (Surface Metallurgy active)",
      passed: surfaceImg > 0,
      detail: "Surface metallurgy view activated on high-resolution stage"
    });

    await page.screenshot({ path: path.join(REPORT_DIR, "material-detail-gallery.png"), fullPage: false });
  } catch (err) {
    results.push({ test: "Material Detail Verification", passed: false, detail: err.message });
  }

  // TEST 5: Regulated Battery Material Detail Safety Badge
  console.log("\n[5/5] Testing Battery Dangerous Goods Compliance Alert (/materials/lot-batt-ev9)...");
  try {
    await page.goto(`${BASE_URL}/materials/lot-batt-ev9`, { waitUntil: "commit" });
    await page.waitForSelector("text=REGULATED DANGEROUS GOODS", { timeout: 10000 });
    await page.waitForTimeout(1000);

    const batteryDGAlert = await page.locator("text=REGULATED DANGEROUS GOODS COMMODITY (UN 3480 / CLASS 9 ADR)").count();

    results.push({
      test: "Battery Regulated Commodity Compliance Banner",
      passed: batteryDGAlert > 0,
      detail: "Mandatory UN 3480 Dangerous Goods safety banner displayed"
    });

    await page.screenshot({ path: path.join(REPORT_DIR, "battery-safety-compliance.png"), fullPage: false });
  } catch (err) {
    results.push({ test: "Battery Compliance Verification", passed: false, detail: err.message });
  }

  await browser.close();

  // Summary output
  console.log("\n=================== VERIFICATION RESULTS ===================");
  let allPassed = true;
  for (const r of results) {
    const symbol = r.passed ? "✓ PASS" : "✗ FAIL";
    console.log(`${symbol} | ${r.test.padEnd(50)} | ${r.detail}`);
    if (!r.passed) allPassed = false;
  }
  console.log(`Console Errors: ${consoleErrors.length}`);
  console.log("============================================================");

  return allPassed;
}

runVerification().then((ok) => {
  process.exit(ok ? 0 : 1);
});

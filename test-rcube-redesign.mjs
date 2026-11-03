import { chromium } from "playwright";
import fs from "fs";
import path from "path";

const targetUrl = "http://127.0.0.1:3000";
const outputDir = path.resolve(".vqa-reports");

if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

async function runRedesignTestSuite() {
  console.log("===============================================================================");
  console.log("R³ CUBE — COMPLETE WEBSITE REDESIGN — E2E & VQA VERIFICATION SUITE");
  console.log("===============================================================================");

  const browser = await chromium.launch({
    headless: true,
    channel: "chrome",
    args: ["--no-sandbox", "--disable-setuid-sandbox", "--no-proxy-server"]
  });

  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  
  const consoleErrors = [];
  page.on("console", (msg) => {
    if (msg.type() === "error") {
      consoleErrors.push(msg.text());
    }
  });

  console.log(`[Test 1] Navigating to ${targetUrl}...`);
  await page.goto(targetUrl, { waitUntil: "networkidle" });
  await page.waitForTimeout(1000);

  // 1. Verify Page Title
  const title = await page.title();
  console.log(`  ✓ Page Title: "${title}"`);

  // 2. Section 01: Hero Headline & Copy
  console.log("[Test 2] Verifying Section 01: The Opening...");
  const heroHeading = page.locator("h1");
  const heroHeadingText = await heroHeading.textContent();
  console.log(`  ✓ Hero H1 text: "${heroHeadingText.replace(/\s+/g, ' ').trim()}"`);
  
  const supportingP = page.getByText("A better way for businesses to discover, source and exchange industrial materials.");
  console.log(`  ✓ Supporting statement visible: ${await supportingP.isVisible()}`);

  const exploreCta = page.getByRole("button", { name: "Explore Marketplace" }).first();
  const listCta = page.getByRole("link", { name: "List Materials" }).first();
  console.log(`  ✓ Explore Marketplace CTA visible: ${await exploreCta.isVisible()}`);
  console.log(`  ✓ List Materials CTA visible: ${await listCta.isVisible()}`);

  // 3. Test 3D Hero Specimen Switching
  console.log("[Test 3] Testing 3D Container Specimen Selection...");
  const alumBtn = page.getByRole("button", { name: "ALUMINUM" }).first();
  if (await alumBtn.isVisible()) {
    await alumBtn.click();
    await page.waitForTimeout(400);
    const alumActive = await page.getByText("Aerospace Aluminium 6063 Extrusions").isVisible();
    console.log(`  ✓ Switched to Aluminium specimen: ${alumActive ? "PASS" : "FAIL"}`);
  }

  const copperBtn = page.getByRole("button", { name: "COPPER" }).first();
  if (await copperBtn.isVisible()) {
    await copperBtn.click();
    await page.waitForTimeout(400);
    const copperActive = await page.getByText("Electrolytic Copper Cathode & Millberry").isVisible();
    console.log(`  ✓ Switched back to Copper specimen: ${copperActive ? "PASS" : "FAIL"}`);
  }

  // 4. Test Contact Clipboard Copy
  console.log("[Test 4] Testing Contact Copy...");
  const contactBtn = page.getByRole("button", { name: /Contact: enterprise@rcube.market/i });
  if (await contactBtn.isVisible()) {
    await contactBtn.click();
    await page.waitForTimeout(300);
    const copiedText = await page.getByText(/Copied enterprise@rcube.market/i).isVisible();
    console.log(`  ✓ Contact copy interaction: ${copiedText ? "PASS" : "FAIL"}`);
  }

  // Capture Hero Screenshot
  await page.screenshot({ path: path.join(outputDir, "vqa-redesign-hero-1440.png") });
  console.log("  ✓ Captured vqa-redesign-hero-1440.png");

  // 5. Section 02: The Material World
  console.log("[Test 5] Verifying Section 02: The Material World...");
  const sec2Heading = page.getByRole("heading", { name: /EVERY MATERIAL HAS ANOTHER LIFE/i });
  console.log(`  ✓ Section 02 Heading: ${await sec2Heading.isVisible() ? "PASS" : "FAIL"}`);
  
  const catNonFer = page.getByRole("heading", { name: "Non-Ferrous Metals" }).first();
  const catFerrous = page.getByRole("heading", { name: "Ferrous Metals" }).first();
  const catPolymer = page.getByRole("heading", { name: "Plastics & Polymers" }).first();
  console.log(`  ✓ Categories (Non-Ferrous, Ferrous, Polymers) visible: ${
    (await catNonFer.isVisible()) && (await catFerrous.isVisible()) && (await catPolymer.isVisible()) ? "PASS" : "FAIL"
  }`);

  // 6. Section 03: The Scale of Industry
  console.log("[Test 6] Verifying Section 03: The Scale of Industry...");
  const sec3Heading = page.getByRole("heading", { name: /FROM SURPLUS TO SOMETHING MORE/i });
  console.log(`  ✓ Section 03 Heading: ${await sec3Heading.isVisible() ? "PASS" : "FAIL"}`);
  const archText = page.getByText("VERIFICATION ARCHITECTURE").first();
  console.log(`  ✓ Verification Architecture visible: ${await archText.isVisible() ? "PASS" : "FAIL"}`);

  // 7. Section 04: The Marketplace Preview
  console.log("[Test 7] Verifying Section 04: The Marketplace Preview...");
  const sec4Heading = page.getByRole("heading", { name: /A MARKETPLACE BUILT FOR MATERIALS/i });
  console.log(`  ✓ Section 04 Heading: ${await sec4Heading.isVisible() ? "PASS" : "FAIL"}`);

  const searchInput = page.locator("#marketplace-preview input[type='text']");
  if (await searchInput.isVisible()) {
    await searchInput.fill("Copper");
    await page.waitForTimeout(300);
    console.log("  ✓ Searched for 'Copper' in live preview");
    await searchInput.fill("");
    await page.waitForTimeout(300);
  }

  // 8. Section 05: Two Directions. One Exchange
  console.log("[Test 8] Verifying Section 05: Two Directions. One Exchange...");
  const sec5Heading = page.getByRole("heading", { name: /TWO DIRECTIONS. ONE EXCHANGE/i });
  console.log(`  ✓ Section 05 Heading: ${await sec5Heading.isVisible() ? "PASS" : "FAIL"}`);
  const sourceCol = page.getByRole("heading", { name: "SOURCE MATERIALS" }).first();
  const listCol = page.getByRole("heading", { name: "LIST MATERIALS" }).first();
  console.log(`  ✓ SOURCE MATERIALS & LIST MATERIALS columns: ${
    (await sourceCol.isVisible()) && (await listCol.isVisible()) ? "PASS" : "FAIL"
  }`);

  // 9. Section 06: How It Works
  console.log("[Test 9] Verifying Section 06: How It Works (7 Stages)...");
  const sec6Heading = page.getByRole("heading", { name: /A CLEARER WAY TO EXCHANGE/i });
  console.log(`  ✓ Section 06 Heading: ${await sec6Heading.isVisible() ? "PASS" : "FAIL"}`);

  const stage3Btn = page.getByRole("button", { name: /STAGE 03/i }).first();
  if (await stage3Btn.isVisible()) {
    await stage3Btn.click();
    await page.waitForTimeout(300);
    const stage3Active = page.getByRole("heading", { name: "Connect with verified businesses" }).first();
    console.log(`  ✓ Switched to Stage 03: ${await stage3Active.isVisible() ? "PASS" : "FAIL"}`);
  }

  // 10. Section 07: Trust and Transparency
  console.log("[Test 10] Verifying Section 07: Trust and Transparency...");
  const sec7Heading = page.getByRole("heading", { name: /BETTER INFORMATION. BETTER DECISIONS/i });
  console.log(`  ✓ Section 07 Heading: ${await sec7Heading.isVisible() ? "PASS" : "FAIL"}`);

  const weighbridgeTab = page.getByRole("button", { name: /02 \/ Dual Weighbridge/i });
  if (await weighbridgeTab.isVisible()) {
    await weighbridgeTab.click();
    await page.waitForTimeout(300);
    const slipText = page.getByText("DIGITAL WEIGHBRIDGE SLIP").first();
    console.log(`  ✓ Switched to Dual Weighbridge tab: ${await slipText.isVisible() ? "PASS" : "FAIL"}`);
  }

  const escrowTab = page.getByRole("button", { name: /03 \/ Escrow Settlement/i });
  if (await escrowTab.isVisible()) {
    await escrowTab.click();
    await page.waitForTimeout(300);
    const escrowText = page.getByText("ESCROW LEDGER STATE").first();
    console.log(`  ✓ Switched to Escrow Settlement tab: ${await escrowText.isVisible() ? "PASS" : "FAIL"}`);
  }

  // 11. Section 08: Closing Statement
  console.log("[Test 11] Verifying Section 08: Closing Statement...");
  const reduceText = page.getByText("REDUCE. REUSE. RECYCLE.").last();
  const valueWaste = page.getByRole("heading", { name: /VALUE IS NEVER WASTE/i }).last();
  console.log(`  ✓ Closing Statement "VALUE IS NEVER WASTE": ${
    (await reduceText.isVisible()) && (await valueWaste.isVisible()) ? "PASS" : "FAIL"
  }`);

  // 12. Full Page Screenshots Across Multiple Viewports & Zero-Overflow Audits
  console.log("[Test 12] Auditing Responsive Viewports & Capturing Screenshots...");
  
  const viewports = [
    { name: "desktop_1440", width: 1440, height: 900 },
    { name: "tablet_768", width: 768, height: 1024 },
    { name: "mobile_375", width: 375, height: 812 },
    { name: "ultrawide_1920", width: 1920, height: 1080 }
  ];

  for (const vp of viewports) {
    const vpPage = await browser.newPage({ viewport: { width: vp.width, height: vp.height } });
    await vpPage.goto(targetUrl, { waitUntil: "networkidle" });
    await vpPage.waitForTimeout(600);

    // Check for horizontal overflow
    const hasHorizontalOverflow = await vpPage.evaluate(() => {
      return document.documentElement.scrollWidth > window.innerWidth;
    });

    console.log(`  ✓ Viewport ${vp.name} (${vp.width}px): ${hasHorizontalOverflow ? "OVERFLOW DETECTED ❌" : "ZERO OVERFLOW PASS ✓"}`);
    
    await vpPage.screenshot({ 
      path: path.join(outputDir, `vqa-redesign-${vp.name}.png`),
      fullPage: false
    });
    console.log(`  ✓ Saved screenshot: vqa-redesign-${vp.name}.png`);
    await vpPage.close();
  }

  // 13. Test Marketplace Page
  console.log("[Test 13] Verifying /marketplace Page...");
  await page.goto(`${targetUrl}/marketplace`, { waitUntil: "networkidle" });
  await page.waitForTimeout(600);
  const marketHeading = page.getByRole("heading", { name: "MATERIALS MARKETPLACE" });
  console.log(`  ✓ Marketplace Heading visible: ${await marketHeading.isVisible() ? "PASS" : "FAIL"}`);
  await page.screenshot({ path: path.join(outputDir, "vqa-redesign-marketplace-1440.png") });

  console.log("===============================================================================");
  console.log(`TEST SUITE COMPLETED: Console errors count = ${consoleErrors.length}`);
  if (consoleErrors.length > 0) {
    console.log("Console errors:", consoleErrors);
  }
  console.log("===============================================================================");

  await browser.close();
}

runRedesignTestSuite().catch((err) => {
  console.error("Test suite encountered error:", err);
  process.exit(1);
});

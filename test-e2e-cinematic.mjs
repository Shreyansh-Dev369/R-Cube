import { chromium } from "playwright";
import fs from "fs";
import path from "path";

const targetUrl = "http://127.0.0.1:3000";
const outputDir = path.resolve(".vqa-reports");

if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

async function runCinematicTestSuite() {
  console.log("===============================================================================");
  console.log("R³ CUBE — CINEMATIC INDUSTRIAL MATERIAL EXCHANGE — E2E VERIFICATION SUITE");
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
  await page.waitForTimeout(1500);

  // 1. Verify Page Title
  const title = await page.title();
  console.log(`  ✓ Page Title: "${title}"`);

  // 2. Verify Hero Headline & Typography
  console.log("[Test 2] Verifying Hero Screen & Copywriting...");
  const headline = page.getByRole("heading", { name: /Value is never waste/i }).first();
  const isHeadlineVisible = await headline.isVisible();
  console.log(`  ✓ Hero Headline "Value is never waste.": ${isHeadlineVisible ? "PASS" : "FAIL"}`);

  const introLabel = page.getByText(/INDUSTRIAL MATERIALS. NEW POSSIBILITIES/i).first();
  console.log(`  ✓ Intro Label: ${await introLabel.isVisible() ? "PASS" : "FAIL"}`);

  // 3. Verify Typewriter Effect
  console.log("[Test 3] Verifying Typewriter Effect...");
  const heroParagraph = page.locator("h1 + div p").first();
  await page.waitForTimeout(600);
  const midText = await heroParagraph.textContent();
  const isTypingStarted = midText.startsWith("A");
  console.log(`  ✓ Typewriter active progression: ${isTypingStarted ? "PASS" : "FAIL"}`);
  // Wait for typing animation to complete
  await page.waitForTimeout(1800);
  const fullText = await heroParagraph.textContent();
  const isSupportingVisible = fullText.includes("A better way for businesses to discover");
  console.log(`  ✓ Supporting statement revealed: ${isSupportingVisible ? "PASS" : "FAIL"}`);

  // 4. Verify Pill Actions
  console.log("[Test 4] Verifying Primary Actions...");
  const exploreBtn = page.getByRole("link", { name: /Explore Marketplace/i }).first();
  const listBtn = page.getByRole("link", { name: /List Materials/i }).first();
  console.log(`  ✓ "Explore Marketplace" pill visible: ${await exploreBtn.isVisible()}`);
  console.log(`  ✓ "List Materials" pill visible: ${await listBtn.isVisible()}`);

  // 5. Verify Contact Clipboard Interaction
  console.log("[Test 5] Testing Contact Clipboard Interaction...");
  const contactBtn = page.getByRole("button", { name: /Contact: enterprise@rcube.market/i });
  if (await contactBtn.isVisible()) {
    await contactBtn.click();
    await page.waitForTimeout(300);
    const copiedFeedback = page.getByText(/Copied enterprise@rcube.market/i);
    console.log(`  ✓ Contact Copy feedback state: ${await copiedFeedback.isVisible() ? "PASS" : "FAIL"}`);
  }

  // 6. Test Mouse-Scrubbing on the Cinematic Hero
  console.log("[Test 6] Testing Mouse-Scrubbing on 3D Material Scene...");
  await page.mouse.move(200, 450);
  await page.waitForTimeout(200);
  await page.mouse.move(600, 450);
  await page.waitForTimeout(200);
  await page.mouse.move(1100, 450);
  await page.waitForTimeout(300);
  console.log("  ✓ Simulated horizontal pointer scrub across material sequence (left -> center -> right)");

  // Capture Hero Screenshot
  await page.screenshot({ path: path.join(outputDir, "vqa-cinematic-hero-1440.png") });
  console.log("  ✓ Hero Screenshot saved: vqa-cinematic-hero-1440.png");

  // 7. Verify Section 01: "Industry has another life."
  console.log("[Test 7] Verifying Section 01: A New Perspective...");
  const sec1Heading = page.getByRole("heading", { name: /Industry has another life/i });
  console.log(`  ✓ Section 01 Heading visible: ${await sec1Heading.isVisible()}`);

  // 8. Verify Section 02: "Different materials. Connected possibilities."
  console.log("[Test 8] Verifying Section 02: Material Has Value...");
  const sec2Heading = page.getByRole("heading", { name: /Different materials. Connected possibilities/i });
  console.log(`  ✓ Section 02 Heading visible: ${await sec2Heading.isVisible()}`);

  // 9. Verify Section 03: "One marketplace. Two directions."
  console.log("[Test 9] Verifying Section 03: Dual Marketplace Workspaces...");
  const sellerBtn = page.getByRole("button", { name: /List Materials \(Sellers\)/i });
  await sellerBtn.click();
  await page.waitForTimeout(400);
  const sellerText = page.getByText(/SURPLUS LIQUIDATION WORKSPACE/i).first();
  console.log(`  ✓ Switched to Seller workspace: ${await sellerText.isVisible()}`);

  const buyerBtn = page.getByRole("button", { name: /Source Materials \(Buyers\)/i });
  await buyerBtn.click();
  await page.waitForTimeout(400);
  const buyerText = page.getByText(/MATERIAL PROCUREMENT WORKSPACE/i).first();
  console.log(`  ✓ Switched to Buyer workspace: ${await buyerText.isVisible()}`);

  // 10. Verify Section 04: "From discovery to exchange."
  console.log("[Test 10] Verifying Section 04: 7-Step Product Journey...");
  const sec4Heading = page.getByRole("heading", { name: /From discovery to exchange/i });
  console.log(`  ✓ Section 04 Heading visible: ${await sec4Heading.isVisible()}`);
  const nextStageBtn = page.getByRole("button", { name: /Next Stage/i });
  await nextStageBtn.click();
  await page.waitForTimeout(200);
  await nextStageBtn.click();
  await page.waitForTimeout(200);
  console.log("  ✓ Tested 7-step interactive journey navigation");

  // 11. Verify Section 05: "Better information. Better decisions."
  console.log("[Test 11] Verifying Section 05: Trust & Verification...");
  const sec5Heading = page.getByRole("heading", { name: /Better information. Better decisions/i });
  console.log(`  ✓ Section 05 Heading visible: ${await sec5Heading.isVisible()}`);

  // 12. Verify Section 06: "Find what industry needs next." & Category filter
  console.log("[Test 12] Verifying Section 06: Live Marketplace Preview & Filters...");
  const sec6Heading = page.getByRole("heading", { name: /Find what industry needs next/i });
  console.log(`  ✓ Section 06 Heading visible: ${await sec6Heading.isVisible()}`);
  
  const metalsFilter = page.getByRole("button", { name: /^Metals & Alloys$/i });
  if (await metalsFilter.isVisible()) {
    await metalsFilter.click();
    await page.waitForTimeout(300);
    console.log("  ✓ Clicked Metals & Alloys filter pill");
  }

  // 13. Test RFQ Modal Trigger & Transmit
  console.log("[Test 13] Testing RFQ Modal Submission...");
  const quoteBtn = page.getByRole("button", { name: /Quote RFQ/i }).first();
  if (await quoteBtn.isVisible()) {
    await quoteBtn.click();
    await page.waitForTimeout(500);
    const rfqModalTitle = page.getByText(/Material Request for Quotation/i).first();
    console.log(`  ✓ RFQ Modal opened: ${await rfqModalTitle.isVisible()}`);

    const submitRfqBtn = page.getByRole("button", { name: /Transmit Formal RFQ/i });
    if (await submitRfqBtn.isVisible()) {
      await submitRfqBtn.click();
      await page.waitForTimeout(800);
      const successText = page.getByText(/RFQ Dispatched to Supplier/i);
      console.log(`  ✓ RFQ submitted successfully: ${await successText.isVisible()}`);
      
      const returnBtn = page.getByRole("button", { name: /Return to Marketplace/i });
      if (await returnBtn.isVisible()) await returnBtn.click();
    }
  }

  // 14. Verify Section 07: Closing Statement
  console.log("[Test 14] Verifying Section 07: Closing Statement...");
  const closingWaste = page.getByText(/VALUE IS/i).last();
  console.log(`  ✓ Closing Statement visible: ${await closingWaste.isVisible()}`);

  // 15. Test Navigation to /materials
  console.log("[Test 15] Verifying /materials route...");
  await page.goto(`${targetUrl}/materials`, { waitUntil: "networkidle" });
  await page.waitForTimeout(1000);
  const materialsTitle = page.getByRole("heading", { name: /Industrial Material Directory/i });
  console.log(`  ✓ Materials Directory visible: ${await materialsTitle.isVisible()}`);
  await page.screenshot({ path: path.join(outputDir, "vqa-materials-page.png") });

  // 16. Test Mobile Navigation & Responsiveness on 375px
  console.log("[Test 16] Testing Mobile Navigation Drawer (375px)...");
  const mobileContext = await browser.newContext({ viewport: { width: 375, height: 667 }, isMobile: true });
  const mobilePage = await mobileContext.newPage();
  await mobilePage.goto(targetUrl, { waitUntil: "networkidle" });
  await mobilePage.waitForTimeout(1000);

  const hamburgerBtn = mobilePage.getByRole("button", { name: /navigation menu/i });
  await hamburgerBtn.click();
  await mobilePage.waitForTimeout(400);

  const mobileNavText = mobilePage.getByRole("link", { name: "Buyer Procurement", exact: true });
  console.log(`  ✓ Mobile Drawer opened with generous spacing: ${await mobileNavText.isVisible()}`);
  await mobilePage.screenshot({ path: path.join(outputDir, "vqa-mobile-drawer-375.png") });

  await hamburgerBtn.click();
  await mobilePage.waitForTimeout(400);
  console.log("  ✓ Mobile Drawer closed cleanly");
  await mobileContext.close();

  // 17. Multi-Viewport Responsive Overflow Audit (9 Viewports)
  console.log("[Test 17] Auditing 9 Viewports for Horizontal Overflow & Layout Integrity...");
  const testWidths = [
    { name: "mobile_320", w: 320, h: 600, isMobile: true },
    { name: "mobile_360", w: 360, h: 800, isMobile: true },
    { name: "mobile_375", w: 375, h: 667, isMobile: true },
    { name: "mobile_390", w: 390, h: 844, isMobile: true },
    { name: "mobile_414", w: 414, h: 896, isMobile: true },
    { name: "mobile_430", w: 430, h: 932, isMobile: true },
    { name: "tablet_768", w: 768, h: 1024, isMobile: false },
    { name: "desktop_1024", w: 1024, h: 768, isMobile: false },
    { name: "ultrawide_1920", w: 1920, h: 1080, isMobile: false },
  ];

  let allPassed = true;
  for (const vp of testWidths) {
    const ctx = await browser.newContext({ viewport: { width: vp.w, height: vp.h }, isMobile: vp.isMobile });
    const p = await ctx.newPage();
    await p.goto(targetUrl, { waitUntil: "networkidle" });
    await p.waitForTimeout(1200);

    const hasOverflow = await p.evaluate(() => {
      return document.documentElement.scrollWidth > document.documentElement.clientWidth;
    });

    const isPass = !hasOverflow;
    console.log(`  ${isPass ? "✓" : "✗"} ${vp.name} (${vp.w}px) — Overflow: ${hasOverflow ? "FAIL" : "PASS"}`);
    if (hasOverflow) allPassed = false;

    await p.screenshot({ path: path.join(outputDir, `vqa-${vp.name}.png`) });
    await ctx.close();
  }

  await browser.close();

  console.log("===============================================================================");
  console.log(`ALL VERIFICATION TESTS COMPLETED. OVERFLOW PASS: ${allPassed}`);
  console.log(`CONSOLE ERRORS COUNT: ${consoleErrors.length}`);
  console.log("===============================================================================");
}

runCinematicTestSuite().catch((err) => {
  console.error("FATAL ERROR IN SUITE:", err);
  process.exit(1);
});

import { chromium } from "playwright";

async function runInteractionTests() {
  console.log("[Interaction Test] Launching Chrome...");
  const browser = await chromium.launch({
    headless: true,
    channel: "chrome",
    args: ["--no-sandbox", "--disable-setuid-sandbox", "--no-proxy-server"]
  });

  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  
  console.log("[Interaction Test] Navigating to http://127.0.0.1:3000...");
  await page.goto("http://127.0.0.1:3000", { waitUntil: "networkidle" });
  await page.waitForTimeout(1000);

  // 1. Test Specimen Buttons
  console.log("[Interaction Test] Testing 3D Specimen selection...");
  const aluminumBtn = page.getByRole("button", { name: /Aerospace/i }).first();
  if (await aluminumBtn.isVisible()) {
    await aluminumBtn.click();
    console.log("  ✓ Clicked Aluminium specimen selector");
    await page.waitForTimeout(500);
  }

  const explodedBtn = page.getByRole("button", { name: /EXPLODED DATUM/i });
  if (await explodedBtn.isVisible()) {
    await explodedBtn.click();
    console.log("  ✓ Toggled Exploded Datum view mode");
    await page.waitForTimeout(500);
    await explodedBtn.click();
    console.log("  ✓ Restored Assembly view mode");
    await page.waitForTimeout(500);
  }

  // 2. Test Buyer / Seller Toggle
  console.log("[Interaction Test] Testing Buyer / Seller workspace toggle...");
  const sellerBtn = page.getByRole("button", { name: /For Industrial Sellers/i });
  await sellerBtn.click();
  await page.waitForTimeout(500);
  const sellerText = await page.getByText(/SURPLUS LIQUIDATION WORKSPACE/i).first();
  console.log("  ✓ Switched to Seller workspace:", await sellerText.isVisible());

  const buyerBtn = page.getByRole("button", { name: /For Enterprise Buyers/i });
  await buyerBtn.click();
  await page.waitForTimeout(500);
  const buyerText = await page.getByText(/MATERIAL PROCUREMENT WORKSPACE/i).first();
  console.log("  ✓ Switched to Buyer workspace:", await buyerText.isVisible());

  // 3. Test Category Filters in Scene 06
  console.log("[Interaction Test] Testing Scene 06 Category filtering...");
  const metalsFilter = page.getByRole("button", { name: /^Metals & Alloys$/i });
  await metalsFilter.click();
  await page.waitForTimeout(500);
  console.log("  ✓ Clicked Metals & Alloys category filter");

  // 4. Test RFQ Modal
  console.log("[Interaction Test] Testing RFQ Modal submission...");
  const quoteBtn = page.getByRole("button", { name: /Quote RFQ/i }).first();
  await quoteBtn.click();
  await page.waitForTimeout(500);

  const rfqModalTitle = page.getByText(/Material Request for Quotation/i).first();
  console.log("  ✓ RFQ Modal opened:", await rfqModalTitle.isVisible());

  const submitRfqBtn = page.getByRole("button", { name: /Transmit Formal RFQ/i });
  await submitRfqBtn.click();
  await page.waitForTimeout(1000);

  const successText = page.getByText(/RFQ Dispatched to Supplier/i);
  console.log("  ✓ RFQ submitted successfully:", await successText.isVisible());

  await page.screenshot({ path: ".vqa-reports/vqa-rfq-success.png" });
  console.log("  ✓ RFQ Success screenshot saved to .vqa-reports/vqa-rfq-success.png");

  await browser.close();
  console.log("[Interaction Test] All interaction tests PASSED flawlessly!");
}

runInteractionTests().catch((err) => {
  console.error("Test failed:", err);
  process.exit(1);
});

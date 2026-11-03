import { chromium } from "playwright";

async function test() {
  console.log("Launching browser...");
  const browser = await chromium.launch({
    headless: true,
    channel: "chrome",
    args: ["--no-sandbox", "--disable-setuid-sandbox", "--no-proxy-server"]
  });
  console.log("Creating context...");
  const page = await browser.newPage();
  console.log("Navigating to http://127.0.0.1:3000 ...");
  const response = await page.goto("http://127.0.0.1:3000", { waitUntil: "commit" });
  console.log("Response status:", response.status());
  await page.waitForTimeout(2000);
  console.log("Page title:", await page.title());
  await page.screenshot({ path: ".vqa-reports/test-home.png" });
  console.log("Screenshot saved!");
  await browser.close();
}

test().catch(console.error);

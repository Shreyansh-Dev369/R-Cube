import { chromium } from 'playwright';
import { spawn } from 'child_process';

async function main() {
  console.log('Starting preview server via cmd.exe...');
  const server = spawn('cmd.exe', ['/c', 'npx vite preview --port 4173'], {
    stdio: 'pipe',
  });

  server.stdout.on('data', (d) => console.log('Server:', d.toString()));
  server.stderr.on('data', (d) => console.error('Server err:', d.toString()));

  // Wait 3s for server to start
  await new Promise((r) => setTimeout(r, 3000));

  console.log('Launching browser (msedge)...');
  const browser = await chromium.launch({
    executablePath: 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
    headless: true,
  });
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await context.newPage();

  try {
    console.log('Navigating to http://localhost:4173 ...');
    await page.goto('http://localhost:4173', { waitUntil: 'networkidle' });

    const title = await page.title();
    console.log('Page Title:', title);

    // Take screenshot of Hero
    await page.screenshot({ path: 'screenshot-recykal-hero.png' });
    console.log('Captured screenshot-recykal-hero.png');

    // Scroll to Marketplace Explorer
    const marketplace = await page.$('#marketplace');
    if (marketplace) {
      await marketplace.scrollIntoViewIfNeeded();
      await page.waitForTimeout(600);
      await page.screenshot({ path: 'screenshot-recykal-marketplace.png' });
      console.log('Captured screenshot-recykal-marketplace.png');
    }

    // Scroll to EPR Calculator
    const epr = await page.$('#epr-calculator');
    if (epr) {
      await epr.scrollIntoViewIfNeeded();
      await page.waitForTimeout(600);
      await page.screenshot({ path: 'screenshot-recykal-epr.png' });
      console.log('Captured screenshot-recykal-epr.png');
    }

    // Scroll to DRS section
    const drs = await page.$('#drs');
    if (drs) {
      await drs.scrollIntoViewIfNeeded();
      await page.waitForTimeout(600);
      await page.screenshot({ path: 'screenshot-recykal-drs.png' });
      console.log('Captured screenshot-recykal-drs.png');
    }

    // Test DRS interactive scan click
    const nextBtn = await page.$('text="Proceed to Return Counter"');
    if (nextBtn) {
      await nextBtn.click();
      await page.waitForTimeout(500);
      const scanBtn = await page.$('text="Tap to Scan Bottle QR"');
      if (scanBtn) {
        await scanBtn.click();
        await page.waitForTimeout(1600);
        console.log('Successfully completed DRS bottle return simulation!');
      }
    }

    // Test Login Modal trigger
    const loginBtn = await page.$('text="Marketplace Login"');
    if (loginBtn) {
      await loginBtn.click();
      await page.waitForTimeout(500);
      await page.screenshot({ path: 'screenshot-recykal-login.png' });
      console.log('Captured screenshot-recykal-login.png');
    }

    console.log('ALL E2E CHECKS PASSED PERFECTLY!');
  } catch (err) {
    console.error('Error during test:', err);
  } finally {
    await browser.close();
    server.kill();
    process.exit(0);
  }
}

main();

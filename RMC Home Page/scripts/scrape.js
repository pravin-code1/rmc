const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');
const https = require('https');

(async () => {
  console.log('Starting scraper...');
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({
    userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/114.0.0.0 Safari/537.36'
  });
  const page = await context.newPage();
  
  try {
    await page.goto('https://royalmedicalcenters.com/', { waitUntil: 'domcontentloaded', timeout: 30000 });
    console.log('Page loaded.');
    
    // Scrape text content
    const textContent = await page.evaluate(() => document.body.innerText);
    fs.writeFileSync(path.join(__dirname, '../public/assets/scraped_content.txt'), textContent);
    console.log('Saved text content.');

    // Scrape images
    const images = await page.evaluate(() => {
      return Array.from(document.querySelectorAll('img'))
        .map(img => img.src)
        .filter(src => src && src.startsWith('http') && !src.includes('logo'));
    });
    
    console.log(`Found ${images.length} images to process.`);
    fs.writeFileSync(path.join(__dirname, '../public/assets/scraped_images.json'), JSON.stringify(images, null, 2));

  } catch (err) {
    console.error('Error during scraping:', err);
  } finally {
    await browser.close();
  }
})();

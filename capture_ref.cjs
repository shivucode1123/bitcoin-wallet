const puppeteer = require('puppeteer');
const path = require('path');

(async () => {
  const browser = await puppeteer.launch({ headless: true, args: ['--no-sandbox', '--disable-setuid-sandbox'] });
  const page = await browser.newPage();
  await page.setViewport({ width: 1280, height: 800 });

  console.log('Navigating...');
  await page.goto('https://wallettemplate.framer.website/', { waitUntil: 'networkidle2', timeout: 30000 });
  await new Promise(r => setTimeout(r, 4000));

  await page.screenshot({ path: path.join(__dirname, 'ref_0.png') });
  console.log('Shot 0% done');

  await page.evaluate(() => window.scrollTo(0, 600));
  await new Promise(r => setTimeout(r, 1200));
  await page.screenshot({ path: path.join(__dirname, 'ref_25.png') });
  console.log('Shot 25% done');

  await page.evaluate(() => window.scrollTo(0, 1200));
  await new Promise(r => setTimeout(r, 1200));
  await page.screenshot({ path: path.join(__dirname, 'ref_50.png') });
  console.log('Shot 50% done');

  await page.evaluate(() => window.scrollTo(0, 1800));
  await new Promise(r => setTimeout(r, 1200));
  await page.screenshot({ path: path.join(__dirname, 'ref_75.png') });
  console.log('Shot 75% done');

  const info = await page.evaluate(() => {
    window.scrollTo(0, 0);
    const els = [...document.querySelectorAll('h1, h2, h3, p, button')].map(el => ({
      tag: el.tagName,
      text: el.innerText?.trim().substring(0, 120),
      top: Math.round(el.getBoundingClientRect().top),
      left: Math.round(el.getBoundingClientRect().left),
      w: Math.round(el.getBoundingClientRect().width),
      h: Math.round(el.getBoundingClientRect().height),
      color: window.getComputedStyle(el).color,
      fontSize: window.getComputedStyle(el).fontSize,
      fontWeight: window.getComputedStyle(el).fontWeight,
    })).filter(x => x.text && x.w > 0 && x.h > 0).slice(0, 30);
    return { pageHeight: document.body.scrollHeight, els };
  });

  console.log('Page height:', info.pageHeight);
  console.log('Elements:');
  info.els.forEach(e => console.log(`  [${e.tag}] "${e.text}" top:${e.top} left:${e.left} size:${e.fontSize} weight:${e.fontWeight} color:${e.color}`));

  await browser.close();
  console.log('All done!');
})();

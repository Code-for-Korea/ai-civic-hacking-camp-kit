// 슬라이드와 인쇄물을 PDF로 만들어 dist/ 에 저장해요. (MIT License)
//
//   npm install
//   npx playwright install chromium   # 처음 한 번
//   npm run build
//
// 인터넷이 막힌 곳에서는 Pretendard 글꼴 파일 경로를 알려 주면 그 글꼴로 만들어요.
//   PRETENDARD_FONT=/path/to/PretendardVariable.woff2 npm run build

import { chromium } from 'playwright';
import { mkdir, readdir } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';
import path from 'node:path';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const localFont = process.env.PRETENDARD_FONT;

const jobs = [{ src: 'slides/index.html', out: 'slides.pdf' }];
for (const f of (await readdir(path.join(root, 'printables'))).sort()) {
  if (f.endsWith('.html')) jobs.push({ src: `printables/${f}`, out: `printables/${f.replace(/\.html$/, '.pdf')}` });
}

await mkdir(path.join(dist, 'printables'), { recursive: true });
const browser = await chromium.launch();
const page = await browser.newPage();

for (const job of jobs) {
  const file = path.join(root, job.src);
  if (!existsSync(file)) continue;
  await page.goto(pathToFileURL(file).href, { waitUntil: 'load' });
  if (localFont) {
    await page.addStyleTag({
      content: `@font-face{font-family:'Pretendard Variable';src:url('${pathToFileURL(localFont).href}') format('woff2');font-weight:45 920;}`,
    });
  }
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(300);
  await page.pdf({ path: path.join(dist, job.out), preferCSSPageSize: true, printBackground: true });
  console.log('✓', job.out);
}

await browser.close();
console.log(`\nPDF를 ${path.relative(process.cwd(), dist) || 'dist'}/ 에 만들었어요.`);

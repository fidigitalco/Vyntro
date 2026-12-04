#!/usr/bin/env node
/**
 * Builds the hosted privacy policy pages from src/data/privacy/<lang>.json —
 * the same sources the in-app Privacy screen uses — so the hosted pages
 * (needed for App Store Connect / Google Play) never drift from the app.
 *   en.json → docs/privacy-policy.html
 *   ru.json → docs/privacy-policy-ru.html (likewise az, tr)
 * Usage: npm run privacy:html
 */
/* global __dirname */
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const LANGS = ['en', 'ru', 'az', 'tr'];

function build(lang) {
  const source = `src/data/privacy/${lang}.json`;
  const p = JSON.parse(fs.readFileSync(path.join(root, source), 'utf8'));

  const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const fill = (s) => s.replace(/\{developerName\}/g, p.developerName).replace(/\{contactEmail\}/g, p.contactEmail);
  const linkify = (s) => s.replace(/https:\/\/[^\s,)]+[^\s,).]/g, (u) => `<a href="${u}">${u}</a>`);
  const para = (s) => `<p>${linkify(esc(fill(s)))}</p>`;

  const sections = p.sections
    .map(
      (s) => `<section>
  <h2>${esc(s.heading)}</h2>
  ${(s.paragraphs || []).map(para).join('\n  ')}
  ${s.bullets ? `<ul>${s.bullets.map((b) => `<li>${linkify(esc(fill(b)))}</li>`).join('')}</ul>` : ''}
  ${(s.after || []).map(para).join('\n  ')}
</section>`,
    )
    .join('\n');

  const html = `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(p.title)}</title>
<style>
  :root { --bg:#050807; --surface:#0C1210; --text:#EEF4F0; --muted:#9CAAA2; --accent:#3DDC97; --divider:#1C2823; }
  @media (prefers-color-scheme: light) { :root { --bg:#ffffff; --surface:#f4f7f5; --text:#0d1a12; --muted:#4a5a50; --accent:#0f8a43; --divider:#d9e3dc; } }
  body { margin:0; background:var(--bg); color:var(--text); font:16px/1.6 -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; }
  main { max-width:760px; margin:0 auto; padding:40px 16px 64px; }
  h1 { font-size:30px; line-height:1.2; margin:0 0 4px; }
  h2 { font-size:19px; margin:32px 0 8px; }
  .meta { color:var(--muted); margin:0 0 24px; }
  .intro { background:var(--surface); border:1px solid var(--divider); border-radius:14px; padding:16px 20px; }
  p, li { color:var(--muted); }
  a { color:var(--accent); }
  ul { padding-left:22px; }
</style>
</head>
<body>
<main>
  <h1>${esc(p.title)}</h1>
  <p class="meta">${esc(p.effectiveLabel || 'Effective')} ${esc(p.effectiveDate)}</p>
  <div class="intro">${para(p.intro)}</div>
  ${sections}
</main>
</body>
</html>
`;

  const out = lang === 'en' ? 'docs/privacy-policy.html' : `docs/privacy-policy-${lang}.html`;
  fs.writeFileSync(path.join(root, out), html);
  const placeholders = (html.match(/\[(DEVELOPER OR COMPANY NAME|CONTACT EMAIL)\]/g) || []).length;
  console.log(`Wrote ${out}${placeholders ? ` — WARNING: ${placeholders} placeholder(s) still need real values in ${source}` : ''}`);
}

fs.mkdirSync(path.join(root, 'docs'), { recursive: true });
for (const lang of LANGS) {
  if (fs.existsSync(path.join(root, `src/data/privacy/${lang}.json`))) build(lang);
}

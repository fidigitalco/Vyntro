#!/usr/bin/env node
/**
 * Builds the hosted privacy policy pages from src/data/privacy/<lang>.json —
 * the same sources the in-app Privacy screen uses — so the hosted pages
 * (needed for App Store Connect / Google Play) never drift from the app.
 *   en.json → docs/privacy-policy.html
 *   ru.json → docs/privacy-policy-ru.html (likewise every other language)
 * Also writes docs/index.html and docs/delete-account.html (the account deletion
 * page Google Play asks for). Served by GitHub Pages from main /docs.
 * Usage: npm run privacy:html
 */
/* global __dirname */
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const LANG_NAMES = {
  en: 'English', ru: 'Русский', az: 'Azərbaycanca', tr: 'Türkçe', es: 'Español', pt: 'Português',
  fr: 'Français', it: 'Italiano', de: 'Deutsch', pl: 'Polski', uk: 'Українська', id: 'Bahasa Indonesia',
  zh: '中文', ja: '日本語', ko: '한국어', hi: 'हिन्दी',
};
const LANGS = Object.keys(LANG_NAMES);
const fileFor = (lang) => (lang === 'en' ? 'privacy-policy.html' : `privacy-policy-${lang}.html`);
const langNav = (current) =>
  `<nav class="langs">${LANGS.map((l) =>
    l === current ? `<strong>${LANG_NAMES[l]}</strong>` : `<a href="${fileFor(l)}" hreflang="${l}">${LANG_NAMES[l]}</a>`,
  ).join(' · ')}</nav>`;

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
  .langs { font-size:13px; color:var(--muted); margin:0 0 28px; line-height:1.9; }
</style>
</head>
<body>
<main>
  ${langNav(lang)}
  <h1>${esc(p.title)}</h1>
  <p class="meta">${esc(p.effectiveLabel || 'Effective')} ${esc(p.effectiveDate)}</p>
  <div class="intro">${para(p.intro)}</div>
  ${sections}
</main>
</body>
</html>
`;

  const out = `docs/${fileFor(lang)}`;
  fs.writeFileSync(path.join(root, out), html);
  const placeholders = (html.match(/\[(DEVELOPER OR COMPANY NAME|CONTACT EMAIL)\]/g) || []).length;
  console.log(`Wrote ${out}${placeholders ? ` — WARNING: ${placeholders} placeholder(s) still need real values in ${source}` : ''}`);
}

function page(file, title, body) {
  const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<style>
  :root { --bg:#050807; --surface:#0C1210; --text:#EEF4F0; --muted:#9CAAA2; --accent:#3DDC97; --divider:#1C2823; }
  @media (prefers-color-scheme: light) { :root { --bg:#ffffff; --surface:#f4f7f5; --text:#0d1a12; --muted:#4a5a50; --accent:#0f8a43; --divider:#d9e3dc; } }
  body { margin:0; background:var(--bg); color:var(--text); font:16px/1.6 -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; }
  main { max-width:760px; margin:0 auto; padding:40px 16px 64px; }
  h1 { font-size:30px; line-height:1.2; margin:0 0 16px; }
  h2 { font-size:19px; margin:28px 0 8px; }
  p, li { color:var(--muted); }
  a { color:var(--accent); }
  .card { background:var(--surface); border:1px solid var(--divider); border-radius:14px; padding:16px 20px; }
</style>
</head>
<body>
<main>
${body}
</main>
</body>
</html>
`;
  fs.writeFileSync(path.join(root, 'docs', file), html);
  console.log(`Wrote docs/${file}`);
}

fs.mkdirSync(path.join(root, 'docs'), { recursive: true });
for (const lang of LANGS) {
  if (fs.existsSync(path.join(root, `src/data/privacy/${lang}.json`))) build(lang);
}

const en = JSON.parse(fs.readFileSync(path.join(root, 'src/data/privacy/en.json'), 'utf8'));
const email = en.contactEmail;
const developer = en.developerName;

page(
  'index.html',
  'FitFour',
  `  <h1>FitFour</h1>
  <p>Workout log, exercise library, calorie and macro tracker with an AI coach. By ${developer}.</p>
  <ul>
    <li><a href="privacy-policy.html">Privacy Policy</a> (${LANGS.length} languages)</li>
    <li><a href="delete-account.html">Delete your account</a></li>
    <li>Support: <a href="mailto:${email}">${email}</a></li>
  </ul>`,
);

page(
  'delete-account.html',
  'Delete your FitFour account',
  `  <h1>Delete your FitFour account</h1>
  <p>FitFour is developed by ${developer}. You can delete your account and its data at any time.</p>
  <h2>In the app</h2>
  <div class="card"><p>Open FitFour → <strong>Profile</strong> → <strong>Account</strong> → <strong>Delete account</strong>, then confirm. Your account is deleted from our server right away, together with all FitFour data on that device.</p></div>
  <h2>Without the app</h2>
  <p>Email <a href="mailto:${email}?subject=FitFour%20account%20deletion">${email}</a> from the address you signed up with, with the subject “FitFour account deletion”. We delete the account within 30 days and confirm by email.</p>
  <h2>What is deleted</h2>
  <ul>
    <li>Your account: email address, name, password, sign-in links (Apple, Google), sessions and AI coach usage counters.</li>
    <li>Your analytics profile is erased; usage events and crash reports are deleted after at most 180 days.</li>
  </ul>
  <h2>What is not on our server</h2>
  <ul>
    <li>Workouts, food log, body measurements and progress photos are stored only on your device. Uninstalling the app removes them. Backups you made yourself (CSV files, iCloud Drive, Google Drive) stay in your own storage until you delete them.</li>
    <li>Purchase records are kept by Google Play / the App Store and RevenueCat as required for billing and tax law.</li>
  </ul>
  <p><a href="privacy-policy.html">Privacy Policy</a></p>`,
);

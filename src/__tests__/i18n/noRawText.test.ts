/**
 * @jest-environment node
 *
 * Guards against untranslated UI text: scans screens and components for
 * hard-coded English in JSX text, user-facing props and Alert calls.
 * Mark an intentional exception with a trailing `// i18n-ignore` comment.
 */
/* eslint-disable @typescript-eslint/no-require-imports -- Node built-ins without @types/node */
const fs = require('fs');
const path = require('path');
/* eslint-enable @typescript-eslint/no-require-imports */
declare const __dirname: string;

const ROOT: string = path.join(__dirname, '..', '..');
const DIRS = ['app', 'components'];

function files(dir: string): string[] {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((d: { name: string; isDirectory(): boolean }) => {
    const p = path.join(dir, d.name);
    if (d.isDirectory()) return d.name === '__tests__' ? [] : files(p);
    return p.endsWith('.tsx') ? [p] : [];
  });
}

const PROPS = 'label|title|subtitle|description|placeholder|hint|accessibilityLabel|accessibilityHint|body|emptyText|valueLabel|text|dialogTitle';
const RULES: { name: string; re: RegExp }[] = [
  // >Some words<   (JSX text node with letters)
  { name: 'JSX text', re: />\s*[^<>{}\n]*[A-Za-z]{2,}[^<>{}\n]*\s*</ },
  // label="Something" / title={'Something'}
  { name: 'string prop', re: new RegExp(`\\b(${PROPS})=(?:"[^"]*[A-Za-z]{2,}[^"]*"|\\{\\s*'[^']*[A-Za-z]{2,}[^']*'\\s*\\})`) },
  // label: 'Something'  (object literals passed to UI)
  { name: 'object prop', re: new RegExp(`\\b(${PROPS}):\\s*['\`][^'\`]*[A-Za-z]{2,}`) },
  // Alert.alert('Something'
  { name: 'Alert', re: /Alert\.alert\(\s*['`"]/ },
  // JSX text spread across lines: a line that is only words (inside JSX children)
  { name: 'JSX text line', re: /^\s+[A-Z][a-z]+(?:[ ,.'’—-]+[A-Za-z]+){1,}[.!?:]?\s*$/ },
];

describe('no hard-coded UI text', () => {
  const offenders: string[] = [];
  for (const dir of DIRS) {
    for (const file of files(path.join(ROOT, dir))) {
      const lines: string[] = fs.readFileSync(file, 'utf8').split('\n');
      lines.forEach((line: string, i: number) => {
        if (line.includes('i18n-ignore') || /^\s*(\/\/|\*|\/\*)/.test(line) || /^\s*import /.test(line)) return;
        for (const r of RULES) {
          if (r.re.test(line)) offenders.push(`${path.relative(ROOT, file)}:${i + 1} [${r.name}] ${line.trim().slice(0, 100)}`);
        }
      });
    }
  }

  it('every user-visible string comes from a translation key', () => {
    expect(offenders).toEqual([]);
  });
});

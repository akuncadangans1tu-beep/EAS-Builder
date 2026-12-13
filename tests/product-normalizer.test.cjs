// Run with: node tests/product-normalizer.test.cjs
// Covers the VTEC/AWIPS product normalizer ported from eas.tools.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const html = fs.readFileSync('main.html', 'utf8');
const begin = html.indexOf('function normProduct(');
const end = html.indexOf('function phonemeConvert(');
assert(begin >= 0 && end > begin, 'normalizer section found');
const context = {};
vm.createContext(context);
vm.runInContext(html.slice(begin, end), context);
const run = (text, opts) => vm.runInContext(
  `normProduct(${JSON.stringify(text)},${JSON.stringify(opts || {})})`, context);
const product = [
  'TTAA00 KBOX 011200',
  'TTXXRR',
  'BULLETIN - EAS ACTIVATION REQUESTED',
  'TORNADO WARNING',
  'NATIONAL WEATHER SERVICE BOSTON MA',
  '1200 PM EST JAN 1',
  '.TIME...1200 PM EST',
  '* THE NATIONAL WEATHER SERVICE HAS ISSUED A TORNADO WARNING FOR...',
  '  NORTHERN ORANGE COUNTY IN SOUTHEAST NEW YORK',
  '* UNTIL 530 PM EST.',
  '* AT 1155 AM EST... A SEVERE THUNDERSTORM CAPABLE OF PRODUCING A TORNADO...',
  '* LOCATIONS INCLUDE... I-84 NEAR MIDDLETOWN... CALL 845-555-1234 FOR INFO.',
  '/O.NEW.KBOX.TO.W.0015.250101T1200Z-250101T2230Z/',
  '$$'
].join('\n');
const out = run(product, {});
assert.match(out, /Tornado Warning/);
assert.match(out, /valid until January 1, 10:30 PM UTC/);
assert.match(out, /Issued by KBOX/i);
assert.doesNotMatch(out, /\$\$/);
assert.doesNotMatch(out, /\.TIME/i);
assert.doesNotMatch(out, /TTAA00/);
assert.doesNotMatch(out, /\/O\.NEW/);
assert.match(out, /UNTIL 5:30 PM EST/i, 'clock times are normalized');
const bmh = run(product, { bmh: true });
assert.match(bmh, /Interstate 84/);
assert.match(bmh, /10:30 PM/);
assert.doesNotMatch(bmh, /\.\.\./);
assert.doesNotMatch(bmh, /\*/);
assert.doesNotMatch(bmh, /\(/);
assert.equal(bmh.split('\n').length, 1, 'BMH output joins the lines');
assert.match(bmh, /8 4 5 5 5 5 1 2 3 4/, 'phone numbers are read digit by digit');
const tz = run(product, { tz: true });
assert.match(tz, /5:30 PM Eastern Standard Time/);
assert.doesNotMatch(run(product, { tz: true }), /UNTIL 5:30 PM EST\b/);
const rep = run(product, { repeat: true });
assert.match(rep, /Repeating: Tornado Warning until January 1, 10:30 PM UTC\.$/);
console.log('VTEC/AWIPS products normalize with time, timezone, repeat and BMH options');

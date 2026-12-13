// Run with: node tests/phoneme-converter.test.cjs
// Covers the phoneme converter ported from eas.tools (VTML, Balabolka, DECtalk, Speechify SPR).
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const html = fs.readFileSync('main.html', 'utf8');
const begin = html.indexOf('function phonemeConvert(');
const end = html.indexOf('// xtras glue');
assert(begin >= 0 && end > begin, 'phoneme section found');
const context = {};
vm.createContext(context);
vm.runInContext(html.slice(begin, end), context);
const run = (text, mode, from, to) => vm.runInContext(
  `phonemeConvert(${JSON.stringify(text)},${JSON.stringify(mode)},${JSON.stringify(from || '')},${JSON.stringify(to || '')})`,
  context);
// word to phoneme in DECtalk notation
const dec = run('hello', 'w2p', '', 'dectalk');
assert.match(dec, /\bhh\b/);
assert.match(dec, /\bl\b/);
assert.ok(dec.split(/\s+/).every(t => /^[a-z]+[1-4]?$/.test(t)), 'DECtalk tokens are lowercase phonemes');
// EAS vocabulary uses the built-in dictionary
const tor = run('tornado warning', 'w2p', '', 'dectalk');
assert.match(tor, /\bt\b/);
assert.match(tor, /\bw\b/);
// rule-based fallback works for unknown words
assert.ok(run('zorbling', 'w2p', '', 'dectalk').split(/\s+/).length >= 3);
// the other notations have their own shapes
assert.match(run('hello', 'w2p', '', 'vtml'), /^\[: /);
assert.match(run('hello', 'w2p', '', 'balabolka'), /E/, 'Balabolka uses X-SAMPA');
assert.match(run('hello', 'w2p', '', 'spr'), /-/, 'SPR respelling uses separators');
// phoneme to word finds dictionary words
assert.equal(run('hh eh1 l ow', 'p2w', 'dectalk', 'dectalk'), 'hello');
assert.equal(run('t ao1 r n ey d ow', 'p2w', 'dectalk', 'dectalk'), 'tornado');
// unknown phonemes fall back to a readable respelling
const resp = run('b l ah1', 'p2w', 'dectalk', 'dectalk');
assert.equal(typeof resp, 'string');
assert.ok(resp.length > 0);
// cross-mode keeps the phonemes and changes the notation
const cross = run('[: hh eh1 l ow ]', 'cross', 'vtml', 'balabolka');
assert.match(cross, /E/);
assert.doesNotMatch(cross, /\[:/);
assert.match(run('hh eh1 l ow', 'cross', 'dectalk', 'vtml'), /^\[: .* \]$/);
console.log('Phoneme converter handles words, phonemes and cross-mode across all four notations');

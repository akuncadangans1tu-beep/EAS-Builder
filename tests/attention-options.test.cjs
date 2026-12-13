// Run with: node tests/attention-options.test.cjs
// Covers the attention tone options ported from eas.tools: type and 8-25 s duration.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const html = fs.readFileSync('main.html', 'utf8');
const begin = html.indexOf('const EAS_SR=');
const end = html.indexOf('function attSpans(');
assert(begin >= 0 && end > begin, 'tone generator section found');
const els = {};
const context = { $: id => els[id] };
vm.createContext(context);
vm.runInContext(html.slice(begin, end), context);
const segs = () => JSON.parse(vm.runInContext(
  'JSON.stringify(attSegs(48000).map(g=>Math.round(g.length/48000*1000)/1000))', context));
// default: one 8 s EBS/dual segment (unchanged behavior)
assert.deepEqual(segs(), [8]);
els['#atType'] = { value: 'ebs' }; els['#atTime'] = { value: '8' };
assert.deepEqual(segs(), [8]);
// 8-25 second window with half-second steps
els['#atTime'] = { value: '15' };
assert.deepEqual(segs(), [15]);
els['#atTime'] = { value: '20.5' };
assert.deepEqual(segs(), [20.5]);
// out-of-range or unparsable values fall back to the standard 8 s tone
for (const v of ['7', '26', '0', 'header', '']) {
  els['#atTime'] = { value: v };
  assert.deepEqual(segs(), [8], 'fallback for duration ' + JSON.stringify(v));
}
// missing controls fall back to the standard tone
delete els['#atType']; delete els['#atTime'];
assert.deepEqual(segs(), [8]);
// NWR 1050 Hz tone
els['#atType'] = { value: 'nwr' }; els['#atTime'] = { value: '8' };
assert.deepEqual(segs(), [8]);
// combined types split the window in half
els['#atType'] = { value: 'nwrEbs' };
assert.deepEqual(segs(), [4, 4]);
els['#atType'] = { value: 'ebsNwr' };
assert.deepEqual(segs(), [4, 4]);
els['#atType'] = { value: 'none' };
assert.deepEqual(segs(), []);
// unknown tone values fall back to EBS/dual
els['#atType'] = { value: 'buzzer' };
assert.deepEqual(segs(), [8]);
// every generated segment carries audible tone energy
els['#atType'] = { value: 'nwrEbs' }; els['#atTime'] = { value: '8' };
const rms = JSON.parse(vm.runInContext(
  'JSON.stringify(attSegs(48000).map(g=>{let s=0;for(let i=0;i<g.length;i++)s+=g[i]*g[i];return Math.sqrt(s/g.length)}))', context));
rms.forEach(r => assert(r > 0.2, 'segment RMS ' + r + ' carries tone audio'));
console.log('Attention tone type and duration options generate the expected SAME tone segments');

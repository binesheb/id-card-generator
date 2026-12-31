// Exercise the production functions in isolation with synthetic files and DOM/IPC fakes.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const source = fs.readFileSync(path.join(__dirname, '..', 'app.js'), 'utf8');
const validationCode = source.slice(source.indexOf('  function artworkValidationError(){'), source.indexOf('  function safeName(){'));
const exportCode = source.slice(source.indexOf('  async function downloadJpgs(){'), source.indexOf('  function preview(){'));
const statusCode = source.slice(source.indexOf('  function setReady(text){'), source.indexOf('  function setLayerUI(){'));
assert.ok(exportCode.includes('downloadJpgs'));
assert.ok(statusCode.includes('setReady'));

const validArtwork = {naturalWidth: 625, naturalHeight: 965};
const validFields = {name: 'SYNTHETIC', designation: 'TEST', employeeCode: 'TEST001'};
async function run({directory, fail, desktop = true, front = validArtwork, back = validArtwork, cardFields = validFields, action = 'downloadJpgs'}) {
  const calls = [];
  const status = {replaceChildren: (...nodes) => calls.push(['status', nodes])};
  const files = [{name: 'SYNTHETIC_FRONT.jpg', dataUrl: 'data:image/jpeg;base64,AAAA'}, {name: 'SYNTHETIC_BACK.jpg', dataUrl: 'data:image/jpeg;base64,AAAA'}];
  const document = {
    querySelector: () => status,
    createElement: tag => ({tag, click: () => calls.push(['click']), remove() {}}),
    createTextNode: value => ({text: value}),
    body: {appendChild() {}},
  };
  const idCardDesktop = {
    chooseOutputDirectory: async () => { calls.push(['choose']); return directory; },
    saveJpgs: async payload => {
      calls.push(['save', payload]);
      if (fail) throw new Error('synthetic failure');
    },
  };
  const context = vm.createContext({
    document, window: { ...(desktop ? {idCardDesktop} : {}), open: () => { calls.push(['print-window']); return null; } },
    state: {frontImage: front, backImage: back}, fields: () => cardFields,
    el: {frontCanvas:{toDataURL:()=>{calls.push(['encode']);return 'data:image/jpeg;base64,AAAA';}},backCanvas:{toDataURL:()=>{calls.push(['encode']);return 'data:image/jpeg;base64,AAAA';}}},
    alert: message => calls.push(['alert', message]),
    render() { calls.push(['render']); }, dataUrlFiles: () => { calls.push(['encode']); return files; },
  });
  vm.runInContext(statusCode + validationCode + exportCode, context);
  await vm.runInContext(action + '()', context);
  return {calls, files};
}

(async () => {
  const dir = '<img src=x onerror=alert(1)>';
  let result = await run({directory: dir});
  const payload = result.calls.find(call => call[0] === 'save')[1];
  assert.equal(payload.directory, dir);
  assert.equal(payload.files, result.files);
  const statusText = result.calls.filter(call => call[0] === 'status').at(-1)[1];
  assert.equal(statusText[0].tag, 'span');
  assert.equal(statusText[1].text, ' Saved to ' + dir);
  assert.equal(result.calls.some(call => call[0] === 'click'), false);

  result = await run({directory: null});
  assert.equal(result.calls.some(call => ['click','save'].includes(call[0])), false);
  assert.equal(result.calls.at(-1)[1][1].text, ' Export cancelled');

  result = await run({directory: 'fixture', fail: true});
  assert.equal(result.calls.some(call => call[0] === 'click'), false);
  assert.match(result.calls.at(-1)[1][1].text, /JPG export failed/);

  result = await run({desktop: false});
  assert.equal(result.calls.filter(call => call[0] === 'click').length, 2);
  assert.equal(result.calls.at(-1)[1][1].text, ' JPG files generated');
  for (const [fixture, expected] of [
    [{front: null}, /both front and back/],
    [{back: null}, /both front and back/],
    [{back: {naturalWidth: 626, naturalHeight: 965}}, /identical pixel dimensions/],
    [{back: {naturalWidth: 625, naturalHeight: 964}}, /identical pixel dimensions/],
    [{back: {naturalWidth: 0, naturalHeight: 965}}, /positive pixel dimensions/],
    [{cardFields: {...validFields, name: ' '}}, /Employee Name/],
    [{cardFields: {...validFields, designation: ''}}, /Designation/],
    [{cardFields: {...validFields, employeeCode: ''}}, /Employee Code/],
  ]) {
    for (const action of ['generateCard', 'downloadJpgs', 'printCards']) {
      result = await run({directory: 'fixture', action, ...fixture});
      assert.match(result.calls.find(call => call[0] === 'alert')[1], expected);
      assert.equal(result.calls.some(call => ['render','encode','choose','save','click','print-window'].includes(call[0])), false);
    }
    result = await run({desktop: false, ...fixture});
    assert.equal(result.calls.some(call => ['render','encode','click'].includes(call[0])), false);
  }
  result = await run({action:'generateCard'});
  assert.equal(result.calls.find(call => call[0] === 'render')[0], 'render');
  assert.equal(result.calls.at(-1)[1][1].text, ' ID card generated');
  result = await run({action:'printCards'});
  assert.equal(result.calls.filter(call => call[0] === 'encode').length, 2);
  assert.equal(result.calls.filter(call => call[0] === 'print-window').length, 1);
  console.log('Desktop export: IPC payload, cancellation, failure, web fallback, literal status and 32 invalid-output checks passed.');
})().catch(error => { console.error(error); process.exitCode = 1; });

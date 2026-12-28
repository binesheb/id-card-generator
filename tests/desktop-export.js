// Exercise the production functions in isolation with synthetic files and DOM/IPC fakes.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const source = fs.readFileSync(path.join(__dirname, '..', 'app.js'), 'utf8');
const exportCode = source.slice(source.indexOf('  async function downloadJpgs(){'), source.indexOf('  function printCards(){'));
const statusCode = source.slice(source.indexOf('  function setReady(text){'), source.indexOf('  function setLayerUI(){'));
assert.ok(exportCode.includes('downloadJpgs'));
assert.ok(statusCode.includes('setReady'));

async function run({directory, fail, desktop = true}) {
  const calls = [];
  const status = {replaceChildren: (...nodes) => calls.push(['status', nodes])};
  const files = [{name: 'SYNTHETIC_FRONT.jpg', dataUrl: 'data:image/jpeg;base64,AAAA'}];
  const document = {
    querySelector: () => status,
    createElement: tag => ({tag, click: () => calls.push(['click']), remove() {}}),
    createTextNode: value => ({text: value}),
    body: {appendChild() {}},
  };
  const idCardDesktop = {
    chooseOutputDirectory: async () => directory,
    saveJpgs: async payload => {
      calls.push(['save', payload]);
      if (fail) throw new Error('synthetic failure');
    },
  };
  const context = vm.createContext({
    document, window: desktop ? {idCardDesktop} : {},
    render() {}, dataUrlFiles: () => files,
  });
  vm.runInContext(statusCode + exportCode, context);
  await vm.runInContext('downloadJpgs()', context);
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
  assert.equal(result.calls.filter(call => call[0] === 'click').length, 1);
  assert.equal(result.calls.at(-1)[1][1].text, ' JPG files generated');
  console.log('Desktop export: IPC payload, cancellation, failure, web fallback, literal status passed.');
})().catch(error => { console.error(error); process.exitCode = 1; });

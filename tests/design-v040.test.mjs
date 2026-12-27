import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const read = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8');

test('ivory glass uses a local shared font system and native Acrylic', () => {
  const main = read('src/main.js'), css = read('src/styles.css');
  const conf = JSON.parse(read('src-tauri/tauri.conf.json'));
  const pkg = JSON.parse(read('package.json'));
  const capabilities = JSON.parse(read('src-tauri/capabilities/default.json'));
  for (const font of ['eb-garamond', 'space-grotesk', 'dm-mono']) {
    assert.ok(pkg.dependencies['@fontsource/' + font]);
    assert.match(main, new RegExp('@fontsource/' + font));
    assert.match(read('public/licenses/' + font + '.txt'), /SIL OPEN FONT LICENSE/i);
  }
  assert.equal(conf.app.windows[0].transparent, true);
  assert.equal(conf.app.windows[0].decorations, false);
  assert.deepEqual(conf.app.windows[0].windowEffects.effects, ['acrylic']);
  assert.doesNotMatch(css, /@import|https?:/);
  assert.match(css, /color-scheme: light/);
  for (const color of ['#f7f4ed', '#eee9df', '#ebddc4', '#e8c589', '#bcc3c2', '#2e3538']) {
    assert.ok(css.includes(color), 'original palette: ' + color);
  }
  for (const action of ['start-dragging', 'minimize', 'toggle-maximize', 'close']) {
    assert.ok(capabilities.permissions.includes('core:window:allow-' + action));
  }
  assert.match(main, /nativeWindow\.close\(\)/);
  assert.match(read('index.html'), /data-tauri-drag-region/);
});

test('comparison colors distinguish A and B without adding fictional waveforms', () => {
  const js = read('src/app.js'), css = read('src/styles.css');
  assert.match(js, /base: '#64716e'/);
  assert.match(js, /base: '#455d59'/);
  assert.match(js, /if \(peaks\?\.length\)/);
  assert.match(js, /button\.setAttribute\('aria-pressed', String\(active\)\)/);
  assert.match(css, /\.wave-panel\.is-listening/);
  assert.match(css, /\.transport-area\s*\{[^}]*flex:\s*none/);
});

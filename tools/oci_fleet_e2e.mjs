#!/usr/bin/env node
// Real producer and consumer code, explicitly selected local checkouts only.
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {mkdtemp, mkdir, writeFile, rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {dirname, join, resolve} from 'node:path';
import {fileURLToPath, pathToFileURL} from 'node:url';
import {webcrypto} from 'node:crypto';
globalThis.crypto ??= webcrypto;
const [artifacts, pieces, mouseion] = process.argv.slice(2);
if (!artifacts || !pieces || !mouseion)
  throw Error('Supply reviewed Artifacts, Pieces and Mouseion checkout paths');
const load = (root, path) => import(pathToFileURL(resolve(root, path)).href);
const {buildOciLayout} = await load(artifacts, 'artifact-builder/src/oci-layout.js');
const {previewOciImport} = await load(pieces, 'shared/oci-inspection.js');
const {inspectOciFiles} = await load(pieces, 'shared/oci-layout-browser.js');
const {summarizeOciInspection} = await load(mouseion, 'src/oci-inspection.mjs');
const encode = value => new TextEncoder().encode(value);
const layout = await buildOciLayout({
  zip: encode('opaque test archive bytes'),
  sbom: encode('{"bomFormat":"CycloneDX"}'),
  statement: encode('{"_type":"https://in-toto.io/Statement/v1"}'),
});
const root = await mkdtemp(join(tmpdir(), 'ragbaz-oci-fleet-'));
const inspector = fileURLToPath(new URL('./oci_inspect.py', import.meta.url));
const inspect = () => JSON.parse(execFileSync('python3', [inspector, root], {encoding:'utf8'}));
try {
  for (const [path, bytes] of layout.files) {
    const target = join(root, path);
    await mkdir(dirname(target), {recursive:true});
    await writeFile(target, bytes, {flag:'wx'});
  }
  const native = inspect();
  const files = [...layout.files].map(([path, bytes]) => ({
    name:path.split('/').at(-1), webkitRelativePath:'layout/'+path,
    size:bytes.length, arrayBuffer:async()=>Uint8Array.from(bytes).buffer,
  }));
  const browser = await inspectOciFiles(files);
  // Compare exact report semantics, not JSON object serialization order.
  assert.deepEqual(browser, native);
  const preview = previewOciImport(native), exhibits = summarizeOciInspection(native);
  const expected = layout.referrers.map(x=>x.digest).sort();
  assert.equal(preview.artifacts.length, 3);
  assert.equal(exhibits.length, 3);
  assert.deepEqual(preview.artifacts.find(x=>x.digest===layout.primary.digest).referrerDigests, expected);
  assert.deepEqual(exhibits.find(x=>x.manifestDigest===layout.primary.digest).referrerDigests, expected);
  for (const [action, enabled] of Object.entries(preview.actions))
    assert.equal(enabled, action==='inspectMetadata');
  assert.ok(exhibits.every(x=>x.exhibition==='not-authorized'));
  const manifest = JSON.parse(new TextDecoder().decode(layout.files.get('blobs/sha256/'+layout.primary.digest.slice(7))));
  const payloadPath = 'blobs/sha256/'+manifest.layers[0].digest.slice(7);
  const original = layout.files.get(payloadPath), corrupt = Uint8Array.from(original);
  corrupt[0] ^= 1;
  await writeFile(join(root,payloadPath),corrupt);
  assert.throws(inspect);
  await assert.rejects(inspectOciFiles(files.map(f=>f.webkitRelativePath==='layout/'+payloadPath
    ? {...f,arrayBuffer:async()=>corrupt.buffer} : f)));
  console.log('Artifacts -> independent Python and browser inspectors -> Pieces and Mouseion: passed');
} finally { await rm(root,{recursive:true,force:true}); }

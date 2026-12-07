// usage: node build-glb.mjs <base.glb> <stickerDir> <out.glb> [newBody.glb]
import { NodeIO, Document } from '@gltf-transform/core';
import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
import { prune, dedup, mergeDocuments, weld, unpartition } from '@gltf-transform/functions';
import draco3d from 'draco3dgltf';
import { MeshoptDecoder } from 'meshoptimizer';
import * as THREE from 'three';
import { DecalGeometry } from 'three/examples/jsm/geometries/DecalGeometry.js';
import sharp from 'sharp';
import fs from 'fs';
await MeshoptDecoder.ready;
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({
  'draco3d.decoder': await draco3d.createDecoderModule(), 'draco3d.encoder': await draco3d.createEncoderModule(), 'meshopt.decoder': MeshoptDecoder });
const [base, sdir, out, bodyPath] = process.argv.slice(2);
const cfg = JSON.parse(fs.readFileSync(process.env.CFG || 'stickers.json', 'utf8'));
const doc = await io.read(base);
const root = doc.getRoot();
const byName = (n) => root.listNodes().find((x) => x.getName() === n);
const man = byName('man');

// --- 1. optional body swap ---
function primBox(prim, m) {
  const p = prim.getAttribute('POSITION'); const v = new THREE.Vector3(); const b = new THREE.Box3();
  for (let i = 0; i < p.getCount(); i++) { v.fromArray(p.getElement(i, [])); if (m) v.applyMatrix4(m); b.expandByPoint(v); }
  return b;
}
if (bodyPath) {
  const body = await io.read(bodyPath);
  // collapse every mesh node in the body doc to world space
  const oldBox = primBox(man.getMesh().listPrimitives()[0]);
  mergeDocuments(doc, body);
  const bodyScene = root.listScenes()[root.listScenes().length - 1];
  const meshNodes = [];
  bodyScene.traverse((n) => { if (n.getMesh()) meshNodes.push(n); });
  const newMesh = doc.createMesh('body');
  const nb = new THREE.Box3();
  const prims = [];
  for (const n of meshNodes) {
    const M = new THREE.Matrix4().fromArray(n.getWorldMatrix());
    const N = new THREE.Matrix3().getNormalMatrix(M);
    for (const pr of n.getMesh().listPrimitives()) {
      const q = pr.clone();
      const pos = q.getAttribute('POSITION').clone(); q.setAttribute('POSITION', pos);
      const v = new THREE.Vector3();
      for (let i = 0; i < pos.getCount(); i++) { v.fromArray(pos.getElement(i, [])).applyMatrix4(M); pos.setElement(i, v.toArray()); nb.expandByPoint(v); }
      const nor = q.getAttribute('NORMAL');
      if (nor) { const nn = nor.clone(); q.setAttribute('NORMAL', nn); for (let i = 0; i < nn.getCount(); i++) { v.fromArray(nn.getElement(i, [])).applyMatrix3(N).normalize(); nn.setElement(i, v.toArray()); } }
      prims.push(q);
    }
  }
  // fit: same height, same bottom, same x/z centre as the old body (+ optional tweak)
  const t = cfg.bodyFit || {};
  let s, off;
  const oc = oldBox.getCenter(new THREE.Vector3()), ncn = nb.getCenter(new THREE.Vector3());
  if (t.mode === 'top') {
    // head-first fit: given scale, top of hair pinned to the old top, x centred, z origin kept
    s = t.scale;
    off = new THREE.Vector3(oc.x - ncn.x * s, oldBox.max.y - nb.max.y * s, 0);
  } else {
    s = ((oldBox.max.y - oldBox.min.y) / (nb.max.y - nb.min.y)) * (t.scale || 1);
    off = new THREE.Vector3(oc.x - ncn.x * s, oldBox.min.y - nb.min.y * s, oc.z - ncn.z * s);
  }
  off.add(new THREE.Vector3(...(t.offset || [0, 0, 0])));
  console.log('body fit scale', s.toFixed(3), 'offset', off.toArray().map((x) => +x.toFixed(3)));
  const v = new THREE.Vector3();
  for (const q of prims) {
    const pos = q.getAttribute('POSITION');
    for (let i = 0; i < pos.getCount(); i++) { v.fromArray(pos.getElement(i, [])).multiplyScalar(s).add(off); pos.setElement(i, v.toArray()); }
    newMesh.addPrimitive(q);
  }
  man.setMesh(newMesh);
  bodyScene.listChildren().forEach((n) => n.dispose());
  bodyScene.dispose();
  // painted eyes on the new body: drop the separate eyeballs unless asked to keep them
  if (!cfg.keepEyes) ['eye1', 'eye2'].forEach((n) => byName(n)?.dispose());
}

// --- 2. remove old stickers ---
root.listNodes().filter((n) => /^sticker/.test(n.getName())).forEach((n) => n.dispose());

// --- 3. sticker atlas (3x3) ---
const files = cfg.stickers.map((s) => s.file).filter((f, i, a) => a.indexOf(f) === i);
const A = 2048, cols = 3, cell = Math.floor(A / cols), pad = 12;
const comps = [], rects = {};
for (let i = 0; i < files.length; i++) {
  const meta = await sharp(`${sdir}/${files[i]}`).metadata();
  const k = Math.min((cell - 2 * pad) / meta.width, (cell - 2 * pad) / meta.height);
  const w = Math.round(meta.width * k), h = Math.round(meta.height * k);
  const x = (i % cols) * cell + Math.round((cell - w) / 2), y = Math.floor(i / cols) * cell + Math.round((cell - h) / 2);
  comps.push({ input: await sharp(`${sdir}/${files[i]}`).resize(w, h).png().toBuffer(), left: x, top: y });
  rects[files[i]] = { u0: x / A, v0: y / A, u1: (x + w) / A, v1: (y + h) / A, aspect: w / h };
}
const atlas = await sharp({ create: { width: A, height: A, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } } }).composite(comps).webp({ quality: 90, alphaQuality: 100 }).toBuffer();
const tex = doc.createTexture('stickers').setImage(new Uint8Array(atlas)).setMimeType('image/webp');
const mat = doc.createMaterial('stickers').setBaseColorTexture(tex).setAlphaMode('MASK').setAlphaCutoff(0.4)
  .setRoughnessFactor(0.85).setMetallicFactor(0);

// --- 4. project decals onto the body ---
const bodyPrims = man.getMesh().listPrimitives();
const geoms = bodyPrims.map((p) => {
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(p.getAttribute('POSITION').getArray()), 3));
  const idx = p.getIndices(); if (idx) g.setIndex(new THREE.BufferAttribute(new Uint32Array(idx.getArray()), 1));
  g.computeVertexNormals();
  return new THREE.Mesh(g, new THREE.MeshBasicMaterial({ side: THREE.DoubleSide }));
});
const group = new THREE.Group(); geoms.forEach((m) => group.add(m)); group.updateMatrixWorld(true);
const ray = new THREE.Raycaster();
const centre = new THREE.Vector3(...(cfg.headCentre || [0, 0.42, 0]));
const placed = {};
const buf = doc.getRoot().listBuffers()[0];
for (const [i, s] of cfg.stickers.entries()) {
  const target = s.anchor ? new THREE.Vector3(...byName(s.anchor).getTranslation()) : new THREE.Vector3(...s.at);
  const dir = target.clone().sub(centre); dir.y *= cfg.flattenY ?? 0.3; dir.normalize();
  ray.set(centre.clone().add(new THREE.Vector3(target.x, target.y, target.z).sub(centre).setLength(0)).add(new THREE.Vector3(0, target.y - centre.y, 0)).add(dir.clone().multiplyScalar(1.5)), dir.clone().negate());
  const hit = ray.intersectObjects(geoms, false)[0];
  if (!hit) { console.warn('no hit for', s.file); continue; }
  const n = hit.face.normal.clone().transformDirection(hit.object.matrixWorld);
  const m4 = new THREE.Matrix4().lookAt(hit.point.clone().add(n), hit.point, new THREE.Vector3(0, 1, 0));
  const e = new THREE.Euler().setFromRotationMatrix(m4); e.z += THREE.MathUtils.degToRad(s.roll || 0);
  const r = rects[s.file];
  const W = s.size, H = s.size / r.aspect;
  const all = [];
  for (const gm of geoms) {
    const dg = new DecalGeometry(gm, hit.point, e, new THREE.Vector3(W, H, s.depth || 0.09));
    if (dg.attributes.position.count) all.push(dg);
  }
  if (!all.length) continue;
  const dg = all[0];
  const P = dg.attributes.position.array, Nn = dg.attributes.normal.array, U = dg.attributes.uv.array;
  const off = cfg.offset ?? 0.0025;
  const pos = new Float32Array(P.length), uv = new Float32Array(U.length);
  for (let j = 0; j < P.length; j += 3) for (let c = 0; c < 3; c++) pos[j + c] = P[j + c] + Nn[j + c] * off;
  for (let j = 0; j < U.length; j += 2) { uv[j] = r.u0 + U[j] * (r.u1 - r.u0); uv[j + 1] = r.v1 - U[j + 1] * (r.v1 - r.v0); }
  const prim = doc.createPrimitive()
    .setAttribute('POSITION', doc.createAccessor().setType('VEC3').setArray(pos).setBuffer(buf))
    .setAttribute('NORMAL', doc.createAccessor().setType('VEC3').setArray(new Float32Array(Nn)).setBuffer(buf))
    .setAttribute('TEXCOORD_0', doc.createAccessor().setType('VEC2').setArray(uv).setBuffer(buf))
    .setMaterial(mat);
  const node = doc.createNode(`sticker${i}`).setMesh(doc.createMesh(`sticker${i}`).addPrimitive(prim));
  man.addChild(node);
  placed[s.anchor || `deco${i}`] = hit.point.clone().add(n.clone().multiplyScalar(0.01));
  // pull the matching camera focus anchor onto the sticker so depth-of-field lands on it
  if (s.anchor && cfg.snapAnchors !== false) byName(s.anchor).setTranslation(placed[s.anchor].toArray());
  console.log(`sticker${i}`, s.file, 'at', hit.point.toArray().map((x) => +x.toFixed(3)), 'tris', pos.length / 9);
}
await doc.transform(prune(), dedup(), unpartition());
await io.write(out, doc);
console.log('wrote', out, (fs.statSync(out).size / 1e6).toFixed(2), 'MB');

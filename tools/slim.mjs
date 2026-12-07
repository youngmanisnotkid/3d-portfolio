import { NodeIO } from '@gltf-transform/core';
import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
import { weld, simplify, textureCompress, prune, dedup } from '@gltf-transform/functions';
import { MeshoptSimplifier } from 'meshoptimizer';
import sharp from 'sharp';
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS);
const [i,o,ratio]=process.argv.slice(2);
const doc = await io.read(i);
doc.getRoot().listExtensionsUsed().filter(e=>e.extensionName==='KHR_materials_volume').forEach(e=>e.dispose());
await doc.transform(weld(), simplify({ simplifier: MeshoptSimplifier, ratio: +ratio, error: 0.0008 }),
  textureCompress({ encoder: sharp, targetFormat: 'webp', resize: [2048, 2048], quality: 85 }), prune(), dedup());
for (const m of doc.getRoot().listMeshes()) for (const p of m.listPrimitives()) console.log('verts', p.getAttribute('POSITION').getCount(), 'tris', p.getIndices().getCount()/3);
await io.write(o, doc);

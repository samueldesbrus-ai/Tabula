// Allège les modèles d'origine (assets/models/*.glb) en modèles de jeu (models/*.glb) :
// maillages simplifiés à 55 %, textures ramenées à 512 px, compression meshopt.
// Usage, depuis qasr/ :
//   npm install --no-save @gltf-transform/core@4.5.1 @gltf-transform/extensions@4.5.1 @gltf-transform/functions@4.5.1 meshoptimizer@1.2.0 sharp@0.35.6
//   node tools/slim.mjs
import { NodeIO } from '@gltf-transform/core';
import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
import { dequantize, weld, simplifyPrimitive, quantize, meshopt, prune, textureCompress, dedup } from '@gltf-transform/functions';
import { MeshoptEncoder, MeshoptDecoder, MeshoptSimplifier } from 'meshoptimizer';
import sharp from 'sharp';
import { mkdirSync } from 'node:fs';
await MeshoptDecoder.ready; await MeshoptEncoder.ready; await MeshoptSimplifier.ready;
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({ 'meshopt.decoder': MeshoptDecoder, 'meshopt.encoder': MeshoptEncoder });
mkdirSync('models', { recursive: true });
async function slim(name, ratio, texMax) {
  const doc = await io.read('assets/models/' + name);
  // la spalière, masquée en jeu
  for (const n of doc.getRoot().listNodes()) if (/Pauldron/i.test(n.getName()) || /Pauldron/i.test(n.getMesh()?.getName() || '')) n.dispose();
  await doc.transform(dequantize(), dedup());
  // seuls les vêtements sont simplifiés : la tête, les cheveux et le corps restent intacts,
  // sinon le crâne ou la peau percent à travers les cheveux et les habits sous certains angles
  if (ratio < 1) {
    await doc.transform(weld({}));
    for (const m of doc.getRoot().listMeshes()) for (const prim of m.listPrimitives()) {
      if (/Ranger|Peasant/.test(prim.getMaterial()?.getName() || '')) simplifyPrimitive(prim, { simplifier: MeshoptSimplifier, ratio, error: 0.002, lockBorder: true });
    }
  }
  const tasks = [];
  if (texMax) tasks.push(textureCompress({ encoder: sharp, targetFormat: 'webp', resize: [texMax, texMax], quality: 82 }));
  tasks.push(prune(), quantize(), meshopt({ encoder: MeshoptEncoder, level: 'high' }));
  await doc.transform(...tasks);
  await io.write('models/' + name, doc);
  console.log('models/' + name);
}
for (const k of ['Male_Ranger', 'Female_Ranger', 'Male_Peasant', 'Female_Peasant']) await slim(k + '.glb', 0.55, 512);
await slim('anims.glb', 1, 0);

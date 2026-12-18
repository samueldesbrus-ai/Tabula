// Allège les animaux (assets/models/donkey|horse|fox.glb) en modèles de jeu (models/).
// Les originaux viennent du pack « Ultimate Animated Animals » de Quaternius (CC0),
// convertis de FBX en glTF par FBX2glTF 0.9.7 (npm fbx2gltf) : FBX2glTF -b -i Donkey.fbx.
// On ne garde que les animations utiles, puis rééchantillonnage, élagage et meshopt.
// Usage, depuis qasr/ (mêmes paquets que tools/slim.mjs) :  node tools/animals.mjs
import { NodeIO } from '@gltf-transform/core';
import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
import { prune, dedup, resample, meshopt, weld } from '@gltf-transform/functions';
import { MeshoptEncoder } from 'meshoptimizer';
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({ 'meshopt.encoder': MeshoptEncoder });
await MeshoptEncoder.ready;
const keep = { donkey: ['Idle', 'Eating', 'Walk', 'Idle_Headlow'], fox: ['Idle', 'Walk', 'Gallop', 'Eating', 'Idle_Headlow'], horse: ['Idle', 'Eating', 'Walk', 'Idle_Headlow'] };
const base = n => n.split('|').pop();
for (const name of Object.keys(keep)) {
  const doc = await io.read(`assets/models/${name}.glb`);
  const root = doc.getRoot();
  for (const a of root.listAnimations()) if (!keep[name].includes(base(a.getName()))) a.dispose();
  for (const a of root.listAnimations()) a.setName(base(a.getName()));
  await doc.transform(resample({ tolerance: 0.0015 }), prune(), dedup(), weld(), meshopt({ encoder: MeshoptEncoder, level: 'medium' }));
  await io.write(`models/${name}.glb`, doc);
  console.log(`models/${name}.glb`);
}

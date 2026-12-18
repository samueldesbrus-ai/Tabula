import { NodeIO } from '@gltf-transform/core';
import { mergeDocuments, prune, dedup, resample, unpartition } from '@gltf-transform/functions';
const U = '/home/claude/ubc/Universal Base Characters[Standard]';
import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS);
async function build(outfitPath, bodyGltf, hairs, out) {
  const doc = await io.read(outfitPath);
  const root = doc.getRoot();
  const scene = root.listScenes()[0];
  const byName = new Map(); root.listNodes().forEach(n => byName.set(n.getName(), n));
  const armature = byName.get('Armature') || scene.listChildren()[0];
  const srcs = [bodyGltf, ...hairs];
  for (const sp of srcs) {
    const src = await io.read(sp);
    const sroot = src.getRoot();
    for (const m of sroot.listMaterials()) { m.setNormalTexture(null); m.setMetallicRoughnessTexture(null); m.setMetallicFactor(0); m.setRoughnessFactor(0.75); }
    // tailler le corps : garder la tête et le cou
    for (const mesh of sroot.listMeshes()) {
      for (const prim of mesh.listPrimitives()) {
        const mat = prim.getMaterial()?.getName() || '';
        if (!/Superhero|Regular/i.test(mat)) continue;
        const skin = sroot.listNodes().find(n => n.getMesh() === mesh)?.getSkin();
        const jn = skin.listJoints().map(j => j.getName());
        const J = prim.getAttribute('JOINTS_0'), W = prim.getAttribute('WEIGHTS_0'), P = prim.getAttribute('POSITION');
        const idx = prim.getIndices(); const a = idx.getArray(); const keep = [];
        const headish = v => { const j = J.getElement(v, []), w = W.getElement(v, []); let h = 0; for (let k = 0; k < 4; k++) if (/^(Head|neck_01)$/.test(jn[j[k]])) h += w[k]; return h; };
        for (let t = 0; t < a.length; t += 3) {
          const ok = [a[t], a[t + 1], a[t + 2]].every(v => headish(v) > 0.5 && P.getElement(v, [])[1] > 1.40);
          if (ok) keep.push(a[t], a[t + 1], a[t + 2]);
        }
        console.log(sp.split('/').pop(), mesh.getName(), 'tris', a.length / 3, '->', keep.length / 3);
        idx.setArray(new Uint32Array(keep));
      }
    }
    const map = mergeDocuments(doc, src);
    // rattacher les peaux au squelette de la tenue
    for (const snode of sroot.listNodes()) {
      const n = map.get(snode); if (!n || !n.getMesh()) continue;
      const sk = n.getSkin();
      if (sk) { const joints = sk.listJoints(); joints.forEach(j => { const t = byName.get(j.getName()); if (t) { sk.removeJoint(j); } }); joints.forEach(j => { const t = byName.get(j.getName()); sk.addJoint(t || j); }); sk.setSkeleton(byName.get('root') || null); }
      n.setMatrix([1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1]);
      n.getParentNode?.(); armature.addChild(n);
    }
    // supprimer la scène importée et ses os
    for (const s of root.listScenes()) if (s !== scene) s.dispose();
  }
  root.setDefaultScene(scene);
  await doc.transform(prune(), dedup(), unpartition());
  await io.write(out, doc);
}
const HB = U + '/Hairstyles/Rigged to Head Bone/glTF (Godot -Unreal)/';
await build('/home/claude/ranger/ranger.glb', U + '/Base Characters/Godot - UE/Superhero_Male_FullBody.gltf', [], '/home/claude/skins/Male_Ranger.h.glb');
await build('/home/claude/skins/Female_Ranger.a2.glb', U + '/Base Characters/Godot - UE/Superhero_Female_FullBody.gltf', [], '/home/claude/skins/Female_Ranger.h.glb');

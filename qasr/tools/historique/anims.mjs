import { NodeIO } from '@gltf-transform/core';
import { prune, dedup, resample } from '@gltf-transform/functions';
const keep = new Set(['Jump_Start','Jump_Loop','Jump_Land','Sprint_Loop','Roll','Push_Loop','Idle_Loop','Walk_Loop','Jog_Fwd_Loop','Sitting_Enter','Sitting_Idle_Loop','Sitting_Exit','Interact','PickUp_Table','Fixing_Kneeling','Idle_Torch_Loop','Pistol_Shoot','Pistol_Reload','Pistol_Aim_Neutral','Pistol_Idle_Loop']);
const io = new NodeIO();
const doc = await io.read('/home/claude/char/ual.glb');
const root = doc.getRoot();
console.log('skins', root.listSkins().map(s=>s.listJoints().length), 'joint names sample', root.listSkins()[0].listJoints().slice(0,8).map(j=>j.getName()));
for (const a of root.listAnimations()) if (!keep.has(a.getName())) a.dispose();
for (const m of root.listMeshes()) m.dispose();
for (const t of root.listTextures()) t.dispose();
for (const m of root.listMaterials()) m.dispose();
// drop scale/translation tracks except root/pelvis translation (keep rotations)
for (const a of root.listAnimations()) {
  for (const c of a.listChannels()) {
    const n = c.getTargetNode()?.getName(), p = c.getTargetPath();
    if (p === 'scale' || /index|middle|pinky|ring|thumb/.test(n) || (p === 'translation' && !['pelvis','root'].includes(n))) { c.getSampler().dispose(); c.dispose(); }
  }
}
await doc.transform(resample({ tolerance: 0.0005 }), dedup(), prune());
await io.write('/home/claude/char/anims.glb', doc);
console.log(root.listAnimations().map(a=>a.getName()+':'+a.listChannels().length));

// Régénère les modèles encodés en base64 (hero-data.js, outfit-*.js, gun-data.js, animals-data.js).
// Le jeu charge d'abord models/*.glb ; ces scripts servent de repli, et ce sont
// les seuls que l'artefact Claude peut servir (il ne sert pas les fichiers .glb).
// Usage, depuis qasr/ :  node tools/pack.mjs
import { readFileSync, writeFileSync } from 'node:fs';
const b64 = f => readFileSync('models/' + f).toString('base64');
writeFileSync('hero-data.js', `window.__HERO_GLB="${b64('Male_Ranger.glb')}";window.__HERO_ANIMS="${b64('anims.glb')}";`);
for (const k of ['Female_Ranger', 'Male_Peasant', 'Female_Peasant']) writeFileSync(`outfit-${k}.js`, `window.__OUTFIT_${k}="${b64(k + '.glb')}";`);
writeFileSync('gun-data.js', `window.__GUN_OBJ=${JSON.stringify(readFileSync('assets/models/gun.obj', 'utf8'))};`);
writeFileSync('animals-data.js', ['donkey', 'horse', 'fox'].map(k => `window.__ANIMAL_${k}="${b64(k + '.glb')}";`).join(''));
console.log('hero-data.js, outfit-*.js, gun-data.js et animals-data.js régénérés');

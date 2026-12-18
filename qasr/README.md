# Qasr

Duel au drapeau en 3D dans le navigateur (Three.js). Chaque joueur cache son drapeau dans une ville fortifiée générée, cherche celui du rival, le vole et le rapporte au sien. Le jeu se joue en solo contre un bot à trois niveaux, ou en duel en ligne avec un code de salle à 4 lettres.

Version publiée : <https://samueldesbrus-ai.github.io/tabula/qasr/>

## Ce que contient ce dossier

| Chemin | Rôle |
| --- | --- |
| `index.html` | Page du jeu : interface, styles, chargement de `game.js`. C'est aussi une source (non minifiée). |
| `game.js` | Bundle publié : Three.js et le jeu, minifiés. **Généré**, ne pas modifier à la main. |
| `src/` | Sources lisibles du jeu (modules ES). |
| `models/*.glb` | Modèles chargés par le jeu : 4 tenues et les animations, allégés (**générés** par `tools/slim.mjs`), et les animaux âne, cheval, renard (**générés** par `tools/animals.mjs`). |
| `hero-data.js`, `outfit-*.js`, `gun-data.js`, `animals-data.js` | Les mêmes modèles encodés en base64 : repli si un `.glb` ne se charge pas, et seule forme servie dans l'artefact Claude (qui ne sert pas les `.glb`). **Générés** par `tools/pack.mjs`. |
| `assets/models/` | Modèles d'origine en pleine qualité : 4 tenues (`.glb`), animations (`anims.glb`), pistolet (`gun.obj`). |
| `tex/`, `skins/` | Textures du décor et coloris des tenues (`.webp`), chargées telles quelles par le jeu. |
| `tools/slim.mjs` | Allège les modèles d'origine en modèles de jeu (`models/`). |
| `tools/animals.mjs` | Allège les animaux d'origine (`assets/models/` : donkey, horse, fox, pack « Ultimate Animated Animals » de Quaternius, CC0, convertis de FBX par FBX2glTF 0.9.7). |
| `tools/pack.mjs` | Régénère les fichiers encodés depuis `models/` (et le pistolet depuis `assets/models/gun.obj`). |
| `tools/test_chargement.py` | Test : ouvre le jeu, clique « Entrer », vérifie qu'une partie solo démarre. |
| `tools/historique/` | Scripts qui ont servi à fabriquer les modèles (voir plus bas). |

## Lancer le jeu en local

Le jeu se sert en fichiers statiques. Depuis ce dossier :

```sh
python3 -m http.server 8765
```

Puis ouvrir <http://localhost:8765/index.html>. Il faut un serveur : ouvrir `index.html` directement depuis le disque ne marche pas, car le chargement des modèles et des textures est bloqué en `file://`.

## Reconstruire `game.js` depuis `src/`

Prérequis : Node.js 18 ou plus récent (testé avec Node 22.23).

```sh
npm ci          # installe three 0.170.0 et esbuild 0.28.2, versions figées dans package-lock.json
npm run build   # = esbuild src/main.js --bundle --minify --format=iife --outfile=game.js
```

Avec ces versions, le `game.js` reconstruit est identique octet pour octet au `game.js` publié (SHA-256 `9df8b7891e61c56d7297951e7a8840f68df59fb5b9f3d45cd2f0a7c3e4bd430f` pour la version du 18 décembre 2026).

Si un modèle de `assets/models/` change, refaire les modèles de jeu puis les fichiers encodés :

```sh
npm install --no-save @gltf-transform/core@4.5.1 @gltf-transform/extensions@4.5.1 @gltf-transform/functions@4.5.1 meshoptimizer@1.2.0 sharp@0.35.6
node tools/slim.mjs   # assets/models/*.glb -> models/*.glb (maillages à 55 %, textures 512 px, meshopt)
node tools/animals.mjs   # assets/models/{donkey,horse,fox}.glb -> models/ (animations utiles, meshopt)
npm run pack          # models/*.glb -> hero-data.js, outfit-*.js ; assets/models/gun.obj -> gun-data.js
```

Avec ces versions, les deux étapes redonnent à l'identique les fichiers publiés.

Pour vérifier qu'une partie démarre (nécessite `pip install playwright && playwright install chromium`) :

```sh
python3 -m http.server 8765 &
python3 tools/test_chargement.py
```

## Les sources

Point d'entrée : `src/main.js`. Les modules utilisés par le jeu :

| Module | Contenu |
| --- | --- |
| `main.js` | Rendu (scène, ciel, soleil, ombres), caméra, commandes tactiles et clavier, interface, écran d'accueil, bazar, classement, choix du mode, boucle principale. |
| `game.js` | Logique de partie : drapeaux, tirs, vies, bot (recherche de chemin A*, états), manche de 8 minutes et mort subite, sonar, leurre, zone-indice, constructions, duel en ligne (synchronisation par présence). |
| `city.js` | Génération de la ville (remparts, rues en niveaux, maisons creuses à étages, escaliers, cachettes) et du désert, par morceaux de 24 × 24 cellules. |
| `world2.js` | Chargement des morceaux de ville autour du joueur, collisions (boîtes dans une grille), décor de la place. |
| `buildings.js` | Maisons de terre crue (utilisé par `city.js`). |
| `hero.js` | Personnages : tenues, coloris, animations, pistolet, accessoires. |
| `build.js` | Constructions : murs, rampes, sols, portes, meurtrières. |
| `netcf.js` | Relais de duel via le serveur de Tabula (WebSocket), quand le jeu ne tourne pas dans Claude. |
| `wallet.js` | Points, étoiles, bonus et accessoires (stockés sur l'appareil), envoi au classement de Tabula. |
| `audio.js` | Tous les sons, synthétisés en direct (Web Audio) : il n'y a aucun fichier son. |
| `textures.js`, `util.js` | Textures générées en code, petites fonctions communes. |

`character.js`, `outfit.js` et `world.js` sont des restes de versions antérieures : ils ne sont importés par personne et n'entrent pas dans le bundle.

### Réglages d'équilibrage

- `src/game.js`, en tête : durée de manche (`ROUND`), étourdissement, cadence et vitesse des tirs, munitions, recharge, et les trois niveaux du bot (`LEVELS`).
- `src/game.js`, appels à `addPts(...)` : points par touche, vol, élimination, piège, victoire.
- `src/wallet.js` : prix des bonus (`BONUS`) et des accessoires (`ACCESS`).
- `src/build.js` : coût et solidité des pièces de construction (`PIECES`).

## Duel en ligne et serveur

Dans Claude, le duel passe par la salle partagée de l'artefact. Partout ailleurs (Tabula, lien public), il passe par le serveur de Tabula : un Cloudflare Worker dans `../serveur/`, dont l'objet durable `Salle` relaie les messages entre les joueurs d'une même salle. Le même worker sert le forum et le classement (`/api/classement`).

Déploiement du serveur : le workflow `.github/workflows/serveur.yml` le redéploie à chaque push sur `main` qui touche `serveur/`, avec les secrets `CLOUDFLARE_API_TOKEN` et `TABULA_ADMIN`. À la main :

```sh
cd ../serveur
npm install
npx wrangler dev      # en local
npx wrangler deploy   # en ligne, avec CLOUDFLARE_API_TOKEN dans l'environnement
```

Pour tester le duel contre un serveur local, ouvrir le jeu avec `?salle=ws://127.0.0.1:8787`.

Test du protocole des salles, à deux puis trois clients (création, arrivée d'un joueur pendant que l'autre se tait, détection mutuelle, départ, reconnexion, battement de cœur, victoire validée, étoiles du solo) :

```sh
cd ../serveur
npx wrangler dev --port 8787 --var DUREE_MIN:0   # DUREE_MIN:0 lève la durée minimale d'une manche pour le test
node test/salle.test.mjs                          # dans un autre terminal
```

La salle garde le dernier état de chaque joueur et le donne au nouvel arrivant : l'hôte peut quitter le jeu pour envoyer le code, son adversaire le trouve quand même. Le jeu passe d'abord par ce serveur, même dans Claude, et ne se rabat sur la salle de Claude que si le serveur est injoignable.

## Origine des assets

- Tenues et têtes : Quaternius, *Modular Character Outfits – Fantasy* et *Universal Base Characters* (CC0). Animations : Quaternius, *Universal Animation Library* (CC0). Pistolet : Quaternius, *Sci-Fi Gun Pack* (CC0). Les paquets bruts téléversés pour ce projet sont dans le dépôt `samueldesbrus-ai/qasr` (dossiers `A1` à `A5`).
- `assets/models/*.glb` sont les modèles finaux tels que le jeu les charge : têtes fusionnées aux tenues, maillages compressés (meshopt), textures en WebP. Ce sont les fichiers de référence.
- `tools/historique/` contient les scripts qui ont servi à une partie de cette fabrication (fusion des têtes : `heads.mjs`, `heads_r.mjs` ; tri des animations : `anims.mjs` ; coloris : `recolor.py`). Ils pointent vers les chemins de l'ancien espace de travail et ne rejouent pas toute la chaîne : certaines étapes intermédiaires ont été faites à la main. Pour modifier un personnage, partir des `.glb` de `assets/models/`.
- `tex/` : textures de murs et de sol. L'origine exacte n'est pas consignée dans le projet ; une note du code indique Poly Haven (CC0).

# Avatars du forum Tabula — cahier des charges

14 avatars, affichés **en rond**, de 28 px (téléphone) à 64 px (profil). Ils doivent rester lisibles tout petits et former une série homogène.

## Règles communes (pour les 14)

| Point | Exigence |
|---|---|
| Format | Carré **1024 × 1024 px**, PNG |
| Cadrage | Portrait en **buste** : tête et haut des épaules. Tête centrée horizontalement |
| Repères | Sommet de la tête (chapeau, oreilles compris) à **10–12 %** du haut ; **yeux à ~40 %** de la hauteur ; épaules coupées par le bas de l'image |
| Zone utile | Tout ce qui compte tient dans le **cercle central de 85 %** (l'image sera découpée en rond) |
| Regard | Face ou léger trois-quarts, **vers le spectateur**, expression qui dit le caractère du perso |
| Fond | **Couleur unie** du personnage (code ci-dessous), avec au plus un léger halo plus clair derrière la tête. Aucun décor |
| Interdit | Aucun texte, titre, symbole de coin, cadre, bord de carte, ni ombre portée hors du sujet |
| Style | **Le même que la carte du personnage** (jointe en référence) : mêmes traits, mêmes couleurs, même matière |
| Lumière | Douce, de face et légèrement en haut à gauche, identique pour tous |
| Échelle | Même taille de tête d'un avatar à l'autre (repères ci-dessus) |

**Méthode conseillée dans ChatGPT** : une seule conversation pour toute la série. Colle d'abord le **message de départ**, puis, pour chaque personnage, joins sa carte et colle sa ligne. Si un avatar dérive (texte, décor, cadrage), réponds simplement « refais-le en respectant le cahier des charges ».

Nomme chaque fichier avec son identifiant (ex. `loup-garou.png`) et envoie-les : je les recadre au pixel près, je les compresse et je les mets en ligne.

## Message de départ (à coller une fois)

> Je vais te demander une série de 14 avatars pour le forum de mes jeux. Respecte pour chacun ce cahier des charges, sans exception :
> image carrée 1024×1024 ; portrait en buste (tête + haut des épaules), tête centrée ; sommet de la tête à 10–12 % du haut de l'image, yeux à 40 % de la hauteur, épaules coupées par le bas ; tout l'essentiel dans le cercle central (l'image sera découpée en rond) ; regard vers le spectateur, face ou léger trois-quarts ; fond de couleur unie (je te donne le code), avec au plus un léger halo plus clair derrière la tête ; aucun texte, aucun symbole, aucun cadre, aucun bord de carte, aucun décor ; reprends exactement le style, les traits et les couleurs de la carte que je joins ; lumière douce de face ; même taille de tête pour toute la série.
> Réponds seulement par l'image.

## Une ligne par personnage (joindre la carte correspondante)

### Lucioles (joindre les vues de face Braise-buste-face.png et Lueur-buste-face.png)
| Fichier | Prompt |
|---|---|
| `braise.png` | Avatar de **Braise** d'après la vue de face jointe : petit personnage en jouet 3D doux, grosse tête ronde jaune pâle, contour sombre, yeux noirs brillants, joues roses, petit sourire, pousse verte sur la tête (dans le cadre), col orange, triangle orange sur la poitrine, lueur orangée chaude autour de lui. Fond uni **#3a1f5c** (violet nuit). |
| `lueur.png` | Avatar de **Lueur** d'après la vue de face jointe : même personnage que Braise mais bleu ciel, col turquoise, anneau bleu sur la poitrine, pousse verte sur la tête (dans le cadre), lueur bleue autour de lui, même rendu. Fond uni **#16245e** (bleu nuit). |

### Mala Luna (style papier découpé / feutre des cartes)
| Fichier | Prompt |
|---|---|
| `loup-garou.png` | Avatar du **Loup-garou** de la carte jointe : tête et épaules, crocs visibles, yeux jaunes perçants, air menaçant mais pas gore. Fond uni **#241a7a**. |
| `voyante.png` | Avatar de la **Voyante** de la carte jointe : vieille dame au foulard, yeux mi-clos, boule de cristal juste visible en bas. Fond uni **#0b4f50**. |
| `sorciere.png` | Avatar de la **Sorcière** de la carte jointe : chapeau pointu (dans le cadre), cheveux roux, sourire malicieux. Fond uni **#a7ad22**. |
| `petite-fille.png` | Avatar de la **Petite fille** de la carte jointe : capuche jaune, mains levées près des joues, air espiègle. Fond uni **#14317e**. |
| `chasseur.png` | Avatar du **Chasseur** de la carte jointe : chapeau à plume, barbe, regard décidé. Fond uni **#c9301a**. |
| `cupidon.png` | Avatar de **Cupidon** de la carte jointe : couronne de fleurs, oreilles pointues, sourire espiègle, ailes juste visibles. Fond uni **#cc1d50**. |

### Ex Ruinis (style illustration peinte des cartes)
| Fichier | Prompt |
|---|---|
| `prince.png` | Avatar du **Prince** de la carte jointe : jeune, couronne fine, cape orange, regard déterminé. Fond uni **#1f3a8f**. |
| `chasseresse.png` | Avatar de la **Chasseresse** de la carte jointe : capuche verte, tresse, regard vif. Fond uni **#7d8a2a**. |
| `corvin.png` | Avatar du **Baron Corvin** de la carte jointe : armure sombre, cheveux longs, regard dur. Fond uni **#5a1418**. |
| `forgeron.png` | Avatar du **Forgeron** de la carte jointe : crâne rasé, grosse barbe, tablier de cuir, air bourru mais bon. Fond uni **#d8480f**. |
| `ours.png` | Avatar de l'**Ours** de la carte jointe : tête et épaules, regard calme et massif. Fond uni **#64290d**. |
| `sergent.png` | Avatar du **Sergent** de la carte jointe : casque de fer, barbe, air sévère. Fond uni **#94231d**. |

## Ajouter un avatar plus tard
Même cahier des charges, un nouveau nom de fichier, puis l'ajouter à la liste `AVATARS` dans `app.js` et dans `serveur/src/index.js`.

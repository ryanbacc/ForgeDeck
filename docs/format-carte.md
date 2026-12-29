# Format de carte (v0)

Statut : testé sur 7 cartes (dossier `cards/`). Ce document décrit exactement ce que `tools/build.py` accepte. Il sert aussi de consigne pour une IA qui rédige des cartes.

## 1. Fichier

1. Une carte = un fichier `.md` dans `cards/<domaine>/`.
2. Nom du fichier = `id` de la carte : `vib-impedance-001.md`.
3. Le fichier commence par un en-tête YAML entre deux lignes `---`.
4. Le corps est découpé en sections `## Titre`. Rien avant la première section.
5. Texte en Markdown simple : paragraphes, listes `1.` et `-`, `**gras**`, `*italique*`, `` `code` ``.
6. Formules en LaTeX : `$...$` en ligne, `$$...$$` en bloc (seul sur son paragraphe).

## 2. En-tête : champs communs

| Champ | Obligatoire | Valeurs |
|---|---|---|
| `schema_version` | oui | `0` |
| `id` | oui | minuscules, chiffres, tirets. Ne change jamais (les scores y sont liés) |
| `type` | oui | `qcm`, `numerique`, `ordre-grandeur`, `code`, `cours` |
| `domaine` | oui | un domaine qui a un programme : `vibrations`, `vibroacoustique`, `hydroacoustique`, `helices`, `maths`, `programmation` |
| `sous_domaine` | oui | `slug` d'un chapitre du programme du domaine (`docs/programme/<domaine>.md`) : `impedance`, `rayonnement`… |
| `niveau` | oui | `1`, `2` ou `3` (étoiles). XP : 10, 15, 20 |
| `statut` | oui | `brouillon` ou `relu` |
| `tags` | non | liste : `[FFT, normalisation]` |
| `notions` | oui pour les nouvelles cartes | numéros des puces du chapitre couvertes par la carte, dans `docs/programme/<domaine>.md` : `[2]` ou `[1, 3]` |
| `cours` | non | `id` d'une fiche de cours. Un bouton « Voir la fiche » apparaît au verso |
| `masque` | non | `true` : carte hors des sessions, gardée dans le dépôt (cartes de calcul, D22). Un lien direct l'ouvre encore |
| `cle` | non | `true` : carte dorée (notion clé). Bordure or et badge « ★ clé » |
| `widget` | non | figure du recto : `piston`, `masse-ressort`, `rayonnement`, `impedance`, `transmissibilite`, `onde-plane`, `tuyau-modes`, `hydrophone`, `poutre-modes`, `onde-spherique`, `onde-stationnaire`, `deux-sources`, `doppler`, `helmholtz`, `dipole`, `guide-coupure`, `cavite-modes`, `regimes`, `bode-sdof`, `deux-ddl`, `battements`, `absorbeur`, `onde-flexion`, `nyquist`, `jeffcott`, `phaseur`, `fourier-gibbs`, `repliement`, `fuite-spectrale`, `convolution`, `moyennage`. Avec curseur : `onde-stationnaire` (R), `guide-coupure` (r = f/fc), `regimes` et `bode-sdof` (z = ζ), `fourier-gibbs` (n), `repliement` (r = f/fs), `fuite-spectrale` (d), `moyennage` (N) ; le paramètre donne la position de départ |
| `widget_verso` | non | figure du verso (mêmes noms) |
| `widget_params` | non | paramètres des widgets : `{m: 2.0, k: 8.0e5, c: 40, f: 150}` ; `tuyau-modes` : `{bouts: ferme-ouvert, n: 2}` ; `poutre-modes` : `{bouts: appuye-appuye, n: 3}` (bouts : `appuye-appuye`, `encastre-libre`, `encastre-encastre`, `libre-libre` ; n de 1 à 4) |
| `schema` | non | schéma de situation au recto, en une ligne (voir 2.1) |
| `graphe` | non | graphe à réglette au verso, en une ligne (voir 2.2) |
| `symboles` | si un symbole est ambigu | sens des symboles des formules (voir 2.3) |

### 2.1 `schema` : la situation (recto)

`schema: [nom, légende 1, légende 2, …]`. Texte simple, sans formule. Une légende vide s'écrit `""`. Dessins : `app/js/schemas.js`. Le schéma ne donne jamais la réponse. Pas de `schema` sur une carte qui a déjà un `widget`.

| Schéma | Légendes, dans l'ordre |
|---|---|
| `interface` | milieu du haut, milieu du bas, angle (`45°`), `bas` si l'onde vient du bas |
| `paroi` | côté, plaque, côté ; paroi double : côté, plaque, lame, plaque, côté |
| `absorbant` | matériau, épaisseur ; avec une 3e légende (lame d'air) : panneau percé |
| `source` | source, point d'écoute, distance |
| `surface` | machine, source extérieure, sol (vide : surface fermée) |
| `conduit` | entrée, chambre large (vide : conduit droit), sortie |
| `masse-ressort` | de haut en bas : masse, liaison, (masse, liaison,) sol. `↕` devant ce qui est excité. Liaison `k, c` : ressort et amortisseur |
| `mesure` | point frappé, point mesuré, structure |
| `plaque` | milieu au-dessus, milieu au-dessous, longueur d'onde |
| `ecoulement` | écoulement, taille des tourbillons, paroi |
| `coque` | raidisseur, espacement |
| `rotor` | palier, rotor central, palier, disque en porte-à-faux |
| `signal` | forme, légende, (forme, légende). Temps : `sinus`, `carre`, `bruit`, `bruit-fort`, `amorti`, `tronque`, `battement`, `echelon`, `choc`, `demi-sinus`, `demi-sinus-court`, `impulsion-tard`. Fréquence : `spectre-raies`, `spectre-blanc`, `spectre-pic` |
| `chaine` | entrée, système, sortie |
| `poutre` | appuis (`encastre-libre`, `appuye-appuye`, `encastre-encastre`, `libre-libre`, `quatre-appuis`), charge (`force`, `repartie`, `traction`, `compression`, `aucune`), légende, portée |
| `section` | profil, légende, (profil, légende). Profils : `plat`, `chant`, `demi`, `plein`, `i`, `rond`, `tube`, `trou` |
| `mer` | source, récepteur ou cible, fond (vide : eau profonde) |
| `helice` | coque, hélice, ce qui arrive sur l'hélice |

### 2.2 `graphe` : l'effet d'un paramètre (verso)

```yaml
graphe: {y: '20*log10(m*f) - 47', x: [f, 100, 5000, fréquence (Hz), log], p: [m, 5, 80, 20, masse (kg/m²)], axe: R (dB), en: 1000}
```

- `y` : formule en Python. Fonctions : `sqrt log10 log2 ln sin cos tan asin exp abs min max J1`, et `pi`. `build.py` la contrôle et la traduit en JavaScript.
- `x` : nom, min, max, légende, `log` au choix.
- `p` : paramètre de la réglette : nom, min, max, départ, légende, `log` ou `entier` au choix. Sans `p`, la réglette déplace un point sur la courbe.
- `axe` : légende, ou `[légende, min, max, log]` (bornes et `log` au choix).
- `en` : valeur de `x` repérée par un point et lue en haut à droite. Obligatoire sans `p` : c'est le point de départ.
- La courbe suit la formule de la carte. Pas de `graphe` sur une carte qui a déjà un `widget_verso`.

### 2.3 `symboles` : la légende des formules

`symboles: {k: raideur, c: amortissement, V: "vitesse mesurée (m/s)"}`

- L'appli affiche le nom et l'unité de chaque symbole : sous la formule clé, sous l'explication, dans le calcul, au recto s'il pose une formule, et dans les fiches. Au verso, chaque section repliée définit tous ses symboles.
- Glossaire commun : `docs/symboles.yaml`. Un symbole à un seul sens n'a pas besoin de ce champ.
- Valeur : un sens du glossaire, un texte libre (au moins deux mots), ou `""` pour ne rien afficher.
- Clé : `k`, `omega`, `f_c`, `hat p`, `Delta f`, `m''`. `tools/symboles.py` lit les formules.
- `build.py` refuse un symbole non défini, un sens inconnu et une clé absente des formules. Exceptions : `i` et `j` (indice ou unité imaginaire), et les cartes masquées.

### 2.4 `cards/idees.yaml` : la tête du verso

```yaml
vac-tl-001:
  idee: "La tôle isole par son **inertie**. …"
  voir: "Double la masse : toute la courbe monte de 6 dB."
```

- `idee` : le pourquoi, en une ou deux phrases. `voir` : quoi regarder sur la figure du verso. `image` : l'analogie, si la carte n'a pas de paragraphe « **L'image.** » (ou pour le remplacer).
- Texte simple, sans formule `$…$`, 200 caractères au plus. Nommer tout symbole : « pulsation propre ω₀ ».
- Une carte sans ligne ici s'ouvre sur son explication.

## 3. En-tête : champs par type

### `qcm`

```yaml
choix:
  - texte: Divisée par 2
    detail: ≈ −3 dB                 # optionnel, petite ligne sous le choix
    pourquoi: Explication de l'erreur   # optionnel, affiché si le joueur choisit ce choix
  - texte: Divisée par 4
    correct: true                   # exactement un choix correct
```

2 à 6 choix.

YAML : mettre entre guillemets doubles tout texte qui contient « : » (deux-points suivi d'une espace) ou qui commence par un caractère spécial. Les formules LaTeX vont entre apostrophes : `'$\omega_0$'`.

### `numerique`

```yaml
reponse: 1036.9
unite: '\mathrm{N{\cdot}s/m}'      # LaTeX, entre apostrophes
tolerance: 2%
```

### `ordre-grandeur`

```yaml
reponse: 1193
unite: '\mathrm{Hz}'
facteur: 2                          # juste si entre reponse/2 et reponse×2
```

### Jeux de données (`parametres`, cartes `numerique` et `ordre-grandeur`)

Une carte de calcul peut porter plusieurs jeux de données. L'appli en tire un à chaque passage : la réponse ne s'apprend pas par cœur.

```yaml
parametres:
  TOS: [3, 2, 5, 1.5]        # une liste par paramètre, toutes de même longueur (≥ 2)
widget_params: {R: '[[Rw]]'} # optionnel : une figure peut suivre le jeu
```

- Dans l'énoncé, la question, la formule, l'explication et « En pratique », `[[TOS]]` est remplacé par la valeur du jeu. Dans une formule, la virgule devient `{,}` toute seule.
- Le script de vérification reçoit chaque paramètre comme variable. Il définit `reponse` et, si besoin, `affiche = {"R": f"{R:.3g}", ...}` pour les valeurs intermédiaires citées dans l'explication.
- `reponse` dans l'en-tête = réponse du premier jeu (contrôlée comme d'habitude).
- `build.py` lance le script sur chaque jeu, remplace les repères et contrôle le LaTeX de chaque jeu.
- Choisir des plages où toutes les hypothèses de la carte restent vraies (régime, basse fréquence, etc.). Éviter deux jeux qui donnent la même réponse.

### `code`

```yaml
mode: bug        # ou : sortie
langage: python
ligne_bug: 5     # mode bug : numéro de la ligne fausse dans ## Code
sortie: '1000.0' # mode sortie : texte exact affiché par le programme
```

### `cours`

```yaml
titre: Impédance mécanique d'un oscillateur
```

## 4. Corps : sections

Pour tous les types sauf `cours` :

| Section | Obligatoire | Rôle |
|---|---|---|
| `## Enonce` | non | contexte, données (recto) |
| `## Question` | oui | la question, courte (recto, en gras) |
| `## Code` | type `code` | un bloc ```` ```python ```` |
| `## Formule` | non | formule clé, en blocs `$$...$$` (verso) |
| `## Explication` | oui | réponse développée (verso) |
| `## En pratique` | non | une phrase d'application (verso) |
| `## Calcul` | non | calcul détaillé, replié au verso |
| `## Reference` | non | ouvrage, chapitre (verso) |
| `## Verification` | `numerique` et `ordre-grandeur` | script Python exécuté par `build.py` |

Accents et majuscules sont ignorés dans les titres de section : `## Énoncé` = `## Enonce`.

Pour `cours` : sections libres. Leurs titres sont affichés tels quels, donc avec accents.

## 5. Script de vérification

Bloc ```` ```python ```` dans `## Verification`. Il peut utiliser numpy et scipy.

| Type | Le script doit | Contrôle |
|---|---|---|
| `numerique` | définir `reponse` | écart < 10 % de la tolérance |
| `ordre-grandeur` | définir `reponse` | écart < 2 % |
| `qcm` | définir `correct` (indice à partir de 0) — optionnel | même choix que `correct: true` |
| tous | peut contenir des `assert` | un échec bloque la carte |

Pour `code` en mode `sortie`, `build.py` exécute aussi le code de la carte et compare sa sortie au champ `sortie`.

## 6. Règles LaTeX (rendu KaTeX)

1. Pas de caractère Unicode spécial dans une formule ni dans `\text{}` : `·`, `×`, `µ`, `°`, `±`, `≈`. Écrire `{\cdot}`, `\times`, `\mu`, `^\circ`, `\pm`, `\approx`. `build.py` bloque ces erreurs.
2. Unités : `\,\mathrm{N{\cdot}s/m}`, `\,\mathrm{Hz}`.
3. Décimale française : `0{,}42`.
4. **Largeur d'écran** : une formule en bloc doit tenir sur un téléphone (environ 30 caractères affichés). Couper une longue formule en plusieurs blocs `$$...$$`, un par idée.
5. Hors formule (texte normal), les caractères Unicode sont permis : « 20 µPa », « ≈ −3 dB ».

## 7. Qualité et relecture

1. Une carte écrite par une IA part en `statut: brouillon`.
2. Elle passe en `relu` seulement après relecture humaine.
3. `build.py` vérifie le format, le LaTeX, les calculs et le code. Il ne vérifie pas la physique de l'énoncé.
4. Relecture sur le téléphone : au verso d'une carte en brouillon, « Correcte » ou « À corriger » avec une note. Accueil → « Relire les brouillons » enchaîne les cartes sans avis.
5. Réglages → Relecture → Exporter. Sur PC : `python tools/review.py forgedeck-relecture-<date>.json`. Les cartes validées passent en `relu`, les signalements vont dans `docs/relecture/a-corriger.md`.
6. Un avis vaut pour une version précise de la carte (empreinte du fichier, hors ligne `statut:`). Modifier la carte annule l'avis : elle repasse en relecture.

## 8. Commandes

```bash
python tools/build.py --check   # valide seulement
python tools/build.py           # valide, écrit app/data/cards.json et met à jour app/sw.js
python tools/build.py --couverture   # couverture chapitre par chapitre
python tools/review.py avis.json     # applique les avis de relecture du téléphone
python tools/check_render.py [ids]   # rendu à 360 et 412 px : formules cassées, débordements
```

## 9. Exemples complets

Voir `cards/` : un exemple de chaque type.

| Type | Exemple |
|---|---|
| `qcm` | `cards/hydroacoustique/hyd-piston-001.md` |
| `numerique` | `cards/vibrations/vib-impedance-001.md` |
| `ordre-grandeur` | `cards/vibroacoustique/vac-coincidence-001.md` |
| `code` (bug) | `cards/programmation/prog-db-001.md` |
| `code` (sortie) | `cards/programmation/prog-fft-001.md` |
| `cours` | `cards/vibrations/cours-impedance-mecanique.md` |

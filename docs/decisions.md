# Décisions techniques

Chaque décision a une date et une raison. Une décision changée reste dans le fichier, marquée « remplacée ».

## D1 – Application web installable (PWA) — 2026-12-04

Raison : seule option qui couvre le téléphone, le hors ligne, le rendu riche (LaTeX, SVG, animations) et le code Python exécutable (Pyodide), avec un seul code.

Options écartées :

1. Python + Kivy/BeeWare : rendu LaTeX et animations difficiles, compilation Android lourde.
2. Python serveur (Flask, Streamlit) : pas de hors ligne, serveur obligatoire.
3. Flutter, React Native : nouveau langage ou outillage lourd, rendu riche moins simple.

Évolution prévue : appli Android Play Store via TWA ou Capacitor, sans réécriture.

## D2 – JavaScript sans framework, annotations JSDoc — 2026-12-04

Raison : peu de dépendances, pas d'étape de compilation. JSDoc donne des vérifications de type dans l'éditeur. Le code du moteur est écrit par Claude.

## D3 – Cible Android, pas de synchronisation — 2026-12-04

Raison : le téléphone seul suffit. Pas de serveur, pas de compte, coût nul.

Conséquence : progression dans IndexedDB, derrière une couche d'abstraction. Export/import JSON dès la v1. Une synchro reste possible plus tard sans toucher au moteur.

## D4 – Cartes en Markdown + en-tête YAML — 2026-12-04

Raison : le JSON oblige à doubler chaque `\` du LaTeX et rend le code multiligne illisible. Le Markdown est simple à écrire pour un humain ou une IA.

Chaîne : `cards/**/*.md` → `tools/build.py` (validation) → `app/data/cards.json` (lu par l'appli).

## D5 – Contenu séparé du moteur — 2026-12-04

Raison : ajouter une carte = ajouter un fichier. Jamais de modification du code du moteur.

Règles :

1. Identifiant unique et stable par carte. Les scores sont liés à l'identifiant.
2. Champ `schema_version` pour migrer les anciennes cartes.
3. Types de carte en modules. Ajouter un type = ajouter un module.
4. Animations par widgets prédéfinis et paramétrés. Animation libre seulement en cas rare, dans un cadre isolé.

## D6 – Qualité du contenu — 2026-12-04

Raison : les questions doivent être vérifiées.

1. `build.py` vérifie le format, le LaTeX, le code et les réponses numériques quand un script de vérification est fourni.
2. Champ `statut: brouillon | relu`. Seules les cartes `relu` entrent dans les sessions normales.
3. Limite : le validateur ne détecte pas une erreur de physique dans l'énoncé. La relecture humaine reste nécessaire.

## D7 – Dépôt public, GitHub Pages — 2026-12-04

Raison : hébergement gratuit. Le site publié est public de toute façon, même avec un dépôt privé.

Règle : aucun contenu professionnel dans le dépôt.

## D8 – Ordre de développement — 2026-12-04

1. Rédiger 5 ou 6 cartes représentatives (une par type).
2. Figer le format à partir de ces cartes.
3. Coder le moteur minimal qui les affiche.
4. Ajouter la répétition espacée, les domaines, les scores, la réinitialisation.

Raison : un moteur conçu sans vraies cartes produit de mauvaises abstractions.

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

Note du 2026-12-04 : tant que toutes les cartes sont en brouillon, le réglage « Inclure les brouillons » est actif par défaut. La règle 2 s'appliquera quand assez de cartes seront relues.

## D7 – Dépôt public, GitHub Pages — 2026-12-04

Raison : hébergement gratuit. Le site publié est public de toute façon, même avec un dépôt privé.

Règle : aucun contenu professionnel dans le dépôt.

## D8 – Ordre de développement — 2026-12-04

1. Rédiger 5 ou 6 cartes représentatives (une par type).
2. Figer le format à partir de ces cartes.
3. Coder le moteur minimal qui les affiche.
4. Ajouter la répétition espacée, les domaines, les scores, la réinitialisation.

Raison : un moteur conçu sans vraies cartes produit de mauvaises abstractions.

## D9 – Stockage : localStorage derrière `Store` — 2026-12-04

Précise D3. La progression tient en quelques dizaines de Ko : `localStorage` suffit et reste simple. Tout passe par l'objet `Store` de `app/js/progress.js`. Passer à IndexedDB ou à une synchro ne touchera que ce fichier.

L'appli demande au navigateur un stockage persistant (`navigator.storage.persist`). L'export JSON reste la vraie sauvegarde.

## D10 – Répétition espacée : boîtes de Leitner — 2026-12-04

1. Intervalles : 1, 3, 7, 16, 35, 90, 180 jours.
2. Bonne réponse : boîte suivante. Première réponse juste : revue dans 3 jours.
3. Erreur : retour en boîte 0, revue le lendemain. **Remplacée par D16.**
4. Carte « maîtrisée » : revue espacée de 16 jours ou plus.
5. Session du jour : cartes dues (les plus en retard d'abord), puis nouvelles cartes, jusqu'à la taille choisie. Domaines alternés.

Évolution possible : FSRS, sans changer le format des données (une boîte et une date par carte suffisent pour migrer).

## D11 – Niveau par domaine — 2026-12-04

Choix de Ryan. Chaque domaine a ses XP et son niveau. Seuil du niveau n : 25·n·(n−1) XP (0, 50, 150, 300, 500…).

Sessions : « session du jour » sur les domaines actifs (interrupteur sur chaque tuile), ou session d'un seul domaine (bouton JOUER de la tuile).

## D12 – Navigation par l'adresse — 2026-12-04

Chaque écran a son adresse (`#/`, `#/session`, `#/cours/<id>`, `#/reglages`). Le bouton retour d'Android fonctionne sans code spécial. Une session en cours ne survit pas à un rechargement ; les réponses déjà données sont enregistrées une par une.

## D13 – Hors ligne et installation (PWA) — 2026-12-04

1. Tout est dans le dépôt : KaTeX et les polices (sous-ensemble latin, SIL OFL 1.1). Plus aucun appel à un site tiers.
2. Service worker `app/sw.js` :
   - fichiers de l'appli : cache d'abord ;
   - `cards.json` : réseau d'abord (4 s), cache sinon. Les nouvelles cartes arrivent dès qu'il y a du réseau.
3. `tools/build.py` écrit la liste des fichiers et une version (hachage du contenu) dans `sw.js`. Un fichier modifié = une nouvelle version = mise à jour automatique sur le téléphone.
4. La nouvelle version s'applique au retour à l'accueil, jamais au milieu d'une session.
5. Bouton « Installer sur l'écran d'accueil » quand Chrome le propose.

Règle : toujours lancer `python tools/build.py` avant un push, même sans nouvelle carte.

## D14 – Programmes et couverture — 2026-12-04

Choix de Claude, délégué par Ryan. Un programme par domaine (`docs/programme/`), avec un poids et des chapitres. `sous_domaine` d'une carte = chapitre du programme, vérifié par `build.py`. Poids : vibrations 20, vibroacoustique 20, hydroacoustique 20, hélices 15, maths 15, programmation 10.

Les poids servent au tirage des nouvelles cartes : le domaine le moins découvert par rapport à son poids passe d'abord.

## D15 – Relecture sur le téléphone — 2026-12-04

La relecture se fait en jouant. Les avis sont stockés sur le téléphone avec l'empreinte de la carte, exportés en JSON, puis appliqués par `tools/review.py`. Une carte modifiée perd son avis et repasse en relecture.

## D16 – Notation et rythme des revues — 2026-12-04

Remplace la règle 3 de D10.

1. Erreur : la carte recule de 2 boîtes, sans dépasser la boîte 2 (revue dans 7 jours au plus). Une carte mûre ratée une fois ne repart pas à zéro.
2. « J'ai hésité » (verso, après une bonne réponse) : la boîte ne change pas. Une nouvelle carte reste en boîte 0. Raison : un QCM à 4 choix se devine 1 fois sur 4.
3. Rejeu : une carte ratée revient une fois en fin de session. Ce rejeu ne compte ni pour la boîte ni pour l'XP.
4. Limite de nouvelles cartes par jour (défaut 10, réglable, ∞ possible). Elle s'applique à la session du jour seulement. Les sessions de domaine, de chapitre et de fiche sont des choix explicites.
5. Reprise : la session en cours est sauvegardée à chaque réponse (clé `forgedeck.session`). Elle se reprend depuis l'accueil le jour même. Raison : Android ferme souvent une PWA en arrière-plan.

## D17 – Sessions ciblées — 2026-12-04

Complète D11.

1. Page domaine (`#/domaine/<id>`) : niveau, chapitres du programme avec leurs statistiques, une session par chapitre, fiches du domaine.
2. Fiche de cours : bouton « S'entraîner » sur les cartes liées à la fiche (champ `cours`).
3. Points faibles : cartes ratées au moins une fois, triées par taux d'erreur.
4. Accueil : prévision des revues sur 7 jours.
5. Clavier sur PC : 1-4 ou A-D pour choisir, Entrée pour valider et passer, H pour « J'ai hésité ».

## D18 – « Je ne sais pas » et part des calculs — 2026-12-10

1. Recto : bouton « Je ne sais pas ». Il ouvre le verso tout de suite, avec la fiche de cours en haut. La carte compte comme perdue : elle revient vite et elle est rejouée en fin de session. Raccourci PC : `?`.
2. Réglage « Calculs parmi les nouvelles cartes » : 25 % (défaut), 50 % ou libre. Calcul = type `numerique` ou `ordre-grandeur`. S'il manque des cartes de compréhension, les calculs complètent.
3. Parmi les nouvelles cartes d'un domaine, le niveau 1 sort d'abord.
4. Cartes de compréhension : QCM niveau 1 sans calcul, tag `compréhension`. Elles testent le sens physique (pourquoi, quel effet, quel régime).

## D19 – Tirage aléatoire et équilibré des sessions — 2026-12-10

Complète D11 et D18.

1. Nouvelles cartes, trois choix successifs : domaine le plus en retard sur son poids, puis chapitre le moins découvert parmi les cartes du niveau le plus facile restant, puis carte au hasard dans ce chapitre.
2. Toute égalité de score (domaine ou chapitre) est tirée au sort. L'ordre du fichier ne décide plus rien.
3. Revues dues : les plus en retard d'abord. À échéance égale, ordre tiré au sort.
4. Alternance des domaines : l'ordre des domaines est tiré au sort à chaque session.
5. Contrôle (simulation 60 jours) : les 12 premières nouvelles cartes d'acoustique couvrent 12 chapitres (avant : 6 décibels). Première carte de session : 8 domaines (avant : acoustique 28 fois sur 60).

## D20 – Version PC sans installation — 2026-12-13

1. `tools/build_pc.py` produit `dist/ForgeDeck.html` : un seul fichier, à ouvrir par double-clic.
2. Le fichier contient tout : CSS, JS, KaTeX, polices (base64) et `cards.json` (`window.FORGEDECK_DATA`).
3. `app.js` lit `window.FORGEDECK_DATA` s'il existe, sinon `data/cards.json`. Pas de service worker en `file://`.
4. La progression reste dans le navigateur du PC. Elle est séparée de celle du téléphone : export/import JSON pour la transférer.
5. `dist/` n'est pas versionné : on régénère le fichier après chaque lot de cartes.
6. Autre voie sans fichier : ouvrir le site GitHub Pages dans Edge ou Chrome, puis « Installer l'application » (pas de droits administrateur).

## D21 – Widget Android « Questions ForgeDeck » — 2026-12-28

1. Le widget passe par l'appli Claude (artifact « Android widget »). Une PWA ne peut pas poser de widget sur l'écran d'accueil Android.
2. Questions de tête, sans calcul : `widget/questions.yaml`. Chaque question pointe vers une carte existante. Texte simple, sans LaTeX, longueurs limitées.
3. `tools/build_widget.py` valide ces questions et écrit `app/data/widget.json`. Le widget lit ce fichier sur `main` toutes les 3 heures environ. Une question fusionnée arrive donc sans republier le widget.
4. Tirage pseudo-aléatoire, mêlé par domaine, rebattu toutes les 4 semaines. Les cartes dues passent d'abord, puis les nouvelles. La question affichée change toutes les 3 heures et après chaque réponse. Un bon ou un mauvais choix suit les mêmes intervalles de Leitner que l'appli. Une révision en avance ne fait pas monter la boîte.
5. La progression du widget est séparée de celle de l'appli : le widget n'a pas accès au `localStorage` de la PWA.
6. `widget/widget.js` et `widget/widget.json` sont la copie de référence du code publié dans l'artifact. Une modification du code demande une nouvelle version de l'artifact.
7. Trois choix par question : la réponse et 2 erreurs courantes (`x` dans le YAML). Toucher un choix corrige tout de suite et fixe la révision. L'ordre des choix change d'une révision à l'autre. « Autre question » passe la question sans compter d'erreur.
8. Certains téléphones en thème sombre noircissent les grands fonds de couleur. Aucun texte ne compte donc sur un fond : contours et textes clairs, et la correction est écrite (« Exact », « Raté »).
9. Une carte de compréhension n'arrive pas seule dans le widget : il lui faut une ligne courte dans `widget/questions.yaml`. `build_widget.py` liste les cartes tag `compréhension` qui n'en ont pas.

## D22 – Sessions sans calcul — 2026-12-28

1. Constat : 173 cartes sur 389 demandaient un calcul posé. Ryan les sautait, donc les notions n'étaient pas revues.
2. 48 cartes d'acoustique, de vibrations et de vibroacoustique sont converties : tendance, ordre de grandeur, sens physique ou méthode.
3. 125 cartes de calcul sont masquées (`masque: true`) : 42 parce qu'une autre carte couvre leur notion dans ces trois domaines, le reste dans l'attente d'une conversion. Elles ne sont pas supprimées et leur progression est gardée.
4. Section `## Calcul` : le calcul détaillé, replié au verso.
5. `tools/convertir.py` : conversion par lot à partir d'un texte court.

## D23 – Schémas et graphes à réglette partagés — 2026-12-28

1. Constat : le contexte de certaines cartes n'était pas clair pour Ryan. Un dessin par carte coûte trop de tokens.
2. Recto : `schema`, 18 dessins fixes et paramétrables (`app/js/schemas.js`). Il montre la situation, jamais la réponse.
3. Verso : `graphe`, un seul modèle de courbe avec réglette (`app/js/graphes.js`). Il montre l'effet d'un paramètre.
4. Une carte appelle chaque modèle en une ligne. Ces modèles ne comptent pas dans la limite de 10 % de cartes riches.
5. Contrôles : `build.py` valide les légendes et la formule ; `check_render.py` signale une légende coupée ou deux légendes qui se chevauchent.

## D24 – Légende des symboles — 2026-12-28

1. Constat de Ryan : une formule dont les termes ne sont pas définis ne se comprend pas.
2. Glossaire commun `docs/symboles.yaml` : nom et unité de chaque symbole. L'appli affiche une légende sous chaque formule des cartes jouées et des fiches.
3. Un symbole à plusieurs sens (k : raideur ou nombre d'onde) est fixé par la carte, dans le champ `symboles`. Pas de sens par défaut selon le domaine : une erreur passerait inaperçue.
4. `build.py` refuse une carte dont un symbole n'est pas défini.
5. Les lignes `symboles:` ne comptent pas dans l'empreinte de la carte : les relectures déjà faites restent valables.

## D25 – Le widget Android devient une porte d'entrée — 2026-12-28

Demande de Ryan : « juste la question et quand je clique dessus j'arrive sur l'appli ». Remplace les points 2, 4, 5, 7 et 9 de D21.

1. Le widget montre une question et « Suivante ». Pas de choix, de corrigé, de figure ni de révision dans le widget.
2. Toucher la question ouvre `…/ForgeDeck/app/?jouer#/carte/<id>`. L'adresse contient `app/` : c'est la seule que l'appli installée peut intercepter. L'appli joue la carte pour de vrai : une seule progression, celle de l'appli. `#/carte/<id>` sans `?jouer` reste un aperçu qui n'enregistre rien.
3. La session continue ensuite. Session du jour déjà commencée : la carte s'y insère. Sinon : la carte, puis la session du jour.
4. Le widget ne connaît pas la progression. Il peut donc proposer une carte avant sa date. Une réussite en avance ne fait pas monter la boîte.
5. Tirage pseudo-aléatoire, mêlé par domaine, rebattu toutes les 4 semaines. La question change toutes les 3 heures ou avec « Suivante ».
6. `widget/questions.yaml` donne une question courte (64 caractères). Les autres QCM actifs entrent avec leur énoncé et leur question, si le tout passe en texte simple et tient en 200 caractères. Cartes de code et de calcul écartées. `build_widget.py` liste les cartes absentes.
7. La question s'affiche toujours entière, dans toutes les tailles, et aucune ne saute son tour. Ryan préfère une police minuscule à une question coupée. Le moteur du widget refuse les polices sous 11 : le texte est alors posé à 11, puis réduit d'un bloc. Petites cases : ni domaine ni version, « Suivante » devient une flèche. Très petites cases (moins de 120 dp de large ou 75 dp de haut) : la question seule.
8. Certains téléphones (HyperOS) forcent le thème sombre. Un texte blanc sans couleur de nuit y devient invisible (v5 à v11). Chaque couleur est donc un `ColorProvider(jour, nuit)`. Les fonds sont noircis : aucun texte ne repose sur un aplat.
9. Le numéro de version, en haut à droite, dit quelle version le téléphone montre. L'augmenter à chaque publication (`VERSION` dans `widget.js`).
10. Le widget lit `app/data/widget.json` sur le site de l'appli. Les liens et les données ont ainsi un seul hôte autorisé.

## D26 – Le verso commence par l'idée — 2026-12-29

1. Constat : le verso était long (deux écrans pour la carte sur la résonance) et la formule passait avant l'idée. Ryan a validé une maquette avant/après.
2. Ordre : réponse, idée, image, figure avec une phrase « à voir ». Le reste se déplie au toucher : formule et symboles, détail, calcul, en pratique, fiche, source et relecture. Rien n'est supprimé.
3. Textes dans un seul fichier, `cards/idees.yaml`. Les fichiers des cartes ne changent pas : les relectures déjà faites restent valables.
4. Une carte sans ligne dans ce fichier s'ouvre sur son explication, puis la figure. Les phrases s'écrivent par lots.
5. Chaque section repliée définit tous ses symboles, même si une autre section les définit aussi (complète D24).
6. Les boutons du bas restent visibles pendant le défilement.

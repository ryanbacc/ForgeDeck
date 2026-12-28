# ForgeDeck

Application personnelle de révision par cartes, niveau expert.

Domaines visés : acoustique, vibrations, dynamique des structures, hydroacoustique, acoustique des hélices, mathématiques, programmation.

## Principe

1. Environ 10 cartes par jour.
2. Chaque carte a une réponse développée et un lien vers une fiche de cours.
3. Les cartes ratées reviennent plus souvent (répétition espacée).
4. Le tirage couvre tous les domaines, pas seulement une petite partie.
5. Style visuel « carte de jeu » : fond sombre, rareté, XP.

## Choix techniques

1. Application web installable (PWA) en JavaScript, sans framework.
2. Cible principale : téléphone Android, hors ligne.
3. Progression stockée sur le téléphone. Export/import JSON pour la sauvegarde.
4. Cartes écrites en Markdown avec un en-tête YAML.
5. Outils Python pour valider les cartes et générer l'index.
6. Hébergement : GitHub Pages.

Détails : [docs/decisions.md](docs/decisions.md) et [docs/format-carte.md](docs/format-carte.md).

## Structure

| Dossier | Contenu |
|---|---|
| `app/` | Application : `index.html`, `style.css`, `theme.css` |
| `app/js/` | `app.js` (écrans), `progress.js` (sauvegarde, répétition espacée, niveaux), `widgets.js` (figures) |
| `app/data/` | `cards.json`, généré par `build.py` — ne pas modifier à la main |
| `app/vendor/` | KaTeX 0.16.9 et polices (tout marche hors ligne) |
| `app/sw.js`, `app/manifest.webmanifest`, `app/icons/` | Mode hors ligne et installation |
| `cards/` | Cartes en Markdown, un sous-dossier par domaine |
| `tools/` | `build.py` : validation, couverture, `cards.json`, version hors ligne. `build_pc.py` : version PC en un seul fichier. `check_render.py` : rendu sur largeurs de téléphone. `review.py` : avis de relecture |
| `widget/` | Widget Android : `questions.yaml` (questions courtes), code du widget. Export : `tools/build_widget.py` |
| `docs/skill/` | Skill `forgedeck-lot` : méthode pour produire un lot de cartes |
| `docs/programme/` | Programme de chaque domaine : poids et chapitres |
| `docs/` | Format des cartes, décisions techniques |

## Ajouter une carte

1. Écrire le fichier `.md` dans `cards/<domaine>/` (voir [docs/format-carte.md](docs/format-carte.md)).
2. Lancer `python tools/build.py`. Corriger les erreurs signalées. Ce script met aussi à jour la version hors ligne : le lancer avant **chaque** push, même sans nouvelle carte.
3. Commit et push. GitHub Pages publie la nouvelle version.

Tester en local : `python -m http.server -d app`, puis ouvrir `http://localhost:8000/`.

Raccourcis clavier sur PC : 1-4 ou A-D pour choisir, Entrée pour valider et passer, H pour « J'ai hésité », ? pour « Je ne sais pas ».

Aperçu d'une carte précise, sans toucher à la progression : `…/app/#/carte/<id>` (recto) ou `…/app/#/carte/<id>/verso`. Lien du widget, qui joue la carte puis continue la session : `…/app/?jouer#/carte/<id>`.

Contrôle du rendu (formules cassées, débordements) : `python tools/check_render.py` (prérequis : `pip install playwright`, puis `playwright install chromium`).

En ligne : https://ryanbacc.github.io/ForgeDeck/

## Installer sur Android

1. Ouvrir l'adresse ci-dessus dans Chrome.
2. Accueil → « Installer sur l'écran d'accueil ». Sinon : menu ⋮ → « Installer l'application ».
3. L'appli s'ouvre en plein écran et marche sans réseau.

## Widget Android

1. Le widget montre une question ; la toucher ouvre la carte dans l'appli. Pour une question plus courte que celle de la carte : une ligne `id: "question"` dans `widget/questions.yaml` (64 caractères max).
2. `python tools/build_widget.py` valide et écrit `app/data/widget.json`. Puis `python tools/build.py`, commit et push.
3. Après fusion dans `main`, le widget prend la nouvelle liste à sa prochaine mise à jour (environ 3 heures).

## Version PC sans installation

1. `python tools/build.py`, puis `python tools/build_pc.py`.
2. Résultat : `dist/ForgeDeck.html` (environ 2 Mo). Un seul fichier, sans serveur ni réseau.
3. Double-clic pour l'ouvrir dans Edge, Chrome ou Firefox. Copier le fichier sur une clé USB marche aussi.
4. La progression reste dans le navigateur du PC. Pour la reprendre du téléphone : Réglages → Exporter sur le téléphone, puis Importer sur le PC.
5. Garder le fichier au même endroit : le navigateur peut lier la progression à son chemin.

Autre voie : ouvrir l'adresse en ligne dans Edge ou Chrome, puis « Installer l'application » dans la barre d'adresse. Pas de droits administrateur. Marche hors ligne et se met à jour seule.

## Relire les cartes

1. Sur le téléphone : Accueil → « Relire les brouillons ». Pour chaque carte : « Correcte » ou « À corriger » (avec une note).
2. Réglages → Relecture → Exporter. Copier le fichier sur le PC.
3. `python tools/review.py forgedeck-relecture-<date>.json`
4. `python tools/build.py`, commit, push. Puis, sur le téléphone : Réglages → Relecture → Effacer.

## Règle de contenu

Le dépôt est public. Il contient uniquement du contenu scientifique général. Aucune donnée professionnelle.

## État

Version 0.4 :

1. Accueil : session du jour, série de jours, une tuile par domaine (niveau, XP, cartes maîtrisées, interrupteur, session dédiée).
2. Session avec bouton retour. Chaque réponse est enregistrée tout de suite.
3. Répétition espacée (boîtes de Leitner).
4. Fiches de cours, réglages (taille de session, brouillons, export/import, réinitialisation par domaine ou totale).
5. Installable sur Android, fonctionne hors ligne, mise à jour automatique.
6. Programmes de 6 domaines (37 chapitres), rapport de couverture, tirage des nouvelles cartes selon le poids des domaines.
7. Relecture sur le téléphone, appliquée sur PC par `review.py`.
8. 7 cartes de test, toutes en `brouillon`.

Prochaine phase : contenu (rédaction et relecture des cartes).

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
| `app/vendor/` | KaTeX 0.16.9 (rendu des formules, hors ligne) |
| `cards/` | Cartes en Markdown, un sous-dossier par domaine |
| `tools/` | `build.py` : validation des cartes et génération de `cards.json` |
| `docs/` | Format des cartes, décisions techniques |

## Ajouter une carte

1. Écrire le fichier `.md` dans `cards/<domaine>/` (voir [docs/format-carte.md](docs/format-carte.md)).
2. Lancer `python tools/build.py`. Corriger les erreurs signalées.
3. Commit et push. GitHub Pages publie la nouvelle version.

Tester en local : `python -m http.server -d app`, puis ouvrir `http://localhost:8000/`.

En ligne : https://ryanbacc.github.io/ForgeDeck/

## Règle de contenu

Le dépôt est public. Il contient uniquement du contenu scientifique général. Aucune donnée professionnelle.

## État

Version 0.2 :

1. Accueil : session du jour, série de jours, une tuile par domaine (niveau, XP, cartes maîtrisées, interrupteur, session dédiée).
2. Session avec bouton retour. Chaque réponse est enregistrée tout de suite.
3. Répétition espacée (boîtes de Leitner).
4. Fiches de cours, réglages (taille de session, brouillons, export/import, réinitialisation par domaine ou totale).
5. 7 cartes de test, toutes en `brouillon`.

Prochaine phase : installation sur l'écran d'accueil et mode hors ligne (PWA), puis contenu.

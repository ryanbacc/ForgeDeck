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
| `app/` | Moteur PWA (HTML, JS, CSS, service worker) |
| `cards/` | Cartes, un sous-dossier par domaine |
| `tools/` | Scripts Python : validation, génération de l'index |
| `docs/` | Format des cartes, décisions techniques |

## Règle de contenu

Le dépôt est public. Il contient uniquement du contenu scientifique général. Aucune donnée professionnelle.

## État

Phase 1 : définition du format de carte et du design. Le moteur n'est pas encore codé.

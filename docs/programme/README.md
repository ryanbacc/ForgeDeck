# Programmes

Un fichier par domaine. Chaque fichier fixe :

1. le **poids** du domaine (part visée du total des cartes, en %) ;
2. les **chapitres** : `## slug — Titre`, puis la liste des notions à couvrir.

Le champ `sous_domaine` d'une carte doit être le `slug` d'un chapitre de son domaine. `tools/build.py` refuse une carte hors programme et affiche la couverture.

## Notions

Chaque puce d'un chapitre est une **notion**, numérotée à partir de 1 dans l'ordre du fichier. Une carte déclare les notions qu'elle couvre : `notions: [2]`.

1. Ajouter une nouvelle notion **à la fin** de la liste du chapitre. Ne jamais réordonner ni supprimer une puce : les numéros des cartes existantes changeraient.
2. `python tools/build.py --couverture` montre chaque notion : `·` couverte, `○` non couverte.
3. `docs/registre.md` (généré) liste notions et cartes par chapitre. Le lire avant d'écrire un lot : viser les `○`, ne pas reposer une question existante.

## Poids

Priorité aux bases (choix de Ryan, 2026-12-04). Les domaines spécialisés viennent ensuite, au fur et à mesure.

| Domaine | Poids | Raison |
|---|---|---|
| acoustique | 22 % | bases : ondes, décibels, impédance, réflexion, modes |
| vibrations | 18 % | bases : oscillateurs, modes, milieux continus |
| vibroacoustique | 13 % | bases : rayonnement, transmission, simulation |
| maths | 13 % | niveau prépa, appliqué à la physique |
| mecanique | 12 % | bases : RDM, éléments finis (ajouté le 2026-12-04) |
| programmation | 10 % | Python numérique, pièges classiques, bonnes pratiques IA |
| hydroacoustique | 8 % | spécialité, plus tard |
| hélices | 4 % | spécialité, plus tard |

Les poids servent aussi au tirage des **nouvelles** cartes : un domaine en retard sur son poids passe en priorité.

## Cartes de base et cartes riches

1. **Au moins 90 %** de cartes de base : une notion, une réponse validée, une explication claire. Formules permises, pas de figure animée.
2. **Au plus 10 %** de cartes riches : figure animée ou simulation (`widget`). Réservées aux concepts majeurs qui se montrent bien (résonance, coïncidence, directivité…).
3. `tools/build.py` affiche la part de cartes riches et alerte au-delà de 10 %.

## Cible par chapitre

8 à 12 cartes par chapitre, types mélangés, plus une fiche de cours.

Règle de mélange visée dans un chapitre :

1. 3 à 4 QCM de compréhension (pièges physiques, régimes, ordres de grandeur qualitatifs) ;
2. 2 à 3 calculs (`numerique`) avec script de vérification ;
3. 1 à 2 ordres de grandeur ;
4. 1 carte de code quand le chapitre s'y prête ;
5. 1 fiche de cours.

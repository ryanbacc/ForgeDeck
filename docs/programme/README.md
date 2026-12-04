# Programmes

Un fichier par domaine. Chaque fichier fixe :

1. le **poids** du domaine (part visée du total des cartes, en %) ;
2. les **chapitres** : `## slug — Titre`, puis la liste des notions à couvrir.

Le champ `sous_domaine` d'une carte doit être le `slug` d'un chapitre de son domaine. `tools/build.py` refuse une carte hors programme et affiche la couverture.

## Poids

| Domaine | Poids | Raison |
|---|---|---|
| vibrations | 20 % | socle de la vibroacoustique |
| vibroacoustique | 20 % | cœur du métier |
| hydroacoustique | 20 % | domaine à approfondir |
| hélices | 15 % | domaine à approfondir |
| maths | 15 % | outils : complexes, Fourier, EDP, fonctions spéciales |
| programmation | 10 % | Python numérique, pièges classiques |

Les poids servent aussi au tirage des **nouvelles** cartes : un domaine en retard sur son poids passe en priorité.

## Cible par chapitre

8 à 12 cartes par chapitre, types mélangés, plus une fiche de cours.

Règle de mélange visée dans un chapitre :

1. 3 à 4 QCM de compréhension (pièges physiques, régimes, ordres de grandeur qualitatifs) ;
2. 2 à 3 calculs (`numerique`) avec script de vérification ;
3. 1 à 2 ordres de grandeur ;
4. 1 carte de code quand le chapitre s'y prête ;
5. 1 fiche de cours.

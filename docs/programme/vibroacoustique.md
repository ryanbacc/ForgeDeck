---
domaine: vibroacoustique
poids: 13
---

## rayonnement-plaques — Rayonnement des structures

- nombre d'onde de flexion, fréquence critique (coïncidence)
- facteur de rayonnement : sous et au-dessus de la fréquence critique, effets de bord et de coin
- court-circuit acoustique, modes de bord et de coin
- puissance rayonnée par une plaque excitée ponctuellement
- réciprocité vibroacoustique (Lyamshev) : mesure indirecte du rayonnement

## transmission — Transmission sonore

- loi de masse, incidence normale et champ diffus
- creux de coïncidence, rôle de l'amortissement
- paroi double : fréquence masse-air-masse, ponts phoniques
- indice d'affaiblissement, isolement, transmissions latérales

## sea — Analyse statistique de l'énergie

- hypothèses de la SEA, sous-systèmes, énergie modale
- facteurs de perte interne et de couplage, réciprocité
- densités modales de plaques, poutres et cavités
- bilan de puissance, limites basse fréquence

## fluide-lourd — Couplage avec un fluide lourd

- masse ajoutée, chargement fluide d'une plaque dans l'eau
- baisse des fréquences propres en immersion
- rayonnement dans l'eau : fréquence critique haute, efficacité faible en basse fréquence
- impédance de rayonnement d'une structure immergée

## coques — Coques cylindriques

- fréquence d'anneau, modes circonférentiels et axiaux
- effet de la courbure sur la raideur et le rayonnement
- coques raidies, modes de panneau
- coques immergées : couplage avec le fluide

## numerique — Méthodes numériques

- éléments finis : critère de maillage (éléments par longueur d'onde), erreur de dispersion
- éléments de frontière, problème de l'unicité (fréquences irrégulières)
- conditions de non-réflexion, PML, éléments infinis
- couplage fluide-structure en formulation déplacement-pression
- maillage vibratoire : éléments par longueur d'onde de flexion, pas seulement acoustique
- vérification et validation : convergence en maillage, cas analytique, bilan d'énergie
- calcul harmonique : pas en fréquence et amortissement, résonances manquées
- calcul temporel : pas de temps, condition CFL, durée et résolution fréquentielle

## couche-limite — Excitation par écoulement turbulent

- pression pariétale sous couche limite turbulente : niveau, vitesse de convection
- modèle de Corcos : longueurs de corrélation longitudinale et transversale
- pic convectif et domaine sous-convectif, filtrage en nombre d'onde par la structure
- bruit d'écoulement sur un hydrophone : effet de la taille du capteur, moyennage spatial

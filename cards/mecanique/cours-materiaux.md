---
schema_version: 0
id: cours-materiaux
type: cours
titre: Matériaux et thermique
domaine: mecanique
sous_domaine: materiaux
niveau: 1
statut: brouillon
symboles: {A: allongement, E: young, rho: solide, t: epaisseur, Delta L: dilatation, alpha: dilatation, L: longueur, sigma: contrainte, Phi: vis, k_b: boulon, T: torsion, K: couple, F_0: precharge, d: diametre}
---

## Essai de traction

1. $R_e$ : limite élastique. Sans palier net (aluminium, aciers trempés), on prend $R_{p0{,}2}$ : contrainte qui laisse 0,2 % de déformation résiduelle.
2. $R_m$ : résistance à la traction, contrainte maximale de la courbe.
3. $A\,\%$ : allongement à rupture. Ductile : plusieurs pour cent, avec striction. Fragile : rupture sans striction, $A$ proche de 0.
4. La déformation élastique reste petite : $R_e/E$ vaut environ 0,1 à 0,5 % pour les métaux.

## Exemple : lire une courbe de traction

1. Acier S235 : palier vers 235 MPa, $R_m$ vers 360 à 510 MPa, $A \approx 25\,\%$.
2. Déformation élastique à la limite : $235/210\,000 \approx 0{,}11\,\%$. Le domaine plastique est 200 fois plus long.
3. Verre : rupture vers 50 MPa en traction, sans aucune déformation plastique. Sa rupture dépend surtout des défauts de surface.

## Ordres de grandeur

| Matériau | $E$ (GPa) | $\rho$ (kg/m³) | $R_e$ (MPa) |
|---|---|---|---|
| Acier | 210 | 7850 | 235 à 1000 |
| Aluminium | 70 | 2700 | 100 à 500 |
| Titane Ti-6Al-4V | 110 | 4430 | 800 à 900 |
| Carbone-époxy UD (sens fibres) | 120 à 180 | 1550 | — |

1. Acier, aluminium, titane : $E/\rho \approx 25\,\mathrm{MJ/kg}$ pour les trois.
2. Le gain des alliages légers vient de $R_e/\rho$, pas de la rigidité spécifique.

## Exemple : choisir un matériau

1. Rigidité spécifique $E/\rho$ : acier 26,8, aluminium 25,9, titane 24,8 MJ/kg. Presque la même.
2. Une barre en aluminium aussi raide en traction qu'une barre d'acier demande 3 fois plus de section. Elle pèse donc environ le même poids.
3. L'aluminium gagne quand on peut augmenter l'épaisseur : en flexion d'une plaque, la raideur croît comme $t^3$ et la masse comme $t$.
4. Le composite carbone gagne en rigidité spécifique (environ 100 MJ/kg dans le sens des fibres), mais seulement dans cette direction.

## Dilatation thermique

1. Dilatation libre : $\Delta L = \alpha\,L\,\Delta T$. Acier : $\alpha \approx 12\cdot10^{-6}\,\mathrm{K^{-1}}$. Aluminium : $23\cdot10^{-6}$.
2. Dilatation empêchée : $\sigma = E\,\alpha\,\Delta T$. Elle ne dépend pas de la longueur.

## Exemple : rail soudé

1. Rail de 100 m, écart de température de 40 K.
2. Libre : $\Delta L = 12\cdot10^{-6} \times 100 \times 40 = 48$ mm.
3. Bloqué : $\sigma = 210\,000 \times 12\cdot10^{-6} \times 40 \approx 100$ MPa, quelle que soit la longueur.
4. C'est pourquoi on pose les rails soudés à une température choisie, et on les ancre bien pour éviter le flambement par temps chaud.

## Assemblages

1. Boulon préchargé : les pièces serrées sont plus raides que le boulon. Le boulon ne reprend qu'une fraction $\Phi = k_b/(k_b+k_p)$ de la charge extérieure.
2. Couple de serrage : $T \approx K\,F_0\,d$, avec $K \approx 0{,}2$ pour un filetage sec.
3. Soudures : zone affectée thermiquement, contraintes résiduelles, concentrations de contrainte au pied du cordon. La fatigue y est souvent dimensionnante.

## Exemple : boulon préchargé

1. Boulon M10 serré à $F_0 = 20$ kN : couple $T \approx 0{,}2 \times 20\,000 \times 0{,}01 = 40\,\mathrm{N{\cdot}m}$.
2. Pièces 4 fois plus raides que le boulon : $\Phi = 1/5 = 0{,}2$.
3. Une charge extérieure de 10 kN ajoute seulement 2 kN dans le boulon. Le reste décomprime les pièces.
4. En fatigue, le boulon voit donc une amplitude 5 fois plus faible que la charge. Tant que les pièces ne se décollent pas.

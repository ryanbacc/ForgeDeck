---
schema_version: 0
id: cours-materiaux
type: cours
titre: Matériaux et thermique
domaine: mecanique
sous_domaine: materiaux
niveau: 1
statut: brouillon
---

## Essai de traction

1. $R_e$ : limite élastique. Sans palier net (aluminium, aciers trempés), on prend $R_{p0{,}2}$ : contrainte qui laisse 0,2 % de déformation résiduelle.
2. $R_m$ : résistance à la traction, contrainte maximale de la courbe.
3. $A\,\%$ : allongement à rupture. Ductile : plusieurs pour cent, avec striction. Fragile : rupture sans striction, $A$ proche de 0.
4. La déformation élastique reste petite : $R_e/E$ vaut environ 0,1 à 0,5 % pour les métaux.

## Ordres de grandeur

| Matériau | $E$ (GPa) | $\rho$ (kg/m³) | $R_e$ (MPa) |
|---|---|---|---|
| Acier | 210 | 7850 | 235 à 1000 |
| Aluminium | 70 | 2700 | 100 à 500 |
| Titane Ti-6Al-4V | 110 | 4430 | 800 à 900 |
| Carbone-époxy UD (sens fibres) | 120 à 180 | 1550 | — |

1. Acier, aluminium, titane : $E/\rho \approx 25\,\mathrm{MJ/kg}$ pour les trois.
2. Le gain des alliages légers vient de $R_e/\rho$, pas de la rigidité spécifique.

## Dilatation thermique

1. Dilatation libre : $\Delta L = \alpha\,L\,\Delta T$. Acier : $\alpha \approx 12\cdot10^{-6}\,\mathrm{K^{-1}}$. Aluminium : $23\cdot10^{-6}$.
2. Dilatation empêchée : $\sigma = E\,\alpha\,\Delta T$. Elle ne dépend pas de la longueur.

## Assemblages

1. Boulon préchargé : les pièces serrées sont plus raides que le boulon. Le boulon ne reprend qu'une fraction $\Phi = k_b/(k_b+k_p)$ de la charge extérieure.
2. Couple de serrage : $T \approx K\,F_0\,d$, avec $K \approx 0{,}2$ pour un filetage sec.
3. Soudures : zone affectée thermiquement, contraintes résiduelles, concentrations de contrainte au pied du cordon. La fatigue y est souvent dimensionnante.

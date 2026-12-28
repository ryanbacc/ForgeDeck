---
schema_version: 0
id: cours-sources
type: cours
titre: Sources sonores et directivité
domaine: acoustique
sous_domaine: sources
niveau: 1
statut: brouillon
symboles: {theta: axe, d: entraxe, W: puissance, k: onde, Q: directivite, I: intensite, r: distance, eta: rendement}
---

## Monopôle et dipôle

1. Monopôle : sphère pulsante, rayonne de façon égale dans toutes les directions.
2. Dipôle : deux monopôles proches en opposition de phase. Directivité en $\cos\theta$, nulle dans le plan médian.
3. Deux monopôles opposés, distants de $d$ : $W = 2W_1\,(1 - \sin kd/kd)$.
4. En basse fréquence ($kd \ll 1$) : $W \approx W_1\,(kd)^2/3$. Le dipôle rayonne très mal : c'est le court-circuit acoustique.

## Exemple : haut-parleur sans enceinte

1. Les deux faces de la membrane rayonnent en opposition de phase. Distance effective entre elles : environ 10 cm.
2. À 100 Hz : $kd \approx 0{,}18$, $W \approx W_1 (kd)^2/3 \approx 0{,}011\,W_1$, soit environ −20 dB.
3. En enceinte close, la face arrière ne rayonne plus : on retrouve le monopôle et les basses.

## Directivité

1. Facteur de directivité : $Q = I(\theta)/\bar I$, rapport à l'intensité moyenne sur la sphère.
2. Indice de directivité : $DI = 10\log_{10} Q$.
3. Source sur un plan rigide : $Q = 2$ (+3 dB). Sur une arête : $Q = 4$ (+6 dB). Dans un coin trièdre : $Q = 8$ (+9 dB).

## Exemple : position d'une machine

1. Machine de $L_W = 90$ dB, mesure à 4 m.
2. Au milieu de l'atelier, posée au sol ($Q = 2$) : $L_p \approx 90 - 12 - 11 + 3 = 70$ dB.
3. Contre un mur ($Q = 4$) : 73 dB. Dans un coin ($Q = 8$) : 76 dB.
4. Éloigner une machine des murs fait gagner quelques dB sans aucun traitement.

## Puissance et rendement

1. Champ libre : $L_p = L_W - 20\log_{10} r - 11 + DI$.
2. Rendement acoustique : $\eta = W_\mathrm{acoustique}/W_\mathrm{fournie}$.
3. Haut-parleur électrodynamique : $\eta$ de 0,1 à 1 %. Une machine : $10^{-7}$ à $10^{-5}$ de sa puissance mécanique.

## Exemple : rendement d'une machine

1. Machine de 100 kW mécaniques, rendement acoustique $10^{-6}$.
2. Puissance acoustique : 0,1 W, soit $L_W = 10\log_{10}(0{,}1/10^{-12}) = 110$ dB.
3. 0,1 W suffit pour un niveau très gênant. On ne peut pas réduire le bruit en « récupérant » l'énergie acoustique : elle est négligeable dans le bilan.

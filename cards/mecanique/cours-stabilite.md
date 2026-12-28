---
schema_version: 0
id: cours-stabilite
type: cours
titre: Flambement et stabilité
domaine: mecanique
sous_domaine: stabilite
niveau: 1
statut: brouillon
symboles: {E: young, I: quadratique, lambda: elancement, A: section, k: voilement, nu: poisson, t: epaisseur, b: largeur, L: longueur, d: diametre, i: "rayon de giration de la section (m)"}
---

## Charge critique d'Euler

$$P_\mathrm{cr} = \frac{\pi^2 E I}{L_f^2}$$

1. $I$ : plus petit moment quadratique de la section. La poutre flambe dans le plan le plus souple.
2. $L_f$ : longueur de flambement. Elle dépend des appuis.

## Longueur de flambement

1. Bi-articulée : $L_f = L$.
2. Encastrée-libre : $L_f = 2L$. Charge critique divisée par 4.
3. Encastrée-articulée : $L_f \approx 0{,}7\,L$.
4. Bi-encastrée : $L_f = 0{,}5\,L$. Charge critique multipliée par 4.

## Exemple : tige ronde comprimée

1. Tige d'acier pleine, $d = 20$ mm, $L = 1$ m, deux bouts articulés.
2. $I = \pi d^4/64 \approx 7{,}85\cdot10^{-9}\,\mathrm{m^4}$. $P_\mathrm{cr} = \pi^2 E I/L^2 \approx 16{,}3$ kN.
3. Encastrée en bas, libre en haut : $L_f = 2$ m, $P_\mathrm{cr} \approx 4{,}1$ kN.
4. Pour comparaison, la plastification en compression simple demande $R_e A \approx 74$ kN. Le flambement arrive bien avant.

## Élancement

$$\lambda = \frac{L_f}{i}, \quad i = \sqrt{I/A}$$

1. Élancement limite : $\lambda_\mathrm{lim} = \pi\sqrt{E/R_e}$. Acier S235 : environ 94.
2. Au-dessus de $\lambda_\mathrm{lim}$ : flambement élastique, Euler s'applique.
3. En dessous : la plasticité intervient avant. Euler surestime la charge. On utilise des courbes de flambement (Eurocode 3, Johnson).

## Exemple : élancement de la tige

1. Section ronde : $i = d/4 = 5$ mm.
2. $\lambda = 1000/5 = 200$, au-dessus de 94 pour un S235. Euler s'applique.
3. Même tige de 30 cm : $\lambda = 60$. Euler donnerait 181 kN, plus que la charge de plastification (74 kN). Il faut une courbe de flambement.

## Voilement des plaques

$$\sigma_\mathrm{cr} = k\,\frac{\pi^2 E}{12(1-\nu^2)}\left(\frac{t}{b}\right)^2$$

1. $k$ dépend des bords et du rapport des côtés. Plaque longue, bords appuyés, compression : $k \approx 4$.
2. La contrainte critique varie comme $(t/b)^2$. Les raidisseurs réduisent $b$.
3. Les coques minces sont très sensibles aux défauts : la charge réelle est souvent bien inférieure à la valeur théorique.

## Exemple : tôle raidie

1. Tôle d'acier de 5 mm, bords appuyés, largeur entre raidisseurs $b = 500$ mm, compression.
2. $\sigma_\mathrm{cr} \approx 4 \times 1{,}9\cdot10^{11} \times (5/500)^2 \approx 76$ MPa, bien sous $R_e = 235$ MPa.
3. Un raidisseur au milieu donne $b = 250$ mm : $\sigma_\mathrm{cr}$ est multipliée par 4, environ 300 MPa. C'est au-dessus de $R_e$ : la plastification gouverne alors, pas le voilement.
4. Le voilement d'une plaque n'est pas une ruine immédiate : la plaque garde une résistance post-critique par ses bords.

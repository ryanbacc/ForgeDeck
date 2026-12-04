---
schema_version: 0
id: cours-stabilite
type: cours
titre: Flambement et stabilité
domaine: mecanique
sous_domaine: stabilite
niveau: 1
statut: brouillon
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

## Élancement

$$\lambda = \frac{L_f}{i}, \quad i = \sqrt{I/A}$$

1. Élancement limite : $\lambda_\mathrm{lim} = \pi\sqrt{E/R_e}$. Acier S235 : environ 94.
2. Au-dessus de $\lambda_\mathrm{lim}$ : flambement élastique, Euler s'applique.
3. En dessous : la plasticité intervient avant. Euler surestime la charge. On utilise des courbes de flambement (Eurocode 3, Johnson).

## Voilement des plaques

$$\sigma_\mathrm{cr} = k\,\frac{\pi^2 E}{12(1-\nu^2)}\left(\frac{t}{b}\right)^2$$

1. $k$ dépend des bords et du rapport des côtés. Plaque longue, bords appuyés, compression : $k \approx 4$.
2. La contrainte critique varie comme $(t/b)^2$. Les raidisseurs réduisent $b$.
3. Les coques minces sont très sensibles aux défauts : la charge réelle est souvent bien inférieure à la valeur théorique.

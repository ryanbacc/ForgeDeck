---
schema_version: 0
id: vac-cl-003
type: ordre-grandeur
domaine: vibroacoustique
sous_domaine: couche-limite
notions: [4]
niveau: 2
statut: brouillon
cle: true
cours: cours-couche-limite
tags: [bruit d'écoulement, hydrophone, moyennage spatial, Corcos]
widget: hydrophone
reponse: 163.6
unite: ''
facteur: 2
---

## Enonce

Un hydrophone carré de côté $D = 5\,\mathrm{cm}$ affleure sur une coque. Vitesse $U = 5\,\mathrm{m/s}$, vitesse de convection $U_c = 0{,}7\,U$. On regarde $f = 1\,\mathrm{kHz}$. Modèle de Corcos : $\alpha_x = 0{,}116$, $\alpha_z = 0{,}7$.

Longueurs de corrélation : $\Lambda = U_c/(\alpha\,\omega)$. Pour $D \gg \Lambda$, le moyennage divise la puissance par $D/(2\Lambda)$ dans chaque direction.

## Question

Par quel facteur le capteur divise-t-il la puissance du bruit d'écoulement, par rapport à un capteur ponctuel ?

## Formule

$$\frac{\overline{p^2}_D}{\overline{p^2}} \approx \frac{2\Lambda_x}{D}\,\frac{2\Lambda_z}{D}$$

## Explication

$\omega = 6283\,\mathrm{rad/s}$ et $U_c = 3{,}5\,\mathrm{m/s}$. On trouve $\Lambda_x = 4{,}8\,\mathrm{mm}$ et $\Lambda_z = 0{,}80\,\mathrm{mm}$. Le facteur vaut $(50/9{,}6)(50/1{,}6) \approx 164$, soit $-22\,\mathrm{dB}$. Les tourbillons sont petits devant $D$ : leurs pressions de signes opposés s'annulent sur la surface. L'onde acoustique a $\lambda = 1{,}5\,\mathrm{m} \gg D$ : elle reste en phase sur le capteur et n'est pas atténuée.

## En pratique

Le gain croît comme $f^2$, car $\Lambda \propto 1/f$. En basse fréquence, les tourbillons deviennent grands et le capteur perd son avantage. On agrandit alors la surface (hydrophones en bande, réseaux) ou on éloigne le capteur de la paroi derrière un dôme.

## Reference

Corcos, *The structure of the turbulent pressure field in boundary-layer flows*, J. Fluid Mech., 1964.

## Verification

```python
import math
U, f, D = 5.0, 1000.0, 0.05
Uc, w = 0.7 * U, 2 * math.pi * f
Lx = Uc / (0.116 * w)
Lz = Uc / (0.7 * w)
reponse = (D / (2 * Lx)) * (D / (2 * Lz))
```

---
schema_version: 0
id: vac-cl-003
type: qcm
domaine: vibroacoustique
sous_domaine: couche-limite
notions: [4]
niveau: 1
statut: brouillon
symboles: {p: pression, D: capteur, U: ecoulement, f: frequence, Lambda: correlation, alpha: corcos, lambda: onde}
cle: true
cours: cours-couche-limite
tags: [compréhension, hydrophone, moyennage spatial, bruit d'écoulement]
schema: [ecoulement, écoulement, '', coque et hydrophone]
widget_verso: hydrophone
choix:
  - texte: 'Les tourbillons sont petits devant lui, le son est large'
    correct: true
  - texte: 'Il est plus lourd, donc il vibre moins'
    pourquoi: 'L''effet existe même pour un capteur parfaitement fixe. Il vient de la moyenne sur sa surface.'
  - texte: 'Il ralentit l''écoulement'
    pourquoi: 'Il affleure : l''écoulement ne le voit presque pas.'
  - texte: 'Il entend moins toutes les pressions'
    pourquoi: 'Le son baisserait aussi. Or il garde le même niveau.'
---

## Enonce

Un hydrophone affleure sur une coque. On le remplace par un modèle plus large, de même sensibilité. Le bruit d'écoulement baisse, mais pas le son lointain.

## Question

Pourquoi ?

## Formule

$$\frac{\overline{p^2}_D}{\overline{p^2}} \approx \frac{2\Lambda_x}{D}\,\frac{2\Lambda_z}{D}$$

## Explication

**Le mot.** Le moyennage spatial est la moyenne de la pression que fait un capteur sur toute sa surface.

**L'image.** Un grand navire et une petite bouée. Le clapot secoue la bouée, mais le navire l'ignore. La longue houle soulève les deux.

**Ce qui joue.** Côté ×2 : bruit d'écoulement −6 dB. Fréquence ×2 : encore −6 dB de réduction, car les tourbillons rétrécissent. Vitesse ×2 : le capteur perd 6 dB d'avantage.

**La limite.** Le côté doit rester grand devant les tourbillons et petit devant la longueur d'onde du son.

**La même idée ailleurs.** Une antenne sonar trie de même : elle garde les ondes longues et cohérentes. Une moyenne temporelle fait pareil avec le bruit.

## Calcul

**Données.** Un hydrophone carré de côté $D = 5\,\mathrm{cm}$ affleure sur une coque. Vitesse $U = 5\,\mathrm{m/s}$, vitesse de convection $U_c = 0{,}7\,U$. On regarde $f = 1\,\mathrm{kHz}$. Modèle de Corcos : $\alpha_x = 0{,}116$, $\alpha_z = 0{,}7$.

Longueurs de corrélation : $\Lambda = U_c/(\alpha\,\omega)$. Pour $D \gg \Lambda$, le moyennage divise la puissance par $D/(2\Lambda)$ dans chaque direction.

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
assert abs(reponse - 163.6) <= 0.02*abs(reponse)
correct = 0
```

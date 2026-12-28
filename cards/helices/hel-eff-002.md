---
schema_version: 0
id: hel-eff-002
type: numerique
domaine: helices
sous_domaine: efforts-instationnaires
notions: [3]
niveau: 3
statut: brouillon
masque: true
cours: cours-efforts-instationnaires
tags: [fonction de Sears, fréquence réduite, portance instationnaire]
reponse: 1.352
unite: ''
tolerance: 2%
---

## Enonce

Hélice de $4\,\mathrm{m}$ à $2\,\mathrm{tr/s}$, $V_a = 6\,\mathrm{m/s}$. À $0{,}7R$, la corde vaut $0{,}8\,\mathrm{m}$. On étudie la réponse à l'harmonique 5 du sillage. On néglige les vitesses induites.

## Question

Quelle est la fréquence réduite $k$ vue par la section ?

## Formule

$$U = \sqrt{V_a^2 + (\omega r)^2}$$

$$k = \frac{\omega c}{2U}, \quad \omega = 2\pi\,m\,n$$

## Explication

$\omega r = 17{,}6\,\mathrm{m/s}$, donc $U = 18{,}6\,\mathrm{m/s}$. La pale voit l'harmonique 5 à $5 \times 2 = 10\,\mathrm{Hz}$. On obtient $k = 62{,}8 \times 0{,}8/(2 \times 18{,}6) \approx 1{,}35$. Avec $|S| \approx 1/\sqrt{1 + 2\pi k}$, la portance instationnaire vaut environ $0{,}32$ fois la valeur quasi statique.

## En pratique

Un calcul quasi statique surestime ici l'effort d'un facteur 3. Pour les harmoniques élevées, l'effet instationnaire domine.

## Reference

Blake, *Mechanics of Flow-Induced Sound and Vibration*, 2e éd.

## Verification

```python
import math
Ut = 0.7*math.pi*2*4
U = math.hypot(6, Ut)
reponse = 2*math.pi*10*0.8/(2*U)
```

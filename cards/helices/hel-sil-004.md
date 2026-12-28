---
schema_version: 0
id: hel-sil-004
type: numerique
domaine: helices
sous_domaine: sillage
notions: [4]
niveau: 2
statut: brouillon
masque: true
cours: cours-sillage
tags: [angle d'incidence, défaut de sillage, angle d'avance]
reponse: 1.459
unite: '{}^\circ'
tolerance: 2%
---

## Enonce

Hélice de $4\,\mathrm{m}$ à $2\,\mathrm{tr/s}$, vitesse d'avance moyenne $V_a = 6\,\mathrm{m/s}$. À $0{,}7R$, un défaut de sillage réduit la vitesse axiale de $0{,}5\,\mathrm{m/s}$. On néglige les vitesses induites.

## Question

De combien varie l'angle d'incidence de la section ?

## Formule

$$\beta = \arctan\frac{V_a}{\omega r}$$

$$\Delta\beta \approx \frac{\omega r\,\Delta u}{V_a^2 + (\omega r)^2}$$

## Explication

$\omega r = 0{,}7\pi \times 2 \times 4 = 17{,}6\,\mathrm{m/s}$, donc $\beta \approx 18{,}8{}^\circ$. On obtient $\Delta\beta \approx 17{,}6 \times 0{,}5/345 = 0{,}0255\,\mathrm{rad}$, soit $1{,}46{}^\circ$. Une vitesse axiale plus faible diminue $\beta$ : l'incidence augmente du même angle. La portance de la section monte donc au passage du défaut.

## En pratique

Une hausse d'incidence de 1 à 2° suffit à déclencher une poche de cavitation sur le dos. C'est pourquoi la cavitation apparaît souvent dans le pic de sillage.

## Reference

Carlton, *Marine Propellers and Propulsion*, 4e éd.

## Verification

```python
import math
Ut = 0.7*math.pi*2*4
reponse = math.degrees(Ut*0.5/(6**2 + Ut**2))
```

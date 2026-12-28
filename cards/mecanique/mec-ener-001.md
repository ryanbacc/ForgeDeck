---
schema_version: 0
id: mec-ener-001
type: numerique
domaine: mecanique
sous_domaine: energie
notions: [1]
niveau: 3
statut: brouillon
masque: true
cours: cours-energie
tags: [Castigliano, effort tranchant, poutre courte]
reponse: 8.667
unite: '\%'
tolerance: 2%
---

## Enonce

Une console de section rectangulaire, de longueur $L$ et de hauteur $h = L/3$, porte une force $F$ en bout. Matériau : $\nu = 0{,}3$. Coefficient de cisaillement du rectangle : $\alpha = 1{,}2$. On applique Castigliano en gardant l'énergie de flexion et celle d'effort tranchant.

## Question

Que vaut la flèche due à l'effort tranchant, en pourcentage de la flèche due à la flexion ?

## Formule

$$\delta_b = \frac{F L^3}{3EI}$$

$$\delta_s = \frac{\alpha F L}{G A}$$

## Explication

$U = \int M^2/(2EI)\,dx + \int \alpha V^2/(2GA)\,dx$, avec $M = Fx$ et $V = F$. On dérive par rapport à $F$.

Rapport : $\delta_s/\delta_b = 3\alpha\,(E/G)\,I/(A L^2) = 0{,}3\,(E/G)\,(h/L)^2$.

$E/G = 2(1+\nu) = 2{,}6$. Donc $0{,}3 \times 2{,}6/9 = 8{,}7\,\%$.

## En pratique

Pour une poutre élancée ($L/h > 10$), l'effort tranchant compte pour moins de 1 %. Pour une poutre courte ou une âme mince, il faut le garder : c'est l'objet de la théorie de Timoshenko.

## Reference

Timoshenko, Gere, *Mechanics of Materials*.

## Verification

```python
EG = 2*(1+0.3)
reponse = 3*1.2*EG*(1/3)**2/12*100
```

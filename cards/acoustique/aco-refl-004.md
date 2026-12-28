---
schema_version: 0
id: aco-refl-004
type: qcm
domaine: acoustique
sous_domaine: reflexion
notions: [5]
niveau: 1
statut: brouillon
symboles: {R: reflexion, alpha: absorption}
cours: cours-ondes-planes
tags: [compréhension, ondes stationnaires, tube de Kundt, absorption]
widget_verso: onde-stationnaire
choix:
  - texte: 'Des maxima et des zéros bien nets'
    pourquoi: 'C''est le cas d''un mur rigide : l''onde réfléchie est aussi forte que l''onde incidente.'
  - texte: 'La même amplitude partout'
    correct: true
  - texte: 'Une pression nulle partout'
    pourquoi: 'L''onde incidente est bien là. Il manque seulement l''onde réfléchie.'
  - texte: 'Une pression qui baisse vers le matériau'
    pourquoi: 'Une onde plane ne s''affaiblit pas dans un tube sans pertes. L''absorption a lieu au bout.'
---

## Enonce

Au bout d'un tube, un matériau absorbe **tout** le son. Une sonde mesure la pression le long du tube.

## Question

Que trouve-t-elle ?

## Formule

$$\mathrm{TOS} = \frac{1 + |R|}{1 - |R|}$$

$$\alpha = 1 - |R|^2$$

## Explication

**Le mot.** Une onde stationnaire naît quand une onde croise sa propre réflexion. Le rapport maximum/minimum mesure la force de cette réflexion.

**L'image.** Des vagues sur une digue ou sur une plage. La digue les renvoie et l'eau clapote sur place. La plage les avale et rien ne revient.

**Ce qui joue.** Rapport maximum/minimum de 1 : absorption totale. Rapport 3 : 75 % absorbés. Rapport 10 : un tiers environ. Rapport infini : rien.

**La même idée ailleurs.** Les radioélectriciens mesurent le même rapport sur un câble d'antenne : 1 veut dire que tout passe.

## Calcul

**Données.** Dans un tube à ondes stationnaires (tube de Kundt), un échantillon ferme le bout du tube. Une sonde mobile mesure la pression. Le rapport entre pression maximale et pression minimale vaut 3.

$|R| = (\mathrm{TOS} - 1)/(\mathrm{TOS} + 1) = 0{,}5$. Donc $\alpha = 1 - 0{,}25 = 0{,}75$.

Le TOS ne donne que le module de $R$. La position du premier minimum donne sa phase, donc l'impédance de l'échantillon.

## En pratique

Cette méthode (ISO 10534-1) est lente : un point par fréquence. La méthode à deux microphones (ISO 10534-2) la remplace souvent.

## Reference

Kinsler, Frey, Coppens, Sanders, *Fundamentals of Acoustics*, 4e éd.

## Verification

```python
TOS = 3
R = (TOS - 1)/(TOS + 1)
reponse = 1 - R**2
affiche = {"R": f"{R:.3g}", "R2": f"{R**2:.3g}", "alpha": f"{reponse:.3g}", "Rw": R}
assert abs(reponse - 0.75) <= 0.02*abs(reponse)
a = lambda t: 1 - ((t - 1)/(t + 1))**2
assert abs(a(3) - 0.75) < 1e-9 and abs(a(10) - 0.33) < 0.01
correct = 1
```

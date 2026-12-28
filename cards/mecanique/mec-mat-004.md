---
schema_version: 0
id: mec-mat-004
type: numerique
domaine: mecanique
sous_domaine: materiaux
notions: [3]
niveau: 1
statut: brouillon
masque: true
cours: cours-materiaux
tags: [contrainte thermique, dilatation empêchée, acier]
reponse: 126
unite: '\mathrm{MPa}'
tolerance: 2%
---

## Enonce

Une barre en acier est bloquée entre deux appuis parfaitement rigides, sans contrainte au départ. Sa température monte de $50\,\mathrm{K}$. $E = 210\,\mathrm{GPa}$, $\alpha = 12\cdot10^{-6}\,\mathrm{K^{-1}}$. On néglige le flambement.

## Question

Quelle contrainte de compression apparaît ?

## Formule

$$\sigma = E\,\alpha\,\Delta T$$

## Explication

La dilatation libre serait $\varepsilon_{th} = \alpha\,\Delta T = 6\cdot10^{-4}$. Les appuis l'empêchent : une déformation mécanique opposée apparaît.

$\sigma = 210\cdot10^9 \times 12\cdot10^{-6} \times 50 = 126\,\mathrm{MPa}$.

C'est plus de la moitié de la limite élastique d'un acier S235.

## En pratique

Les tuyauteries de vapeur et les rails ont besoin de lyres, de joints de dilatation ou d'une prétension. Sinon la contrainte thermique s'ajoute aux charges de service.

## Reference

Timoshenko, Gere, *Mechanics of Materials*.

## Verification

```python
reponse = 210e9*12e-6*50/1e6
```

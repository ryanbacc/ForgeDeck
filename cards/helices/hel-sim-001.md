---
schema_version: 0
id: hel-sim-001
type: numerique
domaine: helices
sous_domaine: similitude
notions: [1]
niveau: 1
statut: brouillon
masque: true
cours: cours-similitude
tags: [similitude de Froude, échelle, vitesse du modèle]
reponse: 1.725
unite: '\mathrm{m/s}'
tolerance: 1%
---

## Enonce

Un navire file $15\,\mathrm{nœuds}$. On essaie sa maquette au bassin à l'échelle $\lambda = 20$, à même nombre de Froude.

## Question

À quelle vitesse faut-il tracter la maquette ?

## Formule

$$V_m = \frac{V_s}{\sqrt\lambda}$$

## Explication

$15\,\mathrm{nœuds} = 7{,}72\,\mathrm{m/s}$. Même Froude impose $V/\sqrt{L}$ constant, donc $V_m = 7{,}72/\sqrt{20} = 1{,}73\,\mathrm{m/s}$. Pour garder le même $J$, l'hélice du modèle tourne $\sqrt{20} \approx 4{,}5$ fois plus vite que celle du navire.

## En pratique

Le Froude règle les vagues de carène. C'est donc lui qu'on respecte au bassin, et on corrige ensuite le Reynolds.

## Reference

Carlton, *Marine Propellers and Propulsion*, 4e éd.

## Verification

```python
import math
reponse = 15*1852/3600/math.sqrt(20)
```

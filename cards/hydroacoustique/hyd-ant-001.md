---
schema_version: 0
id: hyd-ant-001
type: numerique
domaine: hydroacoustique
sous_domaine: antennes
notions: [1]
niveau: 1
statut: brouillon
masque: true
cours: cours-antennes
tags: [antenne linéaire, lobe principal, ouverture]
reponse: 3.173
unite: '{}^\circ'
tolerance: 2%
---

## Enonce

Une antenne linéaire compte 32 hydrophones au pas de $0{,}25\,\mathrm{m}$. Pondération uniforme, voie au travers. Fréquence $3\,\mathrm{kHz}$, $c = 1500\,\mathrm{m/s}$.

## Question

Quelle est l'ouverture du lobe principal à −3 dB, en degrés ?

## Formule

$$\theta_{-3\,\mathrm{dB}} \approx 0{,}886\,\frac{\lambda}{L}$$

## Explication

$\lambda = 1500/3000 = 0{,}5\,\mathrm{m}$ et $L = 32 \times 0{,}25 = 8\,\mathrm{m}$. On obtient $\theta \approx 0{,}886 \times 0{,}5/8 = 0{,}0554\,\mathrm{rad}$, soit $3{,}17{}^\circ$. Le premier lobe secondaire est à $-13{,}3\,\mathrm{dB}$ en pondération uniforme.

## En pratique

À 300 Hz, la même antenne aurait un lobe de 32°. Les antennes remorquées sont longues pour garder un lobe fin en basse fréquence.

## Reference

Van Trees, *Optimum Array Processing*, Wiley.

## Verification

```python
import math
reponse = math.degrees(0.886*0.5/8)
```

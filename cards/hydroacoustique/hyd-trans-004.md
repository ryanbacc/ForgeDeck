---
schema_version: 0
id: hyd-trans-004
type: numerique
domaine: hydroacoustique
sous_domaine: transducteurs
notions: [4]
niveau: 1
statut: brouillon
masque: true
cours: cours-transducteurs
tags: [hydrophone, sensibilité en réception, dB re 1 V/µPa]
reponse: 0.1
unite: '\mathrm{mV}'
tolerance: 2%
---

## Enonce

Un hydrophone a une sensibilité $M = -200\,\mathrm{dB}$ re 1 V/µPa. Il reçoit une onde de pression efficace $1\,\mathrm{Pa}$.

## Question

Quelle tension efficace délivre-t-il ?

## Formule

$$20\log_{10} V = M + L_p$$

## Explication

$1\,\mathrm{Pa}$ vaut $10^{6}\,\mu\mathrm{Pa}$, soit $L_p = 120\,\mathrm{dB}$ re 1 µPa. On obtient $20\log_{10} V = -80$, donc $V = 10^{-4}\,\mathrm{V} = 0{,}1\,\mathrm{mV}$. Pour un bruit de mer calme, de l'ordre de 60 dB re 1 µPa en bande étroite, la tension tombe à 0,1 µV. Le préamplificateur doit donc avoir un bruit propre très faible.

## En pratique

On vérifie toujours que le bruit du préamplificateur, ramené en pression, reste sous le bruit ambiant le plus faible attendu.

## Reference

Urick, *Principles of Underwater Sound*, 3e éd.

## Verification

```python
reponse = 10**((-200 + 120)/20)*1e3
```

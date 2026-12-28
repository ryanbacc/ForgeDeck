---
schema_version: 0
id: vib-impedance-005
type: numerique
domaine: vibrations
sous_domaine: impedance
notions: [4]
niveau: 2
statut: brouillon
masque: true
cours: cours-impedance-mecanique
tags: [couplage, mobilité de source, vitesse libre]
reponse: 0.0909
unite: '\mathrm{mm/s}'
tolerance: 2%
---

## Enonce

Une machine, posée sur des supports très souples, vibre à $1\,\mathrm{mm/s}$ en un point d'attache (vitesse libre). Sa mobilité en ce point vaut $Y_s = 10^{-3}\,\mathrm{m/(N{\cdot}s)}$. On la fixe rigidement sur une structure de mobilité $Y_r = 10^{-4}\,\mathrm{m/(N{\cdot}s)}$. Un seul point, une seule direction.

## Question

Quelle vitesse prend le point de liaison ?

## Formule

$$v = v_\mathrm{libre}\,\frac{Y_r}{Y_s + Y_r}$$

## Explication

La structure, plus raide, freine la machine. $v = 1 \times 10^{-4}/(1{,}1\cdot10^{-3}) = 0{,}091\,\mathrm{mm/s}$.

La force de blocage vaut $v_\mathrm{libre}/Y_s = 1\,\mathrm{N}$. La force transmise vaut $v/Y_r = 0{,}91\,\mathrm{N}$.

## En pratique

La vitesse libre et la mobilité de source caractérisent une machine, indépendamment du récepteur. C'est la base des méthodes de caractérisation de sources (ISO 9611).

## Reference

Cremer, Heckl, Petersson, *Structure-Borne Sound*, 3e éd.

## Verification

```python
reponse = 1*1e-4/(1e-3 + 1e-4)
```

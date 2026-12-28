---
schema_version: 0
id: hyd-prop-002
type: qcm
domaine: hydroacoustique
sous_domaine: propagation
notions: [1]
niveau: 1
statut: brouillon
symboles: {c: son, T: celsius}
cours: cours-propagation
tags: [célérité, sensibilité, température]
graphe: {y: 1449 + 4.6*T - 0.055*T**2 + 0.016*z, x: [T, 0, 30, température (°C)], p: [z, 0, 4000, 100, profondeur (m)], axe: célérité (m/s), en: 10}
choix:
  - texte: +1 °C de température
    detail: environ +3,6 m/s
    correct: true
  - texte: +1 psu de salinité
    pourquoi: "Environ +1,2 m/s : trois fois moins que 1 °C."
  - texte: +100 m de profondeur
    pourquoi: "Environ +1,6 m/s. La pression ne domine qu'en grande profondeur, où T varie peu."
  - texte: Elles se valent toutes
    pourquoi: Les sensibilités diffèrent d'un facteur 3.
---

## Enonce

Dans une eau à $10\,{}^\circ\mathrm{C}$, $35\,\mathrm{psu}$, à $100\,\mathrm{m}$ de profondeur, on compare trois variations.

## Question

Laquelle change le plus la célérité du son ?

## Formule

$$\frac{\partial c}{\partial T} \approx 4{,}6 - 0{,}11\,T$$

## Explication

Mackenzie donne, au point considéré : $+3{,}6\,\mathrm{m/s}$ par degré, $+1{,}2\,\mathrm{m/s}$ par psu, $+1{,}6\,\mathrm{m/s}$ par 100 m.

La température domine dans la couche de surface et la thermocline. C'est elle qui façonne le profil de célérité.

## En pratique

Une bathysonde (XBT) mesure seulement la température. On en déduit un profil de célérité assez juste, avec une salinité estimée.

## Reference

Urick, *Principles of Underwater Sound*, 3e éd.

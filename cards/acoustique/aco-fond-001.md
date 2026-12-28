---
schema_version: 0
id: aco-fond-001
type: qcm
domaine: acoustique
sous_domaine: fondements
notions: [1]
niveau: 2
statut: brouillon
symboles: {I: intensite, 'n': normale, S: aire}
cours: cours-fondements
tags: [conservation de l'énergie, intensité active, flux, intensimétrie]
schema: [surface, machine, ventilateur]
choix:
  - texte: La puissance de la machine plus une part de celle du ventilateur
    pourquoi: "Le ventilateur est hors de la surface : en régime stationnaire, son énergie entre et ressort, le flux net de sa contribution est nul."
  - texte: Un flux nul, car le champ est presque diffus
    pourquoi: "Le champ diffus du ventilateur donne un flux net nul, mais la machine intérieure injecte une puissance non nulle."
  - texte: La puissance de la machine seule
    correct: true
  - texte: Une valeur qui dépend de la forme de la surface choisie
    pourquoi: "Avec div⟨I⟩ = 0 hors des sources, le flux est le même pour toute surface qui entoure les mêmes sources."
---

## Enonce

On mesure l'intensité active sur une surface fermée qui entoure une machine. Un ventilateur bruyant fonctionne à l'extérieur de la surface. Le régime est stationnaire. L'air entre la machine et la surface n'absorbe rien.

## Question

Que donne le flux net de l'intensité active sur la surface ?

## Formule

$$\nabla{\cdot}\langle\mathbf{I}\rangle = 0$$

$$\oint \langle\mathbf{I}\rangle{\cdot}\mathbf{n}\,dS = W_\mathrm{int}$$

## Explication

En régime stationnaire, la densité d'énergie moyenne ne change pas. Le bilan local donne alors $\nabla{\cdot}\langle\mathbf{I}\rangle = 0$ partout sauf dans les sources. D'après le théorème de flux-divergence, le flux sur une surface fermée est égal à la puissance des sources intérieures. L'énergie du ventilateur entre dans le volume et en ressort : sa contribution au flux net est nulle.

## En pratique

C'est le principe de l'ISO 9614 : mesurer une puissance sur site, avec d'autres sources présentes. La limite vient de l'indice pression-intensité : un bruit extérieur trop fort rend l'erreur de phase de la sonde dominante.

## Reference

Fahy, *Sound Intensity*, 2e éd.

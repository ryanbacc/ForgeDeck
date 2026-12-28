---
schema_version: 0
id: hyd-prop-005
type: qcm
domaine: hydroacoustique
sous_domaine: propagation
notions: [4]
niveau: 2
statut: brouillon
symboles: {lambda: onde, H: profondeur, c: son}
cours: cours-propagation
tags: [théorie des rayons, modes normaux, eau peu profonde]
schema: [mer, source, récepteur, fond à 100 m]
choix:
  - texte: La théorie des rayons
    pourquoi: "Elle suppose une longueur d'onde petite devant la hauteur d'eau et les échelles du profil. Ici, la hauteur d'eau vaut 3 longueurs d'onde."
  - texte: Les modes normaux
    correct: true
  - texte: La divergence sphérique seule
    pourquoi: "À 20 km dans 100 m d'eau, le guide d'onde impose une décroissance proche du cylindrique."
  - texte: L'approximation de Kirchhoff
    pourquoi: "C'est une méthode de diffusion par une surface, pas de propagation dans un guide."
---

## Enonce

On veut prédire la perte de propagation à $50\,\mathrm{Hz}$, jusqu'à $20\,\mathrm{km}$. Le fond est plat, à $100\,\mathrm{m}$ de profondeur. Le milieu varie peu avec la distance. $c \approx 1500\,\mathrm{m/s}$.

## Question

Quelle méthode convient le mieux ?

## Formule

$$\lambda = 30\,\mathrm{m}, \quad H \approx 3\lambda$$

## Explication

Le guide d'onde ne porte que quelques modes à cette fréquence. Les modes normaux décrivent alors le champ de façon exacte et peu coûteuse. Les rayons demandent $\lambda \ll H$ : ils prédisent mal les interférences et les caustiques en basse fréquence. Ils restent l'outil naturel en haute fréquence et en eau profonde.

## En pratique

En eau peu profonde, les modes ou l'équation parabolique dominent sous quelques centaines de hertz. Au-delà de quelques kilohertz, on passe aux rayons.

## Reference

Jensen, Kuperman, Porter, Schmidt, *Computational Ocean Acoustics*, 2e éd.

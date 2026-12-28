---
schema_version: 0
id: vib-iso-005
type: qcm
domaine: vibrations
sous_domaine: isolation
notions: [3]
niveau: 2
statut: brouillon
symboles: {gamma: cisaillement}
cours: cours-isolation
tags: [couche contrainte, cisaillement, traitement amortissant]
choix:
  - texte: Le viscoélastique travaille en cisaillement
    correct: true
  - texte: La tôle de contrainte ajoute de la masse
    pourquoi: "Elle est légère. Son rôle est de forcer le cisaillement de la couche."
  - texte: Le viscoélastique travaille en traction-compression
    pourquoi: "C'est le mode de la couche libre, qui demande une couche épaisse."
  - texte: La couche découple la plaque de l'air
    pourquoi: "Le traitement agit sur la dissipation dans la structure, pas sur le rayonnement direct."
---

## Enonce

On compare deux traitements de même masse sur une tôle : une couche viscoélastique libre, et une couche plus mince recouverte d'une fine tôle (couche contrainte).

## Question

Pourquoi la couche contrainte est-elle efficace malgré sa faible épaisseur ?

## Formule

$$\gamma \approx \frac{\text{déplacement relatif des tôles}}{\text{épaisseur de la couche}}$$

## Explication

Quand la tôle fléchit, la tôle de contrainte glisse par rapport à elle. La couche entre les deux est cisaillée.

Le cisaillement est d'autant plus fort que la couche est mince. Les matériaux viscoélastiques dissipent beaucoup en cisaillement.

## En pratique

L'efficacité dépend de la longueur d'onde de flexion. On choisit le matériau selon la température et la bande de fréquence visées.

## Reference

Nashif, Jones, Henderson, *Vibration Damping*.

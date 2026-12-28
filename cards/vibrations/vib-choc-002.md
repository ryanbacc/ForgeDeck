---
schema_version: 0
id: vib-choc-002
type: qcm
domaine: vibrations
sous_domaine: chocs
notions: [2]
niveau: 2
statut: brouillon
symboles: {T: choc, Q: surtension}
cours: cours-chocs
tags: [SRS, spectre de réponse au choc, haute fréquence]
schema: [signal, demi-sinus, choc de durée T]
choix:
  - texte: Vers zéro, l'oscillateur raide ne bouge plus
    pourquoi: "Son déplacement relatif tend vers zéro, mais son accélération absolue suit celle de la base."
  - texte: Vers Q fois l'accélération crête du choc
    pourquoi: "L'amplification par Q n'apparaît que pour une excitation longue et harmonique à la résonance."
  - texte: Vers l'accélération crête du choc d'entrée
    correct: true
  - texte: Vers une valeur qui croît sans limite avec la fréquence
    pourquoi: "Le SRS croît en basse fréquence, puis se stabilise sur un plateau en haute fréquence."
---

## Enonce

On calcule le spectre de réponse au choc (SRS) en accélération absolue maximale d'un choc demi-sinus de durée $T$. Amortissement : $Q = 10$.

## Question

Vers quoi tend le SRS pour des fréquences propres très supérieures à $1/T$ ?

## Explication

Un oscillateur très raide suit sa base sans se déformer. Son accélération absolue égale celle de l'entrée.

Le SRS tend donc vers l'accélération crête du choc. On parle d'accélération à période nulle (ZPA).

Entre les deux, vers $f_n \approx 1/T$, le SRS passe par un maximum d'environ 1,5 à 1,8 fois la crête.

## En pratique

Un équipement très raide subit simplement l'accélération crête. Un équipement dont la fréquence propre tombe près de $1/T$ subit le plus.

## Reference

Lalanne, *Mechanical Vibration and Shock Analysis*, vol. 2, *Mechanical Shock*.

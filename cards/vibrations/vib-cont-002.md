---
schema_version: 0
id: vib-cont-002
type: qcm
domaine: vibrations
sous_domaine: continus
notions: [2]
niveau: 2
statut: brouillon
symboles: {k: onde, E: young, I: quadratique, rho: solide, A: section}
cours: cours-continus
tags: [ondes de flexion, dispersion, vitesse de groupe]
choix:
  - texte: Le double de la vitesse de phase
    correct: true
  - texte: Égale à la vitesse de phase
    pourquoi: "C'est le cas d'une onde non dispersive (corde, barre en compression)."
  - texte: La moitié de la vitesse de phase
    pourquoi: "C'est le cas des ondes de surface en eau profonde, où ω ∝ √k."
  - texte: Égale à la célérité longitudinale
    pourquoi: "Les ondes de flexion sont bien plus lentes que les ondes longitudinales en basse fréquence."
widget_verso: onde-flexion
---

## Enonce

Une onde de flexion se propage dans une poutre d'Euler-Bernoulli. On compare la vitesse de groupe (transport de l'énergie) et la vitesse de phase.

## Question

Que vaut la vitesse de groupe ?

## Formule

$$\omega = k^2\sqrt{\frac{EI}{\rho A}}$$

$$c_g = \frac{\mathrm{d}\omega}{\mathrm{d}k}$$

## Explication

$c_\varphi = \omega/k = k\sqrt{EI/(\rho A)}$. $c_g = \mathrm{d}\omega/\mathrm{d}k = 2k\sqrt{EI/(\rho A)} = 2c_\varphi$.

Les deux croissent en $\sqrt\omega$. Un choc s'étale donc : les hautes fréquences arrivent en premier.

## En pratique

En mesure de propagation dans une structure, le retard d'arrivée d'un paquet d'ondes donne $c_g$, pas $c_\varphi$.

## Reference

Cremer, Heckl, Petersson, *Structure-Borne Sound*, 3e éd.

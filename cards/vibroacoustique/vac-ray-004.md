---
schema_version: 0
id: vac-ray-004
type: qcm
domaine: vibroacoustique
sous_domaine: rayonnement-plaques
notions: [5]
niveau: 2
statut: brouillon
cours: cours-rayonnement
tags: [réciprocité, Lyamshev, mesure indirecte, fonction de transfert]
choix:
  - texte: Mettre une source de débit Q en A et mesurer la vitesse normale v en B, dans l'axe de la force
    detail: p_A/F_B = v_B/Q_A
    correct: true
  - texte: Mettre une source de débit Q en A et mesurer la pression pariétale en B
    pourquoi: La pression et la force ne forment pas une paire conjuguée. Le rapport p/Q n'a pas la dimension de p/F.
  - texte: Mesurer la mobilité en B et la multiplier par un facteur de rayonnement
    pourquoi: Ce produit donne au mieux une puissance rayonnée moyenne. Il ne donne ni la pression en un point ni la directivité.
  - texte: Mettre une source de débit Q en A, mesurer v en B, et prendre p_A/F_B = Q_A/v_B
    pourquoi: Le rapport est inversé. p/F et v/Q ont tous deux la dimension m⁻², pas Q/v.
---

## Enonce

On veut la pression rayonnée en un point A de l'eau, loin d'une coque, quand une force ponctuelle agit en B sur un support de machine. On ne peut pas installer de pot vibrant en B.

## Question

Quelle mesure donne la même fonction de transfert $p_A/F_B$ ?

## Formule

$$\frac{p_A}{F_B} = \frac{v_B}{Q_A}$$

## Explication

C'est la réciprocité vibroacoustique de Lyamshev. Le système fluide-structure est linéaire, passif et sans écoulement : ses fonctions de transfert sont symétriques.

On échange la cause et l'effet. La force devient une vitesse mesurée, la pression devient un débit imposé.

La vitesse doit être mesurée en B dans la direction de la force. Les deux membres ont la dimension $\mathrm{m^{-2}}$.

Un hydrophone calibré en émission sert de source de débit. Un accéléromètre donne $v_B = a_B/(j\omega)$.

## En pratique

Cette méthode sert à classer les chemins de transmission d'une machine vers le champ lointain. Elle évite d'exciter chaque point d'appui. Un écoulement autour de la coque rompt la réciprocité.

## Reference

Fahy, Gardonio, *Sound and Structural Vibration*, 2e éd.

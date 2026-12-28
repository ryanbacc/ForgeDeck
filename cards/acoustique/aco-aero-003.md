---
schema_version: 0
id: aco-aero-003
type: qcm
domaine: acoustique
sous_domaine: aeroacoustique
notions: [3]
niveau: 3
statut: brouillon
symboles: {m: ordre, Z: pales, M: mach, theta: axe}
cours: cours-aeroacoustique
tags: [Ffowcs Williams-Hawkings, bruit de charge, bruit d'épaisseur, hélice marine]
schema: [helice, coque, hélice, sillage]
choix:
  - texte: Le bruit d'épaisseur (monopôle)
    pourquoi: "Le volume des pales en rotation stationnaire rayonne avec une efficacité qui chute très vite quand le Mach de bout de pale diminue."
  - texte: La charge stationnaire (poussée et couple moyens)
    pourquoi: "Une force constante en rotation rayonne avec un facteur J_{mZ}(mZ·M·sinθ), minuscule quand M ≈ 0,02."
  - texte: La charge instationnaire due au sillage non uniforme
    correct: true
  - texte: Le terme quadripolaire
    pourquoi: "Il varie en U⁸ et ne compte qu'à Mach élevé, pas à M ≈ 0,02."
---

## Enonce

Une hélice marine non cavitante tourne dans le sillage d'une coque. Le Mach de bout de pale dans l'eau vaut environ $0{,}02$. On s'intéresse aux raies à la fréquence de passage de pale et à ses harmoniques.

## Question

Quel terme de l'équation de Ffowcs Williams-Hawkings domine ces raies ?

## Formule

$$p_{mZ} \propto J_{mZ}(mZ\,M\sin\theta)$$

## Explication

Pour des sources stationnaires en rotation, l'harmonique $mZ$ rayonne avec un facteur de Bessel d'ordre élevé et d'argument très petit. À $M \approx 0{,}02$, ce facteur est quasi nul : épaisseur et charge stationnaire rayonnent très mal. Le sillage non uniforme fait varier l'angle d'incidence à chaque tour. Les efforts instationnaires sur les pales forment des dipôles qui rayonnent sans ce facteur de réduction. Ils dominent donc les raies.

## En pratique

Pour réduire les raies d'une hélice, on agit sur le sillage (harmoniques proches de $mZ$) et sur la réponse des pales (dévers). Réduire la poussée moyenne n'apporte presque rien.

## Reference

Ross, *Mechanics of Underwater Noise*.

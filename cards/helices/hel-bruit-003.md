---
schema_version: 0
id: hel-bruit-003
type: qcm
domaine: helices
sous_domaine: bruit
notions: [4]
niveau: 2
statut: brouillon
symboles: {r: pale, m: ordre, Z: pales}
cours: cours-bruit-helice
tags: [dévers, skew, efforts instationnaires]
choix:
  - texte: Les efforts instationnaires dus au sillage
    correct: true
  - texte: Le rendement en eau libre
    pourquoi: "Le dévers a peu d'effet sur le rendement. Il peut même le réduire un peu."
  - texte: La fréquence de passage de pale
    pourquoi: "Elle ne dépend que de Z et de n, pas de la forme des pales."
  - texte: La poussée moyenne
    pourquoi: "La poussée moyenne est fixée par le besoin propulsif, pas par le dévers."
---

## Enonce

Pour réduire le bruit, on augmente fortement le dévers (skew) des pales d'une hélice. Les autres paramètres ne changent pas.

## Question

Qu'est-ce que le dévers réduit surtout ?

## Formule

$$F_m \propto \int_\mathrm{pale} \tilde w_m(r)\, e^{-j m Z \theta_s(r)}\, \mathrm{d}r$$

## Explication

Avec du dévers, chaque section de la pale atteint un pic de sillage avec un décalage angulaire $\theta_s(r)$. Les efforts locaux ne sont plus en phase. Leur somme sur la pale diminue.

Les raies de passage de pale (efforts aux paliers et pression sur la coque) baissent donc.

## En pratique

Les hélices de sous-marins ont un fort dévers. La contrepartie : contraintes plus fortes et pales plus difficiles à fabriquer.

## Reference

Carlton, *Marine Propellers and Propulsion*, 4e éd.

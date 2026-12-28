---
schema_version: 0
id: vib-cont-011
type: qcm
domaine: vibrations
sous_domaine: continus
notions: [3]
niveau: 3
statut: brouillon
symboles: {beta: onde, L: longueur}
cours: cours-continus
tags: [poutre libre-libre, bi-encastrée, modes de corps rigide]
schema: [poutre, libre-libre, aucune, 'cas 1 : bouts libres']
choix:
  - texte: Elles sont égales
    correct: true
  - texte: La fréquence libre-libre est nettement plus basse
    pourquoi: "L'intuition « sans appui, donc plus souple » est fausse ici. Les deux cas ont la même équation aux fréquences, cosh βL cos βL = 1."
  - texte: La fréquence libre-libre est nulle
    pourquoi: "Les deux modes à 0 Hz sont des modes de corps rigide (translation et rotation). La question porte sur le premier mode élastique."
  - texte: La fréquence libre-libre est nettement plus haute
    pourquoi: "Aucune liaison n'ajoute de raideur dans le cas libre-libre. Les deux fréquences sont égales."
---

## Enonce

Une même poutre d'Euler-Bernoulli est étudiée dans deux cas : libre aux deux bouts, puis encastrée aux deux bouts.

## Question

Comment se compare la première fréquence propre **élastique** du cas libre-libre à celle du cas bi-encastré ?

## Formule

$$\cosh\beta L\,\cos\beta L = 1$$

$$\beta_1 L = 4{,}730$$

## Explication

Dans les deux cas, l'équation aux fréquences est $\cosh\beta L \cos\beta L = 1$. Les racines non nulles sont donc les mêmes : $\beta_1 L = 4{,}730$, puis $7{,}853$.

Les déformées diffèrent. La poutre libre-libre a deux nœuds en $0{,}224\,L$ et $0{,}776\,L$, et ses bouts bougent le plus. La poutre bi-encastrée a des bouts fixes.

Le cas libre-libre a en plus deux modes de corps rigide à $0\,\mathrm{Hz}$.

## En pratique

En essai « libre-libre », on suspend la pièce par des élastiques fixés près des nœuds $0{,}224\,L$. On vérifie que les modes de suspension restent bien en dessous du premier mode élastique.

## Reference

R. D. Blevins, *Formulas for Natural Frequency and Mode Shape*, Krieger.

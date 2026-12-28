---
schema_version: 0
id: hel-cav-002
type: qcm
domaine: helices
sous_domaine: cavitation
notions: [2]
niveau: 1
statut: brouillon
symboles: {sigma: cavitation}
cours: cours-cavitation
tags: [tourbillon de bout de pale, inception]
choix:
  - texte: Le tourbillon de bout de pale
    correct: true
  - texte: La cavitation par bulles au milieu de la pale
    pourquoi: "Elle demande une forte dépression sur une grande zone : elle vient plus tard."
  - texte: La poche sur le dos, au bord de fuite
    pourquoi: "Une poche naît près du bord d'attaque, où la dépression est la plus forte."
  - texte: La cavitation de face (côté refoulement)
    pourquoi: "Elle apparaît surtout à faible charge ou en incidence négative, pas dans un cas courant."
---

## Enonce

Un sous-marin accélère lentement. On observe son hélice bien conçue, en charge normale, dans un sillage peu perturbé.

## Question

Quelle forme de cavitation apparaît en général la première ?

## Formule

$$-C_{p,\min} > \sigma_\mathrm{local}$$

## Explication

Au cœur du tourbillon de bout de pale, la pression est la plus basse de tout l'écoulement. C'est là que $-C_p$ dépasse d'abord $\sigma$.

Les hélices discrètes déchargent le bout de pale pour retarder ce tourbillon.

## En pratique

En essai au tunnel, l'inception du tourbillon dépend beaucoup de la teneur en gaz et de l'échelle. Les effets d'échelle sont forts sur ce point.

## Reference

Carlton, *Marine Propellers and Propulsion*, 4e éd.

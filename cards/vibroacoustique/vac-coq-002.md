---
schema_version: 0
id: vac-coq-002
type: qcm
domaine: vibroacoustique
sous_domaine: coques
notions: [1, 2]
niveau: 2
statut: brouillon
symboles: {m: coque, 'n': circonferentiel}
cours: cours-coques
tags: [modes circonférentiels, courbure, raideur membranaire]
choix:
  - texte: Le maillage est trop grossier pour n = 2
    pourquoi: "Un maillage grossier rate les n élevés, pas les n faibles. Le résultat est physique."
  - texte: Les faibles n étirent la paroi, les forts n la fléchissent ; l'optimum est entre les deux
    correct: true
  - texte: Les modes à faible n sont amortis par l'air intérieur
    pourquoi: "L'air n'a qu'un effet faible sur une coque en acier. Il ne change pas l'ordre des modes."
  - texte: Les conditions aux limites bloquent les faibles n
    pourquoi: "Les appuis influencent les fréquences, mais l'ordre non monotone existe aussi pour des appuis simples."
---

## Enonce

Un calcul de coque cylindrique courte, à bords simplement appuyés, donne les fréquences du premier mode axial ($m = 1$). Le plus bas est $n = 5$. Les modes $n = 2$ et $n = 3$ sont nettement plus hauts.

## Question

Pourquoi ?

## Explication

Pour $n$ faible, la déformée ne peut pas se fermer sans allonger la paroi. La raideur membranaire, très forte, domine.

Pour $n$ fort, la paroi plie beaucoup sur la circonférence. La raideur de flexion domine et croît comme $n^4$.

Le minimum tombe à un $n$ intermédiaire. C'est l'effet de la courbure.

## En pratique

Une coque courte ou mince a son premier mode à $n$ élevé. Il faut donc un maillage assez fin sur la circonférence.

## Reference

Leissa, *Vibration of Shells*, NASA SP-288.

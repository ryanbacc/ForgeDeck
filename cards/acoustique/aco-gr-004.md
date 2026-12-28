---
schema_version: 0
id: aco-gr-004
type: qcm
domaine: acoustique
sous_domaine: grandeurs
notions: [3]
niveau: 2
statut: brouillon
symboles: {rho: fluide, u: vitesse, p: pression, c: son, I: intensite, w: energie}
cours: cours-grandeurs
tags: [densité d'énergie, énergie cinétique, énergie potentielle]
choix:
  - texte: Égales en tout point et à chaque instant
    correct: true
  - texte: Égales seulement en moyenne temporelle
    pourquoi: "Trop faible. En onde progressive, p et u sont en phase : l'égalité tient à chaque instant, pas seulement en moyenne."
  - texte: L'énergie cinétique vaut le double
    pourquoi: Aucun facteur 2 n'apparaît quand on pose $u = p/(\rho c)$.
  - texte: En quadrature, l'une maximale quand l'autre est nulle
    pourquoi: "En onde plane progressive, $p$ et $u$ sont en phase. Les deux énergies varient ensemble."
---

## Enonce

On considère une onde plane progressive dans un fluide parfait. On compare la densité d'énergie cinétique et la densité d'énergie potentielle.

## Question

Quelle relation les lie ?

## Formule

$$w_c = \tfrac12 \rho u^2$$

$$w_p = \frac{p^2}{2\rho c^2}$$

## Explication

Avec $u = p/(\rho c)$ : $w_c = \tfrac12 \rho\, p^2/(\rho c)^2 = p^2/(2\rho c^2) = w_p$. L'égalité tient à chaque instant, car $p$ et $u$ sont en phase.

Il en résulte $I = c\,w$ : l'énergie se déplace à la célérité $c$.

## En pratique

En champ proche ou en onde stationnaire, l'égalité disparaît. L'écart entre les deux énergies sert d'indicateur de champ réactif.

## Reference

Kinsler, Frey, Coppens, Sanders, *Fundamentals of Acoustics*, 4e éd.

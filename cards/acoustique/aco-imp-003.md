---
schema_version: 0
id: aco-imp-003
type: qcm
domaine: acoustique
sous_domaine: impedance
notions: [2]
niveau: 2
statut: brouillon
symboles: {p: pression, U: debit, u: vitesse, S: aire}
cours: cours-ondes-planes
tags: [impédance acoustique, impédance spécifique, unités]
choix:
  - texte: L'impédance acoustique p/(uS)
    detail: rapport pression / débit
    correct: true
  - texte: L'impédance spécifique p/u
    pourquoi: "Son unité est le Pa·s/m (rayl)."
  - texte: L'impédance caractéristique ρc
    pourquoi: "C'est une impédance spécifique propre au milieu : Pa·s/m."
  - texte: L'impédance mécanique F/u
    pourquoi: "Son unité est le N·s/m, soit le Pa·s·m."
---

## Enonce

On rencontre trois définitions d'impédance en acoustique, plus l'impédance mécanique. Toutes comparent un effort à une vitesse, mais avec des grandeurs différentes.

## Question

Laquelle s'exprime en $\mathrm{Pa{\cdot}s/m^3}$ ?

## Formule

$$Z_a = \frac{p}{U} = \frac{p}{u S}$$

## Explication

L'impédance acoustique divise la pression par le **débit** $U = uS$, en $\mathrm{m^3/s}$. D'où les $\mathrm{Pa{\cdot}s/m^3}$.

Les trois se déduisent l'une de l'autre par la section : $Z_m = Z_s S$ et $Z_a = Z_s/S$.

## En pratique

L'impédance acoustique sert pour les tuyaux et les résonateurs : le débit se conserve à un changement de section.

## Reference

Kinsler, Frey, Coppens, Sanders, *Fundamentals of Acoustics*, 4e éd.

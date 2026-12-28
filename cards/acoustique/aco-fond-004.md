---
schema_version: 0
id: aco-fond-004
type: qcm
domaine: acoustique
sous_domaine: fondements
notions: [4]
niveau: 2
statut: brouillon
symboles: {B: "second point : microphone, puis source", A: "premier point : source, puis microphone"}
cours: cours-fondements
tags: [réciprocité, mesure indirecte, écoulement]
schema: [source, source en A, micro en B]
choix:
  - texte: Des parois très absorbantes dans la salle
    pourquoi: "La réciprocité reste vraie avec des pertes, tant que le milieu est linéaire et au repos."
  - texte: Un fort gradient de température dans l'air
    pourquoi: "Un milieu hétérogène au repos reste réciproque."
  - texte: Un écoulement moyen de l'air entre A et B
    correct: true
  - texte: De nombreuses réflexions entre A et B
    pourquoi: "Chaque trajet réfléchi est réciproque, donc la somme l'est aussi."
---

## Enonce

On veut connaître la pression en $B$ due à une source de débit $Q_A$ placée en $A$. La mesure directe est difficile. On place donc une source calibrée en $B$, et on mesure la pression en $A$. On utilise ensuite la réciprocité.

## Question

Quelle condition rend cette méthode fausse ?

## Formule

$$\frac{p_B}{Q_A} = \frac{p_A}{Q_B}$$

## Explication

Le théorème de réciprocité de Rayleigh exige un milieu linéaire et au repos. Il reste vrai avec des pertes, des réflexions ou un milieu hétérogène. Un écoulement moyen casse la symétrie : le son se propage plus vite dans le sens de l'écoulement. La relation devient vraie seulement si on inverse aussi l'écoulement.

## En pratique

La réciprocité permet de mesurer un transfert sans démonter la source réelle : on excite au point d'écoute, on mesure à l'emplacement de la source. Sur un navire en marche, l'écoulement rend la méthode approximative.

## Reference

Pierce, *Acoustics: An Introduction to Its Physical Principles and Applications*.

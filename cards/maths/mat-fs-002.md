---
schema_version: 0
id: mat-fs-002
type: qcm
domaine: maths
sous_domaine: fonctions-speciales
notions: [2]
niveau: 2
statut: brouillon
symboles: {k: onde, r: distance, t: temps, L: longueur}
cours: cours-fonctions-speciales
tags: [Hankel, onde cylindrique, convention temporelle, champ lointain]
graphe: {y: sqrt(2/(pi*x)), x: [x, 1, 100, kr, log], axe: [amplitude, log], en: 10}
choix:
  - texte: '$J_0(kr)$, amplitude en $1/\sqrt{r}$'
    pourquoi: J0 est réelle. Elle est la demi-somme d'une onde entrante et d'une onde sortante, donc une onde stationnaire.
  - texte: '$H_0^{(1)}(kr)$, amplitude en $1/\sqrt{r}$'
    pourquoi: Avec la convention e^{jωt}, H0^(1) varie en e^{+jkr}. Elle décrit une onde qui converge vers l'axe.
  - texte: '$H_0^{(2)}(kr)$, amplitude en $1/r$'
    pourquoi: La décroissance en 1/r est celle de l'onde sphérique. L'énergie d'une onde cylindrique se répartit sur une surface en r, donc la pression décroît en 1/√r.
  - texte: '$H_0^{(2)}(kr)$, amplitude en $1/\sqrt{r}$'
    detail: −3 dB par doublement de distance
    correct: true
---

## Enonce

Une source linéique infinie rayonne à la pulsation $\omega$ dans un fluide au repos. On utilise la convention temporelle $e^{j\omega t}$.

## Question

Quelle fonction décrit la pression rayonnée, et comment décroît son amplitude pour $kr \gg 1$ ?

## Formule

$$H_0^{(2)} = J_0 - jY_0$$

$$H_0^{(2)}(kr) \approx \sqrt{\frac{2}{\pi kr}}\,e^{-j(kr-\pi/4)}$$

## Explication

La solution doit être sortante et singulière sur l'axe. Avec $e^{j\omega t}$, le terme $e^{-jkr}$ donne $e^{j(\omega t - kr)}$ : l'onde s'éloigne de l'axe. C'est $H_0^{(2)}$.

Le flux d'énergie traverse un cylindre de surface $2\pi r L$. L'intensité varie donc en $1/r$ et la pression en $1/\sqrt{r}$.

Le terme $\pi/4$ est un retard de phase propre à la géométrie cylindrique.

Avec la convention $e^{-i\omega t}$ des physiciens, l'onde sortante est $H_0^{(1)}$. Il faut toujours vérifier la convention d'un logiciel ou d'un ouvrage.

## En pratique

Une route ou une conduite rectiligne longue se comporte comme une source linéique : −3 dB par doublement de distance, contre −6 dB pour une source ponctuelle.

## Reference

Morse, Ingard, *Theoretical Acoustics*.

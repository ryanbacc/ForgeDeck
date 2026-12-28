---
schema_version: 0
id: vib-mdof-007
type: qcm
domaine: vibrations
sous_domaine: mdof
notions: [4]
niveau: 2
statut: brouillon
symboles: {phi_i: mode, M: matrice, r: direction}
cours: cours-mdof
tags: [masse modale effective, troncature, excitation par la base]
schema: [masse-ressort, équipement, support, ↕base]
choix:
  - texte: Garder les 10 premiers modes
    pourquoi: "Un nombre fixe ne garantit rien. Un mode local très participant peut se trouver au rang 30."
  - texte: "Garder les modes jusqu'à la masse modale effective cumulée de 90 % de la masse totale, dans la direction excitée"
    correct: true
  - texte: Garder les modes dont la masse modale dépasse 1 % de la masse totale
    pourquoi: "La masse modale dépend de la normalisation des modes. Elle ne mesure pas la participation à une excitation par la base."
  - texte: Garder seulement les modes sous la fréquence maximale de l'excitation
    pourquoi: "Les modes au-dessus de la bande contribuent par leur réponse quasi statique. Les couper fausse les efforts aux appuis."
---

## Enonce

On calcule par superposition modale la réponse d'un support d'équipement à un choc vertical transmis par sa base. Le modèle éléments finis compte 200 modes sous $2\,\mathrm{kHz}$.

## Question

Quel critère faut-il utiliser pour choisir les modes à garder ?

## Formule

$$\Gamma_i = \frac{\boldsymbol{\phi}_i^T \mathbf{M}\,\mathbf{r}}{\boldsymbol{\phi}_i^T \mathbf{M}\,\boldsymbol{\phi}_i}$$

$$m_{\mathrm{eff},i} = \Gamma_i^2\, \boldsymbol{\phi}_i^T \mathbf{M}\,\boldsymbol{\phi}_i$$

## Explication

Pour une excitation par la base, $\mathbf{r}$ est le vecteur des déplacements de corps rigide dans la direction excitée. La masse modale effective $m_{\mathrm{eff},i}$ mesure la part de masse mise en mouvement par le mode $i$.

Elle ne dépend pas de la normalisation. La somme sur tous les modes vaut la masse totale. Le critère usuel garde les modes jusqu'à 90 % de la masse totale dans chaque direction excitée.

Si ce seuil demande trop de modes, on ajoute une correction statique pour les modes coupés.

## En pratique

Les règles de calcul sismique et de tenue aux chocs demandent ce critère de 90 %. Un tableau des masses effectives cumulées est la première vérification d'un calcul modal.

## Reference

R. W. Clough, J. Penzien, *Dynamics of Structures*, McGraw-Hill.

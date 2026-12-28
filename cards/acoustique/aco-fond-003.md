---
schema_version: 0
id: aco-fond-003
type: qcm
domaine: acoustique
sous_domaine: fondements
notions: [3]
niveau: 2
statut: brouillon
symboles: {p: pression, rho: fluide, k: onde, R: distance, S: aire}
cours: cours-fondements
tags: [intégrale de Rayleigh, baffle, source image, Kirchhoff-Helmholtz]
choix:
  - texte: Le baffle rigide crée une source image confondue avec chaque élément, ce qui double la pression
    correct: true
  - texte: La surface rayonne seulement dans un demi-espace, donc l'énergie se répartit sur 2π stéradians
    pourquoi: "L'idée est proche, mais le facteur porte sur la pression, pas sur l'énergie. La source image double la pression, donc multiplie l'intensité par 4 dans le demi-espace."
  - texte: L'intégrale de Rayleigh ne garde que le champ lointain
    pourquoi: "Elle est exacte à toute distance, pour un piston dans un baffle rigide infini."
  - texte: Le terme en dérivée normale de la pression est négligé
    pourquoi: "C'est l'inverse : la fonction de Green choisie annule le terme en p. Le terme en ∂p/∂n, lié à la vitesse normale, reste."
---

## Enonce

L'intégrale de Rayleigh donne la pression rayonnée par une surface plane vibrante, placée dans un baffle rigide infini. Elle contient un facteur $1/2\pi$. La fonction de Green en champ libre contient un facteur $1/4\pi$.

## Question

D'où vient cette différence ?

## Formule

$$p = \frac{j\omega\rho}{2\pi}\int v_n\frac{e^{-jkR}}{R}\,dS$$

## Explication

On part de l'intégrale de Kirchhoff-Helmholtz. On choisit une fonction de Green dont la dérivée normale est nulle sur le plan : une source et son image symétrique. Le terme en $p$ disparaît. Il reste seulement le terme en vitesse normale. Sur le plan, la source et son image sont confondues : la fonction de Green vaut $2\times e^{-jkR}/4\pi R$.

## En pratique

Un piston bafflé et un petit monopôle de même débit rayonnent : le piston donne une pression double, soit +6 dB en pression. Pour un piston non bafflé, l'intégrale de Rayleigh n'est plus exacte : il faut l'intégrale complète ou un calcul BEM.

## Reference

Williams, *Fourier Acoustics*.

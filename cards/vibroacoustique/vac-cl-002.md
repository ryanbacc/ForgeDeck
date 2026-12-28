---
schema_version: 0
id: vac-cl-002
type: qcm
domaine: vibroacoustique
sous_domaine: couche-limite
notions: [2, 3]
niveau: 3
statut: brouillon
symboles: {rho: solide, h: epaisseur, D: flexion, f: frequence}
cours: cours-couche-limite
tags: [pic convectif, domaine sous-convectif, filtrage en nombre d'onde, Corcos]
schema: [ecoulement, 'eau, 7 m/s', '', plaque 10 mm]
choix:
  - texte: Corcos surestime le niveau du domaine sous-convectif, seul domaine que la plaque filtre
    correct: true
  - texte: La plaque répond surtout au pic convectif, que Corcos prédit mal
    pourquoi: Le nombre d'onde de flexion, environ 14 rad/m, est 30 fois plus petit que kc. La plaque ne couple pas avec le pic convectif.
  - texte: Corcos sous-estime les longueurs de corrélation transversales
    pourquoi: L'écart sur Ly existe, mais il change peu le niveau à faible nombre d'onde. Il n'explique pas un écart de 10 à 20 dB.
  - texte: Le spectre ponctuel de pression pariétale est faux d'un facteur 10
    pourquoi: Le spectre ponctuel vient des mesures et reste juste à quelques dB. L'erreur vient de la répartition en nombre d'onde.
---

## Enonce

Une plaque d'acier de $10\,\mathrm{mm}$ est soumise à une couche limite turbulente dans l'eau. On a $U_c = 7\,\mathrm{m/s}$ et $f = 500\,\mathrm{Hz}$. Le nombre d'onde convectif vaut $k_c \approx 450\,\mathrm{rad/m}$. Le nombre d'onde de flexion de la plaque vaut environ $14\,\mathrm{rad/m}$.

Un calcul avec le modèle de Corcos prédit une vibration de 10 à 20 dB au-dessus de la mesure.

## Question

Quelle est la cause la plus probable de cet écart ?

## Formule

$$k_c = \frac{\omega}{U_c}$$

$$k_f = \left(\frac{\omega^2 \rho h}{D}\right)^{1/4}$$

## Explication

La réponse de la plaque est l'intégrale du spectre d'excitation pondéré par sa sensibilité en nombre d'onde. Cette sensibilité est forte près de $k_f$ et faible ailleurs.

Ici $k_f \ll k_c$. La plaque ne voit pas le pic convectif. Elle voit le domaine sous-convectif, où le niveau est 20 à 40 dB sous le pic.

Le modèle de Corcos décrit bien le pic. Mais sa forme exponentielle laisse trop d'énergie à faible nombre d'onde. Le modèle de Chase corrige ce défaut.

## En pratique

Pour une coque immergée à vitesse modérée, choisir un modèle avec un domaine sous-convectif réaliste (Chase, Smol'yakov). Garder Corcos pour les cas de coïncidence aérodynamique, où $k_f \approx k_c$.

## Reference

Blake, *Mechanics of Flow-Induced Sound and Vibration*, 2e éd.

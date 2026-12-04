---
schema_version: 0
id: cours-rdm
type: cours
titre: Résistance des matériaux
domaine: mecanique
sous_domaine: rdm
niveau: 1
statut: brouillon
---

## Loi de Hooke

1. $\sigma = E\,\varepsilon$. Acier : $E \approx 210\,\mathrm{GPa}$. Aluminium : $70\,\mathrm{GPa}$.
2. Coefficient de Poisson : $\varepsilon_t = -\nu\,\varepsilon_l$. Métaux : $\nu \approx 0{,}3$. $\nu = 0{,}5$ : matériau incompressible.

## Flexion simple

$$\sigma = \frac{M\, y}{I}$$

1. La contrainte est maximale sur la fibre la plus éloignée de l'axe neutre.
2. Module de flexion : $W = I/y_\mathrm{max}$.

## Moments quadratiques

1. Rectangle : $I = b h^3/12$. Doubler $h$ multiplie $I$ par 8.
2. Cercle plein : $I = \pi d^4/64$.
3. Huygens : $I_\Delta = I_G + A\,d^2$.

## Flèches usuelles

1. Console, force en bout : $\delta = F L^3/(3EI)$.
2. Bi-appuyée, force au milieu : $\delta = F L^3/(48EI)$.

## Résistance

1. Von Mises : $\sigma_\mathrm{VM} = \sqrt{\sigma^2 + 3\tau^2}$ en traction plus cisaillement.
2. Coefficient de sécurité : $R_e/\sigma_\mathrm{VM}$.
3. Concentration de contrainte : $\sigma_\mathrm{max} = K_t\,\sigma_\mathrm{nom}$. Trou dans une plaque : $K_t \approx 3$.
4. Fatigue : courbe de Wöhler. L'acier a une limite d'endurance vers $10^6$ à $10^7$ cycles.

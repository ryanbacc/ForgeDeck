---
schema_version: 0
id: cours-helice
type: cours
titre: Géométrie et performances d'une hélice
domaine: helices
sous_domaine: geometrie
niveau: 1
statut: brouillon
symboles: {J: avance, 'n': rotation, D: diametre, T: poussee, rho: fluide, Q: couple, Z: pales, P: pas, V: avance, w: sillage, t: succion}
---

## Géométrie

1. $D$ : diamètre. $Z$ : nombre de pales. $P/D$ : rapport pas/diamètre.
2. $A_E/A_0$ : rapport de surface développée. Plus grand, il réduit la charge par pale et la cavitation.
3. Dévers (skew) : les pales sont incurvées vers l'arrière. Les sections d'une même pale traversent le sillage à des instants différents.
4. Inclinaison (rake) : pale penchée vers l'avant ou l'arrière.

## Coefficients en eau libre

$$J = \frac{V_a}{nD}$$

$$K_T = \frac{T}{\rho n^2 D^4} \qquad K_Q = \frac{Q}{\rho n^2 D^5}$$

$$\eta_0 = \frac{J}{2\pi}\frac{K_T}{K_Q}$$

1. $n$ en tours par seconde, jamais en tours par minute.
2. $\eta_0$ est maximal près de la valeur de $J$ où $K_T$ commence à chuter.

## Interaction avec la coque

1. Sillage : $V_a = V(1 - w)$. Succion : $T(1 - t)$ = résistance de la coque.
2. Rendement de carène : $\eta_H = (1 - t)/(1 - w)$. Il dépasse souvent 1.
3. Rendement propulsif : $\eta_D = \eta_0\, \eta_H\, \eta_R$.

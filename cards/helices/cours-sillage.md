---
schema_version: 0
id: cours-sillage
type: cours
titre: Sillage
domaine: helices
sous_domaine: sillage
niveau: 1
statut: brouillon
symboles: {w: sillage, V: avance, u: sillage, theta: position, m: sillage, r: pale, Z: pales, beta: avance}
---

## Nominal et effectif

1. Sillage nominal : mesuré dans le disque de l'hélice, hélice absente.
2. Sillage effectif : vitesse vue par l'hélice qui fonctionne. On l'identifie par égalité de poussée avec l'essai en eau libre.
3. Coefficient de sillage de Taylor :

$$w = 1 - \frac{V_a}{V}$$

4. En général $w_\mathrm{eff} < w_\mathrm{nom}$ : l'hélice aspire et accélère la couche limite.

## Harmoniques

Sur un rayon, on décompose la vitesse axiale en série de Fourier en angle :

$$u(\theta) = u_0 + \sum_m a_m\cos(m\theta + \varphi_m)$$

1. Poussée et couple fluctuants : harmoniques $mZ$.
2. Efforts transverses : harmoniques $mZ \pm 1$.

## Appendices

1. Barres, safrans, chaises d'arbre et ligne d'arbres creusent des défauts étroits.
2. Un défaut étroit est riche en harmoniques élevées.
3. On choisit $Z$ pour éviter que $mZ$ tombe sur un multiple du nombre d'appendices aux bas ordres.

## Incidence

À la section de rayon $r$, l'angle d'avance vaut $\beta = \arctan(V_a/\omega r)$. Un défaut de vitesse axiale $\Delta u$ change l'incidence :

$$\Delta\beta \approx \frac{\omega r\,\Delta u}{V_a^2 + (\omega r)^2}$$

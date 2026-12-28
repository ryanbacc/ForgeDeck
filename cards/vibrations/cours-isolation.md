---
schema_version: 0
id: cours-isolation
type: cours
titre: Isolation et contrôle des vibrations
domaine: vibrations
sous_domaine: isolation
niveau: 1
statut: brouillon
symboles: {mu: rapport, f_0: propre, m_a: absorbeur, M: masse, f_a: absorbeur}
---

## Suspensions

1. Simple étage : au-delà de $\sqrt2 f_0$, la transmissibilité décroît de 12 dB par octave.
2. Double étage (masse intermédiaire) : au-delà des deux résonances, 24 dB par octave.
3. Plots élastomères : raideur dynamique 1,2 à 2 fois la raideur statique. La fréquence réelle est donc plus haute que celle calculée par la flèche.

## Absorbeur dynamique (Den Hartog)

1. Petite masse $m_a = \mu M$, accordée près de la résonance à traiter.
2. Accord optimal : $f_a/f_0 = 1/(1 + \mu)$.
3. Amortissement optimal :

$$\zeta_\mathrm{opt} = \sqrt{\frac{3\mu}{8(1 + \mu)^3}}$$

4. Sans amortissement, la résonance se divise en deux pics.

## Traitements amortissants

1. Couche libre : la couche travaille en traction-compression. Il faut une couche épaisse.
2. Couche contrainte : une tôle raide recouvre la couche. Elle travaille en cisaillement : efficace en couche mince.

## Fondation

1. La transmissibilité classique suppose une fondation infiniment raide.
2. Si la mobilité de la fondation approche celle du plot, l'isolation se dégrade.

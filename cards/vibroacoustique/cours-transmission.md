---
schema_version: 0
id: cours-transmission
type: cours
titre: Transmission sonore
domaine: vibroacoustique
sous_domaine: transmission
niveau: 1
statut: brouillon
symboles: {f_0: propre, rho: fluide, c: son, d: lame, R_0: masse, f: frequence, R: affaiblissement, f_c: coincidence, eta: pertes, S_i: aire, tau: transmission}
---

## Loi de masse

1. Sous la fréquence critique, une paroi simple se comporte comme une masse.
2. Incidence normale : $R_0 \approx 20\log_{10}(m'' f) - 42\,\mathrm{dB}$.
3. Champ diffus : $R \approx R_0 - 5\,\mathrm{dB}$.
4. +6 dB par doublement de la masse ou de la fréquence.

## Coïncidence

1. À $f_c$, la longueur d'onde de flexion égale la trace de l'onde acoustique.
2. $R$ chute dans un creux. Sa profondeur dépend de l'amortissement $\eta$.
3. Au-dessus de $f_c$, $R$ croît d'environ 9 dB par octave, et $+10\log_{10}\eta$.
4. Sous $f_c$, l'amortissement n'a presque pas d'effet sur $R$.

## Paroi double

$$f_0 = \frac{1}{2\pi}\sqrt{\frac{\rho c^2}{d}\,\frac{m_1 + m_2}{m_1 m_2}}$$

1. Sous $f_0$ : comme une paroi simple de masse $m_1 + m_2$.
2. À $f_0$ : résonance, $R$ chute.
3. Au-dessus : gain rapide, environ 18 dB par octave.
4. Les ponts phoniques (liaisons rigides) court-circuitent ce gain.

## Indice composite

1. $\tau_\mathrm{moy} = \sum S_i \tau_i / \sum S_i$, avec $\tau = 10^{-R/10}$.
2. Une petite ouverture domine vite le résultat.
3. Isolement réel : il faut ajouter les transmissions latérales par la structure.

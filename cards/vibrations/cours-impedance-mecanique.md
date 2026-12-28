---
schema_version: 0
id: cours-impedance-mecanique
type: cours
titre: Impédance mécanique d'un oscillateur
domaine: vibrations
sous_domaine: impedance
niveau: 1
statut: brouillon
symboles: {Z: impedance, F: force, v: vitesse, c: amortissement, m: masse, k: raideur, t: temps, 'Y': mobilite, P: puissance, L: inductance, C: capacite, R: resistance}
---

## Définition

L'impédance mécanique relie la force à la vitesse au même point, en régime harmonique $e^{j\omega t}$ :

$$Z(\omega) = \frac{F}{v} = c + j\left(\omega m - \frac{k}{\omega}\right)$$

## Trois régimes

1. **Sous la résonance** ($\omega \ll \omega_0$) : $Z \approx -jk/\omega$. Le système est piloté par la raideur.
2. **À la résonance** ($\omega = \omega_0 = \sqrt{k/m}$) : $Z = c$. Seul l'amortissement limite la vitesse.
3. **Au-dessus** ($\omega \gg \omega_0$) : $Z \approx j\omega m$. Le système est piloté par la masse.

## À retenir

1. La mobilité est l'inverse de l'impédance : $Y = v/F = 1/Z$.
2. La puissance injectée vaut $P = \tfrac12 |F|^2\,\mathrm{Re}(Y)$.
3. Analogie électrique force-tension : $m \leftrightarrow L$, $k \leftrightarrow 1/C$, $c \leftrightarrow R$.

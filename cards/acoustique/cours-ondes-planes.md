---
schema_version: 0
id: cours-ondes-planes
type: cours
titre: Ondes planes, impédance et réflexion
domaine: acoustique
sous_domaine: impedance
niveau: 1
statut: brouillon
---

## Équation des ondes

$$\nabla^2 p - \frac{1}{c^2}\frac{\partial^2 p}{\partial t^2} = 0$$

1. Gaz parfait, compression adiabatique : $c = \sqrt{\gamma P_0/\rho_0} = \sqrt{\gamma R T/M}$.
2. Air à 20 °C : $c \approx 343\,\mathrm{m/s}$, environ $+0{,}6\,\mathrm{m/s}$ par degré.
3. Eau : $c \approx 1480$ à $1540\,\mathrm{m/s}$.
4. $\lambda = c/f$, $k = \omega/c = 2\pi/\lambda$.

## Onde plane progressive

1. Pression et vitesse en phase : $p = \rho c\, u$.
2. Impédance caractéristique $\rho c$ : air $\approx 413\,\mathrm{Pa{\cdot}s/m}$, eau $\approx 1{,}5\cdot10^6\,\mathrm{Pa{\cdot}s/m}$.
3. Intensité : $I = p_\mathrm{eff}^2/(\rho c)$.

## Onde sphérique

1. Amplitude en $1/r$, intensité en $1/r^2$ : −6 dB par doublement de distance.
2. Champ libre, source omnidirectionnelle : $I = W/(4\pi r^2)$.
3. Dans l'air : $L_p \approx L_W - 20\log_{10} r - 11$ (r en mètres).
4. Champ proche si $kr \ll 1$ : pression et vitesse ne sont plus en phase.

## Réflexion en incidence normale

$$R = \frac{Z_2 - Z_1}{Z_2 + Z_1}, \qquad \tau = \frac{4 Z_1 Z_2}{(Z_1 + Z_2)^2}$$

1. $R$ : rapport des pressions. $\tau$ : rapport des intensités transmise et incidente.
2. Paroi rigide ($Z_2 \to \infty$) : $R = +1$, pression doublée, vitesse nulle.
3. Surface libre ($Z_2 \to 0$) : $R = -1$, pression nulle.
4. Air-eau : $\tau \approx 1{,}1\cdot10^{-3}$, soit environ −30 dB dans les deux sens.

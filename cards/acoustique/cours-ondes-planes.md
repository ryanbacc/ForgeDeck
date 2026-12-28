---
schema_version: 0
id: cours-ondes-planes
type: cours
titre: Ondes planes, impédance et réflexion
domaine: acoustique
sous_domaine: impedance
niveau: 1
statut: brouillon
symboles: {p: pression, c: son, t: temps, R: gaz-reflexion, Z_2: milieu, Z_1: milieu, tau: transmission, gamma: gaz, T: temperature, M: molaire, lambda: onde, f: frequence, k: onde, rho: milieu, u: vitesse, I: intensite, r: distance, W: puissance}
---

## Équation des ondes

$$\nabla^2 p - \frac{1}{c^2}\frac{\partial^2 p}{\partial t^2} = 0$$

1. Gaz parfait, compression adiabatique : $c = \sqrt{\gamma P_0/\rho_0} = \sqrt{\gamma R T/M}$.
2. Air à 20 °C : $c \approx 343\,\mathrm{m/s}$, environ $+0{,}6\,\mathrm{m/s}$ par degré.
3. Eau : $c \approx 1480$ à $1540\,\mathrm{m/s}$.
4. $\lambda = c/f$, $k = \omega/c = 2\pi/\lambda$.

## Exemple : effet de la température

1. Air à 0 °C : $c \approx 331$ m/s. À 30 °C : environ 349 m/s.
2. Tuyau d'orgue réglé à 440 Hz à 20 °C. À 30 °C, sa fréquence monte d'environ 1,7 %, vers 447 Hz.
3. Le son voyage environ 3 m par 10 ms, soit 1 km en 3 s. D'où la règle de l'orage : secondes divisées par 3 = distance en km.

## Onde plane progressive

1. Pression et vitesse en phase : $p = \rho c\, u$.
2. Impédance caractéristique $\rho c$ : air $\approx 413\,\mathrm{Pa{\cdot}s/m}$, eau $\approx 1{,}5\cdot10^6\,\mathrm{Pa{\cdot}s/m}$.
3. Intensité : $I = p_\mathrm{eff}^2/(\rho c)$.

## Onde sphérique

1. Amplitude en $1/r$, intensité en $1/r^2$ : −6 dB par doublement de distance.
2. Champ libre, source omnidirectionnelle : $I = W/(4\pi r^2)$.
3. Dans l'air : $L_p \approx L_W - 20\log_{10} r - 11$ (r en mètres).
4. Champ proche si $kr \ll 1$ : pression et vitesse ne sont plus en phase.

## Exemple : niveau à distance

1. Source omnidirectionnelle, $L_W = 100$ dB, champ libre.
2. À 10 m : $L_p \approx 100 - 20 - 11 = 69$ dB.
3. À 20 m : 63 dB. À 100 m : 49 dB (sans absorption de l'air ni effet de sol).

## Réflexion en incidence normale

$$R = \frac{Z_2 - Z_1}{Z_2 + Z_1}, \qquad \tau = \frac{4 Z_1 Z_2}{(Z_1 + Z_2)^2}$$

1. $R$ : rapport des pressions. $\tau$ : rapport des intensités transmise et incidente.
2. Paroi rigide ($Z_2 \to \infty$) : $R = +1$, pression doublée, vitesse nulle.
3. Surface libre ($Z_2 \to 0$) : $R = -1$, pression nulle.
4. Air-eau : $\tau \approx 1{,}1\cdot10^{-3}$, soit environ −30 dB dans les deux sens.

## Exemple : son dans l'air entendu sous l'eau

1. Une onde de 100 dB dans l'air arrive sur une piscine.
2. Seulement 0,11 % de l'intensité passe dans l'eau : environ −30 dB.
3. La pression transmise vaut presque le double de la pression incidente ($1 + R \approx 2$). Mais la vitesse est 1800 fois plus faible : l'intensité reste minuscule.
4. C'est pourquoi on entend mal la voix d'une personne hors de l'eau quand on est sous l'eau.

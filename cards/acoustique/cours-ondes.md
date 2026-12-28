---
schema_version: 0
id: cours-ondes
type: cours
titre: Équation des ondes et célérité
domaine: acoustique
sous_domaine: ondes
niveau: 1
statut: brouillon
symboles: {p: pression, c: son, t: temps, rho: milieu, k: onde, lambda: onde, gamma: gaz, R: gaz, T: temperature, M: molaire, E: young, f: frequence}
---

## Équation des ondes

1. Hypothèses : petites perturbations, fluide au repos, sans viscosité.
2. Euler linéarisé et continuité donnent :

$$\nabla^2 p - \frac{1}{c^2}\frac{\partial^2 p}{\partial t^2} = 0$$

## Célérité

$$c = \sqrt{\frac{1}{\rho\,\kappa_s}}$$

1. $\kappa_s$ : compressibilité adiabatique.
2. Gaz parfait : $c = \sqrt{\gamma R T/M}$, soit $343\,\mathrm{m/s}$ dans l'air à $20\,{}^\circ\mathrm{C}$.
3. Newton (isotherme) oublie $\sqrt\gamma$ : $-15\,\%$ dans l'air, $-0{,}35\,\%$ dans l'eau.
4. Eau de mer : environ $1500\,\mathrm{m/s}$.
5. Acier, milieu infini : environ $6000\,\mathrm{m/s}$ ; barre mince : $\sqrt{E/\rho} \approx 5200\,\mathrm{m/s}$.

## Exemple : erreur de Newton

1. Air à 20 °C, $R/M = 287\,\mathrm{J/(kg{\cdot}K)}$, $\gamma = 1{,}4$.
2. Adiabatique : $c = \sqrt{1{,}4 \times 287 \times 293} \approx 343$ m/s.
3. Isotherme (Newton) : $\sqrt{287 \times 293} \approx 290$ m/s. Les mesures de l'époque donnaient bien 15 % de plus.
4. Raison : à 1 kHz, la chaleur n'a pas le temps de diffuser sur une demi-longueur d'onde. La compression est adiabatique.

## Grandeurs de l'onde

$$k = \frac{\omega}{c} = \frac{2\pi}{\lambda}$$

1. À $1\,\mathrm{kHz}$ : $\lambda = 34\,\mathrm{cm}$ dans l'air, $1{,}5\,\mathrm{m}$ dans l'eau.

## Exemple : longueurs d'onde utiles

1. Air : 17 m à 20 Hz, 1,7 cm à 20 kHz. L'audible couvre trois décades de taille.
2. Une paroi de 1 m est « grande » à 1 kHz (3 longueurs d'onde) mais « petite » à 50 Hz (0,15 longueur d'onde).
3. Eau : un sonar à 10 kHz a $\lambda = 15$ cm. Une antenne de 1,5 m fait donc 10 longueurs d'onde.

## Absorption

1. Viscosité et conduction thermique : pertes en $f^2$.
2. Relaxation moléculaire ($\mathrm{O_2}$, $\mathrm{N_2}$ dans l'air ; acide borique et $\mathrm{MgSO_4}$ dans l'eau de mer) : pertes plus fortes à certaines fréquences.

## Exemple : portée et fréquence

1. Air (20 °C, humidité moyenne) : environ 5 dB/km à 1 kHz, plus de 100 dB/km à 10 kHz. Le tonnerre lointain n'a plus d'aigus.
2. Eau de mer : environ 0,06 dB/km à 1 kHz, 1 dB/km à 10 kHz, 30 dB/km à 100 kHz.
3. Conséquence : un sonar à longue portée travaille en basse fréquence. Un sonar d'imagerie à haute résolution a une portée courte.

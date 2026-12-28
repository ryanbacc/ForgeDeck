---
schema_version: 0
id: cours-dynamique
type: cours
titre: Principes de la dynamique
domaine: vibrations
sous_domaine: fondements
niveau: 1
statut: brouillon
symboles: {t: temps, L: lagrangien, x: deplacement, h: impulsionnelle, tau: instant, F: force, r: mode, T: cinetique, V: potentielle, M: matrice, C: amortissement, K: matrice, m: masse, k: point}
---

## Équations de Lagrange

1. On écrit l'énergie cinétique $T$ et l'énergie potentielle $V$ en coordonnées généralisées $q_i$.
2. Pour chaque $q_i$ :

$$\frac{\mathrm{d}}{\mathrm{d}t}\frac{\partial L}{\partial \dot q_i} - \frac{\partial L}{\partial q_i} = Q_i$$

3. $L = T - V$. $Q_i$ regroupe les forces non conservatives.
4. Les liaisons parfaites ne travaillent pas : elles disparaissent des équations.

## Réciprocité de Maxwell-Betti

1. Si $M$, $C$ et $K$ sont symétriques, la matrice des FRF est symétrique : $H_{ij} = H_{ji}$.
2. On peut donc permuter le point d'excitation et le point de mesure.
3. Effets gyroscopiques ou écoulement : matrices non symétriques, réciprocité perdue.

## Intégrale de Duhamel

1. Un système linéaire invariant est décrit par sa réponse impulsionnelle $h(t)$.
2. Réponse à une force quelconque, au repos au départ :

$$x(t) = \int_0^t h(t-\tau)\,F(\tau)\,\mathrm{d}\tau$$

3. Oscillateur non amorti : $h(t) = \sin(\omega_0 t)/(m\omega_0)$.

## FRF comme somme modale

1. Réceptance, modes normés par rapport à la masse :

$$H_{jk} = \sum_r \frac{\phi_{jr}\phi_{kr}}{\omega_r^2 - \omega^2 + 2j\zeta_r\omega_r\omega}$$

2. Le numérateur $\phi_{jr}\phi_{kr}$ est le résidu du mode $r$.
3. Point direct ($j = k$) : résidus tous positifs, une antirésonance entre deux résonances.
4. Transfert : résidus de signes variés, antirésonances pas garanties.

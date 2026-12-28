---
schema_version: 0
id: cours-transducteurs
type: cours
titre: Transducteurs
domaine: hydroacoustique
sous_domaine: transducteurs
niveau: 1
statut: brouillon
symboles: {f_0: propre, K: raideur, M: masse, f_s: serie, k: couplage, Delta f: mi-puissance, R: resistance, L: inductance, C: capacite}
---

## Piézoélectricité

1. $d_{33}$ (m/V ou C/N) : déformation par volt, ou charge par newton. Sert à l'émission.
2. $g_{33}$ (V·m/N) : tension par contrainte. Sert à la réception.
3. $k$ : coefficient de couplage. $k^2$ est la part d'énergie convertie d'une forme à l'autre.
4. Céramiques courantes : PZT-4 en émission, PZT-5 en réception.

## Tonpilz

1. Pile de céramiques serrée entre une masse de tête (pavillon) et une contre-masse lourde.
2. Résonance d'un système masse-ressort :

$$f_0 = \frac{1}{2\pi}\sqrt{\frac{K}{M}}$$

3. Bande passante à −3 dB : $\Delta f \approx f_0/Q_m$.

## Schéma de Van Dyke

1. Capacité bloquée $C_0$ en parallèle avec une branche motionnelle $R$, $L$, $C$.
2. Résonance $f_s$ (série) et antirésonance $f_p$ (parallèle).

$$k_\mathrm{eff}^2 = \frac{f_p^2 - f_s^2}{f_p^2}$$

## Sensibilités

1. Émission : niveau d'émission par volt, dB re 1 µPa·m/V.
2. Réception (hydrophone) : $M$ en dB re 1 V/µPa. Ordre courant : −190 à −210.
3. Un hydrophone travaille sous sa résonance, où sa sensibilité est plate.

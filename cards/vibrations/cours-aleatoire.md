---
schema_version: 0
id: cours-aleatoire
type: cours
titre: Vibrations aléatoires
domaine: vibrations
sous_domaine: aleatoire
niveau: 1
statut: brouillon
symboles: {f: frequence, H: frf, Q: surtension, S: dsp, Delta f: bande, sigma: ecart}
---

## Densité spectrale de puissance

1. DSP $S(f)$ : en $\mathrm{g^2/Hz}$ ou $\mathrm{(m/s^2)^2/Hz}$.
2. Valeur efficace : $x_\mathrm{eff}^2 = \int S(f)\,\mathrm{d}f$.
3. Bruit blanc à bande limitée : $x_\mathrm{eff} = \sqrt{S\,\Delta f}$.

## Réponse d'un système linéaire

$$S_y(f) = |H(f)|^2\, S_x(f)$$

1. La phase de $H$ n'intervient pas dans la DSP de sortie.
2. Formule de Miles (1 DDL, entrée blanche) :

$$y_\mathrm{eff} = \sqrt{\frac{\pi}{2} f_n\, Q\, S}$$

## Statistiques

1. Signal gaussien : 68 % dans $\pm1\sigma$, 99,7 % dans $\pm3\sigma$.
2. Facteur de crête : $3$ à $4{,}5$ selon la durée et la tolérance.
3. Stationnarité : statistiques invariantes dans le temps. Ergodicité : moyenne temporelle = moyenne d'ensemble.
4. Erreur aléatoire d'une DSP : $1/\sqrt{n_d}$, avec $n_d$ le nombre de moyennes.

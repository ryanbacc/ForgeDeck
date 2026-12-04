---
schema_version: 0
id: cours-decibels
type: cours
titre: Niveaux en décibels
domaine: acoustique
sous_domaine: decibels
niveau: 1
statut: brouillon
---

## Définitions

Le décibel compare des **puissances** (ou des grandeurs proportionnelles à une puissance).

1. Niveau de pression : $L_p = 20\log_{10}(p_\mathrm{eff}/p_\mathrm{ref})$.
2. Niveau d'intensité : $L_I = 10\log_{10}(I/I_\mathrm{ref})$, avec $I_\mathrm{ref} = 10^{-12}\,\mathrm{W/m^2}$.
3. Niveau de puissance : $L_W = 10\log_{10}(W/W_\mathrm{ref})$, avec $W_\mathrm{ref} = 10^{-12}\,\mathrm{W}$.

## Références

1. Air : $p_\mathrm{ref} = 20\,\mathrm{\mu Pa}$. 1 Pa efficace donne 94 dB.
2. Eau : $p_\mathrm{ref} = 1\,\mathrm{\mu Pa}$. 1 Pa efficace donne 120 dB.
3. Toujours écrire la référence : « 120 dB re 1 µPa ».
4. Dans l'air, $\rho c \approx 400$ : $L_I \approx L_p$ pour une onde plane.

## Additionner des niveaux

1. Sources **incohérentes** : on additionne les énergies. $L = 10\log_{10}\sum 10^{L_i/10}$.
2. Deux niveaux égaux : +3 dB. Écart de 10 dB : le plus faible ajoute 0,4 dB.
3. Sources **cohérentes en phase** : on additionne les pressions. Deux niveaux égaux : +6 dB.
4. Cohérentes en opposition de phase : annulation.

## Bandes de fréquence

1. Octave : $f_\mathrm{sup} = 2 f_\mathrm{inf}$, largeur $\approx 0{,}71\,f_c$.
2. Tiers d'octave : $f_\mathrm{sup} = 2^{1/3} f_\mathrm{inf}$, largeur $\approx 0{,}23\,f_c$.
3. Bruit blanc : niveau proportionnel à la largeur de bande. Une octave dépasse le tiers central d'environ 4,8 dB.
4. Niveau spectral (bande de 1 Hz) : $L_\mathrm{1\,Hz} = L_\mathrm{bande} - 10\log_{10}\Delta f$.

## Pondération A

Elle imite la sensibilité de l'oreille à niveau modéré. Elle atténue fortement les basses fréquences : environ −26 dB à 63 Hz, −9 dB à 250 Hz, 0 dB à 1 kHz.

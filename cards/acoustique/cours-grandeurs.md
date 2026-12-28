---
schema_version: 0
id: cours-grandeurs
type: cours
titre: Grandeurs acoustiques
domaine: acoustique
sous_domaine: grandeurs
niveau: 1
statut: brouillon
symboles: {p: pression, u: vitesse, rho: fluide, c: son, xi: deplacement, I: intensite, w: energie, t: temps}
---

## Pression

1. La pression acoustique $p$ est l'écart à la pression statique.
2. Valeur efficace : $p_\mathrm{eff} = \sqrt{\langle p^2 \rangle}$.
3. Pour un sinus : $p_\mathrm{eff} = \hat p/\sqrt{2}$. Le niveau en dB utilise toujours la valeur efficace.
4. Facteur de crête : $\hat p / p_\mathrm{eff}$. Il vaut $\sqrt{2}$ pour un sinus, 1 pour un carré.

## Vitesse et déplacement

1. Onde plane : $u = p/(\rho c)$.
2. En régime harmonique : $\xi = u/\omega$.
3. Dans l'air, $\rho c \approx 413\,\mathrm{Pa{\cdot}s/m}$ à $20\,{}^\circ\mathrm{C}$.

## Exemple : ordres de grandeur dans l'air

1. Son à 94 dB : $p_\mathrm{eff} = 1$ Pa, crête 1,41 Pa. C'est $10^{-5}$ fois la pression atmosphérique.
2. Vitesse particulaire : $u = 1/413 \approx 2{,}4$ mm/s.
3. Déplacement à 1 kHz : $\xi = u/\omega \approx 0{,}39$ µm.
4. Au seuil d'audition (20 µPa, 1 kHz) : $\xi \approx 8\cdot10^{-12}$ m, moins que la taille d'un atome.

## Énergie et intensité

1. Densité d'énergie cinétique : $\tfrac12 \rho u^2$.
2. Densité d'énergie potentielle : $p^2/(2\rho c^2)$.
3. Onde plane progressive : les deux sont égales à chaque instant.
4. Intensité : $I = \langle p u \rangle$. Onde plane : $I = p_\mathrm{eff}^2/(\rho c) = c\,\langle w \rangle$.
5. Puissance : flux de l'intensité à travers une surface fermée.

## Exemple : intensité d'une onde plane

1. $p_\mathrm{eff} = 1$ Pa dans l'air : $I = 1/413 \approx 2{,}4\cdot10^{-3}\,\mathrm{W/m^2}$.
2. Niveau d'intensité : $10\log_{10}(2{,}4\cdot10^{-3}/10^{-12}) \approx 93{,}8$ dB, très proche de $L_p = 94$ dB.
3. Dans l'eau, la même pression donne $I = 1/(1{,}5\cdot10^6) \approx 6{,}7\cdot10^{-7}\,\mathrm{W/m^2}$ : 3600 fois moins d'intensité.

## Notation complexe

1. Convention $p(t) = \mathrm{Re}(\hat p\, e^{j\omega t})$, $\hat p$ amplitude crête complexe.
2. Moyenne d'un produit : $\langle p u \rangle = \tfrac12 \mathrm{Re}(\hat p\, \hat u^*)$.
3. Avec des amplitudes efficaces, le facteur $\tfrac12$ disparaît.
4. $\tfrac12 |\hat p\,\hat u|$ est l'intensité **apparente**. Elle ignore le déphasage.

## Exemple : intensité active et apparente

1. Amplitudes crête : $|\hat p| = 2$ Pa, $|\hat u| = 2/413$ m/s, $u$ en retard de 60° sur $p$.
2. Intensité active : $\tfrac12 \times 2 \times (2/413) \times \cos 60^\circ \approx 2{,}4\cdot10^{-3}\,\mathrm{W/m^2}$.
3. Intensité apparente : $4{,}8\cdot10^{-3}\,\mathrm{W/m^2}$, deux fois plus.
4. L'écart vient de l'énergie réactive, qui oscille sans se propager (champ proche, onde stationnaire).

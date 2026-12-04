---
schema_version: 0
id: cours-grandeurs
type: cours
titre: Grandeurs acoustiques
domaine: acoustique
sous_domaine: grandeurs
niveau: 1
statut: brouillon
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

## Énergie et intensité

1. Densité d'énergie cinétique : $\tfrac12 \rho u^2$.
2. Densité d'énergie potentielle : $p^2/(2\rho c^2)$.
3. Onde plane progressive : les deux sont égales à chaque instant.
4. Intensité : $I = \langle p u \rangle$. Onde plane : $I = p_\mathrm{eff}^2/(\rho c) = c\,\langle w \rangle$.
5. Puissance : flux de l'intensité à travers une surface fermée.

## Notation complexe

1. Convention $p(t) = \mathrm{Re}(\hat p\, e^{j\omega t})$, $\hat p$ amplitude crête complexe.
2. Moyenne d'un produit : $\langle p u \rangle = \tfrac12 \mathrm{Re}(\hat p\, \hat u^*)$.
3. Avec des amplitudes efficaces, le facteur $\tfrac12$ disparaît.
4. $\tfrac12 |\hat p\,\hat u|$ est l'intensité **apparente**. Elle ignore le déphasage.

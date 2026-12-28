---
schema_version: 0
id: cours-similitude
type: cours
titre: Essais et similitude
domaine: helices
sous_domaine: similitude
niveau: 1
statut: brouillon
symboles: {J: avance, 'n': rotation, D: diametre, V: avance, L: longueur, c: corde, nu: cinematique, sigma: cavitation, p: statique, rho: fluide, lambda: echelle, k: forme}
---

## Nombres sans dimension

$$J = \frac{V_a}{nD}, \quad Fr = \frac{V}{\sqrt{gL}}$$

$$Re = \frac{V c}{\nu}, \quad \sigma = \frac{p - p_v}{\tfrac12\rho V^2}$$

## Ce qu'on respecte

1. À l'échelle $\lambda$, même $Fr$ impose $V_m = V_s/\sqrt\lambda$.
2. Alors $Re_s/Re_m = \lambda^{3/2}$ : le Reynolds ne peut pas suivre.
3. Même $J$ fixe le régime de rotation : $n_m = n_s\sqrt\lambda$.
4. Même $\sigma$ demande de baisser la pression : c'est le rôle du tunnel de cavitation.

## Installations

1. Bassin des carènes : résistance, autopropulsion, eau libre. Pression atmosphérique.
2. Tunnel de cavitation : pression réglable, observation de la cavitation, bruit.
3. Essais en mer : validation finale, vitesse, bruit rayonné.

## Extrapolation (ITTC)

Ligne de frottement ITTC 1957 :

$$C_F = \frac{0{,}075}{(\log_{10} Re - 2)^2}$$

1. Méthode à facteur de forme : $C_{T,s} = C_{T,m} - (1 + k)(C_{F,m} - C_{F,s}) + \ldots$
2. On ajoute la correction de rugosité et la résistance de l'air.
3. Pour l'hélice, l'ITTC corrige aussi $K_T$ et $K_Q$ pour l'effet d'échelle sur le frottement des pales.

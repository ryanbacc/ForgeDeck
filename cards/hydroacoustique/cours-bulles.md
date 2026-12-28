---
schema_version: 0
id: cours-bulles
type: cours
titre: Acoustique des bulles
domaine: hydroacoustique
sous_domaine: bulles
niveau: 1
statut: brouillon
symboles: {a: rayon, gamma: gaz, p_0: statique, rho: fluide, c: son, phi_i: fraction, f: frequence}
---

## Fréquence de Minnaert

1. Une bulle de gaz dans l'eau est un oscillateur : le gaz fait ressort, l'eau autour fait masse.
2. Pour une bulle de rayon $a$ sous la pression $p_0$ :

$$f_M = \frac{1}{2\pi a}\sqrt{\frac{3\gamma p_0}{\rho}}$$

3. Près de la surface, $f_M\,a \approx 3{,}3\,\mathrm{Hz{\cdot}m}$. Une bulle de 1 mm résonne vers 3,3 kHz.

## Équation de Wood

1. Pour $f \ll f_M$, le mélange se comporte comme un fluide homogène.
2. Les compressibilités s'ajoutent en proportion des volumes :

$$\frac{1}{\rho c^2} = \sum_i \frac{\phi_i}{\rho_i c_i^2}$$

3. La masse volumique suit la moyenne volumique : $\rho = \sum_i \phi_i \rho_i$.
4. Une fraction d'air de $10^{-3}$ fait chuter la célérité vers 360 m/s.

## Domaines de fréquence

1. Sous $f_M$ : célérité faible, peu d'atténuation.
2. Près de $f_M$ : forte atténuation et forte diffusion.
3. Au-dessus de $f_M$ : les bulles réagissent en masse ; la célérité revient près de celle de l'eau.

## Sillages et rideaux

1. Le sillage d'un navire contient des bulles longtemps après son passage.
2. Un rideau de bulles atténue le bruit d'une source ou masque un écho.

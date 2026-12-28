---
schema_version: 0
id: cours-rotors
type: cours
titre: Dynamique des machines tournantes
domaine: vibrations
sous_domaine: rotors
niveau: 1
statut: brouillon
symboles: {k: raideur, m: masse, F: force, e: excentricite, Omega: rotation, Z: dents, f_r: rotation}
---

## Balourd

1. Force tournante : $F = m\,e\,\Omega^2$. Elle croît comme le carré de la vitesse.
2. Balourd statique : centre de gravité hors de l'axe. Un seul plan de correction suffit.
3. Balourd dynamique (couple) : axe principal d'inertie incliné. Il faut deux plans de correction.
4. Qualité d'équilibrage : classes G de l'ISO 21940 (G 2,5 pour les turbines, G 6,3 pour les machines courantes).

## Rotor de Jeffcott

$$\Omega_c = \sqrt{k/m}$$

1. Disque de masse $m$ sur un arbre souple de raideur $k$, sans masse.
2. Sous $\Omega_c$ : le centre de gravité est à l'extérieur. Phase 0°.
3. À $\Omega_c$ : amplitude maximale, phase 90°.
4. Au-dessus : autocentrage. Le centre de gravité passe à l'intérieur, l'amplitude tend vers $e$. Phase 180°.

## Effets gyroscopiques

1. Un disque qui bascule en tournant crée un moment gyroscopique.
2. Chaque mode de flexion se sépare en deux : précession directe (fréquence qui monte avec $\Omega$) et rétrograde (qui baisse).
3. Diagramme de Campbell : fréquences propres en fonction de $\Omega$. Les croisements avec la droite 1× donnent les vitesses critiques.

## Raies caractéristiques

1. 1× : balourd, faux-rond. 2× : désalignement, fissure.
2. Engrènement : $f_e = Z\,f_r$, avec $Z$ le nombre de dents. Bandes latérales à $\pm f_r$.
3. Roulements : fréquences de défaut de bague extérieure, intérieure, de billes. Non entières par rapport à $f_r$.

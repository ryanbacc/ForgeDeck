---
schema_version: 0
id: cours-ef-elements
type: cours
titre: Choisir un élément fini
domaine: mecanique
sous_domaine: elements-finis
niveau: 2
statut: brouillon
symboles: {w: fleche, theta: rotation, nu: poisson}
---

## Familles

1. Barre : effort axial seul. 1 ddl par nœud et par direction.
2. Poutre : flexion, torsion, traction. 6 ddl par nœud en 3D.
3. Plaque et coque : structures minces. 5 ou 6 ddl par nœud.
4. Volumique : tétraèdres et hexaèdres. 3 ddl par nœud (translations seules).
5. Règle : prendre l'élément le plus simple qui représente la physique. Une tôle de 5 mm en volumique demande des millions d'éléments. En coque, quelques milliers.

## Poutres

1. Euler-Bernoulli : les sections restent perpendiculaires à la fibre neutre. Pas de déformation de cisaillement.
2. Fonctions de forme cubiques (Hermite) : 2 ddl par nœud dans le plan, flèche $w$ et rotation $\theta$.
3. Un élément cubique donne la flèche exacte sous charges nodales.
4. Timoshenko : ajoute le cisaillement et l'inertie de rotation. Utile si la poutre est courte ou si on regarde des modes élevés.
5. Repère : l'écart devient sensible quand la longueur d'onde (ou la portée) descend sous environ 10 fois la hauteur.

## Exemple : poutre courte

1. Poutre en console, rectangle plein, portée 5 fois la hauteur.
2. Le cisaillement ajoute environ 3 % à la flèche d'Euler-Bernoulli (acier, $\nu = 0{,}3$).
3. Portée 2 fois la hauteur : environ 20 %. Euler-Bernoulli surestime alors nettement la raideur et les fréquences.

## Plaques et coques

1. Kirchhoff : plaque mince, pas de cisaillement transverse. Équivalent plaque d'Euler-Bernoulli.
2. Mindlin-Reissner : cisaillement transverse inclus. Équivalent plaque de Timoshenko. Base de la plupart des coques des logiciels.
3. Coques Mindlin linéaires : verrouillage en cisaillement quand la plaque est mince. Les logiciels le traitent (intégration réduite sélective, formulations MITC).
4. Coque : on maille la surface moyenne. L'épaisseur est une propriété. Les décalages (offsets) placent la peau par rapport au raidisseur.

## Volumiques

1. Tétraèdre linéaire (TET4) : déformation constante, trop raide en flexion. À éviter, sauf avec un maillage très fin.
2. Tétraèdre quadratique (TET10) : bon choix pour les pièces de forme complexe. Le mailleur automatique le produit facilement.
3. Hexaèdre linéaire (HEX8) : correct avec intégration adaptée. Demande un maillage structuré.
4. Hexaèdre quadratique (HEX20) : le plus précis, mais coûteux à mailler.

## Exemple : poutre en volumique

1. Une console mince maillée avec 1 seul TET4 dans l'épaisseur.
2. La flèche obtenue peut être plusieurs fois trop faible : les éléments ne savent pas fléchir.
3. Le même maillage en TET10 donne quelques pour cent d'erreur.
4. Règle : au moins 2 éléments quadratiques, ou 4 à 6 linéaires, dans l'épaisseur d'une zone en flexion.

## Verrouillage

1. Cisaillement : éléments linéaires minces en flexion. Ils créent du cisaillement parasite et deviennent trop raides.
2. Volumique : matériau presque incompressible ($\nu$ proche de 0,5, caoutchouc, plasticité). Le champ de pression devient faux.
3. Remèdes : éléments quadratiques, intégration réduite sélective, formulations mixtes (déplacement-pression), modes incompatibles.
4. Symptôme typique : la flèche ne converge pas quand on raffine, ou converge très lentement par en dessous.

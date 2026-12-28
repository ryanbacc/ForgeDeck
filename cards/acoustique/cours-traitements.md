---
schema_version: 0
id: cours-traitements
type: cours
titre: Matériaux et traitements acoustiques
domaine: acoustique
sous_domaine: materiaux
niveau: 1
statut: brouillon
symboles: {f_0: propre, rho: fluide, c: son, m: surfacique, d: lame, sigma: passage, lambda: onde, e: epaisseur}
---

## Matériaux poreux

1. Laines minérales, mousses à cellules ouvertes. L'énergie se dissipe par frottement visqueux dans les pores.
2. Résistivité au passage de l'air $\sigma$ (en $\mathrm{N{\cdot}s/m^4}$) : de $5000$ à $50\,000$ pour les laines usuelles.
3. Trop faible : peu de frottement. Trop forte : l'onde se réfléchit en surface.
4. Règle du quart d'onde : sur paroi rigide, la vitesse particulaire est maximale à $\lambda/4$ de la paroi. Un poreux d'épaisseur $e$ absorbe bien au-dessus de $c/(4e)$.

## Exemple : épaisseur d'une laine

1. Laine de 5 cm collée au mur : efficace au-dessus de $343/(4 \times 0{,}05) \approx 1700$ Hz.
2. Laine de 10 cm : au-dessus d'environ 860 Hz.
3. Astuce : 5 cm de laine décollés du mur par 5 cm d'air se comportent presque comme 10 cm, pour moitié moins de matériau.

## Absorbants résonants

1. Membrane ou panneau devant une lame d'air : système masse-ressort.

$$f_0 = \frac{1}{2\pi}\sqrt{\frac{\rho c^2}{m\,d}}$$

2. Panneau perforé : réseau de résonateurs de Helmholtz. Plus de trous ou une lame d'air plus mince : fréquence plus haute.
3. Ils absorbent dans une bande étroite, en basse fréquence. Un poreux dans la lame d'air élargit la bande.

## Exemple : panneau en contreplaqué

1. Panneau de $5\,\mathrm{kg/m^2}$ devant une lame d'air de 5 cm.
2. $f_0 \approx \frac{1}{2\pi}\sqrt{1{,}21 \times 343^2/(5 \times 0{,}05)} \approx 120$ Hz.
3. Formule pratique équivalente : $f_0 \approx 60/\sqrt{m\,d}$ (m en kg/m², d en m).
4. Usage : piège à basses dans un studio, là où une laine devrait faire 70 cm d'épaisseur.

## Mesure de l'absorption

1. Tube d'impédance (ISO 10534-2) : incidence normale, petit échantillon, $\alpha_0$ par la méthode des deux microphones.
2. Salle réverbérante (ISO 354) : champ diffus, $10\,\mathrm{m^2}$ d'échantillon, $\alpha_s$ par Sabine.
3. $\alpha_s$ peut dépasser 1 : effets de bord et de diffraction de l'échantillon.

## Exemple : deux valeurs pour le même matériau

1. Une mousse de 5 cm donne $\alpha_0 = 0{,}7$ à 1 kHz au tube.
2. En salle réverbérante, elle donne $\alpha_s = 0{,}9$ : le champ diffus contient des incidences rasantes, et les bords absorbent en plus.
3. Pour un calcul de salle, utiliser $\alpha_s$. Pour comparer des matériaux ou caler un modèle, utiliser $\alpha_0$.

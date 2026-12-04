---
schema_version: 0
id: cours-salles
type: cours
titre: Acoustique des salles
domaine: acoustique
sous_domaine: salles
niveau: 1
statut: brouillon
---

## Absorption

1. Coefficient d'absorption $\alpha$ : part de l'énergie incidente qui n'est pas réfléchie.
2. Aire d'absorption équivalente : $A = \sum S_i \alpha_i$, en m².
3. Coefficient moyen : $\bar\alpha = A/S$, avec $S$ la surface totale des parois.

## Formule de Sabine

$$T = \frac{0{,}161\, V}{A}$$

1. $T$ : durée pour que le niveau baisse de 60 dB.
2. Valable en champ diffus et pour $\bar\alpha$ faible (moins de 0,3 environ).
3. Pour une salle très absorbante, utiliser Eyring.

## Champ direct et champ diffus

1. Champ direct : décroît de 6 dB par doublement de distance.
2. Champ diffus : niveau à peu près uniforme dans la salle.
3. Distance critique : les deux champs ont la même énergie.

$$r_c = \sqrt{\frac{Q A}{16\pi}}$$

4. Au-delà de $r_c$, ajouter de l'absorption baisse le niveau de $10\log_{10}(A_2/A_1)$.

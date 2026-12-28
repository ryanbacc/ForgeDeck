---
schema_version: 0
id: cours-salles
type: cours
titre: Acoustique des salles
domaine: acoustique
sous_domaine: salles
niveau: 1
statut: brouillon
symboles: {T: reverberation, V: volume, A: absorption, Q: directivite, alpha: absorption, S_i: aire, S: aire, A_2: apres, A_1: avant}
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

## Exemple : salle de classe

1. Salle de 10 × 7 × 3 m : $V = 210\,\mathrm{m^3}$, parois $S = 242\,\mathrm{m^2}$.
2. Parois nues, $\bar\alpha = 0{,}05$ : $A \approx 12\,\mathrm{m^2}$, $T \approx 2{,}8$ s. La parole est peu intelligible.
3. On pose un plafond absorbant ($70\,\mathrm{m^2}$, $\alpha = 0{,}8$) : $A \approx 65\,\mathrm{m^2}$, $T \approx 0{,}52$ s.
4. Ici $\bar\alpha$ passe à 0,27 : Sabine est encore acceptable.

## Champ direct et champ diffus

1. Champ direct : décroît de 6 dB par doublement de distance.
2. Champ diffus : niveau à peu près uniforme dans la salle.
3. Distance critique : les deux champs ont la même énergie.

$$r_c = \sqrt{\frac{Q A}{16\pi}}$$

4. Au-delà de $r_c$, ajouter de l'absorption baisse le niveau de $10\log_{10}(A_2/A_1)$.

## Exemple : gain du traitement

1. Même salle, enseignant ($Q = 2$).
2. Avant traitement : $r_c \approx 0{,}7$ m. Presque tous les élèves sont dans le champ diffus.
3. Après : $r_c \approx 1{,}6$ m. Le champ diffus baisse de $10\log_{10}(65/12) \approx 7$ dB.
4. Près de l'enseignant, le niveau baisse peu : le champ direct ne change pas.

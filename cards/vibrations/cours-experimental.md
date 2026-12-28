---
schema_version: 0
id: cours-experimental
type: cours
titre: Mesure et identification
domaine: vibrations
sous_domaine: experimental
niveau: 1
statut: brouillon
symboles: {gamma: coherence, tau: retard, "f'": masse-ajoutee, f: frequence, m_a: capteur, m: masse}
---

## Estimateurs de FRF

1. $H_1 = S_{xy}/S_{xx}$ : non biaisé si le bruit est sur la sortie.
2. $H_2 = S_{yy}/S_{yx}$ : non biaisé si le bruit est sur l'entrée.
3. Cohérence : $\gamma^2 = H_1/H_2$, entre 0 et 1.
4. Bruit sur la sortie seule : $\mathrm{RSB} = \gamma^2/(1 - \gamma^2)$.

## Excitation

1. Marteau : bande utile d'environ $1/\tau$, $\tau$ durée du choc. Pointe dure, choc court, bande large.
2. Fenêtre force (sur l'impact) et fenêtre exponentielle (sur la réponse).
3. La fenêtre exponentielle ajoute un amortissement apparent : il faut le retrancher.
4. Pot vibrant : bruit aléatoire avec Hann, ou sinus balayé.

## Analyse modale

1. On identifie fréquences, amortissements et déformées à partir des FRF.
2. MAC : $\dfrac{|\varphi_a^H \varphi_b|^2}{(\varphi_a^H\varphi_a)(\varphi_b^H\varphi_b)}$. Proche de 1 : formes semblables.
3. Le MAC ne voit pas l'échelle. Il est peu sensible aux différences locales.

## Capteurs

1. La masse de l'accéléromètre abaisse les fréquences : $f' = f/\sqrt{1 + m_a/m}$.
2. Vérifie la sensibilité transverse, la fixation et la plage de fréquence utile.

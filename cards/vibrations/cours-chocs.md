---
schema_version: 0
id: cours-chocs
type: cours
titre: Chocs et transitoires
domaine: vibrations
sous_domaine: chocs
niveau: 2
statut: brouillon
symboles: {h: impulsionnelle, t: temps, m: masse, zeta: amortissement, I: impulsion, F: force, F_0: amplitude, x: deplacement, k: raideur, Q: surtension, T: choc}
---

## Réponse impulsionnelle

$$h(t) = \frac{1}{m\,\omega_d}\,e^{-\zeta\omega_0 t}\sin\omega_d t$$

1. Une impulsion $I = \int F\,dt$ brève devant la période propre donne une vitesse initiale $v_0 = I/m$.
2. Sans amortissement : $x_\mathrm{max} = I/(m\,\omega_0)$.
3. Réponse indicielle (échelon $F_0$) : $x$ oscille entre 0 et $2F_0/k$. Facteur dynamique 2.

## Spectre de réponse au choc (SRS)

1. On applique le choc à une série d'oscillateurs de fréquences $f_n$ et d'amortissement fixé (souvent $Q = 10$).
2. Le SRS trace la réponse maximale de chacun en fonction de $f_n$.
3. Hautes fréquences : l'oscillateur suit l'entrée. Le SRS en accélération tend vers l'accélération crête du choc.
4. Basses fréquences : l'oscillateur ne voit qu'une impulsion. Le SRS croît avec $f_n$ (pente liée à la variation de vitesse).
5. Le SRS ne se réduit pas à un spectre de Fourier : il perd la phase et ne permet pas de reconstruire le signal.

## Durée et contenu fréquentiel

1. Une impulsion de durée $T$ a un spectre à peu près plat jusqu'à environ $1/T$.
2. Demi-sinus : premier zéro du spectre à $1{,}5/T$.
3. Un choc bref devant la période propre agit par son impulsion ; un choc long agit comme une charge quasi statique.

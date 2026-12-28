---
schema_version: 0
id: prog-sig-001
type: qcm
domaine: programmation
sous_domaine: traitement-signal
notions: [2]
niveau: 1
statut: brouillon
symboles: {Delta f: pas, f_s: echantillonnage}
cours: cours-traitement-signal
tags: [Welch, résolution, variance]
graphe: {y: 100*sqrt(M/N), x: [M, 256, 16384, taille de bloc (points), log], p: [N, 20000, 1000000, 100000, signal (points), log], axe: erreur du spectre (%), en: 1024}
choix:
  - texte: Meilleure résolution, mais estimation plus bruitée
    correct: true
  - texte: Meilleure résolution et estimation moins bruitée
    pourquoi: "À durée fixe, des segments plus longs donnent moins de moyennes."
  - texte: Résolution inchangée, estimation moins bruitée
    pourquoi: "La résolution vaut fs/nperseg : elle change."
  - texte: Moins bonne résolution, estimation plus lisse
    pourquoi: "C'est l'effet inverse : réduire nperseg."
---

## Enonce

On estime une densité spectrale de puissance avec `scipy.signal.welch`, sur un enregistrement de durée fixe. On passe `nperseg` de 1024 à 8192 points. Le recouvrement reste à 50 %.

## Question

Quel est l'effet sur la DSP ?

## Formule

$$\Delta f = \frac{f_s}{\mathtt{nperseg}}$$

$$\varepsilon_r \approx \frac{1}{\sqrt{n_\mathrm{moy}}}$$

## Explication

La résolution est divisée par 8 : meilleure. Mais le nombre de segments est divisé par environ 8. L'erreur aléatoire relative croît d'environ $\sqrt8 \approx 2{,}8$.

C'est le compromis biais-variance de Welch : durée fixe, on ne gagne pas sur les deux tableaux.

## En pratique

Pour une raie étroite, prends des segments longs. Pour un bruit large bande, prends des segments courts et beaucoup de moyennes.

## Reference

Bendat, Piersol, *Random Data*, 4e éd.

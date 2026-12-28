---
schema_version: 0
id: aco-sal-001
type: qcm
domaine: acoustique
sous_domaine: salles
notions: [1, 2]
niveau: 1
statut: brouillon
symboles: {A: absorption, S: aire, T: reverberation, V: volume}
cours: cours-salles
tags: [compréhension, Sabine, temps de réverbération, tendance]
graphe: {y: 0.161*V/A, x: [A, 5, 200, aire d'absorption (m²)], p: [V, 50, 1000, 200, volume (m³)], axe: [réverbération (s), 0, 8], en: 20}
choix:
  - texte: 'Il ne change pas, seul le niveau baisse'
    pourquoi: 'Le niveau diffus baisse de 3 dB, mais le son s''éteint aussi plus vite.'
  - texte: 'Il est divisé par 4'
    pourquoi: 'Le temps suit l''inverse de l''aire d''absorption, pas de son carré.'
  - texte: 'Il est divisé par 2'
    correct: true
  - texte: 'Il baisse de 3 dB'
    pourquoi: '3 dB, c''est la baisse du niveau diffus. Une durée ne se compte pas en décibels.'
---

## Enonce

Une salle résonne trop. Tu **doubles** son aire d'absorption, sans changer son volume.

## Question

Que fait le temps de réverbération ?

## Formule

$$A = \bar\alpha\, S$$

$$T = \frac{0{,}161\, V}{A}$$

## Explication

**Le mot.** Le temps de réverbération est la durée que met le son à baisser de 60 dB. L'aire d'absorption est la surface de fenêtre ouverte équivalente.

**L'image.** Une baignoire qui se vide. Le volume de la salle est l'eau. L'absorption est la taille de la bonde.

**Ce qui joue.** Volume ×2 : durée ×2. Absorption ×2 : durée ÷2, et niveau diffus −3 dB. La position de la source ne joue pas.

**La limite.** Sabine suppose une absorption faible et bien répartie.

**La même idée ailleurs.** C'est un réservoir qui se vide, comme un condensateur dans une résistance. La SEA fait le même bilan pour des vibrations.

## Calcul

**Données.** Une salle mesure $10 \times 8 \times 3\,\mathrm{m}$. Le coefficient d'absorption moyen des parois vaut $\bar\alpha = 0{,}15$.

$V = 240\,\mathrm{m^3}$. $S = 2(80 + 30 + 24) = 268\,\mathrm{m^2}$. $A = 0{,}15 \times 268 = 40{,}2\,\mathrm{m^2}$.

$T = 0{,}161 \times 240/40{,}2 = 0{,}96\,\mathrm{s}$.

$\bar\alpha = 0{,}15$ est faible : Sabine reste valable.

## En pratique

Pour une salle de réunion, on vise environ 0,6 s. Il faudrait ici presque doubler l'aire d'absorption.

## Reference

Kuttruff, *Room Acoustics*, 6e éd.

## Verification

```python
S = 2*(80 + 30 + 24)
reponse = 0.161*240/(0.15*S)
assert abs(reponse - 0.961) <= 0.02*abs(reponse)
correct = 2
```

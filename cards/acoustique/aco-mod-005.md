---
schema_version: 0
id: aco-mod-005
type: ordre-grandeur
domaine: acoustique
sous_domaine: modes
notions: [4]
niveau: 2
statut: brouillon
masque: true
cours: cours-modes
tags: [fréquence de Schroeder, champ diffus]
reponse: 141
unite: '\mathrm{Hz}'
facteur: 2
---

## Enonce

Une salle de réunion a un volume de $200\,\mathrm{m^3}$. Son temps de réverbération vaut $1\,\mathrm{s}$.

## Question

Quel est l'ordre de grandeur de sa fréquence de Schroeder ?

## Formule

$$f_S \approx 2000\sqrt{\frac{T}{V}}$$

## Explication

$f_S \approx 2000 \times \sqrt{1/200} \approx 141\,\mathrm{Hz}$.

Sous cette fréquence, les modes sont séparés : on doit raisonner mode par mode. Au-dessus, ils se recouvrent et le modèle de champ diffus devient valable.

## En pratique

Les formules de Sabine et la mesure en salle réverbérante ne valent qu'au-dessus de $f_S$. Pour une chambre réverbérante, on vise $f_S$ sous la plus basse bande de mesure.

## Reference

Kuttruff, *Room Acoustics*, 6e éd.

## Verification

```python
reponse = 2000 * (1/200)**0.5
```

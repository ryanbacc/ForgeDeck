---
schema_version: 0
id: prog-sig-002
type: numerique
domaine: programmation
sous_domaine: traitement-signal
notions: [2]
niveau: 2
statut: brouillon
masque: true
cours: cours-traitement-signal
tags: [Welch, recouvrement, nombre de moyennes]
reponse: 29
unite: ''
tolerance: 1%
---

## Enonce

Un signal de $60\,\mathrm{s}$ est échantillonné à $f_s = 1024\,\mathrm{Hz}$. On applique Welch avec `nperseg = 4096` et 50 % de recouvrement.

## Question

Combien de segments sont moyennés ?

## Formule

$$n = \left\lfloor \frac{N - L}{D} \right\rfloor + 1$$

## Explication

$N = 60 \times 1024 = 61\,440$. $L = 4096$. Pas $D = 2048$.

$n = \lfloor 57\,344/2048 \rfloor + 1 = 28 + 1 = 29$.

Sans recouvrement, on n'aurait que 15 segments.

## En pratique

Avec une fenêtre de Hann, 50 % de recouvrement récupère l'essentiel de l'information perdue sur les bords des segments.

## Reference

Bendat, Piersol, *Random Data*, 4e éd.

## Verification

```python
reponse = (60*1024 - 4096)//2048 + 1
```

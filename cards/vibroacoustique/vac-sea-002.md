---
schema_version: 0
id: vac-sea-002
type: qcm
domaine: vibroacoustique
sous_domaine: sea
notions: [2]
niveau: 1
statut: brouillon
cours: cours-sea
tags: [compréhension, SEA, facteur de couplage, réciprocité]
schema: [chaine, pièce, couplage, panneau]
choix:
  - texte: 'Du panneau vers la pièce'
    pourquoi: 'C''est l''inverse. L''énergie du panneau est répartie sur beaucoup de modes, peu trouvent la sortie.'
  - texte: 'Il est le même dans les deux sens'
    pourquoi: 'C''est le produit densité modale × facteur de couplage qui est le même.'
  - texte: 'De la pièce vers le panneau'
    correct: true
  - texte: 'Cela dépend de celui qu''on excite'
    pourquoi: 'Le facteur de couplage est une propriété du système, pas de l''excitation.'
---

## Enonce

En SEA, une petite pièce rigide a peu de modes. Elle est couplée à un grand panneau qui en a beaucoup.

## Question

Dans quel sens le facteur de couplage est-il le plus grand ?

## Formule

$$n_1\,\eta_{12} = n_2\,\eta_{21}$$

## Explication

**Le mot.** La SEA, ou analyse statistique de l'énergie, suit l'énergie entre sous-systèmes. Le facteur de couplage est la part d'énergie cédée à chaque radian.

**L'image.** Un placard qui ouvre sur un grand hall. Dans le placard, tu trouves la porte tout de suite. Dans le hall, tu la croises rarement.

**Ce qui joue.** Densité modale du panneau ×2 : son facteur de couplage vers la pièce ÷2. L'énergie va du sous-système aux modes les plus chargés vers l'autre, comme la chaleur du chaud vers le froid.

**La même idée ailleurs.** C'est l'équilibre thermique : l'énergie par mode joue la température, et le nombre de modes la capacité thermique.

## Calcul

**Données.** Deux sous-systèmes sont couplés. Le sous-système 1 a une densité modale $n_1 = 0{,}5\,\mathrm{modes/Hz}$, le 2 a $n_2 = 2\,\mathrm{modes/Hz}$. Le facteur de couplage de 1 vers 2 vaut $\eta_{12} = 0{,}01$.

$\eta_{21} = n_1\,\eta_{12}/n_2 = 0{,}5 \times 0{,}01/2 = 0{,}0025$.

Le sous-système qui a le plus de modes a le plus petit facteur de couplage vers l'autre. La puissance échangée, elle, ne dépend que de l'écart d'énergie modale.

## En pratique

On ne calcule qu'un des deux facteurs. La réciprocité donne l'autre et assure la cohérence du modèle.

## Reference

Lyon, DeJong, *Theory and Application of Statistical Energy Analysis*, 2e éd.

## Verification

```python
reponse = 0.5*0.01/2
assert abs(reponse - 0.0025) <= 0.02*abs(reponse)
correct = 2
```

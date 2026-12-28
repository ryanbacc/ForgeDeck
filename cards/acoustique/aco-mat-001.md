---
schema_version: 0
id: aco-mat-001
type: qcm
domaine: acoustique
sous_domaine: materiaux
notions: [1]
niveau: 1
statut: brouillon
symboles: {e: epaisseur, lambda: onde, c: son, f: frequence}
cours: cours-traitements
tags: [compréhension, matériau poreux, quart d'onde, vitesse particulaire]
graphe: {y: abs(sin(2*pi*f*e/34300)), x: [f, 50, 3000, fréquence (Hz)], p: [e, 2, 30, 5, épaisseur (cm)], axe: [vitesse d'air (relatif), 0, 1], en: 100}
schema: [absorbant, mousse, 5 cm]
choix:
  - texte: 'Les graves portent trop d''énergie pour elle'
    pourquoi: 'L''absorption est une fraction de l''énergie reçue. Elle ne dépend pas du niveau, aux niveaux courants.'
  - texte: 'Ses pores sont trop petits pour les graves'
    pourquoi: 'La pression grave entre très bien dans les pores. C''est le mouvement de l''air qui manque.'
  - texte: 'L''air ne bouge presque pas contre le mur'
    correct: true
  - texte: 'Les graves traversent le mur'
    pourquoi: 'Le mur est rigide : il renvoie l''onde. Elle traverse donc la mousse deux fois, sans perte notable.'
---

## Enonce

Une mousse de 5 cm est collée sur un mur rigide. Elle absorbe bien les aigus, mais presque rien à 100 Hz.

## Question

Pourquoi laisse-t-elle passer les graves ?

## Formule

$$e \gtrsim \frac{\lambda}{4}$$

## Explication

**Le mot.** Un matériau poreux dissipe le son par frottement de l'air dans ses pores.

**L'image.** Un frein ne chauffe que si la roue tourne. La mousse freine l'air : sans mouvement d'air, elle ne dissipe rien.

**Ce qui joue.** La vitesse de l'air est nulle au mur et maximale à $\lambda/4$. Épaisseur ×2 : la mousse agit une octave plus bas. À 100 Hz, il faudrait 86 cm.

**La même idée ailleurs.** Un amortisseur se place aussi là où la structure bouge le plus, jamais sur un nœud de vibration.

## Calcul

**Données.** Un panneau de laine minérale de $5\,\mathrm{cm}$ est collé contre un mur rigide. Air : $c = 343\,\mathrm{m/s}$.

Contre un mur rigide, la vitesse particulaire est nulle. Elle est maximale à $\lambda/4$ du mur.

Le poreux dissipe par frottement : il n'agit que là où l'air bouge. Il faut $e \ge \lambda/4$.

$f = 343/(4 \times 0{,}05) = 1715\,\mathrm{Hz}$.

## En pratique

Décoller le même panneau de quelques centimètres du mur place la laine là où la vitesse est plus forte. On gagne en basse fréquence sans ajouter de matière.

## Reference

Cox, D'Antonio, *Acoustic Absorbers and Diffusers*, 3e éd.

## Verification

```python
ecm = 5
e = ecm/100
reponse = 343/(4*e)
affiche = {"e": e, "f": round(reponse)}
assert abs(reponse - 1715.0) <= 0.02*abs(reponse)
assert abs(343/100/4 - 0.86) < 0.01
correct = 2
```

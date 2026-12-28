---
schema_version: 0
id: aco-sal-003
type: qcm
domaine: acoustique
sous_domaine: salles
notions: [3]
niveau: 1
statut: brouillon
symboles: {Q: directivite, A: absorption}
cours: cours-salles
tags: [compréhension, distance critique, champ diffus, ordre de grandeur]
schema: [source, personne, toi, 'distance ?']
graphe: {y: 10*log10(1/(4*pi*r**2)+4/A), x: [r, 0.1, 10, distance (m), log], p: [A, 5, 200, 50, aire d'absorption (m²), log], axe: niveau − puissance (dB), en: 1}
choix:
  - texte: 'Environ 10 cm'
    pourquoi: 'Il faudrait une salle presque sans absorption, comme une chambre réverbérante.'
  - texte: 'Environ 10 m'
    pourquoi: 'Il faudrait environ 100 fois plus d''absorption, soit presque le plein air.'
  - texte: 'Environ 1 m'
    correct: true
  - texte: 'Jamais, le son direct domine toujours'
    pourquoi: 'Le direct faiblit avec la distance. Le champ diffus, lui, reste presque constant.'
---

## Enonce

Une personne parle dans une salle de réunion ordinaire. Tu t'éloignes d'elle.

## Question

À partir de quelle distance entends-tu surtout la salle, et non la personne ?

## Formule

$$r_c = \sqrt{\frac{Q A}{16\pi}}$$

## Explication

**Le mot.** Le champ direct vient tout droit de la source. Le champ diffus est la somme des réflexions, presque égale partout.

**L'image.** Une bougie dans une pièce blanche. Tout près, tu vois sa flamme. Plus loin, tu vois surtout la lumière renvoyée par les murs.

**Ce qui joue.** Absorption ×4 : distance ×2. Source quatre fois plus directive : distance ×2. La puissance de la source ne joue pas, car elle augmente les deux champs.

**La même idée ailleurs.** C'est un rapport signal sur bruit, où le bruit est la salle elle-même.

## Calcul

**Données.** Une salle a une aire d'absorption équivalente $A = 40\,\mathrm{m^2}$. Une source omnidirectionnelle ($Q = 1$) y fonctionne.

$r_c = \sqrt{40/(16\pi)} = \sqrt{0{,}796} = 0{,}89\,\mathrm{m}$.

Au-delà d'un mètre environ, le champ diffus domine. Le niveau devient presque uniforme dans la salle.

## En pratique

Dans un atelier, un écran près d'une machine n'aide que dans la zone de champ direct. Plus loin, il faut absorber.

## Reference

Kuttruff, *Room Acoustics*, 6e éd.

## Verification

```python
import numpy as np
reponse = np.sqrt(40/(16*np.pi))
assert abs(reponse - 0.892) <= 0.02*abs(reponse)
correct = 2
```

---
schema_version: 0
id: vac-coq-004
type: qcm
domaine: vibroacoustique
sous_domaine: coques
notions: [3]
niveau: 1
statut: brouillon
symboles: {f: frequence, h: epaisseur, L: longueur, E: young, rho: solide, nu: poisson, D: flexion, k_b: flexion}
cours: cours-coques
tags: [compréhension, coque raidie, modes de panneau, tendance]
graphe: {y: 1.814*5422*h/1000/L**2, x: [L, 0.2, 1.5, espacement (m)], p: [h, 3, 20, 8, épaisseur (mm)], axe: [fréquence (Hz), 0, 2000], en: 0.6}
schema: [coque, couples, espacement]
choix:
  - texte: 'Elle est divisée par 2'
    pourquoi: 'Ce serait vrai pour une onde de vitesse fixe. L''onde de flexion ralentit aussi quand elle s''allonge.'
  - texte: 'Elle est divisée par 4'
    correct: true
  - texte: 'Elle double'
    pourquoi: 'Un panneau plus grand est plus souple. Il se met à vibrer seul plus tôt.'
  - texte: 'Elle ne change pas'
    pourquoi: 'La tôle est la même, mais l''onde doit maintenant tenir dans une travée plus longue.'
---

## Enonce

Des couples raidissent une coque. Au-dessus d'une certaine fréquence, la tôle entre deux couples vibre comme un panneau isolé. On **double l'espacement** des couples.

## Question

Que devient cette fréquence ?

## Formule

$$f \propto c_L\,\frac{h}{L^2}$$

## Explication

**Le mot.** Un couple est un raidisseur circulaire de coque. Un mode de panneau est une vibration de la tôle entre deux raidisseurs.

**L'image.** Une planche posée sur deux tréteaux. Écarte les tréteaux et elle devient vite très molle.

**Ce qui joue.** Espacement ×2 : fréquence ÷4. Épaisseur ×2 : fréquence ×2. Changer l'acier pour l'aluminium ne change presque rien, car $E/\rho$ est presque le même.

**La même idée ailleurs.** C'est la loi des poutres en flexion : portée ×2, fréquence ÷4. La corde ou l'air d'un tuyau ne font que ÷2.

## Calcul

**Données.** Une coque en acier de $8\,\mathrm{mm}$ est raidie par des couples espacés de $0{,}6\,\mathrm{m}$. $E = 210\,\mathrm{GPa}$, $\rho = 7850\,\mathrm{kg/m^3}$, $\nu = 0{,}3$. On néglige la courbure pour les panneaux.

$D = 9846\,\mathrm{N{\cdot}m}$ et $\rho h = 62{,}8\,\mathrm{kg/m^2}$. Donc $\sqrt{D/\rho h} = 12{,}5\,\mathrm{m^2/s}$.

$k_b = 2\pi/0{,}6 = 10{,}47\,\mathrm{rad/m}$.

$f = k_b^2 \times 12{,}5/(2\pi) = 219\,\mathrm{Hz}$.

Au-dessus, les panneaux entre couples vibrent presque indépendamment. Les couples deviennent des lignes quasi fixes.

## En pratique

Sous cette fréquence, il faut modéliser la coque raidie globalement. Au-dessus, un modèle de panneaux (ou la SEA) convient.

## Reference

Fahy, Gardonio, *Sound and Structural Vibration*, 2e éd.

## Verification

```python
import math
h = 0.008
D = 210e9*h**3/(12*(1 - 0.3**2))
k = 2*math.pi/0.6
reponse = k**2*math.sqrt(D/(7850*h))/(2*math.pi)
assert abs(reponse - 218.5) <= 0.02*abs(reponse)
correct = 1
```

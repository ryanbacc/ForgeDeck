---
schema_version: 0
id: vac-fl-001
type: qcm
domaine: vibroacoustique
sous_domaine: fluide-lourd
notions: [1, 2]
niveau: 1
statut: brouillon
symboles: {m_a: surfacique, rho: fluide, lambda: onde, k: onde}
tags: [compréhension, masse ajoutée, immersion, ordre de grandeur]
graphe: {y: 100*x/(2*pi), x: [x, 0.1, 3, longueur d'onde (m)], axe: eau entraînée (cm), en: 1}
schema: [plaque, air, eau, λ = 1 m]
choix:
  - texte: "Environ 1 cm"
    pourquoi: "Ce film mince pèserait 10 kg/m². L'effet de l'eau sur les fréquences serait alors faible, ce que la mesure contredit."
  - texte: "Environ 16 cm"
    correct: true
  - texte: "Environ 1 m"
    pourquoi: "À une longueur d'onde de la tôle, le mouvement de l'eau est déjà presque éteint : il reste 0,2 %."
  - texte: "Toute l'eau autour"
    pourquoi: "Les bosses et les creux voisins se compensent. L'eau lointaine ne sent presque rien."
---

## Enonce

Une tôle de coque vibre avec une longueur d'onde de flexion de $1\,\mathrm{m}$. Un de ses côtés touche l'eau. La flexion est bien plus lente que le son dans l'eau.

## Question

Quelle épaisseur d'eau la tôle entraîne-t-elle avec elle ?

## Formule

$$m_a \approx \rho\,\frac{\lambda}{2\pi}$$

## Explication

**Le mot.** La masse ajoutée est l'eau que la tôle doit déplacer quand elle vibre.

**L'image.** Agite ta main dans une baignoire. L'eau proche suit la main, l'eau lointaine ne bouge pas. La tôle porte ainsi un manteau d'eau.

**Le sens de la formule.** L'épaisseur de ce manteau vaut $\lambda/2\pi$, soit environ $\lambda/6$. Plus la longueur d'onde est grande, plus le manteau est lourd. La masse monte, la raideur ne change pas : la fréquence propre baisse.

**La même idée ailleurs.** Le pendule et la bulle en ont aussi : tout corps qui accélère dans un fluide entraîne une part de ce fluide.

## Calcul

$k = 2\pi/\lambda = 6{,}28\,\mathrm{m^{-1}}$, donc $m_a = 1000/6{,}28 = 159\,\mathrm{kg/m^2}$. Une tôle d'acier de 10 mm pèse $78{,}5\,\mathrm{kg/m^2}$. Un mode à 100 Hz dans l'air passe à $100/\sqrt{1 + 159/78{,}5} = 57\,\mathrm{Hz}$.

## En pratique

Un recalage fait dans l'air ne vaut pas pour l'eau. Les premiers modes, à grande longueur d'onde, baissent le plus.

## Reference

Junger, Feit, *Sound, Structures, and Their Interaction*, 2e éd.

## Verification

```python
import math
e = 1/(2*math.pi)
assert abs(e - 0.16) < 0.002
assert abs(1000*e/78.5 - 2) < 0.05
assert round(100/math.sqrt(1 + 1000*e/78.5)) == 57
assert abs(math.exp(-2*math.pi) - 0.002) < 2e-4
correct = 1
```

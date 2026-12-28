---
schema_version: 0
id: vac-num-005
type: qcm
domaine: vibroacoustique
sous_domaine: numerique
notions: [5]
niveau: 1
statut: brouillon
symboles: {h: epaisseur, f: frequence, D: flexion, E: young, nu: poisson, rho: solide}
cours: cours-simulation
tags: [compréhension, maillage, longueur d'onde de flexion, méthode]
graphe: {y: 100*sqrt(1.814*5422*h/1000/f), x: [f, 50, 5000, fréquence (Hz), log], p: [h, 0.5, 20, 2, épaisseur (mm), log], axe: [longueur d'onde (cm), log], en: 1000}
choix:
  - texte: "La longueur d'onde du son dans l'air à 1 kHz"
    pourquoi: "Elle vaut 343 mm, contre 140 mm pour la flexion. Le maillage de la tôle serait 2,5 fois trop grossier."
  - texte: "La longueur d'onde de flexion à la plus basse fréquence"
    pourquoi: "L'onde de flexion raccourcit quand la fréquence monte. Le cas le plus exigeant est la fréquence la plus haute."
  - texte: "La longueur d'onde de flexion à 1 kHz"
    correct: true
  - texte: "L'épaisseur de la tôle"
    pourquoi: "Des éléments de coque n'ont pas besoin de mailler l'épaisseur. Des mailles de 2 mm seraient environ 10 fois trop fines."
---

## Enonce

Tu mailles une tôle d'acier de $2\,\mathrm{mm}$ entourée d'air. Le calcul vibratoire monte jusqu'à $1\,\mathrm{kHz}$.

## Question

Que calcules-tu d'abord pour choisir la taille des éléments ?

## Formule

$$\lambda_f \propto \sqrt{\frac{h}{f}}, \qquad h_e \le \frac{\lambda_f}{6}$$

## Explication

**Le mot.** La flexion est le mouvement d'une tôle qui se plie. Sa longueur d'onde est la distance entre deux bosses.

**L'image.** Un filet de pêche : la maille se règle sur le plus petit poisson à attraper. Ici, c'est l'onde la plus courte de la tôle.

**La méthode.** 1) Prendre la fréquence la plus haute. 2) Calculer la longueur d'onde de flexion. 3) La diviser par 6 pour des éléments linéaires.

**Le sens de la formule.** Quatre fois plus haut en fréquence : l'onde est deux fois plus courte. En surface, il faut donc quatre fois plus d'éléments.

**La même idée ailleurs.** C'est la règle de l'échantillonnage : on choisit le pas d'après la variation la plus rapide.

## Calcul

$D = Eh^3/(12(1-\nu^2)) = 154\,\mathrm{N{\cdot}m}$. Puis $\lambda_f = 2\pi\,(D/(\rho h\,\omega^2))^{1/4} = 140\,\mathrm{mm}$. Donc $h_e = 140/6 = 23\,\mathrm{mm}$.

## En pratique

Maille la tôle sur sa longueur d'onde de flexion, et le fluide sur sa longueur d'onde acoustique. Les deux maillages peuvent différer à l'interface.

## Reference

Ihlenburg, *Finite Element Analysis of Acoustic Scattering*.

## Verification

```python
import math
def lam(f, h=0.002):
    D = 210e9*h**3/(12*(1 - 0.3**2))
    return 2*math.pi*(D/(7850*h*(2*math.pi*f)**2))**0.25
assert abs(lam(1000) - 0.140) < 0.001 and abs(lam(1000)/6 - 0.0234) < 1e-4
assert abs(0.343/lam(1000) - 2.5) < 0.06
assert abs(lam(4000)/lam(1000) - 0.5) < 1e-9
assert 10 < lam(1000)/6/0.002 < 12
correct = 2
```

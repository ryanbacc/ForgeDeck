---
schema_version: 0
id: vib-ale-005
type: qcm
domaine: vibrations
sous_domaine: aleatoire
notions: [3]
niveau: 1
statut: brouillon
symboles: {'N': cretes, a: seuil, sigma: ecart, Phi: repartition}
cours: cours-aleatoire
tags: [compréhension, loi gaussienne, 3 sigma, ordre de grandeur]
schema: [signal, bruit, bruit gaussien]
graphe: {y: 360000*exp(-a**2/2), x: [a, 0, 5, seuil / valeur efficace], axe: [dépassements en 1 h, 1, 1000000.0, log], en: 3}
choix:
  - texte: 'Jamais, 3σ est le maximum'
    pourquoi: '3σ n''est pas une borne. Une loi gaussienne n''a pas de maximum.'
  - texte: 'Oui, des milliers de fois'
    correct: true
  - texte: 'Une ou deux fois'
    pourquoi: 'La probabilité est faible à chaque instant, mais il y a 360 000 cycles.'
  - texte: 'Oui, la moitié du temps'
    pourquoi: 'Il n''y passe que 0,27 % du temps, soit environ 10 s sur l''heure.'
---

## Enonce

Une structure vibre à environ 100 Hz sous un bruit aléatoire gaussien, pendant une heure.

## Question

Son niveau dépasse-t-il 3 fois sa valeur efficace ?

## Formule

$$\frac{N_{>a}}{N} \approx e^{-a^2/2\sigma^2}$$

## Explication

**Le mot.** $\sigma$ est l'écart-type. Pour un signal de moyenne nulle, c'est aussi sa valeur efficace.

**L'image.** Un billet de loterie presque toujours perdant. Achète-en des centaines de milliers et tu gagneras souvent.

**Ce qui joue.** Durée ×2 : dépassements ×2. Seuil plus haut : ils s'effondrent. À 3σ, environ 1 cycle sur 90 dépasse ; à 4σ, environ 1 sur 3000.

**La limite.** Ce compte suppose une réponse à bande étroite, comme celle d'un mode peu amorti.

**La même idée ailleurs.** En détection sonar, c'est le problème des fausses alarmes : un seuil rarement franchi l'est souvent si on attend assez.

## Calcul

Part du temps hors de $\pm 3\sigma$ : $2(1 - \Phi(3)) = 0{,}27\,\%$, soit 10 s par heure. Cycles : $N = 100 \times 3600 = 360\,000$. En bande étroite, les crêtes suivent une loi de Rayleigh : la part au-dessus de $3\sigma$ vaut $e^{-4{,}5} = 1{,}1\,\%$, soit 4000 crêtes. La plus haute crête attendue vaut environ $\sigma\sqrt{2\ln N} \approx 5\sigma$.

## En pratique

Dimensionner à $3\sigma$ convient pour une contrainte statique équivalente. Pour la fatigue, il faut tout l'histogramme des cycles.

## Reference

Lalanne, *Mechanical Vibration and Shock Analysis*, vol. 3.

## Verification

```python
from scipy.stats import norm
reponse = 2*norm.sf(3)*100
assert abs(reponse - 0.27) <= 0.02*abs(reponse)
import math
N = 360000
assert abs(0.0027*3600 - 10) < 0.5
assert abs(N*math.exp(-4.5) - 4000) < 10
assert abs(math.exp(4.5) - 90) < 1
assert abs(math.exp(8) - 3000) < 50
assert abs(math.sqrt(2*math.log(N)) - 5) < 0.1
correct = 1
```

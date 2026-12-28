---
schema_version: 0
id: aco-mes-004
type: qcm
domaine: acoustique
sous_domaine: mesure
notions: [3]
niveau: 1
statut: brouillon
symboles: {k: onde, c: son, K: erreur}
cours: cours-mesure
tags: [compréhension, intensimétrie, sonde p-p, erreur de phase]
graphe: {y: 360*f*d/343000, x: [f, 20, 2000, fréquence (Hz), log], p: [d, 6, 50, 12, écart des micros (mm)], axe: [déphasage (°), log], en: 50}
choix:
  - texte: 'Les micros n''entendent plus les graves'
    pourquoi: 'Un micro de mesure capte très bien 100 Hz. C''est la différence entre les deux qui pose problème.'
  - texte: 'Un micro fait de l''ombre à l''autre'
    pourquoi: 'Cet effet apparaît en haute fréquence, quand la longueur d''onde est courte.'
  - texte: 'L''onde est absorbée entre les deux micros'
    pourquoi: 'L''absorption sur 12 mm d''air est négligeable.'
  - texte: 'Le déphasage à mesurer devient trop petit'
    correct: true
---

## Enonce

Une sonde d'intensité utilise deux micros proches. Elle devient peu fiable en **basse fréquence**.

## Question

Pourquoi ?

## Formule

$$\delta_{pI0} = 10\log_{10}\frac{k\,\Delta r}{\varphi_e}$$

## Explication

**Le mot.** Une sonde p-p déduit la vitesse de l'air de la différence de pression entre ses deux micros.

**L'image.** Mesurer la pente d'un terrain presque plat avec deux piquets voisins. La moindre erreur de hauteur fausse tout. Avec des piquets écartés, elle compte moins.

**Ce qui joue.** Fréquence ÷2 : marge −3 dB. Écartement ×2 : marge +3 dB. Erreur de phase ×2 : marge −3 dB.

**La limite.** Un grand écartement fausse les aigus : il doit rester petit devant la longueur d'onde.

**La même idée ailleurs.** Même piège qu'une dérivée numérique : soustraire deux valeurs presque égales amplifie l'erreur.

## Calcul

**Données.** Une sonde d'intensité p-p a un espaceur $\Delta r = 12\,\mathrm{mm}$. L'erreur de phase entre ses deux voies vaut $0{,}05{}^\circ$. On mesure à $100\,\mathrm{Hz}$. Air : $c = 343\,\mathrm{m/s}$.

La sonde estime le gradient de pression par la différence de phase entre les micros. Cette différence vaut $k\Delta r$ pour une onde plane axiale.

$k\Delta r = 1{,}83 \times 0{,}012 = 0{,}022\,\mathrm{rad}$. $\varphi_e = 8{,}73{\cdot}10^{-4}\,\mathrm{rad}$.

Rapport : 25,2, soit $\delta_{pI0} = 14\,\mathrm{dB}$.

Avec $K = 7\,\mathrm{dB}$, le champ mesuré doit avoir $\delta_{pI} < 7\,\mathrm{dB}$. Sinon l'erreur dépasse ±1 dB.

## En pratique

En basse fréquence, on prend un espaceur plus long (50 mm). En haute fréquence, un plus court, pour que $k\Delta r$ reste petit.

## Reference

Fahy, *Sound Intensity*, 2e éd. ; ISO 9614-1.

## Verification

```python
dr = 12
phi = 0.05
f = 100
import math
g3 = lambda x: float(f"{x:.3g}")
k = 2*math.pi*f/343
kdr = k*dr/1000
phr = math.radians(phi)
reponse = 10*math.log10(kdr/phr)
assert kdr < 0.3 and reponse > 10
affiche = {"k": g3(k), "drm": dr/1000, "kdr": g3(kdr), "phr": f"{phr:.2e}", "rap": g3(kdr/phr),
           "d": round(reponse, 1), "dK": round(reponse - 7, 1)}
assert abs(reponse - 14.01) <= 0.02*abs(reponse)
correct = 3
```

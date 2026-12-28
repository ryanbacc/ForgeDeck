---
schema_version: 0
id: mat-proba-001
type: numerique
domaine: maths
sous_domaine: probabilites
notions: [3]
niveau: 2
statut: brouillon
symboles: {sigma: ecart, 'N': nombre, Delta: variation}
tags: [moyennage synchrone, rapport signal sur bruit, racine de N]
reponse: 100
unite: ''
tolerance: 1%
widget_verso: moyennage
widget_params: {N: '[[N]]'}
parametres:
  G: [20, 10, 15, 18, 22]
---

## Enonce

On mesure une réponse répétable noyée dans un bruit aléatoire indépendant d'un essai à l'autre. On fait un moyennage temporel synchrone de $N$ essais.

## Question

Combien d'essais faut-il pour gagner $[[G]]\,\mathrm{dB}$ de rapport signal sur bruit ?

## Formule

$$\sigma_N = \frac{\sigma}{\sqrt N}$$

$$\Delta \mathrm{RSB} = 10\log_{10} N$$

## Explication

Le signal reste identique. L'écart-type du bruit baisse en $1/\sqrt N$, donc sa puissance en $1/N$.

Gain : $10\log_{10} N = [[G]]\,\mathrm{dB}$, donc $N = 10^{[[G]]/10} = [[Nex]]$. Il faut [[N]] essais (entier supérieur).

Piège : écrire $20\log_{10} N$, ce qui donnerait $N = [[Nfaux]]$.

## En pratique

Chaque gain de 10 dB coûte 10 fois plus de mesures. Au-delà de quelques centaines d'essais, mieux vaut améliorer le capteur ou l'excitation.

## Reference

Bendat, Piersol, *Random Data*, 4e éd.

## Verification

```python
import math
Nex = 10**(G/10)
reponse = math.ceil(Nex - 1e-9)
affiche = {"Nex": f"{Nex:.4g}", "N": reponse, "Nfaux": f"{10**(G/20):.3g}"}
```

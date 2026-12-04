---
schema_version: 0
id: mat-proba-001
type: numerique
domaine: maths
sous_domaine: probabilites
notions: [3]
niveau: 2
statut: brouillon
tags: [moyennage synchrone, rapport signal sur bruit, racine de N]
reponse: 100
unite: ''
tolerance: 1%
widget_verso: moyennage
widget_params: {N: 100}
---

## Enonce

On mesure une réponse répétable noyée dans un bruit aléatoire indépendant d'un essai à l'autre. On fait un moyennage temporel synchrone de $N$ essais.

## Question

Combien d'essais faut-il pour gagner $20\,\mathrm{dB}$ de rapport signal sur bruit ?

## Formule

$$\sigma_N = \frac{\sigma}{\sqrt N}$$

$$\Delta \mathrm{RSB} = 10\log_{10} N$$

## Explication

Le signal reste identique. L'écart-type du bruit baisse en $1/\sqrt N$, donc sa puissance en $1/N$.

Gain : $10\log_{10} N = 20\,\mathrm{dB}$, donc $N = 100$.

Piège : écrire $20\log_{10} N$, ce qui donnerait $N = 10$.

## En pratique

Chaque gain de 10 dB coûte 10 fois plus de mesures. Au-delà de quelques centaines d'essais, mieux vaut améliorer le capteur ou l'excitation.

## Reference

Bendat, Piersol, *Random Data*, 4e éd.

## Verification

```python
reponse = 10**(20/10)
```

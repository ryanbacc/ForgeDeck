---
schema_version: 0
id: cours-probabilites
type: cours
domaine: maths
sous_domaine: probabilites
niveau: 1
statut: brouillon
symboles: {f: fonction, x_i: mesure, varepsilon: statistique, mu: moyenne, sigma: ecart, 'y': resultat, L: niveau, p: pression, p_0: reference, 'N': nombre, rho: correlation, X: aleatoire, 'Y': aleatoire}
titre: Probabilités et statistiques
---

## Moyenne et dispersion

La moyenne $\mu$ donne la position. La variance $\sigma^2$ donne la dispersion. Pour des variables indépendantes, les variances s'ajoutent.

$$\sigma_{X+Y}^2 = \sigma_X^2 + \sigma_Y^2$$

## Loi normale

Une loi normale place 68,3 % des valeurs dans $\pm 1\sigma$, 95,4 % dans $\pm 2\sigma$ et 99,7 % dans $\pm 3\sigma$.

## Propagation des incertitudes

Pour $y = f(x_1, \dots, x_n)$ avec des entrées indépendantes :

$$u_y^2 = \sum \left(\frac{\partial f}{\partial x_i}\right)^2 u_{x_i}^2$$

Pour un niveau $L = 20\log_{10}(p/p_0)$, une incertitude relative $u_p/p$ donne $u_L \approx 8{,}69\,u_p/p$ en décibels.

## Moyennage

La moyenne de $N$ mesures indépendantes a un écart-type divisé par $\sqrt{N}$. Pour une densité spectrale estimée sur $n_d$ blocs, l'erreur aléatoire normalisée vaut :

$$\varepsilon = \frac{1}{\sqrt{n_d}}$$

## Corrélation

Le coefficient de corrélation vaut $\rho = \mathrm{cov}(X,Y)/(\sigma_X\sigma_Y)$. Il est compris entre −1 et 1. Un bruit indépendant ajouté à un signal réduit $\rho$.

## Références

Bendat, Piersol, *Random Data*, 4e éd. — JCGM 100, *Guide pour l'expression de l'incertitude de mesure* (GUM).

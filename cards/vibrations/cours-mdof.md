---
schema_version: 0
id: cours-mdof
type: cours
titre: Systèmes à plusieurs degrés de liberté
domaine: vibrations
sous_domaine: mdof
niveau: 1
statut: brouillon
symboles: {M: matrice, x: deplacement, C: amortissement, K: matrice, f: force, varphi: mode, alpha: rayleigh, beta: rayleigh}
---

## Équation du mouvement

$$M\ddot x + C\dot x + K x = f$$

1. $M$ et $K$ sont symétriques. $M$ est définie positive.
2. Modes propres non amortis : $(K - \omega^2 M)\varphi = 0$.
3. C'est un problème aux valeurs propres **généralisé** : `scipy.linalg.eigh(K, M)`.

## Orthogonalité

1. Pour $i \ne j$ : $\varphi_i^T M \varphi_j = 0$ et $\varphi_i^T K \varphi_j = 0$.
2. En général, $\varphi_i^T \varphi_j \ne 0$ : l'orthogonalité passe par $M$.
3. Masse modale $m_i = \varphi_i^T M \varphi_i$. Raideur modale $k_i = \omega_i^2 m_i$.
4. Normalisation à la masse : $m_i = 1$. La masse modale dépend donc de la normalisation.

## Amortissement

1. Hypothèse de Basile : $C$ est diagonale dans la base modale.
2. Rayleigh : $C = \alpha M + \beta K$.
3. Alors $\zeta_i = \alpha/(2\omega_i) + \beta\omega_i/2$.

## Superposition modale

1. $x = \sum q_i \varphi_i$ : chaque $q_i$ suit un oscillateur à 1 DDL.
2. Troncature : on garde les modes jusqu'à 1,5 à 2 fois la fréquence max d'intérêt.
3. Les modes écartés répondent de façon quasi statique. La correction statique ajoute cette souplesse résiduelle.

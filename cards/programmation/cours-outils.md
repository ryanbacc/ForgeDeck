---
schema_version: 0
id: cours-outils
type: cours
titre: Outils du développeur
domaine: programmation
sous_domaine: outils
niveau: 1
statut: brouillon
symboles: {'N': nombre, p: part, s: facteur}
---

## Git

1. `commit` : instantané du projet, avec un message. Faire des commits petits et ciblés.
2. `branch` et `merge` : développer à part, puis fusionner.
3. `revert` : crée un commit qui annule un commit passé. Sûr sur un historique partagé.
4. `reset` : déplace la branche en arrière. À réserver aux commits pas encore poussés.
5. `bisect` : recherche dichotomique du commit qui a introduit un bug. $\lceil\log_2 N\rceil$ étapes pour $N$ commits.

## Tests

1. `pytest` découvre les fonctions `test_*` et exécute les `assert`.
2. Flottants : jamais `==`. Utiliser `pytest.approx` ou `numpy.testing.assert_allclose`, avec une tolérance justifiée.
3. Cas de référence : solution analytique ou résultat validé, figé dans le test.

## Environnements

1. Un environnement virtuel (`python -m venv .venv`) isole les paquets d'un projet.
2. Figer les versions : `pip freeze > requirements.txt`, ou un fichier de verrouillage.
3. Un calcul reproductible exige les mêmes versions de NumPy et SciPy.

## Profilage

1. Mesurer avant d'optimiser : `cProfile`, `line_profiler`, `%timeit`.
2. Loi d'Amdahl : accélérer une partie qui pèse $p$ du temps d'un facteur $s$ donne un gain global $1/((1-p) + p/s)$.
3. Le gain est borné par $1/(1-p)$. Optimiser une partie qui pèse 20 % ne donne jamais plus de 25 %.

---
schema_version: 0
id: prog-out-001
type: qcm
domaine: programmation
sous_domaine: outils
notions: [1]
niveau: 1
statut: brouillon
cours: cours-outils
tags: [git, revert, historique partagé]
choix:
  - texte: git reset --hard HEAD~1, puis git push --force
    pourquoi: "Réécrire un historique déjà poussé casse les clones des collègues, qui ont ce commit."
  - texte: Supprimer le fichier fautif et faire un nouveau commit
    pourquoi: "Le commit fautif a pu modifier plusieurs fichiers. On perd aussi le lien avec le commit annulé."
  - texte: git revert <commit>, puis git push
    correct: true
  - texte: git checkout <commit précédent>, puis git push
    pourquoi: "checkout déplace HEAD localement (HEAD détachée). Il ne change pas la branche distante."
---

## Enonce

Un commit qui casse le calcul a été poussé sur la branche principale. Deux collègues ont déjà récupéré cette branche.

## Question

Quelle est la bonne façon d'annuler ce commit ?

## Explication

`git revert` crée un nouveau commit qui applique l'inverse du commit fautif. L'historique reste intact. Les collègues récupèrent l'annulation par un simple `pull`.

`reset` réécrit l'historique. On le garde pour les commits locaux, pas encore poussés.

## En pratique

Règle simple : ce qui est poussé ne se réécrit pas. On corrige par-dessus.

## Reference

Chacon, Straub, *Pro Git*, 2e éd.

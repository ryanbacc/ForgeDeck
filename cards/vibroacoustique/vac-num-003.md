---
schema_version: 0
id: vac-num-003
type: qcm
domaine: vibroacoustique
sous_domaine: numerique
notions: [3]
niveau: 2
statut: brouillon
symboles: {e: couche, sigma: pml, x: profondeur}
cours: cours-simulation
tags: [PML, couche absorbante, réflexions parasites]
schema: [chaine, source, domaine, 'PML, λ/10']
choix:
  - texte: "La PML est trop mince : l'onde n'y est pas assez atténuée et se réfléchit"
    correct: true
  - texte: Le maillage du domaine utile est trop fin
    pourquoi: "Un maillage fin améliore la précision. Il ne crée pas d'ondes stationnaires."
  - texte: La source est trop puissante
    pourquoi: "Le problème est linéaire : l'amplitude de la source ne change pas la forme du champ."
  - texte: "C'est normal : une PML réfléchit toujours la moitié de l'énergie"
    pourquoi: "Une PML bien dimensionnée réfléchit très peu, souvent moins de 1 %."
---

## Enonce

On simule le rayonnement d'une source dans un domaine fini, entouré d'une couche absorbante (PML). Elle fait un dixième de longueur d'onde d'épaisseur, avec une seule couche d'éléments. Le champ calculé montre des ondes stationnaires.

## Question

Quelle est la cause la plus probable ?

## Formule

$$\text{atténuation} \propto \int_0^{e} \sigma(x)\,\mathrm{d}x$$

## Explication

L'onde doit être atténuée à l'aller et au retour dans la PML. Trop mince, ou avec un profil trop brutal mal résolu, elle renvoie une onde vers le domaine. Les ondes aller et retour forment des ondes stationnaires.

## En pratique

Vise une épaisseur d'au moins un quart à une demi-longueur d'onde, avec plusieurs éléments. Teste en déplaçant la PML : le résultat ne doit pas changer.

## Reference

Marburg, Nolte (dir.), *Computational Acoustics of Noise Propagation in Fluids*.

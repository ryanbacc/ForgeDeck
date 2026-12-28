---
schema_version: 0
id: hel-bruit-004
type: qcm
domaine: helices
sous_domaine: bruit
notions: [2]
niveau: 2
statut: brouillon
symboles: {f: frequence, k: reduite, S: sears}
cours: cours-bruit-helice
tags: [bruit large bande, turbulence incidente, bord d'attaque]
schema: [helice, coque, hélice, couche limite]
choix:
  - texte: Le bruit de bord de fuite
    pourquoi: "Il existe, mais il domine plutôt en haute fréquence et en écoulement incident peu turbulent."
  - texte: L'ingestion de turbulence par le bord d'attaque
    correct: true
  - texte: Le chant d'hélice
    pourquoi: "C'est une raie étroite due aux lâchers tourbillonnaires, pas un bruit large bande."
  - texte: Le bruit de cavitation
    pourquoi: "L'énoncé exclut la cavitation."
---

## Enonce

Un sous-marin navigue sans cavitation. Son hélice tourne dans l'épaisse couche limite turbulente de la coque. Le spectre rayonné montre des bosses larges autour des multiples de la fréquence de pale.

## Question

Quel mécanisme domine ce bruit large bande en basse fréquence ?

## Formule

$$S_{FF}(f) \propto \Phi_{ww}(k)\,|S(k)|^2$$

## Explication

Les tourbillons de la couche limite heurtent les bords d'attaque. Chaque pale reçoit une incidence aléatoire et crée une force fluctuante. Un même tourbillon est coupé par plusieurs pales successives. D'où des bosses (haystacks) autour des multiples de la fréquence de pale. $S$ est la fonction de réponse instationnaire du profil (Sears).

## En pratique

On réduit ce bruit en amincissant la couche limite ingérée ou en augmentant le nombre de pales. La forme de l'arrière de la coque joue beaucoup.

## Reference

Blake, *Mechanics of Flow-Induced Sound and Vibration*, 2e éd.

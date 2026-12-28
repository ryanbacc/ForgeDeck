---
schema_version: 0
id: vib-iso-001
type: qcm
domaine: vibrations
sous_domaine: isolation
notions: [1]
niveau: 1
statut: brouillon
symboles: {T: transmissibilite, f_1: etage, f_2: etage, f: frequence}
cours: cours-isolation
tags: [double étage, transmissibilité, pente]
graphe: {y: "-40*n*log10(r)", x: [r, 2, 20, fréquence / fréquence propre, log], p: [n, 1, 2, 2, étages, entier], axe: force transmise (dB), en: 4}
schema: [masse-ressort, ↕machine, plots, massif, ressorts, sol]
choix:
  - texte: 24 dB par octave
    correct: true
  - texte: 12 dB par octave
    pourquoi: "C'est la pente d'une suspension simple."
  - texte: 6 dB par octave
    pourquoi: "C'est la pente d'une suspension simple très amortie, en régime d'amortissement."
  - texte: 18 dB par octave
    pourquoi: "Chaque étage non amorti apporte 12 dB par octave : 2 × 12 = 24."
---

## Enonce

Une machine repose sur des plots, eux-mêmes posés sur un massif intermédiaire, lui-même suspendu. On néglige l'amortissement. On regarde la force transmise bien au-dessus des deux fréquences propres.

## Question

De combien la transmissibilité décroît-elle par octave ?

## Formule

$$T \propto \left(\frac{f_1 f_2}{f^2}\right)^2$$

## Explication

Chaque étage agit comme un filtre du second ordre : $T \propto 1/f^2$, soit $-12\,\mathrm{dB}$ par octave. Deux étages en série donnent $1/f^4$ : $-24\,\mathrm{dB}$ par octave.

## En pratique

Les machines des sous-marins reposent souvent sur des berceaux suspendus. La masse du berceau doit être grande : ses modes propres ne doivent pas dégrader l'isolation.

## Reference

Harris, Piersol, *Harris' Shock and Vibration Handbook*, 5e éd.

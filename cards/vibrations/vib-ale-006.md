---
schema_version: 0
id: vib-ale-006
type: qcm
domaine: vibrations
sous_domaine: aleatoire
notions: [4]
niveau: 2
statut: brouillon
symboles: {T: duree, S_i: dsp}
cours: cours-aleatoire
tags: [stationnarité, DSP moyenne, essai routier]
schema: [signal, bruit-fort, 'pavés, 5 min', bruit, 'route, 55 min']
choix:
  - texte: Elle dilue les phases sévères et sous-estime leur effet
    correct: true
  - texte: Elle est exacte, car la DSP moyenne conserve l'énergie
    pourquoi: "L'énergie totale est conservée, mais pas sa répartition dans le temps."
  - texte: Elle surestime le niveau, par prudence
    pourquoi: "C'est l'inverse : les passages calmes abaissent la moyenne."
  - texte: Elle n'a pas de sens, car un signal non stationnaire n'a pas de spectre
    pourquoi: "On peut toujours calculer un spectre. Il ne décrit juste qu'une moyenne."
---

## Enonce

Un enregistrement d'accélération sur véhicule dure une heure. Il comprend 5 minutes de piste pavée très sévère et 55 minutes de route lisse. On calcule une seule DSP moyenne sur toute l'heure pour spécifier un essai.

## Question

Que vaut cette DSP comme spécification ?

## Formule

$$\bar S = \frac{1}{T}\sum_i T_i\, S_i$$

## Explication

Le signal n'est pas stationnaire. La DSP moyenne pondère la piste pavée par $5/60$. Son niveau baisse d'environ 11 dB par rapport au pavé seul.

Un essai à ce niveau moyen n'excite pas les mêmes contraintes maximales. Les dommages par fatigue ne s'additionnent pas linéairement avec le niveau.

## En pratique

Découpe l'enregistrement en tronçons stationnaires. Spécifie chaque tronçon à part, ou utilise une méthode d'équivalence de dommage.

## Reference

Bendat, Piersol, *Random Data*, 4e éd.

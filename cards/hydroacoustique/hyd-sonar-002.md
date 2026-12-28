---
schema_version: 0
id: hyd-sonar-002
type: qcm
domaine: hydroacoustique
sous_domaine: sonar
notions: [2]
niveau: 2
statut: brouillon
symboles: {RL: reverberation}
cours: cours-sonar
tags: [sonar actif, réverbération, niveau d'émission]
schema: [mer, sonar, cible, fond]
graphe: {y: S - 10*log10(10**(N/10)+10**((S-10)/10)), x: [S, 0, 60, 'niveau d''émission (dB, rel.)'], p: [N, 0, 60, 10, 'bruit ambiant (dB, rel.)'], axe: écho / gêne (dB), en: 40}
choix:
  - texte: Il ne change pas
    correct: true
  - texte: Il augmente de 6 dB
    pourquoi: "Ce serait vrai si le bruit ambiant limitait la détection."
  - texte: Il augmente de 3 dB
    pourquoi: "Le niveau de réverbération suit l'émission dB pour dB."
  - texte: Il baisse de 6 dB
    pourquoi: "L'écho et la réverbération montent ensemble : le rapport reste fixe."
---

## Enonce

Un sonar actif travaille en petits fonds. Au moment où l'écho de la cible arrive, la réverbération du fond dépasse le bruit ambiant de 20 dB. On augmente le niveau d'émission de 6 dB.

## Question

Comment évolue le rapport signal sur bruit de l'écho ?

## Formule

$$SL - 2TL + TS - RL$$

$$RL \propto SL$$

## Explication

La réverbération est l'écho des diffuseurs du fond. Elle croît dB pour dB avec $SL$, comme l'écho de la cible. Leur rapport ne change pas.

Pour gagner, il faut réduire la surface insonifiée : impulsion plus courte, faisceau plus étroit. Ou exploiter le Doppler d'une cible mobile.

## En pratique

On repère le régime limitant en traçant écho, bruit et réverbération en fonction de la distance. Le point où l'écho croise le plus haut des deux fixe la portée.

## Reference

Urick, *Principles of Underwater Sound*, 3e éd.

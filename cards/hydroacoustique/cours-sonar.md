---
schema_version: 0
id: cours-sonar
type: cours
titre: Équation du sonar
domaine: hydroacoustique
sous_domaine: sonar
niveau: 1
statut: brouillon
---

## Sonar passif

$$SL - TL - (NL - DI) \ge DT$$

1. $SL$ : niveau de la source, dB re 1 µPa à 1 m.
2. $NL$ : niveau de bruit dans la bande de traitement.
3. $DI$ : indice de directivité de l'antenne de réception.
4. $DT$ : seuil de détection pour la probabilité visée.

## Sonar actif

$$SL - 2TL + TS - (NL - DI) \ge DT$$

1. $TS$ : index de cible. Le trajet aller-retour compte deux fois $TL$.
2. Si la réverbération domine le bruit, on remplace $NL - DI$ par le niveau de réverbération.
3. La réverbération croît avec $SL$ : émettre plus fort ne l'améliore pas.

## Portée

1. Figure de mérite (passif) : $FOM = SL - NL + DI - DT$.
2. La portée est la distance où $TL = FOM$.
3. Excès de signal : $SE$ = premier membre moins $DT$. Détection si $SE \ge 0$.

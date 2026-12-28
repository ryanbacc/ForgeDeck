---
schema_version: 0
id: hyd-ray-003
type: qcm
domaine: hydroacoustique
sous_domaine: rayonnement
notions: [4]
niveau: 2
statut: brouillon
symboles: {p: pression, k: onde, h: immersion, varphi: site, c: son}
cours: cours-rayonnement-sous-marin
tags: [miroir de Lloyd, surface libre, source image]
schema: [mer, source, hydrophone]
graphe: {y: 2*abs(sin(2*pi*20/1500*d*sin(a*pi/180))), x: [a, 0, 90, angle de rasance (°)], p: [d, 1, 100, 5, profondeur source (m), log], axe: [pression / source seule, 0, 2], en: 10}
choix:
  - texte: Elle double la pression reçue (+6 dB)
    pourquoi: "Ce serait vrai pour une paroi rigide. La surface libre donne une image de signe opposé."
  - texte: Elle ne change rien, la source est trop loin de la surface
    pourquoi: "À 5 m et 20 Hz, $kh \\approx 0{,}42$ : la source est proche de la surface en longueurs d'onde."
  - texte: Elle affaiblit fortement le champ près de l'horizontale
    correct: true
  - texte: Elle crée une zone d'ombre seulement au-delà de la convergence
    pourquoi: "C'est un effet d'interférence avec l'image, pas de réfraction."
---

## Enonce

Une source ponctuelle émet à $20\,\mathrm{Hz}$ à $5\,\mathrm{m}$ sous une mer calme. Un hydrophone lointain la reçoit sous une rasance faible, environ $10{}^\circ$. $c = 1500\,\mathrm{m/s}$.

## Question

Quel effet a la surface libre sur le niveau reçu ?

## Formule

$$|p| \propto 2\left|\sin(kh\sin\varphi)\right|$$

## Explication

La surface impose $p = 0$ : elle crée une source image en opposition de phase. Ici $kh \approx 0{,}42$ et $kh\sin\varphi \approx 0{,}073$. Le facteur vaut environ $0{,}15$, soit $-17\,\mathrm{dB}$ par rapport à la source seule. La paire source-image forme un dipôle vertical, nul à l'horizontale.

## En pratique

Une source peu profonde rayonne mal en basse fréquence vers l'horizontale. C'est pourquoi l'immersion change la signature basse fréquence d'un porteur.

## Reference

Jensen, Kuperman, Porter, Schmidt, *Computational Ocean Acoustics*, 2e éd.

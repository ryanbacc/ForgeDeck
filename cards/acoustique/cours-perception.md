---
schema_version: 0
id: cours-perception
type: cours
titre: Perception et pondérations
domaine: acoustique
sous_domaine: perception
niveau: 1
statut: brouillon
symboles: {S: sonie, P: phones}
---

## Champ auditif

1. Fréquences audibles : 20 Hz à 20 kHz chez un jeune adulte.
2. Seuil d'audition : environ 0 dB à 1 kHz, minimum vers 3 à 4 kHz (résonance du conduit auditif).
3. Seuil de douleur : 120 à 130 dB.
4. En basse fréquence, le seuil remonte fortement : environ 25 dB à 100 Hz, 70 dB à 20 Hz.

## Exemple : même niveau, sensation différente

1. Un son pur à 1 kHz et 40 dB s'entend clairement.
2. Un son pur à 50 Hz et 40 dB est à peine audible : le seuil y est vers 45 dB.
3. C'est pourquoi un bruit grave mesuré en dB(A) paraît faible, alors que son niveau en dB(Z) est élevé.

## Sonie

1. Phone : niveau d'un son de 1 kHz jugé aussi fort. Courbes isosoniques (ISO 226).
2. Sone : 1 sone = 40 phones. $S = 2^{(P-40)/10}$.
3. +10 phones double la sonie perçue.

## Exemple : phones et sones

1. 60 phones : $2^{(60-40)/10} = 4$ sones. 80 phones : 16 sones.
2. Passer de 60 à 80 phones multiplie l'énergie par 100, mais la sensation par 4 seulement.
3. Réduire un bruit de 10 dB : les gens disent « deux fois moins fort ». Réduire de 3 dB : à peine perceptible.

## Masquage

1. Un son fort rend inaudible un son plus faible, proche en fréquence.
2. Le masquage s'étend surtout vers les aigus : un son grave masque mieux un son aigu que l'inverse.
3. Masquage temporel : environ 5 à 20 ms avant le masqueur, 100 à 200 ms après.

## Exposition au travail

1. $L_{EX,8h}$ : niveau équivalent en dB(A) ramené à 8 h.
2. France (Code du travail) : valeur d'action inférieure 80 dB(A), supérieure 85 dB(A), valeur limite 87 dB(A) en tenant compte des protecteurs.
3. Règle des 3 dB : +3 dB divise par 2 la durée admissible.

## Exemple : journée mixte

1. 4 h à 88 dB(A) puis 4 h à 75 dB(A).
2. $L_{EX,8h} = 10\log_{10}(0{,}5 \times 10^{8{,}8} + 0{,}5 \times 10^{7{,}5}) \approx 85{,}2$ dB(A).
3. Les 4 h calmes ne comptent presque pas : la valeur d'action supérieure est dépassée.
4. Équivalences : 85 dB(A) pendant 8 h = 88 dB(A) pendant 4 h = 91 dB(A) pendant 2 h.

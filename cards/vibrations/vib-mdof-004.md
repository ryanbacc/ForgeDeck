---
schema_version: 0
id: vib-mdof-004
type: qcm
domaine: vibrations
sous_domaine: mdof
notions: [4]
niveau: 3
statut: brouillon
symboles: {x: deplacement, 'N': modes-gardes, F: vecteur}
cours: cours-mdof
tags: [troncature modale, correction statique, superposition modale]
choix:
  - texte: Il est sous-estimé. Les modes écartés ajoutent une souplesse quasi statique.
    correct: true
  - texte: "Il est exact : les modes au-delà de 200 Hz ne répondent pas à 20 Hz."
    pourquoi: "Ils ne résonnent pas, mais ils répondent en quasi-statique : q ≈ F/k."
  - texte: Il est surestimé, car on retire de l'amortissement.
    pourquoi: Loin de leur résonance, les modes écartés sont peu sensibles à l'amortissement.
  - texte: L'erreur ne porte que sur la phase.
    pourquoi: "La contribution manquante est en phase avec la force : elle modifie l'amplitude."
---

## Enonce

Une structure est excitée par une force ponctuelle à $20\,\mathrm{Hz}$. On calcule la réponse par superposition modale. On garde les modes jusqu'à $200\,\mathrm{Hz}$, sans correction statique. On regarde le déplacement **au point d'excitation**.

## Question

Que dire du déplacement calculé ?

## Formule

$$x \approx \sum_{i \le N} \frac{\varphi_i \varphi_i^T F}{k_i - \omega^2 m_i}$$

$$\quad + \sum_{i > N} \frac{\varphi_i \varphi_i^T F}{k_i}$$

## Explication

Pour $\omega \ll \omega_i$, un mode écarté répond comme un ressort : $q_i \approx \varphi_i^T F/k_i$. Au point d'excitation, chaque terme $\varphi_i\varphi_i^T/k_i$ est positif. Les oublier rend la structure trop raide.

L'erreur est forte au point d'excitation. Elle l'est aussi pour les contraintes locales, qui demandent beaucoup de modes.

## En pratique

On ajoute des modes d'accélération (correction statique) : un calcul statique par cas de charge suffit.

## Reference

Géradin, Rixen, *Mechanical Vibrations*, 3e éd.

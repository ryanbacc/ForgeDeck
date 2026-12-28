---
schema_version: 0
id: cours-ondes-spheriques
type: cours
titre: Ondes sphériques et divergence
domaine: acoustique
sous_domaine: ondes-spheriques
niveau: 1
statut: brouillon
symboles: {p: pression, A: amplitude, r: distance, t: temps, k: onde, u: vitesse, rho: milieu, c: son, Q: directivite, lambda: onde}
---

## Onde sphérique

$$p = \frac{A}{r}\,e^{j(\omega t - kr)}$$

1. L'amplitude décroît en $1/r$.
2. Le niveau perd $6\,\mathrm{dB}$ par doublement de distance.

## Champ proche et champ lointain

$$\frac{p}{u} = \rho c\,\frac{jkr}{1 + jkr}$$

1. $kr \ll 1$ : champ proche, $u$ en quadrature avec $p$, énergie surtout réactive.
2. $kr = 1$, soit $r = \lambda/2\pi$ : déphasage de $45{}^\circ$.
3. $kr \gg 1$ : champ lointain, $p/u \to \rho c$, onde localement plane.

## Exemple : où commence le champ lointain

1. $kr = 1$ à $r = \lambda/2\pi$.
2. Dans l'air : 55 cm à 100 Hz, 5,5 cm à 1 kHz.
3. Dans l'eau à 100 Hz : 2,4 m.
4. Une mesure à 30 cm d'une petite source à 100 Hz est donc en champ proche. La relation $p = \rho c\,u$ n'y est pas valable. Le micro surestime alors l'intensité si on la calcule avec $p^2/\rho c$.

## Puissance et pression en champ libre

$$L_p = L_W - 20\log_{10} r - 11 + 10\log_{10} Q$$

1. Formule pour l'air, $r$ en mètres.
2. $Q$ : facteur de directivité ; $Q = 2$ sur un plan réfléchissant.

## Exemple : compresseur posé au sol

1. $L_W = 90$ dB, posé sur un sol dur ($Q = 2$), mesure à 5 m.
2. $L_p \approx 90 - 20\log_{10}5 - 11 + 3 \approx 68$ dB.
3. Le même compresseur dans un coin de mur ($Q = 8$) donnerait 74 dB.

## Divergence cylindrique

1. Source linéique (route, conduite) : amplitude en $1/\sqrt r$.
2. Le niveau perd $3\,\mathrm{dB}$ par doublement de distance.

## Exemple : route et machine

1. Route : 70 dB à 10 m. À 40 m : $70 - 3 \times 2 = 64$ dB.
2. Machine ponctuelle : 70 dB à 10 m. À 40 m : $70 - 6 \times 2 = 58$ dB.
3. Une route de longueur finie se comporte comme une ligne de près, et comme un point de loin (distance grande devant sa longueur).

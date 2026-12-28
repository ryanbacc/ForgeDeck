---
schema_version: 0
id: cours-antennes
type: cours
titre: Antennes
domaine: hydroacoustique
sous_domaine: antennes
niveau: 1
statut: brouillon
symboles: {lambda: onde, L: antenne, d: capteurs, 'N': nombre}
---

## Antenne linéaire

$N$ capteurs au pas $d$, longueur $L = Nd$. En pondération uniforme, voie dans l'axe (travers) :

$$\theta_{-3\,\mathrm{dB}} \approx 0{,}886\,\frac{\lambda}{L}$$

1. Premier lobe secondaire uniforme : $-13{,}3\,\mathrm{dB}$.
2. Plus l'antenne est longue en longueurs d'onde, plus le lobe est fin.

## Directivité et gain

1. Antenne linéaire, $L \gg \lambda$, bruit isotrope :

$$DI \approx 10\log_{10}\frac{2L}{\lambda}$$

2. Au pas $\lambda/2$, $DI \approx 10\log_{10} N$.
3. Le gain d'antenne $AG$ égale $DI$ si le bruit est isotrope et non corrélé d'un capteur à l'autre.

## Formation de voies

1. On retarde chaque capteur pour viser l'angle $\theta_0$, puis on somme.
2. Dépointer de $\theta_0$ par rapport au travers élargit le lobe d'un facteur $1/\cos\theta_0$.
3. Une pondération (Hann, Dolph-Tchebychev) abaisse les lobes secondaires et élargit le lobe principal.

## Lobes de réseau

Pas d'ambiguïté jusqu'au dépointage $\theta_0$ si :

$$d < \frac{\lambda}{1 + |\sin\theta_0|}$$

Pour dépointer partout : $d \le \lambda/2$.

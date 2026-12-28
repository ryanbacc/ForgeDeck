---
schema_version: 0
id: cours-mesure
type: cours
titre: Mesures acoustiques
domaine: acoustique
sous_domaine: mesure
niveau: 1
statut: brouillon
symboles: {u: vitesse, rho: fluide, p_2: micro, p_1: micro, t: temps, k: onde, K: erreur, S: aire, S_0: reference, r: distance}
---

## Microphones

1. Condensateur polarisé ou prépolarisé (électret). Sensibilité typique : 10 à 50 mV/Pa.
2. Champ libre : corrigé pour la perturbation qu'il crée lui-même. On le pointe vers la source (0°).
3. Pression : mesure la pression sur sa membrane. Pour les coupleurs et les parois.
4. Diffus (incidence aléatoire) : pour les salles réverbérantes.
5. Un micro de $1/2''$ perturbe le champ au-dessus de quelques kHz : le choix du type compte en haute fréquence.

## Sonomètre

1. Classes 1 et 2 (CEI 61672) : tolérances différentes.
2. Pondérations fréquentielles : A, C, Z. Pondérations temporelles : Fast (125 ms), Slow (1 s).
3. Bruits impulsionnels : utiliser $L_{Cpeak}$, pas Fast ni Slow.
4. Étalonnage avant et après chaque série : calibreur à 94 dB (1 Pa) ou 114 dB, à 1 kHz.

## Exemple : de la tension au niveau

1. Micro de sensibilité 50 mV/Pa. Tension efficace lue : 0,5 mV.
2. $p_\mathrm{eff} = 0{,}5/50 = 0{,}01$ Pa, soit $L_p \approx 54$ dB.
3. Avec le calibreur à 94 dB, on doit lire 50 mV. Si on lit 47 mV, la sensibilité réelle est 47 mV/Pa : l'écart de 0,5 dB se corrige.

## Intensimétrie

1. Sonde p-p : deux micros à distance $\Delta r$. $u \approx -\frac{1}{\rho}\int \frac{p_2 - p_1}{\Delta r}\,dt$.
2. Erreur de phase entre voies : limite en basse fréquence. Indice résiduel : $\delta_{pI0} = 10\log_{10}(k\Delta r/\varphi_e)$.
3. Mesure fiable si l'indice pression-intensité du champ $\delta_{pI}$ reste sous $\delta_{pI0} - K$ (K = 7 dB pour ±1 dB).
4. En haute fréquence : erreur de différence finie quand $k\Delta r$ n'est plus petit.

## Exemple : limite basse fréquence d'une sonde

1. Sonde avec entretoise $\Delta r = 12$ mm, erreur de phase $\varphi_e = 0{,}3^\circ$ (0,0052 rad).
2. À 100 Hz : $k\Delta r \approx 0{,}022$, $\delta_{pI0} \approx 6{,}2$ dB. Avec $K = 7$ dB, aucune mesure fiable.
3. À 1 kHz : $\delta_{pI0} \approx 16{,}2$ dB. Mesure à ±1 dB si $\delta_{pI} < 9{,}2$ dB.
4. Solution en basse fréquence : une entretoise plus longue (50 mm), ou une meilleure correction de phase.

## Puissance acoustique

1. Par la pression (ISO 3744) : $L_W = \bar L_p + 10\log_{10}(S/S_0)$, $S_0 = 1\,\mathrm{m^2}$, avec corrections de bruit de fond et d'environnement.
2. Par l'intensité (ISO 9614) : on intègre le flux d'intensité sur une surface fermée. Fonctionne in situ, avec un bruit de fond stationnaire.

## Exemple : puissance d'une machine posée au sol

1. Surface de mesure : demi-sphère de rayon 2 m. $S = 2\pi r^2 \approx 25{,}1\,\mathrm{m^2}$, soit $+14$ dB.
2. Niveau moyen sur la surface (après corrections) : 75 dB.
3. $L_W \approx 75 + 14 = 89$ dB.
4. Ce $L_W$ ne dépend pas de la salle. On peut l'utiliser pour prédire le niveau ailleurs.

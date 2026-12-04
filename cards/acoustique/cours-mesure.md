---
schema_version: 0
id: cours-mesure
type: cours
titre: Mesures acoustiques
domaine: acoustique
sous_domaine: mesure
niveau: 1
statut: brouillon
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

## Intensimétrie

1. Sonde p-p : deux micros à distance $\Delta r$. $u \approx -\frac{1}{\rho}\int \frac{p_2 - p_1}{\Delta r}\,dt$.
2. Erreur de phase entre voies : limite en basse fréquence. Indice résiduel : $\delta_{pI0} = 10\log_{10}(k\Delta r/\varphi_e)$.
3. Mesure fiable si l'indice pression-intensité du champ $\delta_{pI}$ reste sous $\delta_{pI0} - K$ (K = 7 dB pour ±1 dB).
4. En haute fréquence : erreur de différence finie quand $k\Delta r$ n'est plus petit.

## Puissance acoustique

1. Par la pression (ISO 3744) : $L_W = \bar L_p + 10\log_{10}(S/S_0)$, $S_0 = 1\,\mathrm{m^2}$, avec corrections de bruit de fond et d'environnement.
2. Par l'intensité (ISO 9614) : on intègre le flux d'intensité sur une surface fermée. Fonctionne in situ, avec un bruit de fond stationnaire.

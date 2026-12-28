---
schema_version: 0
id: cours-bruit-ambiant
type: cours
titre: Bruit ambiant et bruit propre
domaine: hydroacoustique
sous_domaine: bruit
niveau: 1
statut: brouillon
symboles: {B: bande, f_c: bande}
---

## Courbes de Wenz

1. Sous 10 Hz : turbulence océanique et sismique.
2. De 10 à 200 Hz environ : trafic maritime lointain.
3. De 500 Hz à 50 kHz environ : vent et état de mer (déferlement, bulles).
4. Au-dessus de 50 à 100 kHz : agitation thermique, croissance de 6 dB par octave.
5. La pluie et la biologie ajoutent des contributions locales.

## Niveau spectral et bandes

Le niveau spectral $N_s$ est donné en dB re 1 µPa²/Hz. Pour un spectre plat dans une bande de largeur $B$ :

$$L_B = N_s + 10\log_{10} B$$

1. Octave : $B \approx 0{,}707\,f_c$.
2. Tiers d'octave : $B \approx 0{,}232\,f_c$.

## Bruit rayonné et bruit propre

1. Bruit rayonné : ce que le porteur émet au loin. Il fait sa discrétion.
2. Bruit propre : ce que ses propres capteurs reçoivent. Il limite son sonar.
3. Le bruit propre contient le bruit d'écoulement sur le dôme, qui rayonne peu au loin.

## Signature

1. Raies : machines tournantes, hélice (fréquence de pale), auxiliaires.
2. Large bande : écoulement, cavitation, hélice.
3. Les raies servent à classer une cible ; la large bande sert à la détecter.

---
schema_version: 0
id: cours-guides
type: cours
titre: Guides d'ondes et conduits
domaine: acoustique
sous_domaine: guides
niveau: 2
statut: brouillon
symboles: {k: onde, X: chambre, m: guide, L: longueur, 'n': entier, a: cote, b: cote, f: frequence, c: son, f_c: coupure, D: diametre, z: axe, p: pression, U: debit}
---

## Modes d'un conduit

1. Parois rigides. Le champ est une somme de modes : profil transverse × onde axiale.
2. Nombre d'onde axial du mode $(m,n)$ :

$$k_z^2 = k^2 - k_{mn}^2$$

3. Conduit rectangulaire de côtés $a$, $b$ : $k_{mn} = \pi\sqrt{(m/a)^2 + (n/b)^2}$.
4. Conduit circulaire de rayon $a$ : $k_{mn} = j'_{mn}/a$, avec $j'_{mn}$ zéros de $J'_m$. Premier mode non plan : $j'_{11} = 1{,}841$.

## Fréquence de coupure

1. Le mode se propage si $k > k_{mn}$, soit $f > f_{mn} = c\,k_{mn}/2\pi$.
2. Rectangulaire : $f_c = c/2a$ (plus grand côté $a$).
3. Circulaire : $f_c = 1{,}841\,c/2\pi a$, soit environ $0{,}586\,c/D$.
4. Le mode plan $(0,0)$ n'a pas de coupure.

## Exemple : gaine de ventilation

1. Gaine circulaire de 30 cm de diamètre, air : $f_c \approx 0{,}586 \times 343/0{,}3 \approx 670$ Hz.
2. Gaine rectangulaire de 50 × 30 cm : $f_c = 343/(2 \times 0{,}5) \approx 343$ Hz.
3. Sous ces fréquences, un modèle 1D (onde plane) suffit. Au-dessus, il faut un modèle 3D ou statistique.

## Modes évanescents

1. Sous la coupure, $k_z$ est imaginaire. Le mode décroît en $e^{-|k_z| z}$ sans transporter d'énergie.
2. Loin de la coupure, il perd plusieurs dizaines de dB par diamètre.
3. Sous la première coupure, seule l'onde plane reste à quelques diamètres d'une source.

## Exemple : décroissance d'un mode coupé

1. Gaine circulaire, mode (1,1) excité à la moitié de sa coupure ($f = f_c/2$).
2. $|k_z| = k_{11}\sqrt{1 - 1/4} \approx 0{,}87\,k_{11}$.
3. Sur un diamètre ($z = 2a$) : $|k_z| z \approx 3{,}2$, soit environ −28 dB.
4. Un micro placé à deux diamètres d'un coude voit donc une onde plane presque pure.

## Vitesses

1. Vitesse de phase : $c_\varphi = c/\sqrt{1 - (f_c/f)^2}$, supérieure à $c$.
2. Vitesse de groupe : $c_g = c\sqrt{1 - (f_c/f)^2}$, inférieure à $c$.
3. $c_\varphi\,c_g = c^2$.

## Matrices de transfert

1. En onde plane, chaque élément relie $(p, U)$ entrée et sortie par une matrice 2×2.
2. On enchaîne les éléments par produit de matrices.
3. Chambre d'expansion de rapport de sections $m$ et de longueur $L$ :

$$TL = 10\log_{10}(1 + X)$$

$$X = \tfrac14\big(m - \tfrac1m\big)^2\sin^2 kL$$

4. Perte en transmission nulle quand $kL = n\pi$, maximale quand $kL = \pi/2 + n\pi$.
5. Ne pas confondre avec la perte d'insertion, qui dépend de la source et de la terminaison.

## Exemple : silencieux à chambre d'expansion

1. Tube de 5 cm, chambre de 15 cm de diamètre : $m = 9$. Longueur $L = 0{,}5$ m.
2. Maximum : $X = \tfrac14(9 - 1/9)^2 \approx 19{,}8$, soit $TL \approx 13{,}2$ dB.
3. Il apparaît à $f = c/(4L) \approx 172$ Hz, puis à 515 Hz, 858 Hz…
4. $TL = 0$ à 343 Hz, 686 Hz… : la chambre est alors transparente.
5. Pour combler ces trous : deux chambres de longueurs différentes, ou un tube prolongé dans la chambre.

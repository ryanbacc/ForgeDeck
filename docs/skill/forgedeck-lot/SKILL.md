---
name: forgedeck-lot
description: Produire un lot de 10 à 12 cartes ForgeDeck (dépôt ryanbacc/ForgeDeck) vérifiées, rendues et poussées. Utiliser pour « lot acoustique / modes », « fais des cartes », « continue les cartes ».
---

# Lot de cartes ForgeDeck

Ryan compte sur Claude pour produire les cartes. Objectif : des cartes justes, bien expliquées, sans redite ni oubli majeur, au moindre coût en tokens. Répondre en français, style simple (phrases courtes, voix active).

## 1. Mise en place (une fois par conversation)

1. Attacher le dépôt `ryanbacc/ForgeDeck` avec accès en écriture (outil `add_repo`, `access: push`), puis le cloner (`git clone --depth 1`).
2. Vérifier les dépendances en une commande : `python3 -c "import yaml, numpy, scipy"` et `python3 -c "import playwright"`. Installer ce qui manque (`pip install --break-system-packages …`). Si Chromium pour Playwright ne s'installe pas, le dire et sauter le point 2 de l'étape 6.
3. `python3 tools/build.py --couverture | grep -vE "^  ok"` : couverture par domaine, chapitre et notion.

## 2. Choisir la cible

- Si Ryan nomme un domaine ou un chapitre : le prendre.
- Sinon : **les bases d'abord**. Ordre : acoustique, vibrations, maths, mécanique, vibroacoustique, programmation, puis hydroacoustique et hélices. Dans le domaine, prendre le chapitre de base qui a le plus de notions non couvertes.
- Lire **seulement** la section du chapitre dans `docs/registre.md` (par exemple `sed -n '/^### acoustique \/ modes/,/^### /p' docs/registre.md`). Elle donne les notions numérotées (`·` couverte, `○` non couverte) et les cartes existantes. Ne pas relire `docs/programme/` ni `docs/format-carte.md` : le registre et ce skill suffisent.
- Les identifiants pris sont dans le registre.

## 3. Planifier le lot

- 10 à 12 cartes, sur 1 à 3 chapitres voisins. Une fiche de cours par chapitre s'il n'y en a pas.
- **Couvrir d'abord les notions `○`.** Puis approfondir les notions `·` avec un autre angle (autre type, autre régime, autre piège). Ne jamais reposer une question proche d'une carte du registre.
- **Aucun calcul à poser.** Chaque carte se répond de tête en 10 secondes environ (choix de Ryan, 2026-12-28). Pas de nouvelle carte `numerique` ni `ordre-grandeur`, sauf si la réponse se trouve de tête.
- Mélange : QCM **de compréhension** (tendance, ordre de grandeur, sens physique, méthode). 1 carte `code` si le chapitre s'y prête.
- **Carte de compréhension** : QCM niveau 1, sans calcul, tag `compréhension`. Chaque mauvais choix a un `pourquoi` qui corrige l'idée fausse.
- Niveaux 1 et 2 surtout ; niveau 3 pour quelques pièges.
- **Cartes dorées** : `cle: true` pour les notions vraiment centrales (2 à 4 par lot). Une carte dorée reçoit une animation (`widget` ou `widget_verso`) si l'animation aide vraiment à comprendre. Mettre le widget au verso s'il donne la réponse.
- **Au moins 90 % de cartes de base** : pas de `widget`. Un widget seulement pour un concept majeur qui se montre bien. `build.py` signale si la part de cartes riches dépasse 10 %.
- **Schéma au recto** : `schema: [paroi, bruit, plaque, air, plaque, calme]` dès que la situation est difficile à se représenter. Une ligne, sans donner la réponse. Liste : `docs/format-carte.md`, section 2.1.
- **Graphe à réglette au verso** : `graphe: {y: …, x: […], p: […], axe: …}` dès que la carte porte sur l'effet d'un paramètre (section 2.2). Vérifier que la courbe redonne la réponse de la carte.
- Ces deux modèles sont partagés et coûtent une ligne : la limite de 10 % ne les concerne pas. Ne jamais dessiner un SVG pour une seule carte.
- Identifiants : `<préfixe>-<chapitre court>-NNN`. Préfixes : `aco` acoustique, `vib` vibrations, `vac` vibroacoustique, `mat` maths, `prog` programmation, `hyd` hydroacoustique, `hel` hélices, `mec` mécanique. Fiches : `cours-<sujet>`.
- QCM : varier la place de la bonne réponse dans le fichier. L'appli mélange les choix, mais l'ordre du fichier reste celui de l'aperçu.

### Pédagogie (exigence de Ryan)

But : solidifier et élargir les connaissances d'un expert en vibroacoustique, et les ancrer à long terme. Comprendre ce qu'il y a derrière la formule, pas la réciter. Ryan découvre certaines notions : la réponse doit suffire pour les apprendre. Rubriques de `## Explication`, une à trois phrases courtes chacune :

1. **Le mot.** Définir le terme technique en quelques mots.
2. **L'image.** Une analogie concrète, en texte.
3. **Ce qui joue.** L'effet de chaque paramètre : « si on double X, Y fait… ». Dire aussi ce qui ne joue pas. Variantes : « La méthode », « Le sens de la formule ».
4. **La limite.** Où l'image ou la règle cesse d'être vraie, si cela compte.
5. **La même idée ailleurs.** Un lien avec un autre domaine, seulement s'il est vrai et utile (masse et inductance, salle et réservoir).

**Tout symbole est défini** (demande de Ryan). L'appli affiche une légende sous chaque formule, avec le nom et l'unité. Elle vient de `docs/symboles.yaml` :

1. Symbole à un seul sens : rien à écrire.
2. Symbole à plusieurs sens (`k`, `c`, `rho`, `eta`…) : la carte choisit, `symboles: {k: raideur, c: amortissement}`.
3. Symbole propre à une carte : texte libre, `symboles: {V: "vitesse mesurée (m/s)"}`. S'il peut resservir, l'ajouter au glossaire.
4. `build.py` refuse une carte dont un symbole n'est pas défini, et liste les sens possibles.
5. Une définition ne donne jamais la réponse : la légende s'affiche aussi au recto, quand il pose une formule.

Le calcul complet va dans `## Calcul` : l'appli le replie. Il sert à savoir le refaire.

**Tête du verso** : chaque carte du lot a une ligne dans `cards/idees.yaml` (`idee`, et `voir` si elle a une figure au verso). `idee` dit le pourquoi, sans formule, en 200 caractères au plus. L'appli reprend l'image de l'explication. Vérifier que `voir` correspond à la courbe.

### Convertir une carte de calcul

1. `docs/tri-cartes.md` liste les cartes de calcul. Celles qui restent portent `masque: true` : elles sont hors des sessions, mais un lien direct les ouvre.
2. Ne convertir une carte masquée que si aucune carte jouée ne couvre sa notion.
3. Écrire un lot en texte simple, puis `python3 tools/convertir.py lot.txt` (format en tête du script). L'ancien calcul et son contrôle sont repris tout seuls.
4. Relire l'ancien calcul : une erreur d'origine serait reprise aussi.

## 4. Calculer d'abord

Calculer **toutes** les valeurs de référence du lot dans **un seul** appel Python. Ne rédiger qu'ensuite, avec ces valeurs.

## 5. Rédiger

Écrire tous les fichiers dans **un seul message** (appels Write en parallèle). Un fichier = `cards/<domaine>/<id>.md`.

### Règles qui évitent les erreurs déjà rencontrées

1. Énoncé **autonome** : jamais « la carte précédente » (l'ordre est aléatoire).
2. YAML : mettre entre **guillemets doubles** tout texte qui contient « : ». Formules dans le YAML entre apostrophes : `'$\omega_0$'`.
3. Dans une formule (`$…$`) : jamais `·`, `×`, `µ`, `°`, `±`, `≈`. Écrire `{\cdot}`, `\times`, `\mu`, `{}^\circ`, `\pm`, `\approx`. Jamais d'exposant sans base : `20\,{}^\circ\mathrm{C}`, pas `20\,^\circ`.
4. Unités en romain : `\,\mathrm{Hz}`, `\mathrm{N{\cdot}s/m}`. Décimale française : `0{,}42`.
5. **Largeur** : une formule en bloc tient en environ 30 caractères affichés. Une idée par bloc `$$…$$`. Pas de `\qquad` entre deux formules : faire deux blocs.
6. Code des cartes `code` : lignes de 40 caractères au plus.
7. Références : ouvrages réels. Ne pas inventer de numéro de chapitre ; en cas de doute, citer l'ouvrage sans chapitre.
8. Chaque `numerique` et `ordre-grandeur` a une section `## Verification` qui définit `reponse`. Un QCM calculable définit `correct` (indice à partir de 0) et des `assert`.
9. Tout nouveau statut : `brouillon`. Ryan relit sur son téléphone.
10. Chaque carte déclare `notions: [n]` : numéros des puces du chapitre qu'elle couvre (voir le registre).

### Gabarit commun

````markdown
---
schema_version: 0
id: aco-db-001
type: numerique            # qcm | numerique | ordre-grandeur | code | cours
domaine: acoustique
sous_domaine: decibels     # slug d'un chapitre du programme
notions: [2]               # puces du chapitre couvertes (registre)
niveau: 1                  # 1, 2 ou 3
statut: brouillon
cours: cours-decibels      # optionnel
tags: [addition de niveaux]
symboles: {L: niveau}      # sens des symboles ambigus (docs/symboles.yaml)
# champs du type, voir ci-dessous
---

## Enonce
Contexte et données.

## Question
Une question courte.

## Formule
$$L = 10\log_{10}\sum 10^{L_i/10}$$

## Explication
Réponse développée, avec les valeurs. 3 à 6 phrases.

## En pratique
Une ou deux phrases d'application.

## Reference
Auteur, *Titre*, édition.

## Verification
```python
reponse = ...
```
````

### Champs par type

```yaml
# qcm : 2 à 6 choix, un seul correct ; « pourquoi » explique chaque erreur
choix:
  - texte: Divisée par 4
    detail: ≈ −6 dB          # optionnel
    correct: true
  - texte: Divisée par 2
    pourquoi: Explication de l'erreur.

# numerique
reponse: 1036.9
unite: '\mathrm{N{\cdot}s/m}'
tolerance: 2%

# ordre-grandeur
reponse: 1193
unite: '\mathrm{Hz}'
facteur: 2

# code (mode bug : ligne_bug ; mode sortie : sortie)
mode: bug
langage: python
ligne_bug: 7

# cours : pas de Question ni de notions ; sections libres, titres avec accents
titre: Niveaux en décibels
```

## 6. Contrôler

1. `python3 tools/build.py | grep -E "ERR|^       [^ ]|valide|Notions|riches"`. Corriger toute erreur, relancer.
2. `python3 tools/check_render.py <ids du lot>`. Il rend chaque carte (recto, verso) et chaque fiche à 360 et 412 px. Corriger : couper les formules trop larges, raccourcir le code, réparer le LaTeX resté brut.
3. Relire une fois chaque carte pour la physique : hypothèses dites, régime précisé, chiffres cohérents avec le script.
4. `reponse` : garder assez de chiffres. `build.py` refuse un écart de 0,2 % avec la valeur calculée (écrire 12.73, pas 12.7).

Ne pas écrire de script Playwright à la main. Ne faire de capture d'écran que si un contrôle échoue et que le message ne suffit pas.

## 7. Publier

1. `python3 tools/build.py` (met aussi à jour `app/sw.js` et `docs/registre.md`).
2. `git add -A`, commit avec un message qui liste les sujets du lot, et les lignes d'attribution demandées par le système.
3. `git -c push.negotiate=true push`.

## 8. Rendre compte à Ryan

Court :

1. Un tableau : N°, type, sujet en quelques mots.
2. Ce que les contrôles ont attrapé (une ligne par point).
3. Notions couvertes avant et après le lot, part de cartes riches.
4. Rappel : relire sur le téléphone (Accueil → « Relire les brouillons »).
5. Proposer le lot suivant selon l'ordre des bases.

## Économie de tokens

- Une conversation neuve par lot ou par deux lots.
- Ne pas relire un fichier qu'on vient d'écrire.
- Filtrer les sorties (`grep`, `sed -n`) : jamais la sortie complète de `build.py`, du registre ni de longs journaux.
- Un seul appel pour les calculs, un seul message pour l'écriture, un seul build après l'écriture.
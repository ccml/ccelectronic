---
titre: La résistance et la loi d'Ohm
description: "Combien de courant pour une tension donnée ? Une seule formule répond, et tu t'en serviras tous les jours."
niveau: decouverte
mise_a_jour: 2026-12-28
mots_cles: [résistance, loi d'Ohm, ohm, code couleur]
ordre: 5
objectifs:
  - expliquer ce qu'est la résistance d'un matériau
  - calculer $U$, $I$ ou $R$ quand on connaît les deux autres
  - lire la valeur d'une résistance grâce à ses anneaux de couleur
---

Branche un fil de cuivre sur une pile, et le courant s'emballe. Branche un morceau de plastique, et rien ne passe. Entre ces deux extrêmes, comment obtenir exactement 10 milliampères, ni plus ni moins ?

## Un frein au passage

En avançant dans un matériau, les électrons sont sans cesse freinés par les vibrations des atomes et par les défauts du métal. Ils y perdent de l'énergie, qui devient de la chaleur. Cette opposition au passage du courant s'appelle la :terme[résistance]{#resistance}.

Elle dépend de trois choses :

- **le matériau** : le cuivre freine très peu, le carbone bien davantage ;
- **la longueur** : deux fois plus long, deux fois plus de résistance ;
- **l'épaisseur** : une section deux fois plus grande, deux fois moins de résistance, comme un couloir large où l'on circule mieux.

Le même mot désigne aussi un **composant**, fabriqué pour opposer une résistance précise. C'est le plus courant de l'électronique.

## La loi d'Ohm

En 1827, le physicien allemand Georg Ohm publie une relation simple. Pour beaucoup de conducteurs, à température constante, si on double la tension, le courant double. Tension et courant sont **proportionnels**.

:::definition[Loi d'Ohm]
La tension aux bornes d'une résistance est égale au produit de sa résistance par l'intensité qui la traverse.
:::

$$
U = R \times I
$$

- $U$ : tension **aux bornes de la résistance**, en volts (V) ;
- $R$ : résistance, en :terme[ohms]{#ohm} (**Ω**) ;
- $I$ : intensité **qui la traverse**, en ampères (A).

La même relation s'écrit de trois façons, selon ce que tu cherches :

$$
U = R \times I \qquad I = \frac{U}{R} \qquad R = \frac{U}{I}
$$

Lis surtout celle du milieu. **Plus de tension, plus de courant. Plus de résistance, moins de courant.** Si un résultat contredit cette phrase, c'est qu'il y a une erreur de calcul.

## À toi de régler

Fais varier la tension, puis la résistance, et observe la droite. Avant chaque réglage, essaie de **prévoir** ce qui va se passer.

::composant{nom=loi-ohm}

Tu devrais remarquer trois choses. La droite passe toujours par zéro : sans tension, pas de courant. Changer la tension fait glisser le point le long de la droite. Changer la résistance modifie la pente : plus $R$ est grande, plus la droite est couchée.

## Calculer sans se tromper

Les résistances courantes vont de quelques ohms à quelques millions d'ohms. On utilise le **kilo-ohm** (1 kΩ = 1 000 Ω) et le **mégohm** (1 MΩ = 1 000 000 Ω).

**Exemple.** On branche une résistance de 1 kΩ sur une pile de 9 V. Quelle intensité la traverse ?

1. **Convertir** : 1 kΩ = 1 000 Ω.
2. **Choisir** la bonne forme : on cherche $I$, donc $I = U / R$.
3. **Calculer** : $I = 9 / 1000 = 0{,}009$ A.
4. **Exprimer** dans une unité commode : **9 mA**.

:::encadre[Raccourci de praticien]
Des volts divisés par des **kilo-ohms** donnent directement des **milliampères**. Ici, 9 V ÷ 1 kΩ = 9 mA. Tu l'utiliseras sans cesse.
:::

:::exercice
1. Une résistance de 470 Ω a 9 V à ses bornes. Quelle intensité la traverse ?
2. Tu veux exactement 20 mA sous 5 V. Quelle résistance faut-il ?
3. Une pile de 9 V, une lampe et un interrupteur forment une boucle. L'interrupteur est **ouvert**. Quelle est la tension aux bornes de la lampe ? Et aux bornes de l'interrupteur ? (On assimile la lampe à une résistance.)
:::

:::solution
**1.** $I = 9 / 470 \approx 0{,}019$ A, soit environ **19 mA**.

**2.** $R = U / I = 5 / 0{,}020 =$ **250 Ω**. Cette valeur n'existe pas dans la série la plus courante : on prendrait 270 Ω, un peu au-dessus, pour rester sous 20 mA.

**3.** Aucun courant ne circule, donc aux bornes de la lampe $U = R \times 0 =$ **0 V**. Ses deux bornes sont au même potentiel, et chaque côté de l'interrupteur est relié à une borne différente de la pile. On trouve donc **9 V** aux bornes de l'interrupteur ouvert.

La troisième question est essentielle : **une tension peut exister sans courant.** C'est le cas d'une prise murale où rien n'est branché.
:::

## Lire les anneaux de couleur

Les petites résistances sont trop fines pour qu'on y imprime un nombre lisible. On y peint des anneaux, où chaque couleur vaut un chiffre. Tu connais déjà ce code : c'est celui des modules de ce site.

![Code couleur : 0 noir, 1 brun, 2 rouge, 3 orange, 4 jaune, 5 vert, 6 bleu, 7 violet, 8 gris, 9 blanc. Exemple : rouge, rouge, brun, or donne 220 ohms à 5 pour cent près.](images/code-couleurs.svg)

Sur une résistance à quatre anneaux :

- les **deux premiers** donnent deux chiffres ;
- le **troisième** donne le nombre de zéros à ajouter ;
- le **quatrième**, souvent un peu écarté, donne la :terme[tolérance]{#tolerance} : or pour ±5 %, argent pour ±10 %.

Rouge, rouge, brun, or : 2, 2, puis un zéro. Cela fait **220 Ω, à 5 % près**, donc une valeur réelle entre 209 et 231 Ω. Beaucoup de résistances précises ont cinq anneaux : trois chiffres, les zéros, puis la tolérance.

:::piege
« Tous les composants suivent la loi d'Ohm. » Non. Elle vaut pour les résistances et les métaux à température constante. Une LED, par exemple, ne laisse presque rien passer sous une certaine tension, puis le courant grimpe d'un coup. On la traitera autrement.
:::

:::a-retenir
- La résistance freine le courant et transforme de l'énergie électrique en chaleur.
- $U = R \times I$, avec la tension aux bornes de la résistance et le courant qui la traverse.
- Toujours convertir en volts, ohms et ampères. Raccourci : V ÷ kΩ = mA.
- Une tension peut exister sans courant ; dans une résistance, pas de courant sans tension.
- La loi d'Ohm ne s'applique pas à tous les composants.
:::

La résistance transforme de l'énergie en chaleur. Assez pour se brûler les doigts, ou griller le composant ? Il est temps de parler de [puissance](/fondations/la-puissance-et-l-energie).

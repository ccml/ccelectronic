---
titre: La puissance et l'énergie
description: "Pourquoi un composant chauffe-t-il, et quand grille-t-il ? La puissance réunit tout ce que tu as appris dans ce module."
niveau: decouverte
mise_a_jour: 2026-12-28
mots_cles: [puissance, watt, énergie, joule, kilowattheure, effet Joule]
ordre: 6
objectifs:
  - distinguer la puissance de l'énergie
  - calculer une puissance avec $P = U \times I$
  - choisir une résistance qui ne grillera pas
---

Tu branches une résistance de 100 Ω sur une pile de 9 V. La loi d'Ohm annonce 90 mA, rien d'effrayant. Quelques secondes plus tard, une odeur de brûlé. Qu'a-t-on oublié de vérifier ?

## Puissance : un débit d'énergie

Une charge qui traverse un composant y cède de l'énergie. Toute la question est de savoir **à quelle vitesse**.

:::definition[Puissance]
Énergie transférée par seconde. On la note $P$ et on la mesure en :terme[watts]{#watt} (**W**). Un watt vaut un joule par seconde.
:::

On la trouve sans rien apprendre de nouveau. Souviens-toi de deux définitions :

- la tension est une énergie par charge : des **joules par coulomb** ;
- l'intensité est une charge par seconde : des **coulombs par seconde**.

Multiplie l'une par l'autre. Les coulombs se simplifient, il reste des joules par seconde, c'est-à-dire des watts :

$$
P = U \times I
$$

Reprends l'image de la chute d'eau. Sa force dépend à la fois de la **hauteur** (la tension) et du **débit** (l'intensité). Une haute cascade d'un mince filet et une petite chute d'un grand fleuve peuvent fournir la même puissance.

Cette formule vaut pour **tous** les composants traversés par un courant continu, y compris ceux qui ne suivent pas la loi d'Ohm.

## Le cas des résistances : l'effet Joule

Dans une résistance, toute la puissance reçue devient de la chaleur. C'est l':terme[effet Joule]{#effet-joule}, voulu dans un grille-pain et subi presque partout ailleurs.

En combinant $P = U \times I$ avec la loi d'Ohm, on obtient deux formes pratiques, valables pour les résistances seulement :

$$
P = R \times I^2 \qquad P = \frac{U^2}{R}
$$

Regarde les carrés : **si la tension double, la puissance est multipliée par quatre.** En effet, le courant double lui aussi. C'est ce qui surprend quand un montage prévu pour 5 V reçoit 10 V.

## Pourquoi la résistance a grillé

Chaque composant a une puissance maximale, au-delà de laquelle il s'échauffe trop et se détruit. Les petites résistances à fils les plus courantes supportent **0,25 W** (un quart de watt).

Calculons pour nos 100 Ω sous 9 V :

$$
P = \frac{9^2}{100} = \frac{81}{100} = 0{,}81\ \text{W}
$$

C'est plus de trois fois la limite. L'odeur de brûlé s'explique.

:::encadre[Règle d'atelier]
Choisis un composant qui supporte au moins **le double** de la puissance calculée. Pour une résistance d'un quart de watt, vise 0,125 W au plus : elle restera tiède et durera longtemps.
:::

:::piege
« Une résistance d'un demi-watt chauffe moins qu'une résistance d'un quart de watt. » À valeur et tension égales, elles dégagent **exactement la même chaleur** : $P = U^2 / R$ ne dépend pas de la taille du composant. Mais la plus grosse a plus de surface pour évacuer cette chaleur. Elle reste donc **moins chaude**. Les watts inscrits sur un composant disent ce qu'il supporte, pas ce qu'il consomme.
:::

Le réflexe à prendre comporte donc **deux** calculs : la loi d'Ohm pour le courant, puis la puissance pour l'échauffement.

## Énergie : la puissance qui dure

La puissance est une vitesse ; l'énergie est ce qui s'accumule au fil du temps :

$$
E = P \times t
$$

Avec des watts et des secondes, on obtient des joules. C'est la même grandeur que l'énergie $W$ de [la leçon sur la tension](/fondations/la-tension-electrique) ; on la note souvent $E$ pour ne pas la confondre avec le symbole du watt.

Le joule est minuscule à l'échelle d'une maison. Ta facture utilise le :terme[kilowattheure]{#kilowattheure} (**kWh**) : l'énergie d'un appareil de 1 000 W pendant une heure, soit 3,6 millions de joules.

:::piege
« Des kilowatts par heure. » Le kilowattheure est un **produit**, des kilowatts multipliés par des heures, pas une division. De même, un appareil très puissant peut consommer peu d'énergie s'il fonctionne peu de temps.
:::

:::exercice
1. Une LED est traversée par 20 mA, avec 2 V à ses bornes. Quelle puissance reçoit-elle ?
2. Tu veux relier une résistance d'un quart de watt directement à une pile de 9 V, en respectant la règle d'atelier. Quelle est la plus petite valeur acceptable ?
3. Qui consomme le plus d'énergie : une bouilloire de 2 000 W pendant 3 minutes, ou une box internet de 10 W pendant 24 heures ?
:::

:::solution
**1.** $P = U \times I = 2 \times 0{,}020 = 0{,}04$ W, soit **40 mW**.

**2.** On veut $P = U^2 / R \le 0{,}125$ W, donc $R \ge 81 / 0{,}125 = 648$ Ω. La valeur courante au-dessus est **680 Ω**. Vérification : $81 / 680 \approx 0{,}12$ W.

**3.** Bouilloire : 2 000 W × 0,05 h = 100 Wh. Box : 10 W × 24 h = 240 Wh. **La box consomme plus**, alors qu'elle est deux cents fois moins puissante.
:::

:::a-retenir
- La puissance est l'énergie transférée par seconde : $P = U \times I$, en watts.
- Dans une résistance, elle devient de la chaleur : $P = R \times I^2 = U^2 / R$.
- Doubler la tension aux bornes d'une résistance quadruple sa puissance.
- Vérifie toujours deux choses : le courant, puis la puissance. Garde une marge d'un facteur deux.
- L'énergie est la puissance multipliée par la durée : $E = P \times t$.
:::

Tu as maintenant les cinq grandeurs de base : charge, courant, tension, résistance et puissance. Avant d'attaquer [l'analyse des circuits](/circuits), prends le temps d'un bilan oral : essaie d'expliquer chacune à voix haute, sans regarder le cours.

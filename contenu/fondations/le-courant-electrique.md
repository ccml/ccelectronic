---
titre: Le courant électrique
description: Quand les charges avancent ensemble, un courant circule. On apprend à le définir, à le calculer et à ne pas se tromper de sens.
niveau: decouverte
mise_a_jour: 2026-12-28
mots_cles: [courant électrique, intensité, ampère, sens conventionnel, milliampère-heure]
ordre: 2
objectifs:
  - définir l'intensité et la calculer avec $I = Q / t$
  - distinguer le sens conventionnel du sens réel des électrons
  - expliquer pourquoi une lampe s'allume aussitôt alors que les électrons sont très lents
---

Quand tu appuies sur l'interrupteur, la lampe s'allume immédiatement, même à dix mètres. Les électrons foncent donc dans le fil ? Pas du tout : ils y avancent plus lentement qu'un escargot. Voyons comment les deux peuvent être vrais.

## Un mouvement d'ensemble

Dans un fil isolé, les électrons libres s'agitent au hasard. Il en passe autant vers la gauche que vers la droite : au total, rien ne se déplace. Relie le fil à une pile dans une boucle fermée, et une **dérive d'ensemble** s'ajoute à cette agitation. C'est un courant.

:::definition[Courant électrique]
Déplacement d'ensemble de charges électriques. Son :terme[intensité]{#intensite}, notée $I$, est la quantité de charge qui traverse une section du fil à chaque seconde.
:::

Imagine un péage d'autoroute. On n'y mesure ni la vitesse des voitures ni leur nombre total, mais **combien passent par seconde**. L'intensité est ce comptage, avec des charges à la place des voitures.

$$
I = \frac{Q}{t}
$$

- $I$ : intensité, en :terme[ampères]{#ampere} (**A**) ;
- $Q$ : charge qui est passée, en coulombs (C) ;
- $t$ : durée, en secondes (s).

Un ampère, c'est donc **un coulomb par seconde**.

## Des ordres de grandeur

Un ampère est déjà beaucoup pour un montage électronique. On y travaille surtout en **milliampères** (mA) : 1 A = 1 000 mA.

| Situation | Intensité typique |
| --- | --- |
| Montre à quartz | environ 0,001 mA |
| LED témoin | 5 à 20 mA |
| Téléphone en charge | 1 à 3 A |
| Bouilloire de 2 000 W | environ 9 A |
| Éclair d'orage | environ 30 000 A |

Convertis toujours en ampères avant d'appliquer une formule. Oublier cette étape donne un résultat mille fois trop grand ou trop petit : c'est l'erreur la plus fréquente des débutants.

## Dans quel sens ?

On savait produire des courants bien avant de connaître l'électron. Les physiciens ont donc choisi un sens par convention : **le courant va du + vers le − à l'extérieur de la pile**, comme si des charges positives se déplaçaient.

Plus tard, on a découvert que ce sont les électrons, négatifs, qui bougent dans les métaux. Repoussés par le − et attirés par le +, ils vont dans l'autre sens.

![Une pile alimente une lampe en circuit fermé. La flèche du courant va de la borne plus à la borne moins à travers la lampe, celle des électrons va dans l'autre sens.](images/sens-du-courant.svg)

Faut-il corriger la convention ? Non. Une charge négative qui va vers la gauche a le même effet, dans nos circuits, qu'une charge positive qui va vers la droite. Tout le monde utilise le :terme[sens conventionnel]{#sens-conventionnel}, y compris les symboles des composants. **Dans ce cours, « le courant » désigne toujours le sens conventionnel, du + vers le −.**

## Lents, et pourtant instantanés

Dans un fil de cuivre de 1 mm² parcouru par 1 A, les électrons dérivent d'environ **0,07 millimètre par seconde**. Il leur faudrait près de quatre heures pour parcourir un mètre.

La lampe s'allume pourtant tout de suite, parce que **le fil est déjà plein d'électrons**. Pense à un tuyau d'arrosage rempli d'eau : dès que tu ouvres le robinet, l'eau sort à l'autre bout. Ce n'est pas la goutte entrée au robinet, c'est celle qui attendait à la sortie. Dans le fil, l'ordre d'avancer se propage à une fraction importante de la vitesse de la lumière.

:::piege
« La lampe consomme du courant. » Non : **il en ressort exactement autant qu'il en entre**. Les charges ne disparaissent pas, tu l'as vu dans [la première leçon](/fondations/la-charge-electrique). Ce que la lampe prélève, c'est de l'énergie, pas des électrons.
:::

Conséquence pratique : dans une boucle unique, l'intensité est **la même en tout point**, avant comme après la lampe. Pour la mesurer, on ouvre la boucle et on y insère un :terme[ampèremètre]{#amperemetre}, que le courant doit traverser.

:::exercice
1. Il passe 3 coulombs dans un fil en 2 minutes. Quelle est l'intensité, en milliampères ?
2. Une batterie indique 3 000 mAh. Que veut dire ce nombre, et combien de temps peut-elle fournir 150 mA ?
:::

:::solution
**1.** La durée se convertit en secondes : 2 min = 120 s.
$I = 3 / 120 = 0{,}025$ A, soit **25 mA**.

**2.** Puisque $Q = I \times t$, des milliampères multipliés par des heures donnent une **charge** : la quantité que la batterie peut faire circuler. Durée : $t = 3000 / 150 =$ **20 heures**.

En coulombs, cela fait 3 A pendant 3 600 s, soit 10 800 C. En pratique, l'autonomie réelle est un peu plus faible.
:::

:::a-retenir
- L'intensité est un débit de charge : $I = Q / t$. Un ampère vaut un coulomb par seconde.
- Le sens conventionnel va du + vers le − à l'extérieur de la pile. Les électrons vont en sens inverse.
- Les électrons dérivent très lentement, mais ils démarrent presque tous en même temps.
- Un composant ne consomme pas de courant : il en sort autant qu'il en entre.
:::

Il reste une question : qu'est-ce qui pousse les charges à avancer ? C'est le rôle de [la tension](/fondations/la-tension-electrique).

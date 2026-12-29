---
titre: Les deux lois de Kirchhoff
description: "Rien ne se perd, ni les charges ni l'énergie. Ces deux idées deviennent les deux règles qui permettent d'analyser tous les circuits."
niveau: decouverte
mise_a_jour: 2026-12-29
mots_cles: [Kirchhoff, loi des nœuds, loi des mailles]
ordre: 1
objectifs:
  - reconnaître un nœud, une branche et une maille
  - trouver un courant inconnu avec la loi des nœuds
  - trouver une tension inconnue avec la loi des mailles
---

Un circuit d'ordinateur contient des milliards de composants. Combien de lois faut-il pour analyser ses connexions ? Deux. Et tu les connais déjà sans le savoir, car elles disent simplement que rien ne se perd.

## Nœud, branche, maille

Dans le module 1, nos circuits formaient une seule boucle. Dès qu'un fil se divise, il faut trois mots nouveaux :

- un :terme[nœud]{#noeud} est un point où se rejoignent **au moins trois** conducteurs ;
- une :terme[branche]{#branche} est un chemin entre deux nœuds, sans embranchement ;
- une :terme[maille]{#maille} est une boucle fermée, que l'on peut parcourir en revenant à son point de départ.

Pense à une carte routière : les nœuds sont les carrefours, les branches les routes, et une maille est une promenade qui te ramène chez toi.

## La loi des nœuds

Les charges ne disparaissent pas et ne s'accumulent pas dans un carrefour. Donc, à chaque instant :

:::definition[Loi des nœuds]
La somme des courants qui **entrent** dans un nœud est égale à la somme des courants qui en **sortent**.
:::

![À gauche, un nœud où entrent 30 milliampères et d'où sortent 12 et 18 milliampères. À droite, une boucle où la pile de 9 volts équivaut à la somme de 2, 4 et 3 volts aux bornes des trois composants.](images/kirchhoff.svg)

Sur le dessin de gauche, il entre 30 mA. Si 12 mA partent par une branche, il en reste forcément 18 pour l'autre :

$$
I_1 = I_2 + I_3 \qquad 30 = 12 + 18
$$

où $I_1$ est le courant qui entre, $I_2$ et $I_3$ ceux qui sortent, tous dans la même unité.

## La loi des mailles

Pars en randonnée et reviens à ton point de départ. Tu as peut-être beaucoup grimpé, mais tu as **descendu exactement autant**, puisque tu retrouves la même altitude.

Le :terme[potentiel]{#potentiel} est l'altitude des charges. Quand on fait le tour d'une boucle, on revient au même point, donc au même potentiel. Ce que la pile fait monter, les autres composants le font redescendre.

:::definition[Loi des mailles]
Le long d'une boucle, la somme des tensions qui font monter le potentiel est égale à la somme de celles qui le font descendre.
:::

Sur le dessin de droite, avec $U$ la tension de la pile et $U_1$, $U_2$, $U_3$ celles des trois composants, en volts :

$$
U = U_1 + U_2 + U_3 \qquad 9 = 2 + 4 + 3
$$

Cette loi exprime la conservation de l'énergie. Chaque coulomb reçoit 9 joules dans la pile, et les a tous rendus à son retour.

## Une méthode qui marche toujours

1. **Dessine** le schéma et repère les nœuds.
2. **Place une flèche** de courant dans chaque branche. Si tu ignores le sens, choisis-en un au hasard.
3. **Écris** la loi des nœuds, puis la loi des mailles.
4. **Complète** avec la loi d'Ohm pour les résistances.

:::encadre[Et si je me trompe de sens ?]
Aucune importance. Le calcul donnera un courant **négatif**, par exemple −5 mA. Cela signifie simplement que 5 mA circulent dans le sens opposé à ta flèche.
:::

:::piege
« Dans un nœud, le courant se partage toujours en parts égales. » Non. La loi des nœuds donne la **somme**, pas le partage. Le courant n'est divisé également que si les branches sont identiques.
:::

:::exercice
1. Dans un nœud entrent deux courants, 50 mA et 20 mA. Un premier fil en emporte 45 mA. Que passe-t-il dans le dernier fil ?
2. Une pile de 9 V alimente une résistance de 350 Ω et une LED, dans une seule boucle. La LED a 2 V à ses bornes. Quelle est la tension aux bornes de la résistance, et quel courant circule ?
:::

:::solution
**1.** Il entre 50 + 20 = 70 mA. Il en sort 45, donc le dernier fil emporte 70 − 45 = **25 mA**.

**2.** Loi des mailles : 9 = 2 + $U_R$, donc $U_R$ = **7 V**. Loi d'Ohm **sur la résistance** : $I = 7 / 350 = 0{,}02$ A, soit **20 mA**. La boucle est unique, donc la LED reçoit aussi 20 mA.

Remarque que l'on n'a pas eu besoin d'appliquer la loi d'Ohm à la LED, qui ne la suit pas. Les lois de Kirchhoff, elles, valent pour **tous** les composants.
:::

:::a-retenir
- Loi des nœuds : ce qui entre dans un nœud en ressort. C'est la conservation de la charge.
- Loi des mailles : autour d'une boucle, les montées et les descentes de potentiel se compensent. C'est la conservation de l'énergie.
- Un courant négatif circule dans le sens opposé à la flèche choisie.
- Ces lois valent pour tous les composants, même ceux qui ne suivent pas la loi d'Ohm.
:::

Appliquons-les au montage le plus simple : des [résistances placées l'une après l'autre](/circuits/les-resistances-en-serie).

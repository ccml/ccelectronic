---
titre: Les résistances en parallèle
description: "Offrir un second chemin au courant fait baisser la résistance totale. C'est surprenant, jusqu'à ce qu'on pense aux caisses d'un magasin."
niveau: decouverte
mise_a_jour: 2026-12-29
mots_cles: [parallèle, dérivation, résistance équivalente]
ordre: 3
objectifs:
  - reconnaître un montage en parallèle
  - calculer les courants et la résistance équivalente
  - simplifier un circuit qui mélange série et parallèle
---

Ajoute une résistance à un circuit, et le courant total peut **augmenter**. Comment un frein supplémentaire peut-il accélérer les choses ?

## Plusieurs chemins

Une seule caisse est ouverte au magasin, et la file avance lentement. Ouvre une deuxième caisse, même avec un caissier plus lent : au total, davantage de clients passent par minute. Un chemin de plus aide toujours.

:::definition[Montage en parallèle]
Des composants sont en :terme[parallèle]{#parallele}, ou en dérivation, quand leurs bornes sont reliées aux **deux mêmes points**. Ils ont donc **la même tension**.
:::

![Deux résistances R1 et R2 en parallèle sur une pile. Le courant total I se divise en I1 et I2 au nœud du haut, puis se reforme au nœud du bas.](images/parallele.svg)

Compare bien les deux montages :

| | Série | Parallèle |
| --- | --- | --- |
| Ce qui est commun | le courant | la tension |
| Ce qui se partage | la tension | le courant |
| Résistance équivalente | plus grande que la plus grande | plus petite que la plus petite |

## Calculer les courants

Chaque branche se calcule **séparément**, comme si l'autre n'existait pas. La loi des nœuds donne ensuite le total.

**Exemple.** Une pile de 6 V alimente une résistance de 300 Ω et une de 600 Ω, en parallèle.

1. Première branche : $I_1 = 6 / 300 = 0{,}02$ A, soit 20 mA.
2. Seconde branche : $I_2 = 6 / 600 = 0{,}01$ A, soit 10 mA.
3. Total fourni par la pile : 20 + 10 = **30 mA**.

La plus petite résistance laisse passer le plus grand courant. C'est l'inverse du montage en série, où la plus grande prenait la plus grande tension.

## La résistance équivalente

La pile fournit 30 mA sous 6 V. Pour elle, tout se passe comme avec une seule résistance de $6 / 0{,}03 =$ **200 Ω**, moins que chacune des deux.

En général, on additionne les courants : $I = U / R_1 + U / R_2$. En divisant tout par $U$ :

$$
\frac{1}{R_{eq}} = \frac{1}{R_1} + \frac{1}{R_2}
$$

Pour **deux** résistances, on peut écrire cette forme plus pratique, « le produit divisé par la somme » :

$$
R_{eq} = \frac{R_1 \times R_2}{R_1 + R_2}
$$

Vérifions : $300 \times 600 / (300 + 600) = 180\,000 / 900 = 200$ Ω. C'est bien le même résultat.

:::encadre[Deux raccourcis]
- Deux résistances **identiques** en parallèle valent la moitié de l'une d'elles. Trois identiques, le tiers.
- Le résultat est **toujours plus petit que la plus petite** des résistances. Si ce n'est pas le cas, reprends ton calcul.
:::

:::piege
« Si j'ajoute une branche, les autres reçoivent moins de courant. » Avec une bonne source, non : chaque branche garde sa tension, donc son courant. C'est la **source** qui fournit davantage. Voilà pourquoi allumer une lampe chez toi n'éteint pas les autres, et pourquoi trop d'appareils sur une même multiprise la font chauffer dangereusement.
:::

## Mélanger les deux

La plupart des circuits combinent série et parallèle. La méthode consiste à **simplifier par étapes** : on remplace un groupe par sa résistance équivalente, on redessine, et on recommence.

:::exercice
Une pile de 9 V alimente une résistance de 100 Ω, **suivie** de deux résistances en parallèle, de 300 Ω et 600 Ω.

1. Quelle est la résistance équivalente de l'ensemble ?
2. Quel courant la pile fournit-elle ?
3. Quel courant traverse chaque résistance ?
:::

:::solution
**1.** Le groupe en parallèle vaut 200 Ω, comme dans l'exemple. Il est en série avec 100 Ω, donc $R_{eq} = 100 + 200 =$ **300 Ω**.

**2.** $I = 9 / 300 = 0{,}03$ A, soit **30 mA**.

**3.** Tout ce courant traverse la résistance de 100 Ω, qui a donc 100 × 0,03 = 3 V à ses bornes. D'après la loi des mailles, il reste 9 − 3 = 6 V pour le groupe en parallèle. On trouve 6 / 300 = **20 mA** et 6 / 600 = **10 mA**.

Vérification au nœud : 20 + 10 = 30 mA.
:::

:::a-retenir
- En parallèle : les mêmes deux points, donc la même tension.
- Les courants des branches s'additionnent, et la plus petite résistance prend le plus grand courant.
- La résistance équivalente est toujours plus petite que la plus petite des branches.
- Pour un circuit mixte, simplifie groupe par groupe.
:::

En combinant deux résistances en série, on peut aussi fabriquer la tension de son choix. C'est le montage le plus utile de l'électronique : [le diviseur de tension](/circuits/le-diviseur-de-tension).

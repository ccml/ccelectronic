---
titre: Le circuit et son schéma
description: "Un courant a besoin d'une boucle fermée. On apprend à la dessiner, à lire les symboles et à reconnaître les deux accidents classiques."
niveau: decouverte
mise_a_jour: 2026-12-28
mots_cles: [circuit, schéma, symbole, interrupteur, court-circuit]
ordre: 4
objectifs:
  - expliquer pourquoi il faut une boucle fermée
  - lire les symboles de base d'un schéma
  - distinguer un circuit ouvert d'un court-circuit, et dire lequel est dangereux
---

Tu as une pile, une ampoule et un seul fil. Peux-tu allumer l'ampoule ? Oui, mais beaucoup de gens s'y cassent les dents, parce qu'ils relient la pile à l'ampoule comme on relie un robinet à un seau. Or l'électricité ne se verse pas : elle tourne.

## Une boucle, toujours

Les charges ne peuvent ni s'accumuler ni disparaître en chemin. Pour qu'elles avancent durablement, il leur faut un chemin qui part d'une borne de la pile et **revient à l'autre**.

:::definition[Circuit électrique]
Ensemble de composants reliés par des conducteurs et formant au moins une boucle fermée qui passe par une source, comme une pile.
:::

Avec un seul fil, la solution est donc de poser le plot de l'ampoule directement sur une borne de la pile, et de relier son culot métallique à l'autre borne avec le fil. La boucle est fermée, l'ampoule s'allume.

Un circuit simple comporte trois éléments :

1. une **source** (pile, port USB), qui donne de l'énergie aux charges ;
2. un **récepteur** (lampe, moteur, résistance), qui transforme cette énergie en lumière, en mouvement ou en chaleur ;
3. des **conducteurs**, qui ferment la boucle.

## Le langage des schémas

Dessiner une vraie pile et de vraies ampoules serait long et confus. On utilise donc un :terme[schéma]{#schema}, où chaque composant a son symbole.

![Symboles de base : pile avec un long trait pour le plus, résistance en rectangle, interrupteur ouvert, lampe en cercle barré d'une croix, LED en triangle avec deux flèches, masse en traits décroissants.](images/symboles.svg)

Trois remarques :

- **Pile** : le trait long est le +, le trait court le −.
- **Résistance** : un rectangle en Europe. Les documents américains la dessinent en zigzag ; c'est le même composant.
- **LED** : c'est un composant à sens unique. Le triangle pointe dans le sens où le courant peut passer.

Un schéma montre **ce qui est relié à quoi**, pas la position réelle des objets. Les traits sont des conducteurs supposés parfaits : tous les points reliés par un même trait sont au **même potentiel**. On peut donc allonger, plier ou déplacer un trait sans rien changer au circuit.

:::encadre[Un point qui compte]
Quand deux traits se croisent, un point noir indique qu'ils sont reliés. Sans point, ils se croisent sans se toucher, comme une route qui passe sur un pont.
:::

## Ouvert ou fermé

Un :terme[interrupteur]{#interrupteur} sert simplement à couper la boucle.

![À gauche, l'interrupteur est ouvert, la boucle est coupée et la lampe est éteinte. À droite, il est fermé, le courant circule et la lampe est allumée.](images/ouvert-ferme.svg)

- **Interrupteur ouvert** : la boucle est coupée. Aucun courant ne circule, **nulle part** dans cette boucle.
- **Interrupteur fermé** : la boucle est complète. Le courant circule partout.

Attention au vocabulaire, inverse de celui de l'eau : un robinet *ouvert* laisse passer l'eau, un interrupteur *ouvert* bloque le courant. Pense plutôt à un pont-levis. Quand il s'ouvre, on ne passe plus.

Comme l'intensité est la même dans toute la boucle, l'interrupteur coupe la lampe **qu'il soit placé avant ou après elle**.

## Le court-circuit

Que se passe-t-il si un fil relie directement les deux bornes de la pile ? La boucle est fermée, mais sans récepteur pour limiter le courant. C'est un :terme[court-circuit]{#court-circuit} : l'intensité devient très grande, la pile et le fil chauffent. Avec une batterie au lithium, cela peut aller jusqu'à l'incendie.

| | Circuit ouvert | Court-circuit |
| --- | --- | --- |
| Boucle | coupée | fermée, sans récepteur |
| Courant | nul | très grand |
| Conséquence | rien ne marche | échauffement, danger |

**Règle d'atelier : vérifie ton montage avant de brancher la source, et débranche-la avant de le modifier.**

:::exercice
Une pile, une lampe et un interrupteur fermé forment une boucle. La lampe brille. Tu ajoutes un fil qui relie directement les deux bornes **de la lampe**. Que se passe-t-il ?
:::

:::solution
La lampe **s'éteint**, et la pile se retrouve en court-circuit.

Le fil met les deux bornes de la lampe au même potentiel. La tension à ses bornes devient presque nulle, et plus rien n'y pousse le courant. Celui-ci passe par le fil, sans récepteur pour le limiter : la pile chauffe. Il faut ouvrir l'interrupteur tout de suite.
:::

:::a-retenir
- Un courant durable exige une boucle fermée, d'une borne de la source à l'autre.
- Un schéma montre les liaisons, pas la disposition. Un même trait est partout au même potentiel.
- Interrupteur ouvert : pas de courant. Interrupteur fermé : le courant passe.
- Un court-circuit relie les bornes de la source sans récepteur : courant énorme, danger.
:::

Nous venons de dire qu'un récepteur « limite » le courant. De combien ? C'est la question à laquelle répond [la loi d'Ohm](/fondations/la-loi-d-ohm).

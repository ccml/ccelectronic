---
titre: La tension électrique
description: Le volt mesure l'énergie donnée à chaque charge entre deux points. C'est la notion la plus mal comprise de l'électricité, prenons le temps.
niveau: decouverte
mise_a_jour: 2026-12-28
mots_cles: [tension, volt, potentiel, masse, voltmètre]
ordre: 3
objectifs:
  - définir la tension comme une énergie par charge
  - expliquer pourquoi une tension se mesure toujours entre deux points
  - utiliser la masse comme référence, et calculer une tension entre deux points
---

Un oiseau se pose sur une ligne à 20 000 volts et repart en pleine forme. Comment est-ce possible ? Parce qu'une tension n'existe jamais « en un point ». Quand cette phrase te paraîtra évidente, tu auras compris la tension.

## Ce qui met les charges en mouvement

Une bille posée sur une table horizontale ne bouge pas. Incline la table, et elle roule vers le bas. Ce n'est pas l'altitude de la table qui compte, mais la **différence** de hauteur entre ses deux bords.

Pour les charges, l'équivalent de l'altitude s'appelle le :terme[potentiel électrique]{#potentiel}. La différence de potentiel entre deux points s'appelle la tension.

![Analogie : une pompe remonte de l'eau en haut d'une pente et l'eau redescend en faisant tourner une roue, comme la pile élève les charges et la lampe récupère leur énergie.](images/analogie-hauteur.svg)

Une pile joue le rôle d'une pompe. Elle remonte sans cesse les charges au potentiel élevé (borne +), d'où elles redescendent à travers le circuit jusqu'au potentiel bas (borne −). En descendant, elles cèdent leur énergie : à la lampe, au moteur, à la résistance.

## Le volt : une énergie par charge

Précisons l'idée. L'énergie se mesure en :terme[joules]{#joule} (**J**) : soulever une petite pomme d'un mètre en demande environ un.

:::definition[Tension électrique]
Énergie échangée par chaque coulomb de charge qui passe d'un point à un autre. On la note $U$ (ou $V$ dans les documents anglophones) et on la mesure en :terme[volts]{#volt} (**V**).
:::

$$
U = \frac{W}{Q}
$$

- $U$ : tension, en volts (V) ;
- $W$ : énergie échangée, en joules (J) ;
- $Q$ : charge transportée, en coulombs (C).

Un volt, c'est donc **un joule par coulomb**. Une pile de 9 V donne 9 joules à chaque coulomb qui la traverse. Une pile de 1,5 V n'en donne que 1,5.

| Source | Tension |
| --- | --- |
| Pile AA alcaline | 1,5 V |
| Broche de nombreux microcontrôleurs | 3,3 V |
| Port USB standard | 5 V |
| Batterie de voiture | environ 12 V |
| Prise de courant en Europe | 230 V |

## Toujours entre deux points

Demander « quelle est la tension de ce point ? » revient à demander « quelle est la distance de Bruxelles ? ». Il manque la moitié de la question : par rapport à quoi ?

On note $U_{AB}$ la tension **entre A et B** :

$$
U_{AB} = V_A - V_B
$$

où $V_A$ et $V_B$ sont les potentiels des deux points. Si on échange les points, le signe change : $U_{BA} = -U_{AB}$. C'est ce qui arrive quand on inverse les fils d'un voltmètre : il affiche une valeur négative, sans aucun dommage.

Voilà pourquoi l'oiseau s'en sort. Ses deux pattes sont sur **le même fil**, presque au même potentiel. La tension entre elles est quasi nulle, et rien ne pousse un courant dangereux à travers lui. S'il touchait en même temps un autre fil ou le pylône relié au sol, ce serait tout différent.

:::piege
« La tension traverse la lampe. » Non : **le courant traverse, la tension existe entre deux bornes.** On dit « 20 mA *dans* la LED » et « 2 V *aux bornes de* la LED ». Employer les bons mots évite bien des erreurs de raisonnement.
:::

Pour la même raison, un :terme[voltmètre]{#voltmetre} se branche en touchant **deux points**, sans rien couper. L'ampèremètre, lui, s'insère dans la boucle.

## La masse, notre niveau de la mer

Pour donner l'altitude d'une montagne en un seul nombre, on s'est mis d'accord sur une référence : le niveau de la mer. En électronique, on choisit un point du circuit et on décide que son potentiel vaut 0 V. C'est la :terme[masse]{#masse} (*ground*, notée **GND**).

C'est souvent la borne − de la pile. Quand un schéma indique « 5 V » en un point, il faut toujours lire « 5 V **par rapport à la masse** ».

La masse n'est pas forcément reliée au sol. Une lampe de poche a une masse, sans être branchée à la terre.

:::exercice
Dans un montage, le point A est à 9 V et le point B à 4 V par rapport à la masse.

1. Combien vaut $U_{AB}$ ? Et $U_{BA}$ ?
2. Une pile de 9 V fait circuler 2 coulombs. Quelle énergie a-t-elle fournie ?
:::

:::solution
**1.** $U_{AB} = V_A - V_B = 9 - 4 =$ **5 V**, et $U_{BA} = 4 - 9 =$ **−5 V**.

**2.** De $U = W / Q$ on tire $W = U \times Q = 9 \times 2 =$ **18 joules**.
:::

:::encadre[Et le danger ?]
C'est le courant à travers le corps qui blesse, mais c'est la tension qui le provoque. Les piles et l'USB 5 V de ce cours sont sans danger pour une peau intacte. Le **secteur à 230 V peut tuer** : on n'y touche jamais. Méfie-toi aussi des piles et des batteries en court-circuit, qui peuvent chauffer et brûler même sous une faible tension.
:::

:::a-retenir
- La tension est une énergie par charge : $U = W / Q$. Un volt vaut un joule par coulomb.
- Elle existe toujours **entre deux points** : c'est une différence de potentiel.
- Le courant traverse un composant, la tension se mesure à ses bornes.
- La masse est le point de référence, à 0 V par convention.
:::

Tu sais ce qui pousse les charges (la tension) et ce qui en résulte (le courant). Encore faut-il leur offrir un chemin : voici [ton premier circuit](/fondations/le-circuit-et-son-schema).

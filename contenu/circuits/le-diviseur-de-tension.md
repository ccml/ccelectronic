---
titre: Le diviseur de tension
description: "Deux résistances suffisent pour fabriquer une tension plus petite. Ce montage est partout, du bouton de volume aux capteurs."
niveau: decouverte
mise_a_jour: 2026-12-29
mots_cles: [diviseur de tension, potentiomètre, photorésistance]
ordre: 4
objectifs:
  - calculer la tension de sortie d'un diviseur
  - expliquer comment un capteur produit une tension
  - reconnaître la limite du montage quand on y branche quelque chose
---

Tu as une pile de 9 V et il te faut 6 V. Tu connais déjà la solution : deux résistances en série se partagent la tension. Il suffit de choisir le partage, et de se servir au milieu.

## Le montage

:::definition[Diviseur de tension]
Deux résistances en série sur une source. La tension de sortie se prend **aux bornes de l'une d'elles**, en général celle qui est reliée à la masse.
:::

![Diviseur de tension : une pile alimente R1 puis R2. La sortie est prise entre le point milieu et la masse, donc aux bornes de R2.](images/diviseur.svg)

Cherchons la tension de sortie $U_s$ à partir de la tension d'entrée $U_e$, en volts.

1. Le courant commun vaut $I = U_e / (R_1 + R_2)$.
2. La sortie est la tension aux bornes de $R_2$ : $U_s = R_2 \times I$.

En combinant les deux :

$$
U_s = U_e \times \frac{R_2}{R_1 + R_2}
$$

Lis cette formule en mots : **la sortie est la part de $R_2$ dans le total**. Si $R_2$ représente les deux tiers de la résistance totale, elle reçoit les deux tiers de la tension.

**Exemple.** Avec 9 V, $R_1$ = 1 kΩ et $R_2$ = 2 kΩ, la sortie vaut 9 × 2 / 3 = **6 V**.

Remarque que seules les **proportions** comptent. 10 kΩ et 20 kΩ donneraient aussi 6 V, avec dix fois moins de courant.

## Un partage réglable

Un :terme[potentiomètre]{#potentiometre} est une résistance à trois bornes, munie d'un contact mobile. En tournant le bouton, tu augmentes une des deux parties et tu diminues l'autre d'autant. C'est un diviseur dont on règle le partage, comme le bouton de volume de nombreux amplificateurs.

## Un capteur, tout simplement

Remplace une des deux résistances par un composant dont la valeur dépend du monde extérieur. Une :terme[photorésistance]{#photoresistance} freine beaucoup dans le noir et peu en pleine lumière. La sortie du diviseur **varie donc avec la lumière** : tu viens de fabriquer un capteur. Un microcontrôleur saura lire cette tension dans le module 7.

## La limite : dès qu'on se sert

Fais l'expérience. Choisis tes résistances, puis coche la case pour brancher un appareil de 1 kΩ sur la sortie.

::composant{nom=diviseur}

La tension de sortie **s'effondre**, surtout avec de grandes résistances. Pourquoi ? L'appareil branché, qu'on appelle la :terme[charge]{#charge-montage}, vient se placer en parallèle avec $R_2$. L'ensemble a une résistance plus petite, donc sa part de la tension diminue.

Reprenons 9 V, 1 kΩ et 2 kΩ, et branchons une charge de 2 kΩ. $R_2$ et la charge valent ensemble 1 kΩ, et la sortie tombe de 6 V à 9 × 1 / 2 = **4,5 V**.

:::encadre[Règle d'atelier]
La sortie reste presque inchangée si la charge vaut **au moins dix fois** $R_2$. Avec 20 kΩ au lieu de 2 kΩ, l'exemple donne 5,8 V au lieu de 6.
:::

:::piege
« Un diviseur peut alimenter un moteur ou une lampe. » Non : ce sont des charges de faible résistance, qui font s'effondrer la sortie. Le diviseur sert à fournir une **information**, comme une mesure ou un réglage, pas de la puissance. Pour alimenter un appareil, on utilise un régulateur.
:::

:::exercice
1. Tu veux obtenir 3 V à partir de 9 V, avec $R_2$ = 1 kΩ. Quelle valeur faut-il pour $R_1$ ?
2. Une photorésistance prend la place de $R_1$, sous 5 V, avec $R_2$ = 10 kΩ. Elle vaut 1 kΩ en pleine lumière et 100 kΩ dans le noir. Quelle est la sortie dans les deux cas ?
:::

:::solution
**1.** $R_2$ doit recevoir un tiers de la tension, donc représenter un tiers du total. Le total vaut 3 kΩ, et $R_1$ = **2 kΩ**. Vérification : 9 × 1 / 3 = 3 V.

**2.** En pleine lumière : 5 × 10 / (1 + 10) ≈ **4,5 V**. Dans le noir : 5 × 10 / (100 + 10) ≈ **0,45 V**. La tension monte avec la lumière.
:::

:::a-retenir
- Un diviseur donne une fraction de la tension d'entrée : la part de $R_2$ dans le total.
- Seul le rapport des résistances fixe la tension.
- Avec un capteur à la place d'une résistance, il transforme une grandeur physique en tension.
- La charge doit être au moins dix fois plus grande que $R_2$, sinon la sortie s'effondre.
:::

Tous ces calculs demandent maintenant à être vérifiés dans la réalité. Il te faut un instrument : [le multimètre](/circuits/le-multimetre).

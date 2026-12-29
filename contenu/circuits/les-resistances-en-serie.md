---
titre: Les résistances en série
description: "Placées l'une après l'autre, les résistances s'additionnent et se partagent la tension. Voici pourquoi, et dans quelles proportions."
niveau: decouverte
mise_a_jour: 2026-12-29
mots_cles: [série, résistance équivalente]
ordre: 2
objectifs:
  - reconnaître un montage en série
  - calculer la résistance équivalente et le courant
  - prévoir comment la tension se partage
---

Il te faut une résistance de 440 Ω et ton tiroir ne contient que des 220 Ω. Faut-il en commander ? Non : mets-en deux bout à bout.

## Un seul chemin

:::definition[Montage en série]
Des composants sont en :terme[série]{#serie} quand ils se suivent sur un même chemin, sans embranchement entre eux. Ils sont donc traversés par **le même courant**.
:::

C'est le signe qui ne trompe pas. Suis le fil du doigt en sortant du premier composant : si tu arrives au second sans rencontrer de nœud, ils sont en série.

![Deux résistances R1 et R2 en série sur une pile équivalent à une seule résistance de valeur R1 plus R2.](images/serie.svg)

## Elles s'additionnent

Démontrons-le avec ce que tu sais déjà. Soit $I$ le courant commun, en ampères.

1. Loi d'Ohm : $U_1 = R_1 \times I$ et $U_2 = R_2 \times I$.
2. Loi des mailles : $U = U_1 + U_2$.
3. On remplace : $U = R_1 \times I + R_2 \times I = (R_1 + R_2) \times I$.

La pile « voit » donc une seule résistance, appelée :terme[résistance équivalente]{#resistance-equivalente} et notée $R_{eq}$, en ohms :

$$
R_{eq} = R_1 + R_2
$$

C'est logique : la résistance augmente avec la longueur, et deux résistances bout à bout forment un chemin plus long. La formule se prolonge à trois, dix ou cent résistances.

## Elles se partagent la tension

Le courant étant commun, la loi d'Ohm donne une conclusion simple : **la plus grande résistance prend la plus grande part de la tension**. Une résistance deux fois plus grande a deux fois plus de volts à ses bornes.

**Exemple.** Une pile de 9 V alimente trois résistances en série : 100 Ω, 220 Ω et 130 Ω.

1. **Résistance totale** : 100 + 220 + 130 = 450 Ω.
2. **Courant** : $I = 9 / 450 = 0{,}02$ A, soit 20 mA partout.
3. **Tensions** : 100 × 0,02 = 2 V ; 220 × 0,02 = 4,4 V ; 130 × 0,02 = 2,6 V.
4. **Vérification** : 2 + 4,4 + 2,6 = **9 V**. La loi des mailles est respectée.

Ne saute jamais la quatrième étape : elle te dit aussitôt si tu t'es trompé.

:::encadre[Deux lampes identiques]
Voilà pourquoi deux lampes identiques en série prennent chacune la moitié de la tension de la pile. Si l'une des deux casse, la boucle est coupée et **l'autre s'éteint aussi**. C'était le défaut des anciennes guirlandes de Noël.
:::

:::piege
« La première résistance reçoit le plus de tension, car le courant l'atteint d'abord. » Non : l'ordre ne compte pas. Échange deux résistances en série, et ni le courant, ni la tension aux bornes de chacune ne changent.
:::

:::exercice
Une source USB de 5 V alimente une résistance de 150 Ω et une de 100 Ω, en série.

1. Calcule le courant et la tension aux bornes de chacune.
2. Laquelle chauffe le plus ?
:::

:::solution
**1.** $R_{eq} = 150 + 100 = 250$ Ω, donc $I = 5 / 250 = 0{,}02$ A, soit **20 mA**. Les tensions valent 150 × 0,02 = **3 V** et 100 × 0,02 = **2 V**. Vérification : 3 + 2 = 5 V.

**2.** $P = U \times I$ : 3 × 0,02 = 0,06 W pour la première, 2 × 0,02 = 0,04 W pour la seconde. **La plus grande chauffe le plus**, car le courant est le même et sa tension est plus élevée.
:::

:::a-retenir
- En série : un seul chemin, donc le même courant partout.
- Les résistances s'additionnent : le total est plus grand que chacune d'elles.
- La tension se partage en proportion des résistances.
- L'ordre des composants ne change rien.
- Si un composant en série est coupé, tout s'arrête.
:::

Chez toi, éteindre une lampe n'éteint pourtant pas les autres. Elles sont branchées autrement : [en parallèle](/circuits/les-resistances-en-parallele).

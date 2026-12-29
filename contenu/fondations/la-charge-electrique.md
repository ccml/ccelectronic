---
titre: La charge électrique
description: D'où vient l'électricité ? De l'atome. On y découvre la charge, et la raison pour laquelle le cuivre conduit et le plastique isole.
niveau: decouverte
mise_a_jour: 2026-12-28
mots_cles: [charge électrique, électron, proton, coulomb, conducteur, isolant]
ordre: 1
objectifs:
  - expliquer ce qu'est une charge électrique, et citer ses deux signes
  - relier le coulomb à un nombre d'électrons
  - dire pourquoi un matériau est conducteur ou isolant
---

Frotte un ballon de baudruche contre un pull en laine, puis approche-le de petits bouts de papier : ils sautent vers lui. Rien ne les touche, et pourtant une force les attire. D'où vient-elle ?

## Une propriété de la matière

Toute la matière est faite d':terme[atomes]{#atome}. Un atome comporte un noyau, qui contient des **protons** et le plus souvent des **neutrons**, entouré d'**électrons**.

Deux de ces particules exercent des forces l'une sur l'autre à distance. On dit qu'elles portent une :terme[charge électrique]{#charge}.

:::definition[Charge électrique]
Propriété de certaines particules qui les fait s'attirer ou se repousser. Elle existe en deux signes : **positif** pour le proton, **négatif** pour l'électron. Le neutron n'en porte pas. On la note $Q$.
:::

La règle tient en une phrase : **les charges de même signe se repoussent, les charges de signes contraires s'attirent.** C'est cette attraction qui retient les électrons autour du noyau.

![Un atome simplifié : des électrons négatifs autour d'un noyau positif. À droite, deux charges de même signe se repoussent et deux charges de signes contraires s'attirent.](images/charges.svg)

En simplifiant un peu, on dessine les électrons comme des billes en orbite. La physique quantique en donne une image plus subtile, mais celle-ci suffit pour la suite.

:::encadre[Pourquoi « négatif » ?]
Il ne manque rien à l'électron. Au XVIIIe siècle, Benjamin Franklin a nommé les deux sortes de charges « plus » et « moins », bien avant la découverte de l'électron en 1897. Ce choix aurait pu être l'inverse, et il aura une conséquence amusante dans [la leçon sur le courant](/fondations/le-courant-electrique).
:::

## Un équilibre facile à rompre

Un atome possède normalement autant d'électrons que de protons. Les charges se compensent : il est **neutre**. C'est pour cela que les objets qui t'entourent ne s'attirent pas sans arrêt.

Quand tu frottes le ballon, des électrons passent de la laine au ballon. Il a maintenant trop d'électrons : il est chargé négativement. La laine en a perdu : elle est chargée positivement.

Remarque bien que **rien n'a été créé**. Les électrons ont seulement changé de place. La charge totale se conserve toujours, et cette loi nous servira à analyser tous les circuits.

:::piege
« Frotter fabrique de l'électricité. » Non : frotter **déplace** des électrons qui étaient déjà là. De même, une pile ne contient pas une réserve d'électrons à distribuer : elle met en mouvement ceux qui sont déjà dans les fils.
:::

## Mesurer la charge : le coulomb

La charge se mesure en :terme[coulombs]{#coulomb}, de symbole **C**. La charge d'un seul électron est minuscule :

$$
e \approx 1{,}6 \times 10^{-19}\ \text{C}
$$

:::encadre[Lire les puissances de dix]
Écrire « 0,00000000000000000016 » serait pénible. On compte donc les rangs :

- $10^{3}$ veut dire 1 suivi de 3 zéros, soit 1 000 ;
- $10^{-3}$ veut dire 1 **divisé** par 1 000, soit 0,001.

Un exposant négatif annonce donc un nombre très petit, pas un nombre négatif. Pour multiplier, on **additionne** les exposants : $10^{2} \times 10^{3} = 10^{5}$. Pour diviser, on les **soustrait** : $10^{5} / 10^{2} = 10^{3}$.
:::

Un électron porte si peu de charge qu'il en faut environ **6,24 milliards de milliards** pour faire un coulomb. L'électronicien ne compte donc jamais les électrons un par un : il compte en coulombs, comme on achète le riz au kilo et non au grain.

Pour passer de l'un à l'autre, avec $N$ le nombre d'électrons :

$$
Q = N \times e
$$

On calcule ici la valeur de la charge, sans s'occuper de son signe.

:::encadre[Retourner une formule]
Si 3 paquets de 4 biscuits font 12 biscuits, alors 12 divisé par 4 redonne 3 paquets. De même, si $Q = N \times e$, alors $N = Q / e$. Une multiplication se défait par une division. Tu feras ce geste dans tout le cours.
:::

:::exercice
En frottant un ballon, tu lui donnes une charge de 0,16 microcoulomb (1 µC = un millionième de coulomb). Combien d'électrons a-t-il reçus ?
:::

:::solution
On cherche $N = Q / e$.

1. Convertir : 0,16 µC = $0{,}16 \times 10^{-6}$ C = $1{,}6 \times 10^{-7}$ C.
2. Diviser : $N = \dfrac{1{,}6 \times 10^{-7}}{1{,}6 \times 10^{-19}} = 10^{12}$.

Le ballon a reçu **mille milliards d'électrons**. C'est énorme à notre échelle, et presque rien à la sienne : il contient déjà environ mille milliards de fois plus d'électrons que cela.
:::

## Conducteurs et isolants

Pourquoi fait-on les fils en cuivre et leur gaine en plastique ? Tout dépend de la liberté des électrons.

- Dans un :terme[conducteur]{#conducteur}, comme les métaux, chaque atome laisse partir un ou plusieurs électrons. Ces **électrons libres** circulent dans tout le matériau. Le cuivre en fournit environ un par atome.
- Dans un :terme[isolant]{#isolant}, comme le plastique, le verre ou l'air sec, les électrons restent attachés à leur atome ou à leur molécule. Ils ne peuvent pas circuler.

:::piege
« Un isolant ne peut ni donner ni recevoir d'électrons. » Si : la laine est isolante, et elle en donne pourtant au ballon. Le frottement arrache ou dépose des électrons **en surface**, là où les deux matériaux se touchent. Ce qu'un isolant empêche, c'est leur **circulation** : les charges restent là où on les a mises.

C'est pourquoi une règle en plastique frottée reste chargée. Une tige de cuivre tenue à la main, elle, se décharge aussitôt : l'excès de charge s'écoule à travers le métal, puis ton corps, qui conduit un peu, jusqu'au sol.
:::

:::exercice
Tu fixes un manche en plastique à une tige de cuivre, puis tu frottes le cuivre en ne tenant que le manche. La tige peut-elle attirer des bouts de papier ?
:::

:::solution
**Oui.** Suis le chemin que devrait prendre l'excès de charge : cuivre, manche, main, sol. Le manche est isolant, donc le chemin est coupé dès la deuxième étape. L'air sec isole aussi.

La charge circule librement **dans** le cuivre, mais elle ne peut pas en **sortir**. La tige reste chargée et attire le papier. Un conducteur peut donc très bien garder une charge, à condition d'être entouré d'isolants.
:::

Entre les deux se trouvent les **semi-conducteurs**, comme le silicium. On peut régler leur capacité à conduire : ce sera tout l'objet du module 4.

Un fil est donc un tube rempli d'électrons libres, entouré d'une paroi qu'ils ne peuvent pas franchir. Attention : le fil reste neutre, car ses électrons libres sont compensés par les noyaux positifs du métal.

:::a-retenir
- La charge électrique est une propriété de la matière. Elle est positive (proton) ou négative (électron).
- Même signe : répulsion. Signes contraires : attraction.
- La charge ne se crée pas et ne disparaît pas, elle se déplace.
- Elle se mesure en coulombs (C) ; un coulomb représente environ 6,24 milliards de milliards d'électrons.
- Un conducteur contient des électrons libres de circuler, un isolant n'en a presque pas.
:::

Les électrons libres d'un fil s'agitent en tous sens, sans aller nulle part. Que se passe-t-il quand ils se mettent à avancer tous ensemble ? C'est [le courant électrique](/fondations/le-courant-electrique).

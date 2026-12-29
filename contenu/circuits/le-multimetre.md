---
titre: Mesurer avec un multimètre
description: "Un seul appareil mesure la tension, le courant et la résistance. Encore faut-il bien le brancher : une erreur peut faire griller son fusible."
niveau: decouverte
mise_a_jour: 2026-12-29
mots_cles: [multimètre, voltmètre, ampèremètre, ohmmètre, continuité]
ordre: 5
objectifs:
  - brancher un multimètre pour mesurer une tension, un courant ou une résistance
  - expliquer l'erreur de branchement la plus dangereuse
  - mesurer un courant sans couper le circuit
---

Ton montage ne marche pas. Est-ce la pile, un fil, un composant ? Tu ne peux pas voir les électrons, mais tu peux les interroger. L'électronicien passe la moitié de son temps à le faire.

## L'appareil

Un :terme[multimètre]{#multimetre} réunit un voltmètre, un ampèremètre et un ohmmètre. On choisit la grandeur avec le sélecteur central, puis on branche deux cordons :

- le cordon **noir** va toujours sur la borne **COM**, la référence ;
- le cordon **rouge** va sur la borne **VΩ** pour mesurer une tension ou une résistance, et sur une borne marquée **mA** ou **A** pour un courant.

Pour des piles ou l'USB, choisis le courant continu, noté **DC** ou par un trait droit au-dessus de pointillés. Si l'appareil demande un calibre, prends-en un **plus grand** que la valeur attendue : pour une pile de 9 V, le calibre 20 V.

![Trois branchements : le voltmètre se place en parallèle aux bornes du composant, l'ampèremètre s'insère en série dans la boucle, l'ohmmètre se branche sur une résistance retirée du circuit.](images/multimetre.svg)

## Mesurer une tension

Une tension existe entre deux points. On **touche ces deux points** avec les pointes, circuit alimenté, sans rien débrancher. Le voltmètre est en parallèle.

Il ne faut pas que l'appareil détourne le courant et fausse la mesure. Sa résistance est donc énorme, souvent 10 MΩ. C'est la règle de la leçon précédente : une charge très grande ne perturbe presque pas le circuit.

Si tu lis une valeur négative, les cordons sont inversés. Rien de grave.

## Mesurer un courant

Le courant doit **traverser** l'appareil. On coupe l'alimentation, on **ouvre la boucle** et on y insère l'ampèremètre en série, puis on rallume.

Pour ne pas freiner le courant, sa résistance est presque nulle. D'où le grand danger.

:::piege
« Je touche les deux bornes de la pile en position ampèremètre, pour voir. » Surtout pas : l'ampèremètre se comporte comme un simple fil. C'est un **court-circuit**. Au mieux, le fusible de l'appareil grille ; avec une batterie puissante, tu risques une brûlure.

Le piège classique est d'oublier le cordon rouge sur la borne **A**, puis de vouloir mesurer une tension. Remets-le sur **VΩ** dès que tu as fini.
:::

:::encadre[L'astuce des professionnels]
Pas envie d'ouvrir le circuit ? Mesure la **tension** aux bornes d'une résistance connue, et applique la loi d'Ohm. Si tu lis 2,2 V aux bornes de 220 Ω, le courant vaut 2,2 / 220 = 0,01 A, soit 10 mA.
:::

## Mesurer une résistance

L'ohmmètre envoie lui-même un petit courant dans le composant. Deux précautions :

1. le circuit doit être **hors tension** ;
2. le composant doit être **retiré du circuit**, au moins par une patte. Sinon, l'appareil mesure aussi tout ce qui se trouve en parallèle, et la valeur lue est trop petite.

La position :terme[continuité]{#continuite}, souvent marquée d'une onde sonore, fait sonner l'appareil quand deux points sont reliés. C'est l'outil idéal pour trouver un fil coupé, circuit hors tension.

## Trois réflexes

| Je veux mesurer | Branchement | Circuit |
| --- | --- | --- |
| une tension | en parallèle, sans rien couper | alimenté |
| un courant | en série, boucle ouverte | alimenté après branchement |
| une résistance | sur le composant isolé | hors tension |

:::exercice
1. Une résistance de 220 Ω, or (5 %), affiche 214 Ω à l'ohmmètre. Est-elle défectueuse ?
2. Dans une boucle alimentée par une pile de 9 V, avec deux résistances identiques, tu mesures 9 V aux bornes de la première et 0 V aux bornes de la seconde. Quelle panne soupçonnes-tu ?
:::

:::solution
**1.** Non. La tolérance autorise de 209 à 231 Ω, et 214 Ω est dans cet intervalle.

**2.** Deux résistances identiques devraient se partager 4,5 V chacune. La seconde a 0 V : soit aucun courant ne circule, soit elle est contournée par un fil. La première prend toute la tension, **comme un interrupteur ouvert** : elle est probablement **coupée**. L'autre possibilité est un court-circuit aux bornes de la seconde.

Pour trancher, coupe l'alimentation, retire la première résistance et mesure-la à l'ohmmètre.
:::

:::a-retenir
- Tension : en parallèle. Courant : en série. Résistance : composant isolé, hors tension.
- Un voltmètre a une résistance énorme, un ampèremètre une résistance presque nulle.
- Ne branche jamais un ampèremètre directement aux bornes d'une source.
- Mesurer la tension aux bornes d'une résistance connue permet de calculer le courant.
- N'utilise pas ton multimètre sur le secteur dans ce cours.
:::

Tu sais calculer et mesurer. Il est temps de construire : voici [ton premier montage](/circuits/le-premier-montage).

---
titre: Premier montage sur plaque d'essai
description: "Allumer une LED sans la griller : tu calcules, tu construis, tu mesures. Tout le cours se retrouve dans trois composants."
niveau: decouverte
mise_a_jour: 2026-12-29
mots_cles: [LED, plaque d'essai, anode, cathode, dépannage]
ordre: 6
objectifs:
  - utiliser une plaque d'essai
  - calculer la résistance qui protège une LED
  - construire, vérifier et dépanner un montage simple
---

Allumer une petite lumière : l'exercice paraît modeste. C'est pourtant le montage par lequel commencent presque tous les électroniciens, car il réunit tout ce que tu as appris.

## Le matériel

- une plaque d'essai et quelques fils adaptés ;
- une pile de 9 V et son connecteur à deux fils ;
- une LED rouge ordinaire ;
- une résistance de 680 Ω, un quart de watt (bleu, gris, brun, or) ;
- un multimètre.

Si tu n'as pas encore ce matériel, lis la leçon et fais les calculs. Tu construiras plus tard.

## La LED, un composant exigeant

Une :terme[LED]{#led} (*light-emitting diode*, diode électroluminescente) ne suit pas la loi d'Ohm. Deux choses à savoir :

- **Elle a un sens.** Le courant doit entrer par l':terme[anode]{#anode}, la patte **longue**, et sortir par la :terme[cathode]{#cathode}, la patte **courte**, du côté du méplat.
- **Une fois allumée, sa tension varie peu** : environ 2 V pour une rouge. Mais son courant, lui, grimpe très vite si on la pousse.

Une LED ordinaire se contente de **10 mA** et supporte en général 20 mA au plus. Il faut donc un composant qui limite le courant.

## Calculer la résistance

La pile, la résistance et la LED sont en série.

1. **Loi des mailles** : la résistance reçoit ce que la LED ne prend pas, soit 9 − 2 = 7 V.
2. **Loi d'Ohm** pour 10 mA : $R = 7 / 0{,}01 = 700$ Ω. La valeur courante la plus proche est **680 Ω**.
3. **Courant réel** : $7 / 680 \approx 0{,}0103$ A, soit 10,3 mA. C'est parfait.
4. **Puissance dans la résistance** : 7 × 0,0103 ≈ **0,07 W**, bien au-dessous de la moitié d'un quart de watt.

En général, avec $U$ la tension de la source et $U_{LED}$ celle de la LED, en volts, et $I$ le courant voulu, en ampères :

$$
R = \frac{U - U_{LED}}{I}
$$

:::piege
« Ma LED est prévue pour 2 V, je peux la brancher directement sur la pile de 9 V, elle prendra ce qu'il lui faut. » Non : rien ne limiterait le courant, et elle grillerait souvent en un instant. **Une LED ordinaire se branche toujours avec une résistance.**
:::

## La plaque d'essai

Une :terme[plaque d'essai]{#plaque-d-essai} (*breadboard*) relie des composants sans soudure. Sous les trous se cachent des lamelles de métal :

![Montage sur plaque d'essai : les trous d'une même colonne de cinq sont reliés, comme ceux des longues lignes d'alimentation. La résistance relie la ligne plus à une colonne, la LED relie cette colonne à une autre, reliée à la ligne moins.](images/plaque-essai.svg)

- au centre, chaque **groupe de cinq trous** alignés est relié ;
- la rainure centrale **sépare** les deux moitiés ;
- sur les bords, les longues lignes **+** et **−** distribuent l'alimentation. Sur certaines plaques, elles sont coupées au milieu.

Deux trous reliés par une lamelle forment un même point du circuit, donc un même potentiel. Une erreur classique est de planter les deux pattes d'un composant dans le même groupe : elles se retrouvent reliées ensemble, et le composant est court-circuité.

## Construire

Garde la pile **débranchée** jusqu'à la dernière étape.

1. Relie une patte de la résistance à la ligne **+**, et l'autre à une colonne libre.
2. Plante l'anode de la LED (patte longue) dans **cette même colonne**.
3. Plante sa cathode dans une **autre** colonne.
4. Relie cette dernière colonne à la ligne **−** avec un fil.
5. **Relis ton schéma** en suivant le chemin du courant avec le doigt.
6. Branche la pile, fil rouge sur la ligne +, fil noir sur la ligne −.

## Mesurer et comprendre

Place le multimètre en tension continue et mesure trois tensions :

| Entre | Tu devrais lire |
| --- | --- |
| les bornes de la pile | environ 9 V |
| les bornes de la LED | environ 2 V |
| les bornes de la résistance | environ 7 V |

Vérifie que la somme des deux dernières redonne la première : tu viens d'**observer la loi des mailles**. Divise ensuite la troisième par 680 Ω, et tu as le courant.

De petits écarts sont normaux. La pile neuve dépasse souvent 9 V, et chaque LED est un peu différente.

## Si elle ne s'allume pas

Ne change pas tout au hasard. Suis le chemin, de la pile vers la pile :

1. **La LED est-elle dans le bon sens ?** C'est la cause la plus fréquente. Débranche la pile et retourne-la.
2. **Y a-t-il 9 V** entre les lignes + et − ?
3. **Y a-t-il 9 V aux bornes de la LED**, et 0 V aux bornes de la résistance ? Alors aucun courant ne passe : elle est à l'envers ou coupée.
4. **Chaque patte est-elle dans la bonne colonne**, et bien enfoncée ?

:::exercice
1. Tu alimentes la même LED par un port USB de 5 V. Quelle résistance faut-il pour environ 10 mA ?
2. Tu mets deux LED rouges en série sur la pile de 9 V, avec une seule résistance. Quelle valeur choisir, entre 220 Ω et 470 Ω ?
:::

:::solution
**1.** Il reste 5 − 2 = 3 V pour la résistance. $R = 3 / 0{,}01 = 300$ Ω. La valeur courante au-dessus est **330 Ω**, qui donne $3 / 330 \approx 9$ mA.

**2.** Les deux LED prennent 4 V, il reste 5 V. Avec 220 Ω, le courant serait de 5 / 220 ≈ 23 mA, trop élevé. Avec **470 Ω**, il vaut 5 / 470 ≈ **10,6 mA**. C'est le bon choix.
:::

:::a-retenir
- Une LED a un sens : le courant entre par la patte longue (anode).
- Elle exige une résistance en série : la tension restante divisée par le courant voulu.
- Sur une plaque d'essai, les cinq trous d'un groupe forment un seul point du circuit.
- On construit pile débranchée, on vérifie, puis on branche.
- Pour dépanner, on suit le chemin du courant et on mesure les tensions.
:::

Tu sais maintenant analyser, construire et mesurer un circuit. Mais il réagit toujours instantanément. Dans [le module 3](/condensateurs-et-bobines), un nouveau composant va faire entrer le temps en scène.

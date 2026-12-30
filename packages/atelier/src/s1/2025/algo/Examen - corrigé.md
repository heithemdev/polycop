# Examen 2024/2025

Énoncé, puis solution d'après le corrigé officiel. Les erreurs du corrigé officiel sont rectifiées et signalées en rouge.

## Exercice 1 (7 points) : chemin de poids maximum

::: enonce
On dispose d'une matrice $M$ d'entiers naturels ($n$ lignes, $m$ colonnes). Trouver le chemin de poids maximum de $M[1,1]$ à $M[n,m]$, en se déplaçant de haut en bas ou de gauche à droite et en sommant les coefficients rencontrés.

| | | | |
|---|---|---|---|
| **2** | 8 | 10 | 5 |
| **7** | 3 | 1 | 7 |
| **5** | **7** | **9** | 3 |
| 8 | 2 | **6** | **4** |

Chemin max = 2+7+5+7+9+6+4 = 40.

1. Donner la solution naïve et l'appliquer à l'exemple.
2. Quelle est la complexité de la solution naïve ?
3. Expliquer la solution dynamique pour trouver le chemin max = 40.
4. Écrire un algorithme de programmation dynamique qui retourne le chemin max.
5. Calculer sa complexité et donner son ordre de grandeur.
:::

**1. Solution naïve** : explorer tous les chemins possibles. Depuis chaque case, on peut aller en bas $(i+1, j)$ ou à droite $(i, j+1)$. On calcule la somme de chaque chemin et on garde la plus grande.

Sur l'exemple, un chemin compte 3 pas vers le bas et 3 vers la droite : $\binom{6}{3} = 20$ chemins à essayer. Le meilleur vaut 40.

**2.** À chaque étape il y a deux choix, donc la complexité est exponentielle : $O(2^{n+m})$.

**3.** Soit $P[i,j]$ le poids maximum d'un chemin de $(1,1)$ à $(i,j)$. On arrive en $(i,j)$ soit d'en haut, soit de la gauche :

$$P[1,1] = M[1,1] \qquad P[i,1] = P[i-1,1] + M[i,1] \qquad P[1,j] = P[1,j-1] + M[1,j]$$
$$P[i,j] = \max(P[i-1,j],\ P[i,j-1]) + M[i,j]$$

| | | | |
|---|---|---|---|
| **2** | 10 | 20 | 25 |
| **9** | 13 | 21 | 32 |
| **14** | **21** | **30** | 35 |
| 22 | 24 | **36** | **40** |

Le résultat est $P[4,4] = 40$. On retrouve le chemin en remontant vers la plus grande des deux cases voisines : 40, 36, 30, 21, 14, 9, 2.

::: note Deux erreurs dans le corrigé officiel
- Il écrit $\max(M[i-1,j], M[i,j-1])$ au lieu de $\max(P[i-1,j], P[i,j-1])$, et de même pour la première ligne et la première colonne. C'est bien **P** qu'il faut utiliser : le tableau qu'il donne est calculé avec P.
- Il souligne 13 dans le chemin. La bonne case est **14** : $14 = 2+7+5$ et $21 = 14+7$.
:::

**4.**

```pascal
Fonction chemin_max(M : matrice ; n, m : entier) : entier ;
Var P : matrice ; i, j : entier ;
Début
  P[1,1] ← M[1,1] ;
  Pour i = 2 à n Faire P[i,1] ← P[i-1,1] + M[i,1] ;
  Pour j = 2 à m Faire P[1,j] ← P[1,j-1] + M[1,j] ;
  Pour i = 2 à n Faire
    Pour j = 2 à m Faire
      P[i,j] ← max(P[i-1,j], P[i,j-1]) + M[i,j] ;
  chemin_max ← P[n,m] ;
Fin.
```

**5.** Une case demande un temps constant et il y a $n \times m$ cases : $O(n \cdot m)$. Pour une matrice carrée, $t(n) = a n^2 + b n + c$, donc $O(n^2)$.

## Exercice 2 (6 points) : rendu de monnaie

::: enonce
Une caisse automatique doit rendre la monnaie avec le moins de pièces possible. Pièces : 1, 2, 5, 10 centimes.

1. Décrire l'algorithme glouton pour le rendu de monnaie.
2. L'utiliser pour rendre 12 centimes.
3. On dispose maintenant des pièces 1, 3 et 4 et on veut rendre 6 centimes. Donner la solution.
4. Que peut-on conclure ?
:::

**1.**

```pascal
monnaie ← liste vide ;
reste ← somme ;
Tant que reste > 0 Faire
  v ← plus grande pièce telle que v ≤ reste ;
  ajouter v à monnaie ;
  reste ← reste - v ;
Fin TQ
Retourner monnaie ;
```

**2.** 12 : prendre 10 (reste 2), prendre 2 (reste 0). Solution **10 + 2**, 2 pièces.

**3.** 6 : prendre 4 (reste 2), prendre 1 (reste 1), prendre 1 (reste 0). Solution gloutonne **4 + 1 + 1**, 3 pièces.

**4.** Avec {1, 2, 5, 10}, le glouton est optimal. Avec {1, 3, 4}, il trouve une solution mais pas la meilleure : $3 + 3$ n'utilise que **2 pièces**. Un algorithme glouton ne garantit pas toujours l'optimum ; ici il est optimal seulement si le système de pièces est **canonique**.

::: note Précision
Le corrigé officiel définit « canonique » par « chaque valeur est un multiple des valeurs inférieures ». C'est une condition *suffisante*, mais pas la définition : {1, 2, 5, 10} est canonique alors que 5 n'est pas un multiple de 2. Canonique veut dire : le glouton est optimal pour toutes les sommes.
:::

## Exercice 3 (3 points) : sac à dos

::: enonce
Sac de capacité maximale 50 kg, une seule instance de chaque objet. Maximiser la valeur totale.

| Objet | Poids | Valeur |
|---|---|---|
| 1 | 10 | 60 |
| 2 | 20 | 100 |
| 3 | 30 | 120 |

1. Donner la solution avec l'algorithme glouton.
2. Donner la solution gloutonne du sac à dos **fractionnaire**, où l'on peut prendre des fractions d'objet.
:::

Rapports valeur / poids : objet 1 : $60/10 = 6$ ; objet 2 : $100/20 = 5$ ; objet 3 : $120/30 = 4$. On trie par rapport décroissant.

**1.** Prendre l'objet 1 (reste 40 kg), puis l'objet 2 (reste 20 kg). L'objet 3 pèse 30 kg : il n'entre pas. Solution **{1, 2}, valeur 160**.

**2.** Même début, puis on prend $20/30$ de l'objet 3, soit $\frac{20}{30} \times 120 = 80$. Solution **objet 1, objet 2 et 20 kg de l'objet 3, valeur 240**.

::: piege À remarquer
Pour le sac à dos entier, le glouton n'est pas optimal : {2, 3} pèse 50 kg et vaut **220**. Pour le sac fractionnaire, il est toujours optimal.
:::

## Questions de cours (4 points)

::: enonce
1. Qu'est-ce qu'un algorithme d'approximation ?
2. Expliquer comment évaluer la complexité d'un algorithme d'approximation.
3. Donner la définition d'un algorithme stochastique.
4. Donner un exemple d'utilisation de ce type d'algorithme.
:::

Ces questions n'ont pas de réponse dans le corrigé officiel. Réponses proposées :

1. Un algorithme qui donne, **en temps polynomial**, une solution *proche* de l'optimum pour un problème d'optimisation difficile (souvent NP-difficile), avec une **garantie** sur l'écart.
2. On évalue deux choses : son **temps d'exécution** en fonction de la taille $n$, comme pour tout algorithme ; et sa **qualité**, par le rapport d'approximation $\rho$. Pour une minimisation, $C \le \rho \cdot C^*$, où $C^*$ est le coût optimal.
3. Un algorithme qui utilise le **hasard** pendant son exécution : deux exécutions sur la même donnée peuvent se dérouler différemment.
4. Le recuit simulé ou les algorithmes génétiques pour le voyageur de commerce ; le tri rapide avec pivot aléatoire ; l'estimation de $\pi$ par la méthode de Monte-Carlo.

# Examen de programmation linéaire : corrigé

Énoncé de l'examen 2024/2025, avec la solution rédigée d'après le corrigé officiel et vérifiée par le calcul.

## Exercice 1 (7 points)

::: enonce Énoncé
L'entreprise Wyndor Glass fabrique des produits en verre dans trois usines. L'usine 1 fait les cadres en aluminium, l'usine 2 les cadres en bois, et l'usine 3 produit le verre et assemble. Deux nouveaux produits sont envisagés : le **produit 1**, une porte vitrée à cadre en aluminium, et le **produit 2**, une fenêtre à cadre en bois. Le tableau donne le temps de production (en heures) par lot de 20 unités, le temps disponible par semaine et le profit par lot.

| | Produit 1 | Produit 2 | Temps disponible (h) |
|---|---|---|---|
| Usine 1 | 1 | 0 | 4 |
| Usine 2 | 0 | 2 | 12 |
| Usine 3 | 3 | 2 | 18 |
| **Profit par lot** | 3000 \$ | 5000 \$ | |

1. Écrire le programme linéaire qui maximise le profit.
2. Une autre entreprise, DGlass, veut louer le temps disponible des trois usines. Écrire le programme linéaire qui lui donne les prix à proposer.
:::

### Question 1

$x_1$, $x_2$ : nombre de lots des produits 1 et 2 fabriqués par semaine.

$$
(P)\quad
\begin{cases}
\text{Max } Z = 3000x_1 + 5000x_2\\
x_1 \le 4 & \text{(usine 1)}\\
2x_2 \le 12 & \text{(usine 2)}\\
3x_1 + 2x_2 \le 18 & \text{(usine 3)}\\
x_1,\ x_2 \ge 0
\end{cases}
$$

### Question 2

$y_i$ : prix de location d'une heure de l'usine $i$, en milliers de \$. DGlass veut payer le **moins possible**, mais Wyndor n'accepte que si le temps utilisé pour un lot rapporte au moins autant que le profit de ce lot. C'est exactement le **dual** de (P) :

$$
(D)\quad
\begin{cases}
\text{Min } W = 4y_1 + 12y_2 + 18y_3\\
y_1 + 3y_3 \ge 3 & \text{(produit 1)}\\
2y_2 + 2y_3 \ge 5 & \text{(produit 2)}\\
y_1,\ y_2,\ y_3 \ge 0
\end{cases}
$$

::: note Corrigé officiel
Dans son modèle final, le corrigé écrit « $y_1$ » dans l'objectif au lieu de « $4y_1$ ». Le bon coefficient est 4, le temps disponible de l'usine 1.
:::

::: long Pour aller plus loin : les solutions
$x^* = (2,\ 6)$ : $2 \le 4$, $12 \le 12$, $18 \le 18$, et $Z^* = 6000 + 30\,000 = 36\,000$ \$.
$y^* = \left(0,\ \tfrac32,\ 1\right)$ : $3 \ge 3$, $5 \ge 5$, et $W^* = 18 + 18 = 36$ milliers de \$. Les deux valeurs sont égales, donc les deux solutions sont optimales.
:::

## Exercice 2 : vrai ou faux (5 points)

::: enonce Énoncé
Soit $(P)$ : $\text{Max } cx,\ Ax \le b,\ x \ge 0$ et son dual $(D)$ : $\text{Min } by,\ A^{T}y \ge c,\ y \ge 0$. Répondre par vrai ou faux, en corrigeant les affirmations fausses.
:::

| | Affirmation | Réponse | Correction |
|---|---|---|---|
| 1 | Une solution est réalisable si toutes les contraintes sont **saturées** | **Faux** | Elle est réalisable si toutes les contraintes sont **satisfaites** |
| 2 | Si $x^*$ et $y^*$ sont optimales, $z(x^*) \le w(y^*)$ | **Faux** | À l'optimum, $z(x^*) = w(y^*)$ |
| 3 | Si (P) a un optimum fini, (D) est infini | **Faux** | (D) a aussi un optimum fini, de même valeur |
| 4 | Si (P) est impossible, (D) est impossible | **Faux** | (D) est impossible **ou** non borné |
| 5 | Il suffit d'être sous forme standard pour appliquer les deux phases | **Faux** | On l'utilise quand la forme standard **n'a pas de base réalisable évidente** |

::: note Affirmation 2
Au sens strict, $z(x^*) \le w(y^*)$ n'est pas contredite par l'égalité. Le corrigé attend « faux » parce que l'énoncé précis est l'égalité (dualité forte). L'inégalité est la dualité faible, valable pour toutes les solutions réalisables. Le mieux est d'écrire cette justification.
:::

## Exercice 3 (8 points)

::: enonce Énoncé
$$
(P)\quad
\begin{cases}
\text{Max } Z = 2x_1 + 5x_2\\
x_1 + 4x_2 \ge 8\\
x_1 + 2x_2 \le 16\\
x_1 + x_2 \le 3\\
x_1,\ x_2 \ge 0
\end{cases}
$$
1. Résoudre (P) par la méthode des deux phases.
2. Écrire le dual de (P).
3. En déduire la valeur optimale du dual.
:::

### Question 1

**Forme standard** : $x_1 + 4x_2 - e_1 = 8$ ; $x_1 + 2x_2 + e_2 = 16$ ; $x_1 + x_2 + e_3 = 3$. La première ligne n'a pas de variable de base : on ajoute une variable artificielle $t_1$.

**Phase 1** : $\text{Max } Z' = -t_1$. Base de départ $\{t_1, e_2, e_3\}$. $x_2$ entre, $t_1$ sort.

| $c_B$ | base | $x_B$ | $x_1$ | $x_2$ | $e_1$ | $e_2$ | $e_3$ | $t_1$ | $\theta$ |
|---|---|---|---|---|---|---|---|---|---|
| −1 | $t_1$ | 8 | 1 | **4** | −1 | 0 | 0 | 1 | **2** |
| 0 | $e_2$ | 16 | 1 | 2 | 0 | 1 | 0 | 0 | 8 |
| 0 | $e_3$ | 3 | 1 | 1 | 0 | 0 | 1 | 0 | 3 |
| | $E_j$ | $-8$ | −1 | −4 | 1 | 0 | 0 | 0 | |

| $c_B$ | base | $x_B$ | $x_1$ | $x_2$ | $e_1$ | $e_2$ | $e_3$ | $t_1$ |
|---|---|---|---|---|---|---|---|---|
| 0 | $x_2$ | 2 | 1/4 | 1 | −1/4 | 0 | 0 | 1/4 |
| 0 | $e_2$ | 12 | 1/2 | 0 | 1/2 | 1 | 0 | −1/2 |
| 0 | $e_3$ | 1 | 3/4 | 0 | 1/4 | 0 | 1 | −1/4 |
| | $E_j$ | $0$ | 0 | 0 | 0 | 0 | 0 | 1 |

$Z' = 0$ et $t_1$ est hors base : (P) a une solution de base réalisable.

**Phase 2** : $\text{Max } Z = 2x_1 + 5x_2$. On retire $t_1$ et on recalcule les $E_j$. $e_1$ entre, $e_3$ sort.

| $c_B$ | base | $x_B$ | $x_1$ | $x_2$ | $e_1$ | $e_2$ | $e_3$ | $\theta$ |
|---|---|---|---|---|---|---|---|---|
| 5 | $x_2$ | 2 | 1/4 | 1 | −1/4 | 0 | 0 | |
| 0 | $e_2$ | 12 | 1/2 | 0 | 1/2 | 1 | 0 | 24 |
| 0 | $e_3$ | 1 | 3/4 | 0 | **1/4** | 0 | 1 | **4** |
| | $E_j$ | $10$ | −3/4 | 0 | −5/4 | 0 | 0 | |

| $c_B$ | base | $x_B$ | $x_1$ | $x_2$ | $e_1$ | $e_2$ | $e_3$ |
|---|---|---|---|---|---|---|---|
| 5 | $x_2$ | 3 | 1 | 1 | 0 | 0 | 1 |
| 0 | $e_2$ | 10 | −1 | 0 | 0 | 1 | −2 |
| 0 | $e_1$ | 4 | 3 | 0 | 1 | 0 | 4 |
| | $E_j$ | $15$ | **3** | 0 | 0 | 0 | **5** |

Tous les $E_j \ge 0$ : $\boxed{x^* = (0,\ 3),\quad Z^* = 15}$

Vérification : $0 + 12 \ge 8$ ; $0 + 6 \le 16$ ; $0 + 3 \le 3$.

### Question 2

Primal en Max : une contrainte $\le$ donne une variable duale $\ge 0$, une contrainte $\ge$ donne une variable duale $\le 0$.

$$
(D)\quad
\begin{cases}
\text{Min } W = 8y_1 + 16y_2 + 3y_3\\
y_1 + y_2 + y_3 \ge 2\\
4y_1 + 2y_2 + y_3 \ge 5\\
y_1 \le 0,\quad y_2,\ y_3 \ge 0
\end{cases}
$$

### Question 3

Par le **théorème de dualité forte**, (P) a un optimum fini, donc (D) aussi, avec la même valeur : $\boxed{W^* = Z^* = 15}$

On peut le vérifier avec $y^* = (0,\ 0,\ 5)$ : $5 \ge 2$, $5 \ge 5$, et $W = 3 \times 5 = 15$.

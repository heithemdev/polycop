# Interrogation 2 de programmation linéaire : corrigé

Énoncé daté du 16 janvier 2024 (1 h), suivi d'une solution rédigée pour Polycop.

::: enonce Exercice 1
$$
(P)\quad
\begin{cases}
\text{Min } Z = 3x_1 + 2x_2\\
x_1 + x_2 \ge 4\\
x_1 + 2x_2 \ge 5\\
x_1 \ge 2\\
x_1,\ x_2 \ge 0
\end{cases}
$$
1. Résoudre à l'aide de la méthode des deux phases le programme linéaire (P).
2. Donner le programme dual (D) du programme primal (P).
3. Déduire la solution du problème dual (D).
:::

## 1. Méthode des deux phases

**Forme standard.** On passe en maximisation, $\text{Min } Z = -\text{Max}(-Z)$, et on retranche une variable d'écart à chaque contrainte $\ge$ :

$$
\begin{cases}
\text{Max } (-Z) = -3x_1 - 2x_2\\
x_1 + x_2 - e_1 = 4\\
x_1 + 2x_2 - e_2 = 5\\
x_1 - e_3 = 2
\end{cases}
$$

Aucune base évidente (les $e_i$ ont le signe $-$) : on ajoute trois variables artificielles $t_1, t_2, t_3$.

Convention : $E_j = \sum_i c_{B_i} a_{ij} - c_j$. En maximisation, on a l'optimum quand tous les $E_j \ge 0$ ; sinon on fait entrer le plus négatif.

### Phase 1 : $\text{Max } Z' = -t_1 - t_2 - t_3$

**Tableau 1.** $E_{x_1} = E_{x_2} = -3$, à égalité : on choisit $x_1$. Il entre, $t_3$ sort.

| $c_B$ | base | $x_B$ | $x_1$ | $x_2$ | $e_1$ | $e_2$ | $e_3$ | $t_1$ | $t_2$ | $t_3$ | $\theta$ |
|---|---|---|---|---|---|---|---|---|---|---|---|
| −1 | $t_1$ | 4 | 1 | 1 | −1 | 0 | 0 | 1 | 0 | 0 | 4 |
| −1 | $t_2$ | 5 | 1 | 2 | 0 | −1 | 0 | 0 | 1 | 0 | 5 |
| −1 | $t_3$ | 2 | **1** | 0 | 0 | 0 | −1 | 0 | 0 | 1 | **2** |
| | $E_j$ | $-11$ | −3 | −3 | 1 | 1 | 1 | 0 | 0 | 0 | |

**Tableau 2.** $x_2$ entre, $t_2$ sort.

| $c_B$ | base | $x_B$ | $x_1$ | $x_2$ | $e_1$ | $e_2$ | $e_3$ | $t_1$ | $t_2$ | $t_3$ | $\theta$ |
|---|---|---|---|---|---|---|---|---|---|---|---|
| −1 | $t_1$ | 2 | 0 | 1 | −1 | 0 | 1 | 1 | 0 | −1 | 2 |
| −1 | $t_2$ | 3 | 0 | **2** | 0 | −1 | 1 | 0 | 1 | −1 | **3/2** |
| 0 | $x_1$ | 2 | 1 | 0 | 0 | 0 | −1 | 0 | 0 | 1 | |
| | $E_j$ | $-5$ | 0 | −3 | 1 | 1 | −2 | 0 | 0 | 3 | |

**Tableau 3.** $e_2$ et $e_3$ à égalité ($-1/2$) : on choisit $e_2$. Il entre, $t_1$ sort.

| $c_B$ | base | $x_B$ | $x_1$ | $x_2$ | $e_1$ | $e_2$ | $e_3$ | $t_1$ | $t_2$ | $t_3$ | $\theta$ |
|---|---|---|---|---|---|---|---|---|---|---|---|
| −1 | $t_1$ | 1/2 | 0 | 0 | −1 | **1/2** | 1/2 | 1 | −1/2 | −1/2 | **1** |
| 0 | $x_2$ | 3/2 | 0 | 1 | 0 | −1/2 | 1/2 | 0 | 1/2 | −1/2 | |
| 0 | $x_1$ | 2 | 1 | 0 | 0 | 0 | −1 | 0 | 0 | 1 | |
| | $E_j$ | $-1/2$ | 0 | 0 | 1 | −1/2 | −1/2 | 0 | 3/2 | 3/2 | |

**Tableau 4.**

| $c_B$ | base | $x_B$ | $x_1$ | $x_2$ | $e_1$ | $e_2$ | $e_3$ | $t_1$ | $t_2$ | $t_3$ |
|---|---|---|---|---|---|---|---|---|---|---|
| 0 | $e_2$ | 1 | 0 | 0 | −2 | 1 | 1 | 2 | −1 | −1 |
| 0 | $x_2$ | 2 | 0 | 1 | −1 | 0 | 1 | 1 | 0 | −1 |
| 0 | $x_1$ | 2 | 1 | 0 | 0 | 0 | −1 | 0 | 0 | 1 |
| | $E_j$ | $0$ | 0 | 0 | 0 | 0 | 0 | 1 | 1 | 1 |

$Z' = 0$ et plus aucune variable artificielle dans la base : on a une solution de base réalisable $x = (2, 2)$. On passe à la phase 2.

### Phase 2 : $\text{Max } (-Z) = -3x_1 - 2x_2$

On supprime les colonnes $t_i$ et on recalcule les $E_j$ avec les vrais coefficients.

| $c_B$ | base | $x_B$ | $x_1$ | $x_2$ | $e_1$ | $e_2$ | $e_3$ |
|---|---|---|---|---|---|---|---|
| 0 | $e_2$ | 1 | 0 | 0 | −2 | 1 | 1 |
| −2 | $x_2$ | 2 | 0 | 1 | −1 | 0 | 1 |
| −3 | $x_1$ | 2 | 1 | 0 | 0 | 0 | −1 |
| | $E_j$ | $-10$ | 0 | 0 | **2** | **0** | **1** |

Tous les $E_j \ge 0$ : c'est optimal. $\boxed{x^* = (2,\ 2),\quad Z^* = 10}$

## 2. Programme dual

Le primal est un Min avec des contraintes $\ge$ et des variables $\ge 0$ : le dual est un Max avec des contraintes $\le$ et des variables $\ge 0$. Une variable duale par contrainte primale.

$$
(D)\quad
\begin{cases}
\text{Max } W = 4y_1 + 5y_2 + 2y_3\\
y_1 + y_2 + y_3 \le 3\\
y_1 + 2y_2 \le 2\\
y_1,\ y_2,\ y_3 \ge 0
\end{cases}
$$

## 3. Solution du dual

**Lecture directe.** Les $E_j$ des variables d'écart dans le dernier tableau donnent la solution duale : $y^* = (2,\ 0,\ 1)$.

**Vérification par les écarts complémentaires.**
- La 2ᵉ contrainte primale n'est pas saturée ($2 + 4 = 6 > 5$), donc $y_2 = 0$.
- $x_2 > 0$, donc la 2ᵉ contrainte duale est saturée : $y_1 + 2y_2 = 2$, d'où $y_1 = 2$.
- $x_1 > 0$, donc la 1ʳᵉ aussi : $y_1 + y_2 + y_3 = 3$, d'où $y_3 = 1$.

$$\boxed{y^* = (2,\ 0,\ 1),\quad W^* = 4\cdot 2 + 5 \cdot 0 + 2 \cdot 1 = 10 = Z^*}$$

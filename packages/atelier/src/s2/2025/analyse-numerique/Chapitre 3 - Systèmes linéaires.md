# Chapitre 3 : systèmes linéaires

Cours manuscrit remis au propre. Les calculs ont été revérifiés.

On veut résoudre $AX = b$ :

$$
\begin{pmatrix} a_{11} & \cdots & a_{1n}\\ \vdots & & \vdots\\ a_{n1} & \cdots & a_{nn}\end{pmatrix}
\begin{pmatrix} x_1\\ \vdots\\ x_n\end{pmatrix} = \begin{pmatrix} b_1\\ \vdots\\ b_n\end{pmatrix}
$$

- **Méthodes directes** : la solution exacte en un nombre fini d'opérations.
- **Méthodes itératives** : une suite de vecteurs $X^{(k)}$ qui converge vers la solution.

## 1. Systèmes faciles

**Matrice diagonale** : $x_i = \dfrac{b_i}{a_{ii}}$.

**Triangulaire supérieure** : par **remontée**, de $x_n$ à $x_1$.
$$x_n = \frac{b_n}{a_{nn}} \qquad x_i = \frac{1}{a_{ii}}\Big(b_i - \sum_{j=i+1}^{n} a_{ij} x_j\Big), \quad i = n-1, \dots, 1$$

**Triangulaire inférieure** : par **descente**, de $x_1$ à $x_n$.
$$x_1 = \frac{b_1}{a_{11}} \qquad x_i = \frac{1}{a_{ii}}\Big(b_i - \sum_{j=1}^{i-1} a_{ij} x_j\Big), \quad i = 2, \dots, n$$

::: exemple Remontée
$$\begin{cases}3x_1 + 2x_2 - x_3 = 1\\ 2x_2 + x_3 = 7\\ 5x_3 = 15\end{cases}
\quad x_3 = 3, \quad x_2 = \frac{7-3}{2} = 2, \quad x_1 = \frac{1 - (4 - 3)}{3} = 0$$
:::

## 2. Méthode de Gauss

On transforme le système en un système **équivalent** (même solution) triangulaire, avec trois opérations :
$L_i \leftarrow \lambda L_i$ ($\lambda \ne 0$)   $L_i \leftarrow L_i + \lambda L_j$   $L_i \leftrightarrow L_j$

```
pour k = 1 à n-1
  pour i = k+1 à n
    L_i = L_i - (a_ik / a_kk) * L_k
  fin
fin
```

::: exemple
$$
\left(\begin{array}{ccc|c}1&2&1&0\\2&3&1&-1\\5&6&9&20\end{array}\right)
\xrightarrow[L_3 - 5L_1]{L_2 - 2L_1}
\left(\begin{array}{ccc|c}1&2&1&0\\0&-1&-1&-1\\0&-4&4&20\end{array}\right)
\xrightarrow{L_3 - 4L_2}
\left(\begin{array}{ccc|c}1&2&1&0\\0&-1&-1&-1\\0&0&8&24\end{array}\right)
$$
Remontée : $x_3 = 3$, puis $-x_2 - 3 = -1$ donne $x_2 = -2$, puis $x_1 = 0 - 2(-2) - 3 = 1$.
**Solution** : $X = (1,\ -2,\ 3)$.
:::

## 3. Méthode LU

On écrit $A = LU$, avec $L$ triangulaire **inférieure** et $U$ triangulaire **supérieure**. Alors :

$$AX = b \iff LUX = b \iff \begin{cases} LY = b & \text{(descente)}\\ UX = Y & \text{(remontée)}\end{cases}$$

**Existence** : la décomposition existe (et est unique dans la variante de Doolittle) si tous les **mineurs principaux** de $A$ sont non nuls. Le mineur d'ordre $k$ est le déterminant du bloc $k \times k$ en haut à gauche.

**Variante de Doolittle** : la diagonale de $L$ ne contient que des 1.

$$
LU = \begin{pmatrix} u_{11} & u_{12} & u_{13}\\ l_{21}u_{11} & l_{21}u_{12} + u_{22} & l_{21}u_{13} + u_{23}\\ l_{31}u_{11} & l_{31}u_{12} + l_{32}u_{22} & l_{31}u_{13} + l_{32}u_{23} + u_{33}\end{pmatrix} = A
$$

```
pour k = 1 à n
  L(k,k) = 1
  pour j = k à n
    U(k,j) = A(k,j) - somme(m=1..k-1) L(k,m) * U(m,j)
  fin
  pour i = k+1 à n
    L(i,k) = ( A(i,k) - somme(m=1..k-1) L(i,m) * U(m,k) ) / U(k,k)
  fin
fin
```

::: exemple La même matrice
$$
A = \begin{pmatrix}1&2&1\\2&3&1\\5&6&9\end{pmatrix} \quad
L = \begin{pmatrix}1&0&0\\2&1&0\\5&4&1\end{pmatrix} \quad
U = \begin{pmatrix}1&2&1\\0&-1&-1\\0&0&8\end{pmatrix}
$$
On reconnaît les coefficients de Gauss dans $L$ (2, 5, 4) et la matrice finale de Gauss dans $U$.
:::

::: note Attention
Dans les notes, « remontée » et « descente » sont inversées pour $LY = b$ et $UX = Y$. C'est bien la **descente** pour $L$ et la **remontée** pour $U$.
:::

## 4. Méthodes itératives

On part d'un $X^{(0)}$ donné, avec $a_{ii} \ne 0$, et on s'arrête quand $\max\limits_i |x_i^{(k+1)} - x_i^{(k)}| \le \varepsilon$.

### Jacobi

On calcule toutes les composantes avec les valeurs de l'itération **précédente** :

$$x_i^{(k+1)} = \frac{1}{a_{ii}}\Big(b_i - \sum_{j \ne i} a_{ij}\, x_j^{(k)}\Big)$$

::: exemple
$$
\begin{cases}5x_1 + x_2 - 2x_3 = 15\\ 3x_2 + x_3 = 7\\ 3x_1 - 4x_2 + 8x_3 = 9\end{cases}
\quad\Rightarrow\quad
\begin{cases}x_1^{(k+1)} = \frac15\,(15 - x_2^{(k)} + 2x_3^{(k)})\\ x_2^{(k+1)} = \frac13\,(7 - x_3^{(k)})\\ x_3^{(k+1)} = \frac18\,(9 - 3x_1^{(k)} + 4x_2^{(k)})\end{cases}
$$

| $k$ | $x_1$ | $x_2$ | $x_3$ |
|---|---|---|---|
| 0 | 0 | 0 | 0 |
| 1 | 3 | 2,3333 | 1,125 |
| 2 | 2,9833 | 1,9583 | 1,1667 |
| 3 | 3,0750 | 1,9444 | 0,9854 |
| 4 | 3,0053 | 2,0049 | 0,9441 |
| 5 | 2,9767 | 2,0186 | 1,0005 |
| 6 | 2,9965 | 1,9998 | 1,0181 |
| | ↓ **3** | ↓ **2** | ↓ **1** |
:::

### Gauss-Seidel

Même idée, mais on utilise **tout de suite** les composantes déjà calculées :

$$x_i^{(k+1)} = \frac{1}{a_{ii}}\Big(b_i - \sum_{j=1}^{i-1} a_{ij}\, x_j^{(k+1)} - \sum_{j=i+1}^{n} a_{ij}\, x_j^{(k)}\Big)$$

::: exemple
$$
\begin{cases}3x_1 + x_2 - x_3 = 2\\ x_1 + 5x_2 + 2x_3 = 17\\ 2x_1 - x_2 - 6x_3 = -18\end{cases}
\quad\Rightarrow\quad
\begin{cases}x_1^{(k+1)} = \frac13\,(2 - x_2^{(k)} + x_3^{(k)})\\ x_2^{(k+1)} = \frac15\,(17 - x_1^{(k+1)} - 2x_3^{(k)})\\ x_3^{(k+1)} = \frac16\,(18 + 2x_1^{(k+1)} - x_2^{(k+1)})\end{cases}
$$

| $k$ | $x_1$ | $x_2$ | $x_3$ |
|---|---|---|---|
| 0 | 0 | 0 | 0 |
| 1 | 0,6667 | 3,2667 | 2,6778 |
| 2 | 0,4704 | 2,2348 | 2,7843 |
| 3 | 0,8498 | 2,1163 | 2,9306 |
| 4 | 0,9381 | 2,0402 | 2,9727 |
| | ↓ **1** | ↓ **2** | ↓ **3** |
:::

::: note Correction
Dans les notes, la ligne (0,8498 ; 2,1163 ; 2,9306) est appelée $X^{(2)}$. C'est en fait $X^{(3)}$.
:::

### Condition de convergence

Si $A$ est à **diagonale strictement dominante**, Jacobi et Gauss-Seidel convergent, quel que soit $X^{(0)}$ :

$$|a_{ii}| > \sum_{j \ne i} |a_{ij}| \quad \text{pour chaque ligne } i$$

C'est une condition **suffisante** : si elle est fausse, la méthode peut quand même converger. On commence souvent par **permuter les lignes** pour l'obtenir.

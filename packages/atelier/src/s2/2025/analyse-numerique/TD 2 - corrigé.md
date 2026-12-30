# TD 2, systèmes linéaires : corrigé

Énoncés et corrigé pris en TD, remis au propre. L'exercice 3, sans solution dans les notes, a été rédigé pour Polycop.

## Exercice 1 : Gauss

::: enonce Énoncé
Résoudre $AX = b$ par la méthode de Gauss :
$$A = \begin{pmatrix}2&4&6\\-2&1&1\\-1&-1&2\end{pmatrix} \qquad b = \begin{pmatrix}4\\-1\\-5\end{pmatrix}$$
:::

$$
\left(\begin{array}{ccc|c}2&4&6&4\\-2&1&1&-1\\-1&-1&2&-5\end{array}\right)
\xrightarrow[L_3 + \frac12 L_1]{L_2 + L_1}
\left(\begin{array}{ccc|c}2&4&6&4\\0&5&7&3\\0&1&5&-3\end{array}\right)
\xrightarrow{L_3 - \frac15 L_2}
\left(\begin{array}{ccc|c}2&4&6&4\\0&5&7&3\\0&0&\frac{18}{5}&-\frac{18}{5}\end{array}\right)
$$

**Remontée** : $x_3 = -1$ ; $5x_2 = 3 + 7 = 10$, donc $x_2 = 2$ ; $2x_1 = 4 - 8 + 6 = 2$, donc $x_1 = 1$.

$$\boxed{X = (1,\ 2,\ -1)}$$

## Exercice 2 : LU

::: enonce Énoncé
$$A = \begin{pmatrix}1&1&1\\1&2&3\\1&2&2\end{pmatrix} \qquad b = \begin{pmatrix}1\\1\\1\end{pmatrix}$$
1. $A$ admet-elle une décomposition LU ? Si oui, donner $L$ et $U$.
2. Résoudre $AX = b$.
:::

**1.** On calcule les mineurs principaux.
- $\Delta_1 = 1 \ne 0$
- $\Delta_2 = 1 \times 2 - 1 \times 1 = 1 \ne 0$
- $\Delta_3 = \det A = 1(4 - 6) - 1(2 - 3) + 1(2 - 2) = -1 \ne 0$

Tous sont non nuls : $A$ admet une décomposition LU. Avec Doolittle, on identifie $LU = A$ :
- $u_{11} = u_{12} = u_{13} = 1$, $l_{21} = l_{31} = 1$
- $u_{22} = 2 - 1 = 1$, $u_{23} = 3 - 1 = 2$
- $l_{32} = \dfrac{2 - 1}{1} = 1$, $u_{33} = 2 - 1 - 2 = -1$

$$L = \begin{pmatrix}1&0&0\\1&1&0\\1&1&1\end{pmatrix} \qquad U = \begin{pmatrix}1&1&1\\0&1&2\\0&0&-1\end{pmatrix}$$

::: note Correction
Dans les notes, la dernière ligne de $L$ est écrite (1, 1, 0). La diagonale de $L$ vaut toujours 1 : c'est (1, 1, 1).
:::

**2.** $LY = b$ (descente) : $y_1 = 1$ ; $y_2 = 1 - 1 = 0$ ; $y_3 = 1 - 1 - 0 = 0$.
$UX = Y$ (remontée) : $x_3 = 0$ ; $x_2 = 0$ ; $x_1 = 1$.

$$\boxed{X = (1,\ 0,\ 0)}$$

## Exercice 3 : Jacobi

::: enonce Énoncé
$$\begin{cases}3x_2 - x_3 + 8x_4 = -11\\ 2x_1 - x_2 + 10x_3 = -11\\ 10x_1 - x_2 + 2x_3 = 6\\ -x_1 + 11x_2 - x_3 + 3x_4 = 25\end{cases}$$
1. Écrire le système sous la forme $AX = b$.
2. Peut-on appliquer les méthodes de Jacobi et de Gauss-Seidel ?
3. Résoudre par Jacobi avec $X^{(0)} = (0,0,0,0)$, 3 itérations.
:::

**1 et 2.** Dans l'ordre donné, $a_{11} = 0$ : on ne peut pas diviser par la diagonale. On **permute les lignes** pour mettre le plus grand coefficient de chaque ligne sur la diagonale :

$$
A = \begin{pmatrix}10&-1&2&0\\-1&11&-1&3\\2&-1&10&0\\0&3&-1&8\end{pmatrix} \qquad b = \begin{pmatrix}6\\25\\-11\\-11\end{pmatrix}
$$

$10 > 1 + 2$ ; $11 > 1 + 1 + 3$ ; $10 > 2 + 1$ ; $8 > 3 + 1$.
$A$ est à diagonale strictement dominante : **Jacobi et Gauss-Seidel convergent**.

**3.**
$$
\begin{cases}
x_1^{(k+1)} = \frac{1}{10}\,(6 + x_2^{(k)} - 2x_3^{(k)})\\[2pt]
x_2^{(k+1)} = \frac{1}{11}\,(25 + x_1^{(k)} + x_3^{(k)} - 3x_4^{(k)})\\[2pt]
x_3^{(k+1)} = \frac{1}{10}\,(-11 - 2x_1^{(k)} + x_2^{(k)})\\[2pt]
x_4^{(k+1)} = \frac18\,(-11 - 3x_2^{(k)} + x_3^{(k)})
\end{cases}
$$

| $k$ | $x_1$ | $x_2$ | $x_3$ | $x_4$ |
|---|---|---|---|---|
| 0 | 0 | 0 | 0 | 0 |
| 1 | 0,6000 | 2,2727 | −1,1000 | −1,3750 |
| 2 | 1,0473 | 2,6023 | −0,9927 | −2,3648 |
| 3 | 1,0588 | 2,9226 | −1,0492 | −2,4749 |

La solution exacte est $(1{,}1039\,;\ 2{,}9965\,;\ -1{,}0211\,;\ -2{,}6263)$ : après 3 itérations, on s'en approche.

::: note À vérifier
Le second membre « −11 » de la première équation est recopié tel quel des notes. La version classique de cet exercice a 15 à cette place : si ton énoncé dit 15, seule la ligne de $x_4$ change au départ, la méthode est la même.
:::

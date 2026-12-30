# Chapitre 4 : interpolation polynomiale

Cours manuscrit remis au propre. Les calculs ont été revérifiés.

## 1. Le problème

Une fonction $f$ n'est connue qu'en quelques points. **Interpoler**, c'est trouver une expression générale qui passe par ces points. Si on cherche un polynôme, on parle d'interpolation polynomiale.

Avec $n+1$ points $(x_i, f(x_i))$, $0 \le i \le n$, d'abscisses distinctes, il existe un **unique** polynôme $P_n$ de degré $\le n$ tel que $P_n(x_i) = f(x_i)$.

Les trois méthodes ci-dessous donnent donc le **même** polynôme, écrit différemment.

## 2. Méthode directe (matrice de Vandermonde)

On pose $P_n(x) = a_0 + a_1 x + a_2 x^2 + \dots + a_n x^n$ et on écrit $P_n(x_i) = y_i$ :

$$
\begin{pmatrix} 1 & x_0 & x_0^2 & \cdots & x_0^n\\ 1 & x_1 & x_1^2 & \cdots & x_1^n\\ \vdots & & & & \vdots\\ 1 & x_n & x_n^2 & \cdots & x_n^n\end{pmatrix}
\begin{pmatrix} a_0\\ a_1\\ \vdots\\ a_n\end{pmatrix} = \begin{pmatrix} y_0\\ y_1\\ \vdots\\ y_n\end{pmatrix}
$$

Il reste à résoudre ce système : les inconnues sont les $a_i$.

::: exemple
| $x_i$ | −1 | 1 | 2 | 3 |
|---|---|---|---|---|
| $y_i$ | 3 | 5 | 9 | 15 |

$$
\begin{pmatrix}1&-1&1&-1\\1&1&1&1\\1&2&4&8\\1&3&9&27\end{pmatrix}\begin{pmatrix}a_0\\a_1\\a_2\\a_3\end{pmatrix} = \begin{pmatrix}3\\5\\9\\15\end{pmatrix}
\quad\Rightarrow\quad P_3(x) = 3 + x + x^2
$$
Ici $a_3 = 0$ : quatre points, mais un polynôme de degré 2 suffit.
:::

## 3. Méthode de Lagrange

$$P_n(x) = \sum_{i=0}^{n} y_i\, L_i(x) \qquad L_i(x) = \prod_{\substack{j=0\\ j \ne i}}^{n} \frac{x - x_j}{x_i - x_j}$$

$L_i$ vaut 1 en $x_i$ et 0 aux autres points.

::: exemple
| $x_i$ | 2 | 5 | 7 |
|---|---|---|---|
| $y_i$ | 1 | 4 | 5 |

$L_0(x) = \dfrac{(x-5)(x-7)}{(2-5)(2-7)} = \dfrac{1}{15}(x^2 - 12x + 35)$

$L_1(x) = \dfrac{(x-2)(x-7)}{(5-2)(5-7)} = -\dfrac{1}{6}(x^2 - 9x + 14)$

$L_2(x) = \dfrac{(x-2)(x-5)}{(7-2)(7-5)} = \dfrac{1}{10}(x^2 - 7x + 10)$

$$P_2(x) = L_0(x) + 4L_1(x) + 5L_2(x) = -\frac{1}{10}x^2 + \frac{17}{10}x - 2$$

Vérification : $P_2(2) = 1$, $P_2(5) = 4$, $P_2(7) = 5$.
:::

::: piege Piège
Ne pas oublier le signe de $L_1$ : $(5-2)(5-7) = -6$.
:::

## 4. Méthode de Newton

$$P_n(x) = a_0 + a_1(x - x_0) + a_2(x - x_0)(x - x_1) + \dots + a_n(x - x_0)\cdots(x - x_{n-1})$$

Les coefficients sont les **différences divisées** : $a_k = f[x_0, x_1, \dots, x_k]$.

| Ordre | Formule |
|---|---|
| 1 | $f[x_i, x_{i+1}] = \dfrac{f(x_{i+1}) - f(x_i)}{x_{i+1} - x_i}$ |
| 2 | $f[x_i, x_{i+1}, x_{i+2}] = \dfrac{f[x_{i+1}, x_{i+2}] - f[x_i, x_{i+1}]}{x_{i+2} - x_i}$ |
| $n$ | $f[x_0, \dots, x_n] = \dfrac{f[x_1, \dots, x_n] - f[x_0, \dots, x_{n-1}]}{x_n - x_0}$ |

::: long Pourquoi ? Le cas de $a_2$
En $x_0$ : $a_0 = y_0$. En $x_1$ : $a_1 = \dfrac{y_1 - y_0}{x_1 - x_0} = f[x_0, x_1]$.
En $x_2$ : $y_2 = y_0 + f[x_0,x_1](x_2 - x_0) + a_2(x_2 - x_0)(x_2 - x_1)$, donc
$$a_2 = \frac{1}{x_2 - x_0}\cdot\frac{f(x_2) - f(x_1) + f(x_1) - f(x_0) - f[x_0,x_1](x_2 - x_0)}{x_2 - x_1}$$
Or $f(x_1) - f(x_0) = f[x_0,x_1](x_1 - x_0)$, et $(x_1 - x_0) - (x_2 - x_0) = -(x_2 - x_1)$. Il reste
$$a_2 = \frac{f[x_1,x_2] - f[x_0,x_1]}{x_2 - x_0} = f[x_0, x_1, x_2]$$
:::

::: exemple
| $x_i$ | $f(x_i)$ | ordre 1 | ordre 2 | ordre 3 |
|---|---|---|---|---|
| 0 | **1** | | | |
| 1 | 2 | **1** | | |
| 2 | 9 | 7 | $\frac{7-1}{2-0} =$ **3** | |
| 3 | 28 | 19 | $\frac{19-7}{3-1} = 6$ | $\frac{6-3}{3-0} =$ **1** |

Les coefficients se lisent sur la diagonale : $a_0 = 1$, $a_1 = 1$, $a_2 = 3$, $a_3 = 1$.

$$P_3(x) = 1 + x + 3x(x-1) + x(x-1)(x-2) = x^3 + 1$$
:::

**Avantage de Newton** : si on ajoute un point, on garde tout et on calcule un seul nouveau terme :
$$P_{n+1}(x) = P_n(x) + f[x_0, \dots, x_{n+1}]\,(x - x_0)\cdots(x - x_n)$$

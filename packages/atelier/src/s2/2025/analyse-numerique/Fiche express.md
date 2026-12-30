# Analyse numérique : fiche express

## 1. Erreurs

Absolue : $|x - x^*|$.   Relative : $\dfrac{|x - x^*|}{|x|}$.

Trois sources : modélisation, représentation, troncature (Taylor coupé).

$fl(x) = \pm 0{,}d_1 \dots d_n \times 10^e$, avec $d_1 \ne 0$. On arrondit **avant et après** chaque opération.

::: piege À éviter
- Additionner un très grand et un très petit : le petit disparaît.
- Soustraire deux nombres presque égaux : on perd les chiffres significatifs.
:::

**Horner** : $2 + 4x + 5x^2 + 3x^3 = 2 + x(4 + x(5 + 3x))$, 3 multiplications au lieu de 6.

**Taylor** : $R_n(x) = \dfrac{f^{(n+1)}(c)}{(n+1)!}(x - x_0)^{n+1}$

## 2. Résoudre f(x) = 0

**Toujours commencer par** : $f$ continue, $f(a)f(b) < 0$ (existence), $f' \ne 0$ (unicité).

| Méthode | Formule | Converge si |
|---|---|---|
| Dichotomie | $x_0 = \frac{a+b}{2}$ | toujours |
| Point fixe | $x_{n+1} = g(x_n)$ | $[a,b]$ stable et $\lvert g'\rvert < 1$ |
| Newton | $x_{n+1} = x_n - \frac{f(x_n)}{f'(x_n)}$ | $f', f'' \ne 0$ et $f(x_0) f''(x_0) > 0$ |
| Sécante | $x_{n+1} = x_n - \frac{x_n - x_{n-1}}{f(x_n) - f(x_{n-1})} f(x_n)$ | $f(a)f(b) < 0$ et $f'f'' \ne 0$ |

Arrêt : $|x_{n+1} - x_n| < \varepsilon$.   Dichotomie : $n \ge \dfrac{\ln\frac{b-a}{2\varepsilon}}{\ln 2}$.

::: exemple Examen 2025 : f(x) = x³ − x² − 1 sur [1, 2]
$g_1 = x^3 - x^2 + x - 1$ : $g_1' \ge 2 > 1$, **diverge**.
$g_2 = \sqrt[3]{x^2+1}$ : $g_2([1,2]) = [1{,}26\,;1{,}71]$ stable, $\max|g_2'| = 0{,}458 < 1$, **converge**.
Avec $x_0 = 1$, $\varepsilon = 10^{-3}$ : $x_8 = 1{,}4648$.
:::

::: piege Piège
Point fixe : il faut vérifier la **stabilité** *et* la **contraction**. Une seule ne suffit pas.
:::

## 3. Systèmes AX = b

**Gauss** : $L_i \leftarrow L_i - \dfrac{a_{ik}}{a_{kk}} L_k$, puis remontée.

**LU** (Doolittle, 1 sur la diagonale de $L$) : existe si tous les **mineurs principaux** $\ne 0$.
$LY = b$ par **descente**, puis $UX = Y$ par **remontée**.

::: exemple TD 2 : LU
$$\begin{pmatrix}1&1&1\\1&2&3\\1&2&2\end{pmatrix} = \begin{pmatrix}1&0&0\\1&1&0\\1&1&1\end{pmatrix}\begin{pmatrix}1&1&1\\0&1&2\\0&0&-1\end{pmatrix}$$
:::

**Jacobi** : tout avec l'itération $k$.   **Gauss-Seidel** : on réutilise tout de suite les valeurs $k+1$.

$$x_i^{(k+1)} = \frac{1}{a_{ii}}\Big(b_i - \sum_{j \ne i} a_{ij} x_j\Big)$$

Convergent si la **diagonale est strictement dominante** : $|a_{ii}| > \sum_{j \ne i}|a_{ij}|$. Sinon, essayer de **permuter les lignes**.

## 4. Interpolation

$n+1$ points donnent **un seul** polynôme de degré $\le n$.

**Lagrange** : $P(x) = \sum y_i L_i(x)$, $L_i(x) = \prod\limits_{j \ne i} \dfrac{x - x_j}{x_i - x_j}$

**Newton** : $P(x) = a_0 + a_1(x-x_0) + a_2(x-x_0)(x-x_1) + \dots$, les $a_i$ sont sur la **diagonale** du tableau.

::: exemple Cours : (0,1), (1,2), (2,9), (3,28)
| $x$ | $f$ | ordre 1 | ordre 2 | ordre 3 |
|---|---|---|---|---|
| 0 | **1** | | | |
| 1 | 2 | **1** | | |
| 2 | 9 | 7 | **3** | |
| 3 | 28 | 19 | 6 | **1** |

$P = 1 + x + 3x(x-1) + x(x-1)(x-2) = x^3 + 1$
:::

Un point de plus : Newton ajoute **un terme**, Lagrange recommence tout.

## 5. Intégration, h = (b − a)/n

| Méthode | Formule | Erreur |
|---|---|---|
| Point milieu | $h \sum f(\alpha_i)$ | $\frac{(b-a)^3}{24n^2} M_2$ |
| Trapèzes | $\frac h2\big(f_0 + f_n + 2\sum f_i\big)$ | $\frac{(b-a)^3}{12n^2} M_2$ |
| Simpson | $\frac h3\big(f_0 + f_n + 4\sum\limits_{\text{impairs}} + 2\sum\limits_{\text{pairs}}\big)$ | $\frac{(b-a)^5}{180n^4} M_4$ |

$M_k = \max\limits_{[a,b]} |f^{(k)}|$. Pour trouver $n$ : écrire erreur $\le \varepsilon$ et isoler $n$.

::: exemple TD 4 : ∫₁² dx/x, trapèzes, erreur < 10⁻⁴
$f'' = 2/x^3$, $M_2 = 2$, $n \ge \sqrt{\dfrac{2}{12 \times 10^{-4}}} = 40{,}8$, donc $n = 41$.
:::

::: piege Piège de l'examen 2025
**Simpson exige $n$ pair.** « En trois parties » veut dire Simpson sur 3 morceaux, donc $n = 6$. $\int_0^{1/2} e^{-x^2}dx \simeq 0{,}46128$.
:::

## 6. Valeurs propres : puissance itérée

Normaliser $V_0$. Répéter $W = AV$, $V = W/\|W\|$. Puis $\lambda = \dfrac{V^T A V}{V^T V}$.

::: exemple Examen 2025
$A = \begin{pmatrix}7&2\\2&5\end{pmatrix}$, $V_0 = (1,1)$ : $V_3 = (0{,}839\,;0{,}545)$ et $\lambda \simeq 8{,}23$ (exact : $6 + \sqrt5$).
:::

# Examen d'analyse numérique : corrigé

Examen 2024/2025, rédigé d'après le corrigé officiel. Tous les calculs ont été refaits.

## Exercice 1 : point fixe (6 points)

::: enonce Énoncé
Pour approcher les racines réelles de $f(x) = x^3 - x^2 - 1$, on utilise deux méthodes de point fixe :
$$g_1(x) = x^3 - x^2 + x - 1 \qquad g_2(x) = \sqrt[3]{x^2 + 1}$$
1. Montrer qu'il existe une unique racine réelle $r$ de $f$. Montrer que $r \in [1, 2]$.
2. Étudier la convergence des deux méthodes de point fixe.
3. Calculer $r$ pour $x_0 = 1$ et $\varepsilon = 10^{-3}$.
:::

**1.** $f'(x) = 3x^2 - 2x = x(3x - 2)$, nulle en $0$ et $\frac23$.

| $x$ | $-\infty$ | | 0 | | 2/3 | | $+\infty$ |
|---|---|---|---|---|---|---|---|
| $f'(x)$ | | + | 0 | − | 0 | + | |
| $f(x)$ | $-\infty$ | ↗ | −1 | ↘ | −1,148 | ↗ | $+\infty$ |

Sur $]-\infty, \frac23]$, le maximum de $f$ est $f(0) = -1 < 0$ : aucune racine. Sur $[\frac23, +\infty[$, $f$ est continue, strictement croissante, et passe de $-1{,}148$ à $+\infty$ : **une seule racine**.
$f(1) = -1$ et $f(2) = 3$ : $f(1) \cdot f(2) < 0$, donc $r \in [1,2]$.

**2. Étude de $g_1$.** $g_1'(x) = 3x^2 - 2x + 1$, croissante sur $[1,2]$ : de 2 à 9.
$\max|g_1'| = 9 > 1$ (et même $g_1' \ge 2$ partout) : pas contractante. De plus $g_1([1,2]) = [0,5] \not\subset [1,2]$ : pas stable. La méthode **diverge**.

**Étude de $g_2$.** $g_2'(x) = \dfrac{2x}{3}(x^2+1)^{-2/3}$ et $g_2''(x) = -\dfrac{2(x^2-3)}{9(x^2+1)^{5/3}}$, nulle en $\sqrt3$.

| $x$ | 1 | | $\sqrt3$ | | 2 |
|---|---|---|---|---|---|
| $g_2'(x)$ | 0,420 | ↗ | 0,458 | ↘ | 0,456 |
| $g_2(x)$ | 1,26 | | ↗ | | 1,71 |

- Contractante : $\max|g_2'| = 0{,}458 < 1$.
- Stable : $g_2([1,2]) = [1{,}26\,;\,1{,}71] \subset [1,2]$.

La méthode **converge**.

**3.** $x_{n+1} = \sqrt[3]{x_n^2 + 1}$, $x_0 = 1$.

| $n$ | $x_n$ | $n$ | $x_n$ |
|---|---|---|---|
| 1 | 1,259921 | 5 | 1,456890 |
| 2 | 1,372844 | 6 | 1,461623 |
| 3 | 1,423531 | 7 | 1,463776 |
| 4 | 1,446474 | 8 | 1,464754 |

$|x_8 - x_7| = 9{,}8 \times 10^{-4} < 10^{-3}$, donc $\boxed{r \simeq x_8 = 1{,}4648}$ (valeur précise : 1,46557).

## Exercice 2 : Simpson (5 points)

::: enonce Énoncé
Soit $I = \displaystyle\int_0^{1/2} e^{-x^2}\,dx$.
1. Calculer $I$ par la formule de Simpson en décomposant l'intervalle d'intégration en trois parties.
2. Évaluer l'erreur commise.
:::

::: note Le corrigé officiel est faux ici
Il prend $n = 3$, $h = \frac16$, et trouve $\frac h3\big[f_0 + f_3 + 4f_1 + 2f_2\big] = 0{,}41438$.
Or la formule de Simpson composée exige un $n$ **pair**. Avec $n = 3$, elle n'a pas de sens, et le résultat le montre : la valeur exacte est $0{,}46128$. L'écart (0,047) est énorme par rapport à la borne $2{,}57 \times 10^{-5}$ annoncée dans le même corrigé.
:::

**1.** On coupe $[0, \frac12]$ en **trois parties** et on applique Simpson sur **chacune**. Chaque partie a besoin de son milieu, donc $n = 6$ et $h = \dfrac{1}{12}$.

| $i$ | 0 | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|---|
| $x_i$ | 0 | 1/12 | 1/6 | 1/4 | 1/3 | 5/12 | 1/2 |
| $f(x_i)$ | 1 | 0,993080 | 0,972604 | 0,939413 | 0,894839 | 0,840624 | 0,778801 |

$$I_S = \frac h3\Big(f_0 + f_6 + 4(f_1 + f_3 + f_5) + 2(f_2 + f_4)\Big) = \frac{1}{36}\Big(1{,}778801 + 4 \times 2{,}773117 + 2 \times 1{,}867443\Big)$$

$$\boxed{I \simeq 0{,}461282}$$

**2.** $E \le \dfrac{(b-a)^5}{180\,n^4} M_4$, avec $f^{(4)}(x) = (16x^4 - 48x^2 + 12)\,e^{-x^2}$.
Sur $[0, \frac12]$, $|f^{(4)}|$ est maximale en 0 : $M_4 = 12$.

$$E \le \frac{(1/2)^5 \times 12}{180 \times 6^4} = \boxed{1{,}6 \times 10^{-6}}$$

L'erreur réelle est d'environ $1{,}05 \times 10^{-6}$ : la borne est respectée.

## Exercice 3 : interpolation (6 points)

::: enonce Énoncé
$f(x) = \ln(x)$, avec les points $x_0 = 1$, $x_1 = 2$, $x_2 = 3$, $x_3 = 4$.
1. Donner le polynôme d'interpolation $P$ avec la méthode de Newton.
2. Estimer $f(6{,}32)$ avec $P$, ainsi que l'erreur commise.
3. Comparer avec l'erreur obtenue en ajoutant le nœud $x_4 = 5$.
:::

**1.** Différences divisées :

| $x_i$ | $f(x_i)$ | ordre 1 | ordre 2 | ordre 3 | ordre 4 |
|---|---|---|---|---|---|
| 1 | **0** | | | | |
| 2 | 0,69315 | **0,69315** | | | |
| 3 | 1,09861 | 0,40547 | **−0,14384** | | |
| 4 | 1,38629 | 0,28768 | −0,05889 | **0,02832** | |
| 5 | 1,60944 | 0,22314 | −0,03227 | 0,00887 | **−0,00486** |

$$P_3(x) = 0{,}69315(x-1) - 0{,}14384(x-1)(x-2) + 0{,}02832(x-1)(x-2)(x-3)$$

$$\boxed{P_3(x) \simeq 0{,}0283x^3 - 0{,}3137x^2 + 1{,}4362x - 1{,}1507}$$

**2.** $P_3(6{,}32) \simeq 2{,}5423$ et $\ln(6{,}32) \simeq 1{,}8437$, donc $\boxed{E_3 = |f - P_3| \simeq 0{,}699}$

L'erreur est grande, car $6{,}32$ est **en dehors** de $[1, 4]$ : c'est une extrapolation.

**3.** $P_4(x) = P_3(x) - 0{,}00486\,(x-1)(x-2)(x-3)(x-4)$

$P_4(6{,}32) \simeq 1{,}682$, donc $\boxed{E_4 \simeq 0{,}162}$. L'erreur est divisée par 4 environ : le nœud supplémentaire **améliore** l'approximation.

::: note Corrigé officiel
Il écrit un facteur $(x - x_4)$ en trop dans $P_4$, et trouve $1{,}65$. La conclusion est la même : l'erreur diminue.
:::

## Exercice 4 : puissance itérée (3 points)

::: enonce Énoncé
Appliquer la méthode de la puissance à $A = \begin{pmatrix}7&2\\2&5\end{pmatrix}$ avec $V_0 = \begin{pmatrix}1\\1\end{pmatrix}$.
1. Estimer le vecteur propre à 3 itérations.
2. Estimer la valeur propre associée.
:::

**1.** On normalise : $V_0 = \frac{1}{\sqrt2}(1, 1) = (0{,}7071\,;\,0{,}7071)$. Puis $W = AV$ et $V = W / \|W\|$ :

| Itération | $W = A V$ | $\lVert W \rVert$ | $V$ |
|---|---|---|---|
| 1 | (6,3640 ; 4,9497) | 8,0623 | (0,7894 ; 0,6139) |
| 2 | (6,7533 ; 4,6484) | 8,1985 | (0,8237 ; 0,5670) |
| 3 | (6,9001 ; 4,4824) | 8,2282 | **(0,8386 ; 0,5448)** |

**2.** $\lambda = \dfrac{V^T A V}{V^T V} \simeq \boxed{8{,}23}$

La valeur exacte est $6 + \sqrt5 \simeq 8{,}236$. Le corrigé officiel trouve 8,25 en arrondissant $V$ à deux chiffres : c'est accepté.

# TD 3, interpolation : corrigé

Énoncés et corrigé pris en TD, remis au propre et revérifiés.

## Exercice 1 : Lagrange

::: enonce Énoncé
Déterminer le polynôme de Lagrange qui passe par :

| $x$ | 0 | 2 | 3 | 5 |
|---|---|---|---|---|
| $f(x)$ | −1 | 2 | 9 | 87 |
:::

$$P_3(x) = \sum_{i=0}^{3} y_i L_i(x), \qquad L_i(x) = \prod_{j \ne i} \frac{x - x_j}{x_i - x_j}$$

$L_0(x) = \dfrac{(x-2)(x-3)(x-5)}{(-2)(-3)(-5)} = -\dfrac{1}{30}(x-2)(x-3)(x-5)$

$L_1(x) = \dfrac{x(x-3)(x-5)}{(2)(-1)(-3)} = \dfrac16\,x(x-3)(x-5)$

$L_2(x) = \dfrac{x(x-2)(x-5)}{(3)(1)(-2)} = -\dfrac16\,x(x-2)(x-5)$

$L_3(x) = \dfrac{x(x-2)(x-3)}{(5)(3)(2)} = \dfrac{1}{30}\,x(x-2)(x-3)$

$$P_3(x) = \frac{1}{30}(x-2)(x-3)(x-5) + \frac13 x(x-3)(x-5) - \frac32 x(x-2)(x-5) + \frac{87}{30} x(x-2)(x-3)$$

$$\boxed{P_3(x) = \frac{53}{30}x^3 - 7x^2 + \frac{253}{30}x - 1}$$

Vérification : $P_3(0) = -1$, $P_3(2) = 2$, $P_3(3) = 9$, $P_3(5) = 87$.

## Exercice 2 : Newton

::: enonce Énoncé
1. Avec la méthode de Newton, déterminer le polynôme $P_3$ passant par $(-4, 1245)$, $(-1, 33)$, $(0, 5)$, $(2, 9)$.
2. En déduire $P_4$ avec le point $(5, 1335)$ en plus.
:::

Tableau des différences divisées :

| $x_i$ | $f(x_i)$ | ordre 1 | ordre 2 | ordre 3 | ordre 4 |
|---|---|---|---|---|---|
| −4 | **1245** | | | | |
| −1 | 33 | **−404** | | | |
| 0 | 5 | −28 | **94** | | |
| 2 | 9 | 2 | 10 | **−14** | |
| 5 | 1335 | 442 | 88 | 13 | **3** |

::: long Détail des calculs
Ordre 1 : $\frac{33 - 1245}{-1+4} = -404$ ; $\frac{5-33}{0+1} = -28$ ; $\frac{9-5}{2-0} = 2$ ; $\frac{1335-9}{5-2} = 442$
Ordre 2 : $\frac{-28+404}{0+4} = 94$ ; $\frac{2+28}{2+1} = 10$ ; $\frac{442-2}{5-0} = 88$
Ordre 3 : $\frac{10-94}{2+4} = -14$ ; $\frac{88-10}{5+1} = 13$
Ordre 4 : $\frac{13+14}{5+4} = 3$
:::

**1.** $P_3(x) = 1245 - 404(x+4) + 94(x+4)(x+1) - 14(x+4)(x+1)x$

$$\boxed{P_3(x) = -14x^3 + 24x^2 + 10x + 5}$$

**2.** $P_4(x) = P_3(x) + 3(x+4)(x+1)x(x-2)$

$$\boxed{P_4(x) = 3x^4 - 5x^3 + 6x^2 - 14x + 5}$$

Vérification : $P_4(5) = 1875 - 625 + 150 - 70 + 5 = 1335$.

::: piege À retenir
C'est l'intérêt de Newton : pour un point de plus, on ajoute **une ligne** au tableau et **un terme** au polynôme. Avec Lagrange, il faudrait tout refaire.
:::

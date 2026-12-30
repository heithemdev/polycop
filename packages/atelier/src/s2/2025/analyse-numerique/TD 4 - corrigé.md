# TD 4, intégration numérique : corrigé

Énoncés et corrigé pris en TD, remis au propre et revérifiés.

## Exercice 1

::: enonce Énoncé
La fonction $y(x)$ est connue par le tableau :

| $x_i$ | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|
| $y(x_i)$ | 0,6 | 0,75 | 1 | 1,5 | 3 | 5 |

1. Calculer $I_1 = \displaystyle\int_3^5 y(x)\,dx$ par la méthode des trapèzes.
2. Calculer $I_2 = \displaystyle\int_2^4 y(x)\,e^{1/x}\,dx$ par la méthode de Simpson.
:::

**1.** $a = 3$, $b = 5$, $n = 2$, $h = 1$.

$$I_1 = \frac h2\big(y(3) + y(5) + 2y(4)\big) = \frac12(1 + 3 + 2 \times 1{,}5) = \boxed{\frac72 = 3{,}5}$$

**2.** On pose $z(x) = y(x)\,e^{1/x}$, avec $a = 2$, $b = 4$, $n = 2$, $h = 1$.

| $x_i$ | 2 | 3 | 4 |
|---|---|---|---|
| $z(x_i)$ | $0{,}75\,e^{1/2} = 1{,}2365$ | $1 \cdot e^{1/3} = 1{,}3956$ | $1{,}5\,e^{1/4} = 1{,}9260$ |

$$I_2 = \frac h3\big(z(2) + z(4) + 4z(3)\big) = \frac13(1{,}2365 + 1{,}9260 + 4 \times 1{,}3956) \simeq \boxed{2{,}915}$$

$x_3$ est le seul point d'indice impair. Il n'y a pas de point pair intérieur.

## Exercice 2

::: enonce Énoncé
Soit $I = \displaystyle\int_1^2 \frac1x\,dx$.
1. Calculer la valeur exacte de $I$.
2. Calculer $I$ par la méthode des trapèzes avec $n = 3$.
3. Calculer $n$ pour avoir une erreur inférieure à $10^{-4}$.
:::

**1.** $I = [\ln x]_1^2 = \ln 2 \simeq \boxed{0{,}6931}$

**2.** $h = \dfrac{2-1}{3} = \dfrac13$

| $x_i$ | 1 | 4/3 | 5/3 | 2 |
|---|---|---|---|---|
| $f(x_i)$ | 1 | 3/4 | 3/5 | 1/2 |

$$I_T = \frac{h}{2}\Big(f(1) + f(2) + 2\big(f(\tfrac43) + f(\tfrac53)\big)\Big) = \frac16\Big(1 + \frac12 + 2\big(\frac34 + \frac35\big)\Big) = \boxed{0{,}7}$$

**3.** $f'(x) = -\dfrac{1}{x^2}$ et $f''(x) = \dfrac{2}{x^3}$, décroissante sur $[1,2]$ : $M_2 = f''(1) = 2$.

$$\frac{(b-a)^3}{12n^2}M_2 \le 10^{-4} \;\Rightarrow\; n \ge \sqrt{\frac{1^3 \times 2}{12 \times 10^{-4}}} = 40{,}82 \;\Rightarrow\; \boxed{n = 41}$$

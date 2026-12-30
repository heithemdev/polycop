# Interrogation d'analyse numérique : corrigé

Énoncé 2024/2025, suivi d'une solution rédigée pour Polycop.

## Exercice 1 : Lagrange

::: enonce Énoncé
Soit $f(x) = \dfrac{1}{1 + x^2}$.
1. Déterminer le polynôme d'interpolation de Lagrange pour les abscisses $-2, -1, 0, 1, 2$.
2. Calculer l'erreur d'interpolation commise pour $x = 0{,}5$.
:::

**1.**

| $x_i$ | −2 | −1 | 0 | 1 | 2 |
|---|---|---|---|---|---|
| $y_i$ | 1/5 | 1/2 | 1 | 1/2 | 1/5 |

$L_0(x) = \dfrac{(x+1)x(x-1)(x-2)}{(-1)(-2)(-3)(-4)} = \dfrac{1}{24}\,x(x^2-1)(x-2)$

$L_1(x) = \dfrac{(x+2)x(x-1)(x-2)}{(1)(-1)(-2)(-3)} = -\dfrac16\,x(x-1)(x^2-4)$

$L_2(x) = \dfrac{(x+2)(x+1)(x-1)(x-2)}{(2)(1)(-1)(-2)} = \dfrac14\,(x^2-1)(x^2-4)$

$L_3(x) = \dfrac{(x+2)(x+1)x(x-2)}{(3)(2)(1)(-1)} = -\dfrac16\,x(x+1)(x^2-4)$

$L_4(x) = \dfrac{(x+2)(x+1)x(x-1)}{(4)(3)(2)(1)} = \dfrac{1}{24}\,x(x^2-1)(x+2)$

Les points sont symétriques, on regroupe :
- $L_0 + L_4 = \dfrac{1}{24}x(x^2-1) \cdot 2x = \dfrac{1}{12}x^2(x^2-1)$
- $L_1 + L_3 = -\dfrac16 x(x^2-4) \cdot 2x = -\dfrac13 x^2(x^2-4)$

$$P_4(x) = \frac15 \cdot \frac{x^2(x^2-1)}{12} - \frac12 \cdot \frac{x^2(x^2-4)}{3} + \frac{(x^2-1)(x^2-4)}{4}$$

$$\boxed{P_4(x) = \frac{1}{10}x^4 - \frac35 x^2 + 1}$$

Vérification : $P_4(\pm1) = 0{,}1 - 0{,}6 + 1 = 0{,}5$ et $P_4(\pm2) = 1{,}6 - 2{,}4 + 1 = 0{,}2$.

::: piege Astuce
$f$ est paire et les points sont symétriques, donc $P_4$ est pair : $P_4(x) = a + bx^2 + cx^4$. Avec $a = 1$, $b + c = -\frac12$ et $4b + 16c = -\frac45$, on trouve le résultat en deux lignes.
:::

**2.** $f(0{,}5) = \dfrac{1}{1{,}25} = 0{,}8$ et $P_4(0{,}5) = 0{,}00625 - 0{,}15 + 1 = 0{,}85625$.

$$\boxed{E = |f(0{,}5) - P_4(0{,}5)| = 0{,}05625}$$

## Exercice 2 : Newton

::: enonce Énoncé
Soit la fonction $f(x) = x\,e^{x^2}$.
1. Écrire le processus itératif de Newton pour l'équation $f(x) = 0$.
2. Ce processus converge-t-il vers la racine entre $[-1, 2]$ avec $x_0 = 2$ ?
3. Donner les dix premières approximations de la solution.
:::

**1.** $f'(x) = e^{x^2} + 2x^2 e^{x^2} = (1 + 2x^2)\,e^{x^2}$, donc

$$x_{n+1} = x_n - \frac{x_n e^{x_n^2}}{(1 + 2x_n^2)e^{x_n^2}} = x_n - \frac{x_n}{1 + 2x_n^2} \quad\Rightarrow\quad \boxed{x_{n+1} = \frac{2x_n^3}{1 + 2x_n^2}}$$

**2.** **Oui.** $f(-1) < 0 < f(2)$ et $f' > 0$ : la racine est unique, c'est $x = 0$.

$f''(x) = (6x + 4x^3)\,e^{x^2}$ s'annule en 0, donc les conditions du cours ne s'appliquent pas sur tout $[-1, 2]$. On le montre directement : si $x_n > 0$,
$$0 < x_{n+1} = x_n \cdot \frac{2x_n^2}{1 + 2x_n^2} < x_n$$
La suite est positive et décroissante, donc elle converge. Sa limite $l$ vérifie $l = l - \dfrac{l}{1 + 2l^2}$, donc $l = 0$.
On a aussi $f(2) \cdot f''(2) > 0$ : $x_0 = 2$ est un bon départ.

**3.**

| $n$ | $x_n$ | $n$ | $x_n$ |
|---|---|---|---|
| 1 | 1,77778 | 6 | 0,277034 |
| 2 | 1,53494 | 7 | 0,0368649 |
| 3 | 1,26623 | 8 | $9{,}993 \times 10^{-5}$ |
| 4 | 0,965222 | 9 | $1{,}996 \times 10^{-12}$ |
| 5 | 0,628122 | 10 | $1{,}590 \times 10^{-35}$ |

La descente est lente au début, puis très rapide : près de 0, $x_{n+1} \simeq 2x_n^3$.

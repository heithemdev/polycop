# TD 1, équations non linéaires : corrigé

Énoncés et corrigé pris en TD, remis au propre. Tous les calculs ont été refaits.

## Exercice 1 : dichotomie

::: enonce Énoncé
$f(x) = x^2 \sin(x) - 2$
1. Montrer que $f(x) = 0$ admet une racine unique dans $[0, 2]$.
2. Calculer $n$, le nombre d'itérations de la dichotomie pour $\varepsilon = 10^{-3}$.
3. Calculer 3 itérations.
:::

**1.** $f$ est continue sur $[0,2]$. $f(0) = -2$ et $f(2) = 4\sin 2 - 2 \simeq 1{,}637$, donc $f(0) \cdot f(2) < 0$ : une racine existe.
$f'(x) = 2x\sin x + x^2\cos x = x\,(2\sin x + x\cos x) > 0$ sur $]0,2[$, donc $f$ est strictement croissante : la racine est **unique**.

**2.** $n \ge \dfrac{\ln\left(\frac{b-a}{2\varepsilon}\right)}{\ln 2} = \dfrac{\ln\left(\frac{2}{2 \times 10^{-3}}\right)}{\ln 2} = \dfrac{\ln 1000}{\ln 2} = 9{,}97$, donc $\boxed{n = 10}$.

::: note Correction
Le corrigé pris en TD calcule $\frac{\ln(2/10^{-3})}{\ln 2} = 10{,}97$ (soit 11, puis « 12 »), en oubliant le 2 de $2\varepsilon$. Avec la formule du cours, c'est 10.
:::

**3.**

| $i$ | $a$ | $x_0$ | $b$ | $f(a)$ | $f(x_0)$ |
|---|---|---|---|---|---|
| 0 | 0 | 1 | 2 | −2 | −1,1585 |
| 1 | 1 | 1,5 | 2 | −1,1585 | +0,2444 |
| 2 | 1 | 1,25 | 1,5 | −1,1585 | −0,5172 |
| 3 | 1,25 | 1,375 | 1,5 | −0,5172 | −0,1455 |

La racine est dans $[1{,}375\,;\,1{,}5]$ (en continuant, on trouve $x \simeq 1{,}422$).

## Exercice 2 : point fixe

::: enonce Énoncé
$f(x) = e^x - 4x^2$
1. Montrer que $f$ a une racine unique dans $[4, 5]$.
2. Montrer que $g(x) = \frac12 e^{x/2}$ ne converge pas sur $[4,5]$.
3. Déterminer une fonction $g$ qui converge, et justifier.
4. Montrer que $g(x) = \frac12 e^{x/2}$ converge sur $[0,1]$.
5. Calculer les 3 premières itérations avec $x_0 = 1$.
:::

**1.** $f$ est continue. $f(4) = -9{,}40$ et $f(5) = 48{,}41$ : signes opposés, une racine existe. $f'(x) = e^x - 8x > 0$ sur $[4,5]$ (elle vaut déjà 22,6 en 4 et augmente) : la racine est unique.

**2.** $g'(x) = \frac14 e^{x/2}$ est croissante et $g'(4) = 1{,}85 > 1$. Donc $|g'(x)| > 1$ sur tout $[4,5]$ : $g$ n'est pas contractante, la méthode **diverge**.

**3.** $e^x = 4x^2 \iff x = \ln(4x^2) = 2\ln(2x)$. On prend $\boxed{g(x) = 2\ln(2x)}$.
- **Stable** : $g$ est croissante, $g(4) = 4{,}16$ et $g(5) = 4{,}61$, donc $g([4,5]) \subset [4,5]$.
- **Contractante** : $g'(x) = \dfrac2x \le \dfrac24 = 0{,}5 < 1$.

La méthode converge (vers $x \simeq 4{,}307$).

**4.** Sur $[0,1]$ :
- $g$ est continue et dérivable ;
- **stable** : $g$ est croissante, $g(0) = 0{,}5$ et $g(1) = 0{,}82$, donc $g(x) \in [0,1]$ ;
- **contractante** : $g'$ est croissante, $\max|g'(x)| = g'(1) = \frac14 e^{1/2} = 0{,}41 < 1$.

La méthode **converge**.

**5.** $x_1 = \frac12 e^{1/2} \simeq 0{,}824$ ; $x_2 = \frac12 e^{x_1/2} \simeq 0{,}755$ ; $x_3 = \frac12 e^{x_2/2} \simeq 0{,}729$.

## Exercice 3 : Newton

::: enonce Énoncé
$f(x) = x - 0{,}8 - 0{,}25\sin(x)$ sur $\left[\frac\pi4, \frac\pi2\right]$, avec $\varepsilon = 10^{-5}$ et $x_0 = \frac\pi4$.
1. Existence et unicité de la racine.
2. Conditions de convergence de la méthode de Newton.
3. Calcul de la racine.
:::

**1.** $f\left(\frac\pi4\right) = -0{,}1914$ et $f\left(\frac\pi2\right) = 0{,}5208$ : signes opposés. $f'(x) = 1 - 0{,}25\cos x > 0$ : racine **unique**.

::: note Correction
Le corrigé pris en TD donne $-0{,}156$ et $0{,}571$. Les signes sont bons, pas les valeurs.
:::

**2.** $f$ est de classe $C^2$, $f'(x) \ne 0$, et $f''(x) = 0{,}25\sin x \ne 0$ sur $\left[\frac\pi4,\frac\pi2\right]$. Il reste $f(x_0) \cdot f''(x_0) > 0$ :
- en $x_0 = \frac\pi4$ : $f < 0$ et $f'' > 0$, la condition est **fausse** ;
- en $x_0 = \frac\pi2$ : $0{,}5208 \times 0{,}25 = 0{,}13 > 0$, elle est vraie. On prend donc $\boxed{x_0 = \frac\pi2}$.

**3.** $x_{n+1} = x_n - \dfrac{x_n - 0{,}8 - 0{,}25\sin x_n}{1 - 0{,}25\cos x_n}$

| $x_0$ | $x_1$ | $x_2$ | $x_3$ | $x_4$ |
|---|---|---|---|---|
| 1,570796 | 1,050000 | 1,012147 | 1,011969 | 1,011969 |

$|x_4 - x_3| < 10^{-5}$ : la racine est $\boxed{x \simeq 1{,}01197}$.

## Exercice 4 : sécante

::: enonce Énoncé
$f(x) = e^{-x} - x$
1. Vérifier l'unicité de la racine dans $[0,1]$.
2. Vérifier les conditions de convergence de la sécante.
3. Trouver la racine avec $\varepsilon = 10^{-6}$.
:::

**1.** $f(0) = 1$, $f(1) = e^{-1} - 1 \simeq -0{,}6321$ : une racine existe. $f'(x) = -e^{-x} - 1 < 0$ : elle est unique.

**2.** $f$ est $C^2$, $f(0) \cdot f(1) < 0$, $f'(x) \ne 0$ et $f''(x) = e^{-x} > 0$ : les conditions sont vérifiées.

**3.** $x_0 = 0$, $x_1 = 1$, puis $x_{n+1} = x_n - \dfrac{x_n - x_{n-1}}{f(x_n) - f(x_{n-1})}\,f(x_n)$ :

| $x_2$ | $x_3$ | $x_4$ | $x_5$ | $x_6$ |
|---|---|---|---|---|
| 0,612700 | 0,563838 | 0,567170 | 0,567143 | 0,567143 |

$|x_6 - x_5| < 10^{-6}$ : la racine est $\boxed{x \simeq 0{,}567143}$.

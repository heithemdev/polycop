# Chapitre 1 : analyse d'erreurs

Cours manuscrit remis au propre. Les calculs ont été revérifiés.

## 1. Introduction

**Analyse numérique** : conception et étude d'algorithmes de résolution numérique (avec un ordinateur) des problèmes mathématiques venant de la modélisation du monde réel : physique, biologie, économie…

La notion centrale est l'**erreur** : l'écart entre la solution exacte et la solution approchée. Elle ne doit pas dépasser un certain seuil.

Trois sources d'erreurs :
1. la modélisation ;
2. la représentation des nombres sur ordinateur ;
3. la troncature.

Le but : **estimer** ces erreurs, les comprendre et identifier leur origine.

### Erreur absolue et erreur relative

Soit $x$ la solution exacte et $x^*$ une approximation.

$$\Delta x = |x - x^*| \quad\text{(erreur absolue)} \qquad E_r = \frac{|x - x^*|}{|x|} = \frac{\Delta x}{|x|} \simeq \frac{\Delta x}{|x^*|} \quad\text{(erreur relative)}$$

L'erreur absolue mesure la **quantité** d'erreur, l'erreur relative mesure son **importance**. On utilise souvent $|x^*|$, car $x$ n'est pas toujours connu.

## 2. Erreurs de modélisation

Modéliser, c'est identifier les facteurs internes et externes qui influent sur le résultat. C'est l'étape la plus délicate. Elle produit souvent des systèmes d'équations complexes, avec beaucoup d'inconnues : pour les résoudre, on simplifie et on néglige les facteurs les moins importants. C'est une première source d'erreur.

## 3. Erreurs de représentation

### Entiers signés

Le premier bit porte le signe : 0 pour +, 1 pour −. Sur $n$ bits (complément à 2) :

$$-2^{n-1} \le N \le 2^{n-1} - 1$$

::: exemple Coder N = 5
- $n = 3$ : $-4 \le 5 \le 3$ est faux, impossible sur 3 bits.
- $n = 4$ : $-8 \le 5 \le 7$ est vrai. Donc $5_{(10)} = 0101_{(2)}$.

Pour $-5$, on n'écrit **pas** $1101$. On prend le complément à 2 : $CA2(N) = CA1(N) + 1$, où $CA1$ inverse tous les bits.
$-5 = CA2(0101) = 1010 + 1 = \mathbf{1011}$.
:::

### Nombres réels : la notation flottante

$$x = \pm\, m \cdot b^{e} \qquad m : \text{mantisse},\quad b : \text{base},\quad e : \text{exposant}$$

La mantisse s'écrit $m = 0{,}d_1 d_2 \dots d_n \dots$. Comme on ne peut pas stocker une mantisse infinie, on la réduit à $n$ chiffres, par **troncature** ou par **arrondi** :

$$m = d_1 b^{-1} + d_2 b^{-2} + \dots + d_n b^{-n}$$

avec $1 \le d_1 \le b-1$ et $0 \le d_i \le b-1$ pour $i \ge 2$.

La condition $d_1 \ne 0$ signifie que la mantisse est **normalisée** : chaque nombre a alors une seule écriture. Par exemple $10{,}2 = 0{,}102 \times 10^2$ et non $0{,}0102 \times 10^3$.

| Base | $d_1$ | $d_i$, $i \ge 2$ |
|---|---|---|
| $b = 10$ | $1 \le d_1 \le 9$ | $0 \le d_i \le 9$ |
| $b = 2$ | $d_1 = 1$ | $0 \le d_i \le 1$ |

**Conséquences** : on introduit une erreur sur presque tous les réels, et il existe un plus petit et un plus grand nombre représentable. Dans cet intervalle, seul un nombre **fini** de réels est représentable.

## 4. Arithmétique flottante

On note $fl(x)$ la représentation flottante de $x$ à $n$ chiffres :

$$fl(x) = \pm\,0{,}d_1 d_2 \dots d_n \times 10^{e}$$

La norme **IEEE 754** impose l'arrondi.

::: exemple Avec n = 4 chiffres
$fl\left(\tfrac13\right) = 0{,}3333 \times 10^0$   $fl(\pi) = 0{,}3142 \times 10^1$   $fl(12{,}4551) = 0{,}1246 \times 10^2$
:::

### Opérations élémentaires

On représente d'abord les deux opérandes, on calcule, puis on représente le résultat :

$$x \star y \;\longrightarrow\; fl\big(fl(x) \star fl(y)\big) \qquad \star \in \{+, -, \times, \div\}$$

::: exemple
$x = \tfrac13$, $y = 3$ : $x \times y = 1$, mais
$fl(x) \times fl(y) = 0{,}3333 \times 10^0 \times 0{,}3000 \times 10^1 = 0{,}09999 \times 10^1$, donc on obtient $0{,}9999 \times 10^0 \ne 1$.
:::

**Multiplication et division** : simples, grâce à la loi des exposants.
$x = 0{,}4035 \times 10^6$, $y = 0{,}1978 \times 10^{-1}$ : $x y = 0{,}0798123 \times 10^5 \to 0{,}7981 \times 10^4$.

**Addition et soustraction** : on ramène la petite puissance à la grande.
$x = 0{,}4035 \times 10^6$, $y = 0{,}1978 \times 10^4 = 0{,}001978 \times 10^6$ : $x + y = 0{,}405478 \times 10^6 \to 0{,}4055 \times 10^6$.

::: note Remarque
La distributivité n'est pas toujours respectée : $fl(x(y+z)) \ne fl(xy + xz)$ en général.
:::

### Opérations risquées

**1. Additionner deux nombres d'ordres de grandeur très différents.**
$x = 0{,}4000 \times 10^4$, $y = 0{,}1000 \times 10^{-2} = 0{,}0000001 \times 10^4$ : $fl(x + y) = 0{,}4000 \times 10^4 = x$.
Le petit nombre **disparaît** devant le grand.

**2. Soustraire deux nombres presque identiques.**

| 4 chiffres | 7 chiffres |
|---|---|
| $x = 0{,}4025 \times 10^1$ | $x = 0{,}4024786 \times 10^1$ |
| $y = 0{,}4019 \times 10^1$ | $y = 0{,}4019432 \times 10^1$ |
| $fl(x - y) = 0{,}6000 \times 10^{-2}$ | $fl(x - y) = 0{,}5354 \times 10^{-2}$ |

Les trois zéros du premier résultat ne sont pas significatifs. C'est l'**élimination par soustraction des chiffres significatifs**.

### Évaluation des polynômes : l'algorithme de Horner

Pour évaluer $P(x) = a_0 + a_1 x + a_2 x^2 + \dots + a_n x^n$ vite et de façon stable, on regroupe :

$$P(x) = a_0 + x\big(a_1 + x(a_2 + \dots + x(a_{n-1} + a_n x))\big)$$

::: exemple
$P(x) = 2 + 4x + 5x^2 + 3x^3$ : 3 additions et **6** multiplications.
$P(x) = 2 + x(4 + x(5 + 3x))$ : 3 additions et **3** multiplications.
:::

## 5. Erreurs de troncature

C'est la principale catégorie d'erreurs. Attention à ne pas les confondre avec la troncature des chiffres d'un nombre : ici, on tronque un **développement de Taylor**.

$$P_n(x) = f(x_0) + \frac{f'(x_0)}{1!}(x - x_0) + \frac{f''(x_0)}{2!}(x - x_0)^2 + \dots + \frac{f^{(n)}(x_0)}{n!}(x - x_0)^n$$

$$f(x) = P_n(x) + R_n(x) \qquad R_n(x) = \frac{f^{(n+1)}(c)}{(n+1)!}(x - x_0)^{n+1}, \quad c \text{ entre } x_0 \text{ et } x$$

L'égalité est exacte. Elle devient une approximation quand on **néglige** $R_n(x)$.

::: exemple f(x) = eˣ, x₀ = 0, n = 4
$$P_4(x) = 1 + x + \frac{x^2}{2!} + \frac{x^3}{3!} + \frac{x^4}{4!} \qquad R_4(x) = \frac{e^{c}\,x^5}{5!}$$
En $x = 0{,}1$ : $R_4(0{,}1) \simeq \dfrac{e^0}{5!}(0{,}1)^5 = \dfrac{10^{-5}}{120} \simeq 8{,}3 \times 10^{-8}$.
:::

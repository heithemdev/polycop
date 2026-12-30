# Interrogation 2024/2025

Énoncé, suivi d'une solution rédigée pour Polycop.

## Exercice 1

::: enonce
```pascal
Fonction F(n : entier) : entier ;
Var x, y : entier ;
Début
  x ← n ;  y ← n ;
  Tant que y ≠ 0 faire
    x ← x + 2 ;
    y ← y - 1 ;
  Fin TQ
  Retourner(x) ;
Fin.
```
1. Calculer F(0), F(1) et F(2).
2. Que calcule F(n), pour tout entier $n \ge 0$ ?
3. Prouver l'invariant $x_j + 2 y_j = 3n$ pour tout $j \ge 0$.
4. Donner alors la preuve de la fonction F(n).
:::

**1.** $F(0) = 0$ ; $F(1) = 3$ ; $F(2) = 6$.

**2.** $F(n) = 3n$.

**3. Invariant**, par récurrence sur $j$ (nombre de tours effectués) :
- **Base** : $x_0 = n$ et $y_0 = n$, donc $x_0 + 2y_0 = 3n$.
- **Hérédité** : on suppose $x_j + 2y_j = 3n$. Après un tour, $x_{j+1} = x_j + 2$ et $y_{j+1} = y_j - 1$, donc
$$x_{j+1} + 2y_{j+1} = x_j + 2 + 2y_j - 2 = x_j + 2y_j = 3n$$

**4. Preuve**
- **Terminaison** : $y$ part de $n \ge 0$ et diminue de 1 à chaque tour. Il atteint 0 après exactement $n$ tours.
- **Correction** : à la sortie, $y = 0$. L'invariant donne $x + 2 \times 0 = 3n$, donc la valeur retournée est $x = 3n$.

::: enonce
Soit la suite $u_0 = 0{,}8$ ; $u_1 = 1{,}2$ ; $u_n = 0{,}6 \times u_{n-1} \times u_{n-2}$.

1. Écrire une fonction récursive qui retourne $u_n$.
2. Montrer la terminaison et la correction de cette fonction.
:::

```pascal
Fonction U(n : entier) : réel ;
Début
  Si n = 0 alors Retourner(0.8)
  Sinon Si n = 1 alors Retourner(1.2)
  Sinon Retourner(0.6 * U(n-1) * U(n-2)) ;
Fin.
```

- **Terminaison** : chaque appel se fait sur un entier strictement plus petit ($n-1$ ou $n-2$) et, pour $n \ge 2$, ces valeurs restent $\ge 0$. On arrive donc toujours à un cas de base, 0 ou 1.
- **Correction**, par récurrence forte. *Base* : $U(0) = 0{,}8 = u_0$ et $U(1) = 1{,}2 = u_1$. *Hérédité* : pour $n \ge 2$, si $U(k) = u_k$ pour tout $k < n$, alors $U(n) = 0{,}6 \times u_{n-1} \times u_{n-2} = u_n$.

## Exercice 2

::: enonce
Soit $x$ un réel et $n$ un entier positif ou nul.

1. Écrire une fonction itérative qui retourne $x^n$ et donner sa complexité en nombre de multiplications.
2. Écrire une fonction récursive qui retourne $x^n$.
3. Donner une fonction de type « diviser pour régner » qui retourne $x^n$ et divise le problème en deux sous-problèmes, et donner sa complexité en nombre de multiplications.
:::

<div class="cote">

```pascal
Fonction Iter(x : réel ; n : entier) : réel ;
Var p : réel ; i : entier ;
Début
  p ← 1 ;
  Pour i = 1 à n Faire p ← p * x ;
  Retourner(p) ;
Fin.
```

```pascal
Fonction Rec(x : réel ; n : entier) : réel ;
Début
  Si n = 0 alors Retourner(1)
  Sinon Retourner(x * Rec(x, n-1)) ;
Fin.
```

</div>

**1.** $n$ multiplications : $\Theta(n)$. **2.** Même coût, $T(n) = T(n-1) + 1 = n$.

**3.** $x^n = x^{\lfloor n/2 \rfloor} \times x^{\lceil n/2 \rceil}$ :

```pascal
Fonction DPR(x : réel ; n : entier) : réel ;
Début
  Si n = 0 alors Retourner(1)
  Sinon Si n = 1 alors Retourner(x)
  Sinon Retourner(DPR(x, n div 2) * DPR(x, n - n div 2)) ;
Fin.
```

$T(1) = 0$ et $T(n) = T(\lfloor n/2 \rfloor) + T(\lceil n/2 \rceil) + 1$, donc $T(n) = n - 1$ : $\Theta(n)$. Aucun gain, car on calcule deux fois presque la même chose.

::: note La version efficace
Les deux moitiés sont égales : on calcule $y = x^{n \text{ div } 2}$ **une seule fois**, puis $y \times y$ (et une multiplication de plus par $x$ si $n$ est impair).
$T(n) \le T(\lfloor n/2 \rfloor) + 2$, donc $T(n) = O(\log n)$. C'est la solution du TP 1.
:::

## Exercice 3

::: enonce
Un problème a pour donnée un tableau et pour solution un tableau de même taille. On propose deux algorithmes :

- **A** divise un tableau de taille $n$ en 2 sous-problèmes de taille $n/2$, divise et combine en temps $n^2$.
- **B** divise en 4 sous-problèmes de taille $n/4$, divise et combine en temps $\sqrt{n}$.

1. Donner les équations de récurrence.
2. Lequel faut-il choisir ? Justifier.
:::

**1.** $T_A(n) = 2\,T_A(n/2) + n^2$ et $T_B(n) = 4\,T_B(n/4) + \sqrt n$.

**2.** Théorème maître, $T(n) = a\,T(n/b) + f(n)$, on compare $f(n)$ à $n^{\log_b a}$ :

| | $n^{\log_b a}$ | $f(n)$ | Qui domine ? | Résultat |
|---|---|---|---|---|
| A | $n^{\log_2 2} = n$ | $n^2$ | $f(n)$ | $T_A(n) = \Theta(n^2)$ |
| B | $n^{\log_4 4} = n$ | $n^{1/2}$ | $n^{\log_b a}$ | $T_B(n) = \Theta(n)$ |

(Pour A, la condition de régularité est vérifiée : $2 (n/2)^2 = \frac12 n^2$.)

Il faut choisir **l'algorithme B** : linéaire au lieu de quadratique pour les grands tableaux.

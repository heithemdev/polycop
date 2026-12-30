# TD 3 : Récursivité et diviser pour régner

Énoncé 2024/2025, suivi d'une solution rédigée pour Polycop.

## Exercice 1 : Fibonacci

::: enonce
$Fib(0) = 1$, $Fib(1) = 1$, $Fib(n) = Fib(n-1) + Fib(n-2)$ sinon.

1. Écrire une fonction récursive calculant $Fib(n)$.
2. Montrer que la complexité (en nombre d'additions) de cette fonction est en $\Omega(2^{n/2})$.
:::

**1.**

```pascal
Fonction Fib(n : entier) : entier ;
Début
  Si n ≤ 1 alors Retourner(1)
  Sinon Retourner(Fib(n-1) + Fib(n-2)) ;
Fin.
```

**2.** Soit $A(n)$ le nombre d'additions : $A(0) = A(1) = 0$ et $A(n) = A(n-1) + A(n-2) + 1$.

$A$ est croissante, donc $A(n-1) \ge A(n-2)$ et $A(n) \ge 2A(n-2) + 1$. En ajoutant 1 :

$$A(n) + 1 \ \ge\ 2\,(A(n-2) + 1) \ \ge\ 2^2\,(A(n-4) + 1) \ \ge\ \cdots \ \ge\ 2^{\lfloor n/2 \rfloor}$$

car on finit sur $A(0) + 1 = 1$ ou $A(1) + 1 = 1$. Donc $A(n) \ge 2^{\lfloor n/2 \rfloor} - 1$, c'est-à-dire $A(n) = \Omega(2^{n/2})$ : **exponentiel**.

(En fait $A(n) = Fib(n) - 1$ exactement.)

## Exercice 2

::: enonce
$x(0) = 1$, $x(n) = 2 \times x(n-1) + 1$ sinon.

1. Écrire une fonction récursive pour calculer $x(n)$.
2. Donner le type de récursivité.
3. Donner la complexité en nombre d'additions (une soustraction n'est pas considérée comme une addition).
4. Écrire la fonction itérative et donner sa complexité en nombre d'additions.
:::

<div class="cote">

```pascal
Fonction X(n : entier) : entier ;
Début
  Si n = 0 alors Retourner(1)
  Sinon Retourner(2 * X(n-1) + 1) ;
Fin.
```

```pascal
Fonction XIter(n : entier) : entier ;
Var r, i : entier ;
Début
  r ← 1 ;
  Pour i = 1 à n Faire r ← 2 * r + 1 ;
  Retourner(r) ;
Fin.
```

</div>

**2.** Récursivité **simple** (un seul appel dans le corps) et **non terminale** (après l'appel, il reste à multiplier et à ajouter 1).

**3.** $T(0) = 0$ et $T(n) = T(n-1) + 1$, donc $T(n) = n$ : $\Theta(n)$.

**4.** Une addition par tour, $n$ tours : $n$ additions, $\Theta(n)$. Même coût en temps, mais sans pile d'appels.

(Forme directe : $x(n) = 2^{n+1} - 1$, soit 1, 3, 7, 15, …)

## Exercice 3 : tri rapide

::: enonce
1. Expliquer le principe du tri rapide avec un exemple.
2. Écrire son algorithme.
3. Calculer sa complexité.
:::

**1.** On choisit un **pivot**. On place à gauche les éléments $\le$ pivot, à droite les éléments $>$ pivot : le pivot est alors à sa place définitive. On recommence sur chaque côté.

Exemple avec le dernier élément comme pivot :

| Étape | Tableau |
|---|---|
| Départ, pivot 3 | 5   2   8   1   9   **3** |
| Après partition | 2   1   **3**   5   9   8 |
| Gauche [2, 1], pivot 1 | **1**   2   **3**   5   9   8 |
| Droite [5, 9, 8], pivot 8 | **1**   2   **3**   5   **8**   9 |

**2.**

```pascal
Procédure TriRapide(var T : tableau ; g, d : entier) ;
Var p : entier ;
Début
  Si g < d alors
    p ← Partition(T, g, d) ;
    TriRapide(T, g, p-1) ;
    TriRapide(T, p+1, d) ;
Fin.

Fonction Partition(var T : tableau ; g, d : entier) : entier ;
Var pivot, i, j : entier ;
Début
  pivot ← T[d] ;  i ← g - 1 ;
  Pour j = g à d-1 Faire
    Si T[j] ≤ pivot alors
      i ← i + 1 ;
      échanger(T[i], T[j]) ;
  échanger(T[i+1], T[d]) ;
  Retourner(i+1) ;
Fin.
```

**3.** La partition de $n$ éléments fait $n-1$ comparaisons.

| Cas | Récurrence | Complexité |
|---|---|---|
| Pire (tableau déjà trié, pivot = dernier) | $C(n) = C(n-1) + n-1 = \frac{n(n-1)}{2}$ | $\Theta(n^2)$ |
| Meilleur (pivot au milieu) | $C(n) = 2C(n/2) + n-1$ | $\Theta(n \log n)$ |
| Moyen | | $\Theta(n \log n)$ |

## Exercice 4 : Karatsuba

::: enonce
L'algorithme de Karatsuba multiplie deux nombres de $n$ chiffres en un nombre de multiplications beaucoup plus petit que la multiplication ordinaire.

1. Expliquer le principe.
2. Montrer que l'algorithme se termine.
3. Prouver que l'algorithme est valide.
4. Donner sa complexité en nombre de multiplications.
:::

**1.** On coupe chaque nombre en deux, avec $m = \lceil n/2 \rceil$ : $X = a \cdot 10^m + b$ et $Y = c \cdot 10^m + d$. Alors

$$XY = ac \cdot 10^{2m} + (ad + bc) \cdot 10^m + bd$$

Cela demande 4 produits. L'idée de Karatsuba : en calculer seulement **3**, car

$$ad + bc = ac + bd - (a-b)(c-d)$$

Exemple : $1234 \times 5678$, avec $a = 12$, $b = 34$, $c = 56$, $d = 78$.
$ac = 672$ ; $bd = 2652$ ; $(a-b)(c-d) = (-22)(-22) = 484$ ; $ad + bc = 672 + 2652 - 484 = 2840$.
$$672 \cdot 10^4 + 2840 \cdot 10^2 + 2652 = 7\,006\,652$$

**2. Terminaison** : pour $n \ge 2$, les trois appels portent sur des nombres d'au plus $\lceil n/2 \rceil < n$ chiffres (la valeur absolue d'une différence n'a pas plus de chiffres que le plus grand des deux). La taille diminue strictement jusqu'au cas de base $n = 1$, traité directement.

**3. Validité**, par récurrence sur $n$. Base : pour $n = 1$, produit direct. Hérédité : si les trois produits sont corrects pour les tailles $< n$, alors
$$ac + bd - (a-b)(c-d) = ac + bd - ac + ad + bc - bd = ad + bc$$
et la formule de départ donne bien $XY$.

**4.** $T(1) = 1$ et $T(n) = 3\,T(n/2)$. Pour $n = 2^k$ : $T(n) = 3^k = 3^{\log_2 n} = n^{\log_2 3} \approx n^{1{,}585}$, au lieu de $n^2$.

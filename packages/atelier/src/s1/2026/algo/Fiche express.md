# Algorithmique : fiche express

## 1. Complexité

$O$ : borne supérieure.   $\Omega$ : borne inférieure.   $\Theta$ : les deux.

$1 < \log n < \sqrt n < n < n\log n < n^2 < n^3 < 2^n < n!$

| Récurrence | Résultat | Exemple |
|---|---|---|
| $T(n) = T(n-1) + 1$ | $\Theta(n)$ | $x^n$ récursif |
| $T(n) = T(n-1) + n$ | $\Theta(n^2)$ | tri rapide, pire cas |
| $T(n) = T(n/2) + 1$ | $\Theta(\log n)$ | dichotomie, puissance rapide |
| $T(n) = 2T(n/2) + n$ | $\Theta(n \log n)$ | tri fusion |
| $T(n) = 2T(n-1) + 1$ | $\Theta(2^n)$ | tours de Hanoï |

**Théorème maître** : $T(n) = a\,T(n/b) + f(n)$. On compare $f(n)$ à $n^{\log_b a}$ :
- $f$ plus petit (d'un facteur $n^\varepsilon$) : $\Theta(n^{\log_b a})$
- égaux : $\Theta(n^{\log_b a} \log n)$
- $f$ plus grand (et régulier) : $\Theta(f(n))$

::: exemple Interrogation 2025, exercice 3
$T_A = 2T(n/2) + n^2$ : $n^{\log_2 2} = n < n^2$, donc $\Theta(n^2)$.
$T_B = 4T(n/4) + \sqrt n$ : $n^{\log_4 4} = n > \sqrt n$, donc $\Theta(n)$. **On choisit B.**
:::

## 2. Prouver un algorithme

- **Terminaison** : une quantité entière $\ge 0$ qui diminue strictement.
- **Correction, boucle** : invariant (vrai au début, conservé à chaque tour), puis on l'utilise à la sortie.
- **Correction, récursif** : récurrence sur la taille.

::: exemple Interrogation 2025, exercice 1
`x ← n; y ← n; tant que y ≠ 0 : x ← x+2; y ← y-1`
Invariant $x + 2y = 3n$. Un tour : $(x+2) + 2(y-1) = x + 2y$.
À la sortie $y = 0$, donc $x = 3n$ : la fonction calcule **3n**.
:::

## 3. Diviser pour régner

Diviser, résoudre les morceaux, combiner.

- **Puissance rapide** : $y = x^{n \text{ div } 2}$ calculé **une fois**, puis $y \cdot y$ (fois $x$ si $n$ impair). $O(\log n)$.
- **Tri rapide** : pivot à sa place, puis les deux côtés. Moyen $n\log n$, pire $n^2$.
- **Karatsuba** : 3 produits au lieu de 4, $ad + bc = ac + bd - (a-b)(c-d)$. $\Theta(n^{\log_2 3})$, soit environ $n^{1{,}585}$.
- **Hanoï** : $2^n - 1$ déplacements.

::: piege Piège
Écrire `P(x, n/2) * P(x, n/2)` fait deux appels : la complexité reste $\Theta(n)$.
:::

## 4. Programmation dynamique

1. Définir le sous-problème (« $P[i,j]$ = … »).
2. Écrire la récurrence et les cas de base.
3. Remplir le tableau, puis remonter pour retrouver la solution.

::: exemple Examen 2025, exercice 1 : chemin de poids max
$P[i,j] = \max(P[i-1,j],\ P[i,j-1]) + M[i,j]$, en $O(nm)$ au lieu de $O(2^{n+m})$.

<div class="cote">

| M | | | |
|---|---|---|---|
| **2** | 8 | 10 | 5 |
| **7** | 3 | 1 | 7 |
| **5** | **7** | **9** | 3 |
| 8 | 2 | **6** | **4** |

| P | | | |
|---|---|---|---|
| **2** | 10 | 20 | 25 |
| **9** | 13 | 21 | 32 |
| **14** | **21** | **30** | 35 |
| 22 | 24 | **36** | **40** |

</div>
:::

Autres classiques du TP 4 (2026) :
- **Fibonacci** : garder les valeurs, $O(n)$ au lieu de $\Omega(2^{n/2})$.
- $C_n^p = C_{n-1}^{p-1} + C_{n-1}^p$ : tableau (triangle de Pascal), $O(n \cdot p)$.
- **Plus grand carré de 1** : si $M[i,j] = 1$, $C[i,j] = 1 + \min(C[i-1,j],\ C[i,j-1],\ C[i-1,j-1])$, sinon 0. Réponse : le maximum de $C$. $O(nm)$.

## 5. Algorithmes gloutons

À chaque étape, on prend le meilleur choix local, **sans revenir en arrière**. Rapide, mais pas toujours optimal.

| Problème | Choix glouton | Optimal ? |
|---|---|---|
| Rendu de monnaie | plus grande pièce ≤ reste | si le système est canonique |
| Sac à dos fractionnaire | plus grand rapport valeur / poids | oui |
| Sac à dos entier | idem | **non** |
| Choix de spectacles | celui qui **finit** le plus tôt | oui |
| Voyageur | ville la plus proche | **non** |

::: exemple Examen 2025, exercices 2 et 3
- 6 avec {1, 3, 4} : glouton 4+1+1 (3 pièces), optimal **3+3**.
- Sac de 50 kg, objets (10, 60), (20, 100), (30, 120) : glouton {1, 2} = 160, optimal {2, 3} = **220**, fractionnaire **240**.
:::

## 6. Questions de cours

- **Algorithme d'approximation** : solution proche de l'optimum, en temps polynomial, avec une garantie (rapport $\rho$).
- **Algorithme stochastique** : utilise le hasard. Exemples : recuit simulé, algorithme génétique, Monte-Carlo.

::: piege Piège du TP 1
Chercher le maximum d'un tableau **non trié** fait toujours $n-1$ comparaisons, même si le maximum est dans la première case.
:::

# Chapitre 6 : valeurs et vecteurs propres

Notes manuscrites remises au propre, avec un exemple tiré de l'examen 2025.

## 1. Définition

Soit $A$ une matrice carrée. $\lambda$ est une **valeur propre** de $A$ s'il existe un vecteur $X$ **non nul** tel que

$$A X = \lambda X$$

$X$ est un **vecteur propre** associé à $\lambda$. Les valeurs propres sont les solutions de

$$\det(A - \lambda I) = 0$$

Pour une grande matrice, ce calcul est trop lourd : on utilise une méthode itérative.

## 2. Méthode de la puissance itérée

Elle donne la valeur propre **la plus grande en valeur absolue** et son vecteur propre.

1. Choisir $X^{(0)}$ non nul et le normaliser : $X^{(0)} \leftarrow \dfrac{X^{(0)}}{\|X^{(0)}\|}$
2. Répéter jusqu'à $\|X^{(k+1)} - X^{(k)}\| < \varepsilon$ :
$$X^{(k+1)} = A X^{(k)}, \qquad X^{(k+1)} \leftarrow \frac{X^{(k+1)}}{\|X^{(k+1)}\|}$$
3. À la fin, la valeur propre est donnée par le **quotient de Rayleigh** :

$$\boxed{\lambda = \frac{X^{T} A X}{X^{T} X}}$$

On utilise la norme euclidienne : $\|(a, b, c)\| = \sqrt{a^2 + b^2 + c^2}$.

::: note Conditions
La méthode converge si une valeur propre domine strictement les autres en valeur absolue, et si $X^{(0)}$ a une composante dans la direction de son vecteur propre. Si la valeur propre dominante est négative, le signe de $X^{(k)}$ change à chaque tour : on compare alors les directions.
:::

::: exemple Examen 2025, exercice 4
$A = \begin{pmatrix}7&2\\2&5\end{pmatrix}$, $V_0 = \begin{pmatrix}1\\1\end{pmatrix}$, normalisé : $V_0 = \begin{pmatrix}0{,}7071\\0{,}7071\end{pmatrix}$.

| $k$ | $A V_{k-1}$ | norme | $V_k$ |
|---|---|---|---|
| 1 | (6,3640 ; 4,9497) | 8,0623 | (0,7894 ; 0,6139) |
| 2 | (6,7533 ; 4,6484) | 8,1985 | (0,8237 ; 0,5670) |
| 3 | (6,9001 ; 4,4824) | 8,2282 | (0,8386 ; 0,5448) |

$\lambda \simeq V_3^T A V_3 = \mathbf{8{,}234}$ (car $V_3^T V_3 = 1$).

**Contrôle** : $\det(A - \lambda I) = (7-\lambda)(5-\lambda) - 4 = \lambda^2 - 12\lambda + 31$, donc $\lambda = 6 \pm \sqrt5$. La plus grande vaut $8{,}2361$ : trois itérations suffisent presque.
:::

# Programmation linéaire : fiche express

## 1. Modéliser

1. **Variables** : ce qu'on décide, avec l'unité.
2. **Objectif** : Max profit ou Min coût.
3. **Contraintes** : une par ressource ou besoin, puis $x \ge 0$.

::: exemple Interrogation 1 : le régime de l'athlète
Au moins 15 g de vitamines et 10 g de protéines, trois fruits à 240, 450, 300 DA/kg.
$\text{Min } Z = 240x_1 + 450x_2 + 300x_3$
$x_1 + 2x_2 + x_3 \ge 15$ (vitamines)
$2x_1 + x_2 + 3x_3 \ge 10$ (protéines), $x_j \ge 0$
:::

« Au minimum » donne $\ge$. « Disponible » donne $\le$.

## 2. Méthode graphique (2 variables)

Tracer les droites, garder le bon côté, calculer $Z$ à **chaque sommet**.

<div class="cote">

<div class="fig"><svg width="212" height="212" viewBox="0 0 212 212" font-size="12" font-family="inherit"><path d="M26 186V26" stroke="#ddd" stroke-width=".7"/><path d="M66 186V26" stroke="#ddd" stroke-width=".7"/><path d="M106 186V26" stroke="#ddd" stroke-width=".7"/><path d="M146 186V26" stroke="#ddd" stroke-width=".7"/><path d="M186 186V26" stroke="#ddd" stroke-width=".7"/><path d="M26 186H186" stroke="#ddd" stroke-width=".7"/><path d="M26 146H186" stroke="#ddd" stroke-width=".7"/><path d="M26 106H186" stroke="#ddd" stroke-width=".7"/><path d="M26 66H186" stroke="#ddd" stroke-width=".7"/><path d="M26 26H186" stroke="#ddd" stroke-width=".7"/><polygon points="26,186 106,186 106,126 66,66 26,66" fill="#a9cbe8" fill-opacity=".45"/><path d="M26 186H198M26 186V14" stroke="#222" stroke-width="1.2" fill="none"/><text x="196" y="180" text-anchor="middle">x₁</text><text x="34" y="18">x₂</text><text x="66" y="200" text-anchor="middle" fill="#666" font-size="10">2</text><text x="106" y="200" text-anchor="middle" fill="#666" font-size="10">4</text><text x="146" y="200" text-anchor="middle" fill="#666" font-size="10">6</text><text x="186" y="200" text-anchor="middle" fill="#666" font-size="10">8</text><text x="21" y="149" text-anchor="end" fill="#666" font-size="10">2</text><text x="21" y="109" text-anchor="end" fill="#666" font-size="10">4</text><text x="21" y="69" text-anchor="end" fill="#666" font-size="10">6</text><text x="21" y="29" text-anchor="end" fill="#666" font-size="10">8</text><path d="M106 186L106 26" stroke="#b7791f" stroke-width="1.8" fill="none"/><path d="M26 66L186 66" stroke="#2e7d4f" stroke-width="1.8" fill="none"/><path d="M39.3 26L146 186" stroke="#2b63a8" stroke-width="1.8" fill="none"/><circle cx="66" cy="66" r="3.6" fill="#222"/><text x="74" y="60" font-weight="700">(2, 6)</text></svg></div>

::: exemple Examen : Wyndor Glass
Max $3x_1 + 5x_2$ (milliers de \$)
$x_1 \le 4$ ; $2x_2 \le 12$ ; $3x_1 + 2x_2 \le 18$
Optimum $(2, 6)$, $Z = 36$.
:::

</div>

| Ce qu'on voit | Conclusion |
|---|---|
| Un seul sommet optimal | Solution unique |
| Deux sommets voisins à égalité | Infinité de solutions : toute l'arête |
| Région vide | Pas de solution |
| Région ouverte dans le sens de $Z$ | Optimum infini |

## 3. Simplexe

**Forme standard** : $\le$ : on ajoute $+e$. $\ge$ : on retranche $-e$. $\text{Min } Z = -\text{Max}(-Z)$.

$$E_j = \sum_i c_{B_i}\,a_{ij} - c_j \qquad (\text{Max})$$

1. Tous les $E_j \ge 0$ : **optimal**, stop.
2. **Entre** : le $E_j$ le plus négatif.
3. **Sort** : le plus petit $\theta = x_B / a_{ij}$, avec $a_{ij} > 0$ seulement.
4. Pivot : ligne du pivot divisée par le pivot, zéros ailleurs.

- Aucun $a_{ij} > 0$ dans la colonne qui entre : **optimum infini**.
- À l'optimum, un $E_j = 0$ hors base : **plusieurs solutions possibles**.

## 4. Pas de base évidente

Contrainte $\ge$ ou $=$ : on ajoute une variable artificielle $t_i$.

| Big-M | Deux phases |
|---|---|
| Objectif : $Z - M\sum t_i$ | Phase 1 : $\text{Max } Z' = -\sum t_i$ |
| Un seul calcul, avec $M$ très grand | $Z' = 0$ : on retire les $t_i$, phase 2 avec le vrai $Z$ |
| Un $t_i > 0$ à la fin : impossible | $Z' < 0$ : problème impossible |

::: exemple Examen, exercice 3
Max $2x_1 + 5x_2$ ; $x_1 + 4x_2 \ge 8$ ; $x_1 + 2x_2 \le 16$ ; $x_1 + x_2 \le 3$
Phase 1 : base $\{t_1, e_2, e_3\}$, $x_2$ entre, $t_1$ sort, $Z' = 0$.
Phase 2 : $e_1$ entre, $e_3$ sort. $x^* = (0, 3)$, $Z^* = 15$.
:::

::: piege Piège
Au début de la phase 2, il faut **recalculer toute la ligne $E_j$** avec les coefficients de $Z$.
:::

## 5. Dualité

| Primal **Max** | Dual **Min** |
|---|---|
| Contrainte $i$ : $\le$ | $y_i \ge 0$ |
| Contrainte $i$ : $\ge$ | $y_i \le 0$ |
| Contrainte $i$ : $=$ | $y_i$ libre |
| $x_j \ge 0$ | contrainte $j$ : $\ge c_j$ |
| $x_j$ libre | contrainte $j$ : $= c_j$ |

Les $b_i$ deviennent l'objectif, les $c_j$ le second membre, et $A$ devient $A^T$.

- **Faible** : $z(x) \le w(y)$ pour toutes solutions réalisables.
- **Forte** : à l'optimum, $z(x^*) = w(y^*)$.
- P non borné ⟹ D impossible. P impossible ⟹ D impossible **ou** non borné.
- **Écarts complémentaires** : $x_j > 0$ ⟹ contrainte duale $j$ saturée ; contrainte primale $i$ non saturée ⟹ $y_i = 0$.

::: exemple Interrogation 2
Min $3x_1 + 2x_2$ ; $x_1 + x_2 \ge 4$ ; $x_1 + 2x_2 \ge 5$ ; $x_1 \ge 2$. On trouve $x^* = (2, 2)$, $Z^* = 10$.
Dual : Max $4y_1 + 5y_2 + 2y_3$ ; $y_1 + y_2 + y_3 \le 3$ ; $y_1 + 2y_2 \le 2$.
$2 + 4 = 6 > 5$ donc $y_2 = 0$. $x_1, x_2 > 0$ donc $y_1 = 2$, puis $y_3 = 1$.
$W^* = 8 + 0 + 2 = 10$. ✓
:::

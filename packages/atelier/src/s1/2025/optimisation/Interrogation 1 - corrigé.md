# Interrogation 1 de programmation linéaire : corrigé

Énoncé de novembre 2024 (40 min), suivi d'une solution rédigée pour Polycop.

## Exercice 1 : modélisation (3 points)

::: enonce Énoncé
Un athlète doit disposer chaque jour, au minimum, de **15 g de vitamines** et **10 g de protéines**. Il consomme les fruits F1, F2 et F3, qui coûtent respectivement **240 DA**, **450 DA** et **300 DA** le kg. Le tableau donne les vitamines et protéines, en g, dans 1 kg de fruit.

| | F1 | F2 | F3 |
|---|---|---|---|
| Vitamines | 1 | 2 | 1 |
| Protéines | 2 | 1 | 3 |

Aider l'athlète à satisfaire ses besoins journaliers au moindre coût.
:::

**Variables** : $x_j$ = quantité (en kg) du fruit $F_j$ consommée par jour, $j = 1, 2, 3$.

**Objectif** : minimiser le coût d'achat.

$$
\begin{cases}
\text{Min } Z = 240x_1 + 450x_2 + 300x_3 \\
x_1 + 2x_2 + x_3 \ge 15 & \text{(vitamines)}\\
2x_1 + x_2 + 3x_3 \ge 10 & \text{(protéines)}\\
x_1,\ x_2,\ x_3 \ge 0
\end{cases}
$$

::: long Pour aller plus loin : la solution
La question porte sur la modélisation, mais on peut vérifier l'optimum avec le dual :
$\text{Max } W = 15y_1 + 10y_2$, sous $y_1 + 2y_2 \le 240$ ; $2y_1 + y_2 \le 450$ ; $y_1 + 3y_2 \le 300$ ; $y \ge 0$.

- Primal : $x = \left(\tfrac{5}{3},\ \tfrac{20}{3},\ 0\right)$ donne $\tfrac53 + \tfrac{40}3 = 15$, $\tfrac{10}3 + \tfrac{20}3 = 10$, et $Z = 400 + 3000 = 3400$.
- Dual : $y = (220,\ 10)$ donne $240 \le 240$, $450 \le 450$, $250 \le 300$, et $W = 3300 + 100 = 3400$.

Les deux sont réalisables et $Z = W$ : l'optimum est **3400 DA par jour**, avec environ 1,67 kg de F1 et 6,67 kg de F2.
:::

## Exercice 2 : résolution graphique (4 points)

::: enonce Énoncé
Résoudre graphiquement :
$$
\text{Min } Z = x_1 - x_2 \quad\text{sous}\quad
\begin{cases} x_1 + x_2 \le 3\\ -x_1 + x_2 \le 1\\ x_1 \le 2\\ x_1,\ x_2 \ge 0\end{cases}
$$
:::

On trace les trois droites, puis on garde le côté qui vérifie chaque inégalité (test avec l'origine : $0 \le 3$, $0 \le 1$, $0 \le 2$, elle convient partout).

<div class="fig"><svg width="282" height="282" viewBox="0 0 282 282" font-size="12" font-family="inherit"><path d="M26 256V26" stroke="#ddd" stroke-width=".7"/><path d="M72 256V26" stroke="#ddd" stroke-width=".7"/><path d="M118 256V26" stroke="#ddd" stroke-width=".7"/><path d="M164 256V26" stroke="#ddd" stroke-width=".7"/><path d="M210 256V26" stroke="#ddd" stroke-width=".7"/><path d="M256 256V26" stroke="#ddd" stroke-width=".7"/><path d="M26 256H256" stroke="#ddd" stroke-width=".7"/><path d="M26 210H256" stroke="#ddd" stroke-width=".7"/><path d="M26 164H256" stroke="#ddd" stroke-width=".7"/><path d="M26 118H256" stroke="#ddd" stroke-width=".7"/><path d="M26 72H256" stroke="#ddd" stroke-width=".7"/><path d="M26 26H256" stroke="#ddd" stroke-width=".7"/><polygon points="72,210 164,210 164,164 118,118 72,164" fill="#a9cbe8" fill-opacity=".45"/><path d="M26 210H268M72 256V14" stroke="#222" stroke-width="1.2" fill="none"/><text x="266" y="204" text-anchor="middle">x₁</text><text x="80" y="18">x₂</text><text x="26" y="224" text-anchor="middle" fill="#666" font-size="10">-1</text><text x="118" y="224" text-anchor="middle" fill="#666" font-size="10">1</text><text x="164" y="224" text-anchor="middle" fill="#666" font-size="10">2</text><text x="210" y="224" text-anchor="middle" fill="#666" font-size="10">3</text><text x="256" y="224" text-anchor="middle" fill="#666" font-size="10">4</text><text x="67" y="259" text-anchor="end" fill="#666" font-size="10">-1</text><text x="67" y="167" text-anchor="end" fill="#666" font-size="10">1</text><text x="67" y="121" text-anchor="end" fill="#666" font-size="10">2</text><text x="67" y="75" text-anchor="end" fill="#666" font-size="10">3</text><text x="67" y="29" text-anchor="end" fill="#666" font-size="10">4</text><path d="M26 26L256 256" stroke="#2b63a8" stroke-width="1.8" fill="none"/><path d="M26 210L210 26" stroke="#2e7d4f" stroke-width="1.8" fill="none"/><path d="M164 256L164 26" stroke="#b7791f" stroke-width="1.8" fill="none"/><path d="M26 256L256 26" stroke="#c0392b" stroke-width="1.8" fill="none" stroke-dasharray="5 4"/><circle cx="72" cy="164" r="3.6" fill="#222"/><text x="56" y="160" font-weight="700">A</text><circle cx="118" cy="118" r="3.6" fill="#222"/><text x="114" y="108" font-weight="700">B</text><circle cx="164" cy="164" r="3.6" fill="#222"/><text x="172" y="162" font-weight="700">C</text><circle cx="164" cy="210" r="3.6" fill="#222"/><text x="170" y="205" font-weight="700">D</text><circle cx="72" cy="210" r="3.6" fill="#222"/><text x="58" y="224" font-weight="700">O</text><text x="189.3" y="182.4" fill="#2b63a8">x₁+x₂=3</text><text x="170.9" y="39.8" fill="#b7791f">x₁=2</text><text x="78.9" y="51.3" fill="#2e7d4f">−x₁+x₂=1</text><text x="191.6" y="67.4" fill="#c0392b">Z=0</text></svg></div>

La région réalisable est le polygone $OABCD$.

| Sommet | $O(0,0)$ | $A(0,1)$ | $B(1,2)$ | $C(2,1)$ | $D(2,0)$ |
|---|---|---|---|---|---|
| $Z = x_1 - x_2$ | 0 | **−1** | **−1** | 1 | 2 |

Le minimum $Z^* = -1$ est atteint en **deux sommets**, $A$ et $B$. La droite $x_1 - x_2 = -1$ est exactement le bord $-x_1 + x_2 = 1$ : les droites d'iso-valeur sont parallèles à cette contrainte.

**Conclusion** : $Z^* = -1$, avec une **infinité de solutions optimales**, tous les points du segment $[AB]$ :
$$x^* = \lambda\,(0,1) + (1-\lambda)\,(1,2), \qquad \lambda \in [0,1].$$

::: piege Piège
Répondre seulement « $A$ » ou seulement « $B$ » est incomplet. Dès que deux sommets voisins donnent la même valeur optimale, toute l'arête est optimale.
:::

# Intelligence artificielle : fiche express

## 1. Logique

$P \to Q$ est fausse **seulement** si $P$ est vraie et $Q$ fausse. Elle équivaut à $\neg P \vee Q$.

Négations : $\neg(\forall x\,P) \equiv \exists x\,\neg P$   et   $\neg(\exists x\,P) \equiv \forall x\,\neg P$.

::: exemple Cours : traduire en prédicats
$R$ renard, $S$ sauvage, $P$ poulet, $M(x,y)$ : $x$ mange $y$.
- Tout poulet sauvage est mangé par un renard :
$\forall x\,[P(x) \wedge S(x) \to \exists y\,(R(y) \wedge M(y,x))]$
- Aucun renard sauvage ne mange un renard :
$\neg\exists x\,[R(x) \wedge S(x) \wedge \exists y\,(R(y) \wedge M(x,y))]$
:::

« Tous les … » : $\forall$ avec $\to$. « Il existe un … » : $\exists$ avec $\wedge$.

Non classiques : **intuitionniste** (preuve à construire), **modale** (nécessaire, possible), **floue** (vérité entre 0 et 1).

## 2. Recherche dans un graphe

Problème = états + opérateurs + état initial + état final.

| Algorithme | Structure | Complet | Optimal |
|---|---|---|---|
| Largeur | File | Oui | Si coûts égaux |
| Profondeur | Pile | Non (branches infinies) | Non |
| Profondeur limitée | Pile + limite | Non | Non |
| Approfondissement itératif | Pile, limite 0, 1, 2… | Oui | Si coûts égaux |
| Glouton, $f = h$ | File de priorité | Non | Non |
| **A\***, $f = g + h$ | File de priorité | Oui | **Si $h$ admissible** |

$g(n)$ : coût déjà payé. $h(n)$ : estimation du reste. **Admissible** : $h$ ne dépasse jamais le vrai coût.

Mémoire ($b$ branches, profondeur $d$) : largeur $O(b^d)$, profondeur $O(b \cdot d)$.

```dot
digraph { rankdir=LR; nodesep=.25; ranksep=.45; node [shape=circle width=.42 fixedsize=true]; edge [fontsize=10];
G [style=filled fillcolor="#f8d66d"]; K [style=filled fillcolor="#f8d66d"];
G->A [label=10]; G->C [label=5]; A->B [label=5]; A->D [label=10]; A->H [label=10]; C->D [label=5]; D->G [label=10]; D->E [label=5];
E->A [label=5]; E->C [label=10]; E->K [label=10]; H->B [label=5]; H->K [label=20]; B->F [label=5]; F->G [label=15]; K->B [label=10]; }
```

::: exemple TP : aller de G à K
$h$ : G 10, A 10, B 20, C 10, D 5, E 10, H 0, K 0.
- **Largeur** : G, A, H, K, coût 40 (le moins d'arcs).
- **A\*** : C (15), D (15), A (20), H (20), E (25), K (25).
Chemin **G, C, D, E, K**, coût **25**, le meilleur.
:::

::: piege Piège
A\* ne s'arrête pas quand K **entre** dans la file (ici avec 40, par H), mais quand K en **sort**.
:::

## 3. Jeux : Minimax et Alpha-Bêta

On évalue les feuilles, puis on remonte : **max** à mon tour, **min** au tour adverse.

```dot
digraph { nodesep=.12; ranksep=.35; node [shape=circle width=.45 fixedsize=true fontsize=11]; edge [arrowhead=none];
a [label="0" shape=square style=filled fillcolor="#f8d66d" xlabel="MAX"]; b [label="0" xlabel="MIN"]; c [label="≤−1"]; d [label="≤−2"];
a->b; a->c; a->d;
node [shape=square width=.38];
e [label="0"]; f [label="15"]; g [label="5"]; h [label="−1"]; i [label="−23" style=dashed fontcolor="#999999"]; j [label="7" style=dashed fontcolor="#999999"]; k [label="16"]; l [label="−2"]; m [label="10" style=dashed fontcolor="#999999"];
b->e; b->f; b->g; c->h; c->i [style=dashed]; c->j [style=dashed]; d->k; d->l; d->m [style=dashed]; }
```

- $\alpha$ : le meilleur déjà assuré pour MAX. $\beta$ : le meilleur déjà assuré pour MIN.
- On **coupe dès que $\beta \le \alpha$**.

::: exemple Cours, figure 3.2
1er nœud : $\min(0, 15, 5) = 0$, donc $\alpha = 0$.
2e nœud : on lit −1, donc sa valeur est $\le -1 < 0$ : on coupe −23 et 7.
3e nœud : 16, puis −2 : on coupe 10.
Valeur de la racine : **0**. Même résultat que Minimax, 3 feuilles en moins.
:::

Meilleur cas : $O(b^{d/2})$ au lieu de $O(b^d)$, si les meilleurs coups sont lus en premier.

## 4. Métaheuristiques

**Recherche locale** : partir d'une solution, aller vers le meilleur voisin, s'arrêter quand rien n'améliore. Risque : **optimum local**.
Il faut définir la solution, le **voisinage**, la fonction objectif et l'arrêt.

**Algorithme génétique** : population, évaluation, **sélection**, **croisement**, **mutation**, et on recommence.
- Sélection : roulette, tournoi, rang, élitisme.
- Croisement : 1 point, 2 points, uniforme.
- Mutation : apporte de la diversité, évite l'optimum local.

::: exemple Cours : voyageur de commerce
Parents `EACBD` (15) et `BCAED` (15), coupure après 2 villes.
On garde `EA`, puis les villes manquantes dans l'ordre du 2e parent : B, C, D.
Fils : `EABCD`, coût 3 + 7 + 2 + 5 = **17**.
:::

::: piege Piège
Échanger les morceaux tels quels donnerait des villes en double : on complète toujours avec les villes **manquantes**.
:::

## 5. CSP : satisfaction de contraintes

**Variables + domaines + contraintes.** Solution = affectation complète et compatible.

- **Backtracking** : on affecte une variable à la fois, on recule dès qu'une contrainte est violée.
- **AC-3** : on retire des domaines les valeurs sans support. Si un domaine change, on remet ses contraintes dans la file.

::: exemple Cours : $X_1 + X_2 = X_3$, domaines $\{1, 2, 3\}$
Propagation : $X_1 = 3$ impossible (il faudrait $X_3 \ge 4$), pareil pour $X_2$. $X_3 = 1$ impossible.
Il reste $X_1, X_2 \in \{1, 2\}$ et $X_3 \in \{2, 3\}$.
Solutions : $(1,1,2)$, $(1,2,3)$, $(2,1,3)$.
:::

Classiques : coloriage de graphe, $n$ reines.

## 6. Apprentissage

| Type | Données | Exemples |
|---|---|---|
| Supervisé | Étiquetées | K-NN, régression, SVM, arbres |
| Non supervisé | Sans étiquette | K-means, ACP |
| Renforcement | Récompenses | Q-learning |

**K-NN** : calculer les distances, garder les $K$ plus proches, voter. $K$ petit : sensible au bruit. $K$ grand : trop général.

::: exemple Cours : classer (175 cm, 65 kg), K = 3
(170, 60) A : $\sqrt{25 + 25} = 7{,}07$   (180, 70) B : $7{,}07$   (160, 55) A : $\sqrt{225 + 100} = 18{,}03$
Deux A, un B : **classe A**.
:::

::: note À savoir
Dans cet exemple, (190, 75), classe B, est **aussi** à 18,03 : le 3e voisin est à égalité et le vote dépend du choix. Avec $K = 4$, on aurait 2 contre 2. En pratique, on normalise les données et on évite ce cas.
:::

**Neurone** : $y = f\left(\sum_i w_i x_i + b\right)$

| Activation | Formule | Sortie |
|---|---|---|
| Sigmoïde | $\dfrac{1}{1 + e^{-x}}$ | $]0, 1[$ |
| Tanh | $\dfrac{e^x - e^{-x}}{e^x + e^{-x}}$ | $]-1, 1[$ |
| ReLU | $\max(0, x)$ | $[0, +\infty[$ |

**Apprentissage** : propagation avant, calcul de l'erreur, **rétropropagation**, mise à jour des poids (descente de gradient).

**MLP** : général. **CNN** : images. **RNN, LSTM** : suites et texte.

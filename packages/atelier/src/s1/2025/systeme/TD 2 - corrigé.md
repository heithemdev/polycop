# TD 2 : Parallélisme

Énoncé de novembre 2024 (« Parallélisme, coopération et compétition »), suivi d'une solution rédigée pour Polycop.

## Exercice 1

::: enonce
Exemple donné : l'expression $a*c+b$ s'évalue avec $T_1 : a*c$ puis $T_2 : t_1+b$. Soit maintenant l'expression $[a*(b-c) + (f-g)*d] / e$, les variables étant déjà lues.

1. Donner la structure d'arbre d'évaluation.
2. Donner les tâches associées.
3. Donner le système de tâches correspondant.
4. Donner le graphe de précédence d'une évaluation parallèle, en exploitant au mieux le parallélisme.
5. Temps d'addition 1 ms, de multiplication 3 ms, de division 3 ms. Calculer le temps d'évaluation séquentiel et parallèle.
:::

<div class="cote"><div>

**1. Arbre d'évaluation**

```dot
digraph { node [shape=plaintext, fontsize=14, height=0.25, width=0.3]; edge [arrowhead=none]; nodesep=0.25; ranksep=0.25;
 D [label="/"]; P [label="+"]; M1 [label="*"]; M2 [label="*"]; S1 [label="−"]; S2 [label="−"]; a; b; c; f; g; d; e;
 D->P; D->e; P->M1; P->M2; M1->a; M1->S1; S1->b; S1->c; M2->S2; M2->d; S2->f; S2->g; }
```

</div><div>

**4. Graphe de précédence**

```dot
digraph { ranksep=0.3; T1 [label="T1 : b−c"]; T2 [label="T2 : a*t1"]; T3 [label="T3 : f−g"]; T4 [label="T4 : t3*d"]; T5 [label="T5 : t2+t4"]; T6 [label="T6 : t5/e"]; T1->T2->T5; T3->T4->T5; T5->T6; }
```

</div></div>

**2. Tâches** : $T_1 : t_1 = b-c$ ; $T_2 : t_2 = a*t_1$ ; $T_3 : t_3 = f-g$ ; $T_4 : t_4 = t_3*d$ ; $T_5 : t_5 = t_2+t_4$ ; $T_6 : t_6 = t_5/e$

**3. Système de tâches** : $S = (E, \to)$ avec $E = \{T_1, \ldots, T_6\}$ et $T_1 \to T_2$, $T_3 \to T_4$, $T_2 \to T_5$, $T_4 \to T_5$, $T_5 \to T_6$.

**5. Temps** (une soustraction coûte comme une addition)

- Séquentiel : $T_s = 1+3+1+3+1+3 = $ **12 ms**
- Parallèle : les branches $T_1T_2$ et $T_3T_4$ s'exécutent en même temps, $T_p = (1+3) + 1 + 3 = $ **8 ms**

Accélération $S = 12/8 = 1{,}5$ ; efficacité avec 2 processeurs $E = 1{,}5/2 = 0{,}75$.

## Exercice 2

::: enonce
Soit les 5 tâches $T_1$ : lire(a) ; $T_2$ : lire(b) ; $T_3$ : a := a+b ; $T_4$ : c := a+b ; $T_5$ : afficher(c).
Le système $S = (E, <)$ vérifie $T_1<T_3$, $T_1<T_4$, $T_2<T_3$, $T_2<T_4$ et $T_4<T_5$.

$w = d_1f_1d_2f_2d_3f_3d_4f_4d_5f_5$ et $w_1 = d_1f_1d_2f_2d_4d_3f_4f_3d_5f_5$. État initial $(a=0, b=0, c=0)$ ; $T_1$ lit $\alpha$, $T_2$ lit $\beta$.

1. Déterminer les suites de valeurs écrites dans a, b, c pour $w$ et $w_1$.
2. Le système S est-il déterministe ?
3. Indiquer les domaines de lecture et d'écriture.
4. Donner les paires de tâches ne vérifiant pas les conditions de Bernstein.
5. Proposer 2 systèmes de tâches déterminés.
:::

**1.** Dans $w$, $T_4$ lit $a$ **après** sa modification par $T_3$. Dans $w_1$, $T_4$ lit $a$ avant.

| | $w$ | $w_1$ |
|---|---|---|
| V(a) | $0,\ \alpha,\ \alpha+\beta$ | $0,\ \alpha,\ \alpha+\beta$ |
| V(b) | $0,\ \beta$ | $0,\ \beta$ |
| V(c) | $0,\ \alpha+2\beta$ | $0,\ \alpha+\beta$ |

**2.** Non : $V(c, w) \ne V(c, w_1)$ dès que $\beta \ne 0$. Le résultat dépend de l'ordre d'exécution.

**3.**

| Tâche | $L_i$ | $E_i$ |
|---|---|---|
| T1 | ∅ | {a} |
| T2 | ∅ | {b} |
| T3 | {a, b} | {a} |
| T4 | {a, b} | {c} |
| T5 | {c} | ∅ |

**4.** Conditions : $L_i \cap E_j = \emptyset$, $L_j \cap E_i = \emptyset$, $E_i \cap E_j = \emptyset$. Les paires qui ne les vérifient **pas** :
$(T_1,T_3)$, $(T_1,T_4)$ à cause de a ; $(T_2,T_3)$, $(T_2,T_4)$ à cause de b ; $(T_3,T_4)$ à cause de a ; $(T_4,T_5)$ à cause de c.

Toutes sont déjà ordonnées dans S, sauf $(T_3,T_4)$ : c'est elle qui rend le système non déterminé.

**5.** Il suffit d'ordonner $T_3$ et $T_4$ :

<div class="cote">

```dot
digraph { rankdir=LR; T1->T3; T2->T3; T3->T4; T4->T5; }
```

```dot
digraph { rankdir=LR; T1->T4; T2->T4; T4->T3; T4->T5; }
```

</div>

À gauche $c = \alpha+2\beta$ dans tous les cas ; à droite $c = \alpha+\beta$ dans tous les cas.

## Exercice 3

::: enonce
Soit le programme parallèle ci-dessous. 1) Donner son graphe de précédence. 2) Écrire le programme correspondant avec les primitives de Conway fork / join / quit.
:::

<div class="cote">

```pascal
Begin
  ParBegin T1; T2; ParEnd
  T3;
  ParBegin
    T4;
    Begin
      T5;
      ParBegin T6; T7; ParEnd
    End
  ParEnd
  T8;
End
```

```dot
digraph { ranksep=0.3; T1->T3; T2->T3; T3->T4; T3->T5; T5->T6; T5->T7; T4->T8; T6->T8; T7->T8; }
```

</div>

**2.** `join` attend 2 processus la première fois ($T_1, T_2$) et 3 la seconde ($T_4, T_6, T_7$).

```c
      n1 = 2;
      fork L1;
      T1;
      goto L2;
L1:   T2;
L2:   join n1;        // les deux branches se rejoignent
      T3;
      n2 = 3;
      fork L3;
      T5;
      fork L4;
      T6;
      goto L5;
L3:   T4;
      goto L5;
L4:   T7;
L5:   join n2;        // les trois branches se rejoignent
      T8;
```

`join n` fait $n = n-1$ et termine le processus si $n \ne 0$ : seul le dernier arrivé continue, donc `quit` n'est pas nécessaire ici.

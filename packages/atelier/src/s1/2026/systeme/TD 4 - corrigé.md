# TD 4 : Interblocage

Énoncé et solution vue en TD (2026). Tous les calculs ont été refaits.

## Exercice 1

::: enonce
| Processus | Alloc A B C D | Max A B C D |
|---|---|---|
| P1 | 0 1 1 0 | 0 2 1 0 |
| P2 | 1 2 3 1 | 1 6 5 2 |
| P3 | 1 3 6 5 | 2 3 6 6 |
| P4 | 0 6 3 2 | 1 6 5 2 |
| P5 | 0 0 1 4 | 0 6 5 6 |

1. Calculer la matrice Bes et le vecteur Disp si le nombre d'instances initial est A = 3, B = 17, C = 15, D = 12.
2. Quel processus peut débuter une séquence saine ?
3. Le système est-il dans un état sain ? Donner une séquence saine. Est-elle unique ?
:::

**1.** $\text{Bes} = \text{Max} - \text{Alloc}$ et $\text{Disp} = \text{Initial} - \sum \text{Alloc}$

| Processus | Bes A B C D |
|---|---|
| P1 | 0 1 0 0 |
| P2 | 0 4 2 1 |
| P3 | 1 0 0 1 |
| P4 | 1 0 2 0 |
| P5 | 0 6 4 2 |

$\sum \text{Alloc} = (2, 12, 14, 12)$, donc $\text{Disp} = (3,17,15,12) - (2,12,14,12) = (1, 5, 1, 0)$.

**2.** On cherche $\text{Bes}[P_i] \le (1,5,1,0)$. P2 veut 2 C, P3 veut 1 D, P4 veut 2 C, P5 veut 6 B : impossible. **Seul P1 peut commencer.**

**3.** Quand un processus se termine, il rend son Alloc :

| Étape | Bes ≤ Disp ? | Nouveau Disp |
|---|---|---|
| P1 | 0 1 0 0 ≤ 1 5 1 0 | 1 6 2 0 |
| P4 | 1 0 2 0 ≤ 1 6 2 0 | 1 12 5 2 |
| P2 | 0 4 2 1 ≤ 1 12 5 2 | 2 14 8 3 |
| P3 | 1 0 0 1 ≤ 2 14 8 3 | 3 17 14 8 |
| P5 | 0 6 4 2 ≤ 3 17 14 8 | 3 17 15 12 |

Tous se terminent, et on retrouve les valeurs initiales : l'état est **sain**, avec la séquence $\langle P_1, P_4, P_2, P_3, P_5 \rangle$.

Elle n'est **pas unique** : après P1 et P4, les processus P2, P3 et P5 peuvent passer dans n'importe quel ordre.

::: exemple Question ajoutée en TD : P4 demande 1 instance de A
1. **Valide ?** $1 \le \text{Bes}[P_4, A] = 1$ : oui.
2. **Satisfiable ?** $1 \le \text{Disp}[A] = 1$ : oui.
3. **État virtuel** : Disp = (0, 5, 1, 0), Alloc[P4] = (1, 6, 3, 2), Bes[P4] = (0, 0, 2, 0).
4. **Sain ?** Oui, la même séquence $\langle P_1, P_4, P_2, P_3, P_5 \rangle$ marche. **La requête est acceptée.**
:::

## Exercice 2

::: enonce
| Processus | Alloc A B C | Max A B C | Disp A B C |
|---|---|---|---|
| P1 | 1 0 1 | 2 0 2 | 1 2 0 |
| P2 | 1 2 0 | 2 4 2 | |
| P3 | 0 1 1 | 1 4 1 | |
| P4 | 1 0 1 | 2 1 1 | |

1. Calculer la matrice Bes et le nombre d'instances initialement prévu par ressource.
2. Le système est-il sain ? Donner une séquence d'exécution. Est-elle unique ?
3. Utiliser l'algorithme du Banquier pour répondre à la requête de P2 pour une instance de B.
4. Et si P2 demandait 2 instances de B ? Répondre sans effectuer les étapes de l'algorithme.
:::

**1.** Bes : P1 (1,0,1), P2 (1,2,2), P3 (1,3,0), P4 (1,1,0). $\sum \text{Alloc} = (3,3,3)$, donc Initial = (3,3,3) + (1,2,0) = **A = 4, B = 5, C = 3**.

**2.**

| Étape | Bes ≤ Disp ? | Nouveau Disp |
|---|---|---|
| P4 | 1 1 0 ≤ 1 2 0 | 2 2 1 |
| P1 | 1 0 1 ≤ 2 2 1 | 3 2 2 |
| P2 | 1 2 2 ≤ 3 2 2 | 4 4 2 |
| P3 | 1 3 0 ≤ 4 4 2 | 4 5 3 |

État **sain**, séquence $\langle P_4, P_1, P_2, P_3 \rangle$, et elle est **unique** : à chaque étape, un seul processus peut avancer.

**3.** Valide ($1 \le 2$), satisfiable ($1 \le 2$). État virtuel : Disp = (1,1,0), Alloc[P2] = (1,3,0), Bes[P2] = (1,1,2).

| Étape | Nouveau Disp |
|---|---|
| P4 : 1 1 0 ≤ 1 1 0 | 2 1 1 |
| P1 : 1 0 1 ≤ 2 1 1 | 3 1 2 |
| P2 : 1 1 2 ≤ 3 1 2 | 4 4 2 |
| P3 : 1 3 0 ≤ 4 4 2 | 4 5 3 |

L'état virtuel est sain : **requête acceptée**.

**4.** Il ne resterait plus de B (Disp = 1 0 0). Or P4, le seul à pouvoir commencer, a besoin d'un B. Aucun processus ne pourrait démarrer : **requête refusée** (retardée).

::: exemple Question ajoutée en TD : trouver une requête acceptée et une refusée
- **Acceptée** : 1 instance de A ou de B pour P4. P4 ouvre l'unique séquence, l'aider ne casse rien.
- **Refusée** : 1 instance de A pour P1, P2 ou P3. Il ne resterait plus de A, et P4 ne pourrait plus commencer.
:::

## Exercice 3

::: enonce
| Processus | Acquises R1 R2 R3 | Demandées R1 R2 R3 | Disponibles |
|---|---|---|---|
| P1 | 2 0 0 | 1 1 0 | 0 1 0 |
| P2 | 1 1 0 | 0 0 0 | |
| P3 | 1 2 0 | 1 0 1 | |
| P4 | 0 1 1 | 0 1 0 | |

1. Dessiner le graphe d'allocation / requêtes.
2. Utiliser la réduction de graphe pour déterminer si le système est en interblocage.
:::

**1.** Instances totales : R1 = 4, R2 = 5, R3 = 1. Trait plein = allocation (ressource vers processus), pointillé = requête (processus vers ressource). Le nombre indique plusieurs instances.

```dot
digraph { rankdir=TB; nodesep=0.7;
 node [shape=circle]; P1; P2; P3; P4;
 node [shape=box]; R1 [label="R1 (4)"]; R2 [label="R2 (5)"]; R3 [label="R3 (1)"];
 {rank=same; P1; P2; P3; P4} {rank=same; R1; R2; R3}
 R1->P1 [label="2", dir=forward, constraint=false]; R1->P2 [constraint=false]; R1->P3 [constraint=false];
 R2->P2 [constraint=false]; R2->P3 [label="2", constraint=false]; R2->P4 [constraint=false]; R3->P4 [constraint=false];
 P1->R1 [style=dashed, color="#b8261f"]; P1->R2 [style=dashed, color="#b8261f"]; P3->R1 [style=dashed, color="#b8261f"]; P3->R3 [style=dashed, color="#b8261f"]; P4->R2 [style=dashed, color="#b8261f"];
}
```

**2. Réduction**, en partant de Disp = (0, 1, 0) :

| Étape | Pourquoi | Disp après |
|---|---|---|
| On efface P2 | il ne demande rien | 1 2 0 |
| On efface P1 | 1 1 0 ≤ 1 2 0 | 3 2 0 |
| On efface P4 | 0 1 0 ≤ 3 2 0 | 3 3 1 |
| On efface P3 | 1 0 1 ≤ 3 3 1 | 4 5 1 |

Tous les arcs ont disparu : **pas d'interblocage**.

## Exercice 4

::: enonce
Étant donné le graphe d'allocation / requêtes ci-dessous : 1) compléter le tableau d'utilisation des ressources ; 2) appliquer la réduction de graphe ; 3) en cas d'interblocage, utiliser le graphe d'attente pour désigner les processus bloqués ; 4) comment corriger l'interblocage ?
:::

```dot
digraph { rankdir=TB; nodesep=0.7;
 node [shape=circle]; P0; P1; P2; P3;
 node [shape=box]; R1 [label="R1 (3)"]; R2 [label="R2 (2)"]; R3 [label="R3 (3)"];
 {rank=same; P0; P1; P2; P3} {rank=same; R1; R2; R3}
 R1->P0 [constraint=false]; R1->P1 [constraint=false]; R1->P2 [constraint=false];
 R2->P2 [constraint=false]; R2->P3 [constraint=false];
 R3->P0 [constraint=false]; R3->P1 [constraint=false]; R3->P3 [constraint=false];
 P0->R2 [style=dashed, color="#b8261f"]; P1->R2 [style=dashed, color="#b8261f"]; P2->R3 [style=dashed, color="#b8261f"]; P3->R1 [style=dashed, color="#b8261f"];
}
```

**1.**

| Processus | Alloc R1 R2 R3 | Requêtes R1 R2 R3 | Disp |
|---|---|---|---|
| P0 | 1 0 1 | 0 1 0 | 0 0 0 |
| P1 | 1 0 1 | 0 1 0 | |
| P2 | 1 1 0 | 0 0 1 | |
| P3 | 0 1 1 | 1 0 0 | |

**2.** Tous les processus ont une requête et rien n'est disponible : aucune réduction n'est possible. Le système est **en interblocage**.

**3. Graphe d'attente** ($P_i \to P_j$ si $P_i$ attend une ressource tenue par $P_j$) :

```dot
digraph { rankdir=LR; node [shape=circle]; P0->P2; P0->P3; P1->P2; P1->P3; P2->P0; P2->P1; P2->P3; P3->P0; P3->P1; P3->P2; }
```

P0, P1, P2 et P3 sont tous bloqués.

**4. Corrections possibles**

- Réquisitionner une ou plusieurs ressources. Exemple : prendre à P2 son instance de R2 pour la donner à P0 ; P0 se termine et débloque la suite.
- Tuer un ou plusieurs processus.
- Retour arrière (*rollback*) jusqu'à un point de reprise.
- Intervention humaine.

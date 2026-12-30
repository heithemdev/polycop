# TD 1 : Rappel sur les sémaphores

Énoncé d'octobre 2026, suivi d'une solution rédigée pour Polycop.

## Exercice 1

::: enonce
Soit l'exécution parallèle de deux processus : A répète toujours $T_1$, B répète toujours $T_2$. Utiliser les sémaphores pour que $T_1$ et $T_2$ :

1. ne s'exécutent pas simultanément ;
2. s'exécutent toujours dans l'ordre $T_1T_2T_1T_2T_1T_2\ldots$ ;
3. s'exécutent toujours dans l'ordre $T_1T_2T_2T_1T_2T_2T_1T_2T_2\ldots$
:::

**1. Exclusion mutuelle** : `mutex = 1`

<div class="cote">

```c
ProcessusA :
  Faire toujours
    P(mutex); T1; V(mutex);
  Fait
```

```c
ProcessusB :
  Faire toujours
    P(mutex); T2; V(mutex);
  Fait
```

</div>

**2. Alternance stricte** : `S1 = 1`, `S2 = 0`. Chaque tâche donne le ticket de l'autre.

<div class="cote">

```c
ProcessusA :
  Faire toujours
    P(S1); T1; V(S2);
  Fait
```

```c
ProcessusB :
  Faire toujours
    P(S2); T2; V(S1);
  Fait
```

</div>

**3. Un $T_1$ pour deux $T_2$** : `S1 = 2`, `S2 = 0`

<div class="cote">

```c
ProcessusA :
  Faire toujours
    P(S1); P(S1);
    T1;
    V(S2); V(S2);
  Fait
```

```c
ProcessusB :
  Faire toujours
    P(S2);
    T2;
    V(S1);
  Fait
```

</div>

$T_1$ a besoin de deux tickets `S1`, et chaque $T_2$ n'en rend qu'un : il faut donc exactement deux $T_2$ entre deux $T_1$.

## Exercice 2

::: enonce
1. Compléter le code avec des sémaphores pour réaliser le graphe de précédence $T_1 \to T_2 \to T_3$, où ProgA contient $T_1$ puis $T_3$, et ProgB contient $T_2$.
2. Écrire le code du graphe suivant avec 4 processus indépendants, chacun exécutant une tâche.
:::

```dot
digraph { rankdir=LR; T1->T4; T2->T4; T1->T3; {rank=same; T3; T4} }
```

**1.** Un sémaphore par flèche entre deux processus, initialisé à 0 : `S1 = 0`, `S2 = 0`

<div class="cote">

```c
ProgA {
  T1;
  V(S1);
  P(S2);
  T3;
}
```

```c
ProgB {
  P(S1);
  T2;
  V(S2);
}
```

</div>

**2.** Un sémaphore par tâche qui attend : `S3 = 0`, `S4 = 0`

| P1 | P2 | P3 | P4 |
|---|---|---|---|
| `T1;` | `T2;` | `P(S3);` | `P(S4);` |
| `V(S3);` | `V(S4);` | `T3;` | `P(S4);` |
| `V(S4);` | | | `T4;` |

$T_4$ a deux prédécesseurs, donc deux `P(S4)`.

## Exercice 3

::: enonce
Trois processus concurrents partagent les variables $m$ et $n$. Compléter le code pour protéger les accès avec des sémaphores.

p1 : `m = m+1 ; n = n-1 ;`   p2 : `m = m-1 ;`   p3 : `n = n+1 ;`
:::

Un mutex **par variable** : `mutexM = 1`, `mutexN = 1`

| p1 | p2 | p3 |
|---|---|---|
| `P(mutexM);` | `P(mutexM);` | `P(mutexN);` |
| `m = m+1;` | `m = m-1;` | `n = n+1;` |
| `V(mutexM);` | `V(mutexM);` | `V(mutexN);` |
| `P(mutexN);` | | |
| `n = n-1;` | | |
| `V(mutexN);` | | |

::: note Pourquoi pas un seul mutex ?
Il serait correct aussi, mais p2 et p3 ne touchent pas la même variable : ils peuvent travailler en parallèle. Avec un seul mutex, on perd ce parallélisme.
:::

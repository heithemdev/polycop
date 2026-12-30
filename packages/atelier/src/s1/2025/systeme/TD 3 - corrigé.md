# TD 3 : Exclusion mutuelle

Énoncé de novembre 2024, suivi d'une solution rédigée pour Polycop.

## Exercice 1

::: enonce
L'instruction TAS est réalisée par cette fonction (atomique), avec `verrou = false` au départ :

`BOOLEAN Test-And-Set(BOOLEAN verrou) { if (verrou) return TRUE; else { verrou = TRUE; return FALSE; } }`

1. Montrer comment utiliser cette fonction dans un processus qui comporte une section critique.
2. Cette solution vérifie-t-elle l'exclusion mutuelle ?
3. Y a-t-il un risque de famine ?
:::

**1.**

```c
Proc() { while (TRUE) {
  while (Test-And-Set(verrou)) ;   // attente active
  Section critique;
  verrou = FALSE;
}}
```

**2.** Oui pour l'exclusion : TAS lit et écrit `verrou` de façon **indivisible**, donc un seul processus peut voir `FALSE`. Les autres reçoivent `TRUE` et attendent. (Il faut que `verrou` soit passé par référence, sinon l'affectation serait perdue.)

**3.** Oui. Il n'y a pas de file d'attente : quand le verrou s'ouvre, n'importe quel processus peut gagner, et un malchanceux peut attendre sans fin. En plus, l'attente active consomme du temps processeur.

## Exercice 2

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

## Exercice 3

::: enonce
Compléter le code avec des sémaphores pour réaliser le graphe de précédence $T_1 \to T_2 \to T_3$, où ProgA contient $T_1$ puis $T_3$, et ProgB contient $T_2$.
:::

Un sémaphore par flèche entre deux processus, initialisé à 0 : `S1 = 0`, `S2 = 0`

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

## Exercice 4

::: enonce
Écrire le code du graphe suivant avec 4 processus indépendants, chacun exécutant une tâche.
:::

```dot
digraph { rankdir=LR; T1->T4; T2->T4; T1->T3; {rank=same; T3; T4} }
```

Un sémaphore par tâche qui attend : `S3 = 0`, `S4 = 0`

| P1 | P2 | P3 | P4 |
|---|---|---|---|
| `T1;` | `T2;` | `P(S3);` | `P(S4);` |
| `V(S3);` | `V(S4);` | `T3;` | `P(S4);` |
| `V(S4);` | | | `T4;` |

$T_4$ a deux prédécesseurs, donc deux `P(S4)`.

## Exercice 5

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

## Exercice 6

::: enonce
1. Donner un avantage et un inconvénient du moniteur par rapport aux sémaphores pour l'exclusion mutuelle.
2. Implémenter un sémaphore en utilisant un moniteur.
3. Proposer un moniteur pour résoudre le problème de l'exercice 5.
:::

**1.**
- **Avantage** : l'exclusion mutuelle est garantie par le compilateur. On ne peut pas oublier un `V` ni inverser deux `P`.
- **Inconvénient** : le langage doit offrir les moniteurs, et un seul processus est actif dans le moniteur à la fois, ce qui réduit le parallélisme.

**2.**

```pascal
monitor Semaphore;
export P, V;
var e : integer;
    file : condition;

procedure P;
begin
  e := e - 1;
  if e < 0 then wait(file) endif;
end P;

procedure V;
begin
  e := e + 1;
  if e <= 0 then signal(file) endif;
end V;

begin e := 1 end Semaphore.      { 1 : valeur initiale d'un mutex }
```

**3.**

```pascal
monitor Partage;
export ajouterM, ajouterN;
var m, n : integer;

procedure ajouterM(x : integer);
begin m := m + x end ajouterM;

procedure ajouterN(x : integer);
begin n := n + x end ajouterN;

begin m := 0; n := 0 end Partage.
```

p1 : `Partage.ajouterM(1); Partage.ajouterN(-1);`   p2 : `Partage.ajouterM(-1);`   p3 : `Partage.ajouterN(1);`

Aucune variable condition : il n'y a personne à attendre, l'exclusion mutuelle suffit. (Les valeurs initiales 0 sont un choix, l'énoncé ne les donne pas.)

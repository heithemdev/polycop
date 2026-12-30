# TD 1 : Processus et ordonnancement

Énoncé d'octobre 2024, suivi d'une solution rédigée pour Polycop. Les ordonnancements ont été vérifiés par simulation.

## Exercice 1

::: enonce
Pour chacune des transitions suivantes entre les états des processus, indiquer si elle est possible et quelle en est la cause : actif → prêt, actif → bloqué, actif → permuté-bloqué, bloqué → actif, actif → terminé.
:::

| Transition | Possible ? | Cause |
|---|---|---|
| actif → prêt | oui | fin du quantum, ou arrivée d'un processus plus prioritaire |
| actif → bloqué | oui | attente d'une E/S, d'une ressource ou d'un signal |
| actif → permuté-bloqué | pas directement | le processus se bloque d'abord, puis le SE le déplace sur le disque |
| bloqué → actif | non | il repasse par « prêt », puis l'ordonnanceur le choisit |
| actif → terminé | oui | dernière instruction (`exit`), erreur ou arrêt forcé |

## Exercice 2

::: enonce
| Processus | Arrivée | Temps d'exécution | Priorité |
|---|---|---|---|
| A | 0,000 | 5 | 4 |
| B | 2,001 | 4 | 2 |
| C | 2,001 | 2 | 6 |
| D | 4,001 | 4 | 3 |

Donner l'ordre d'exécution, le temps moyen d'attente et le temps moyen de restitution pour l'algorithme avec priorité (priorité croissante) : a) préemptif, b) non préemptif.
:::

Restitution = fin − arrivée. Attente = restitution − temps d'exécution. On arrondit 2,001 à 2 et 4,001 à 4.

**Lecture 1 : plus le nombre est grand, plus la priorité est forte** (« priorité croissante »)

| Mode | Ordre d'exécution | Attente A, B, C, D | Attente moy. | Restitution moy. |
|---|---|---|---|---|
| Préemptif | A[0-2] C[2-4] A[4-7] D[7-11] B[11-15] | 2, 9, 0, 3 | **3,5** | **7,25** |
| Non préemptif | A[0-5] C[5-7] D[7-11] B[11-15] | 0, 9, 3, 3 | **3,75** | **7,5** |

**Lecture 2 : 1 est la priorité la plus forte** (convention du corrigé de l'examen de janvier 2025)

| Mode | Ordre d'exécution | Attente A, B, C, D | Attente moy. | Restitution moy. |
|---|---|---|---|---|
| Préemptif | A[0-2] B[2-6] D[6-10] A[10-13] C[13-15] | 8, 0, 11, 2 | **5,25** | **9** |
| Non préemptif | A[0-5] B[5-9] D[9-13] C[13-15] | 0, 3, 11, 5 | **4,75** | **8,5** |

::: piege Toujours écrire sa convention
Le sens de la priorité change tout le résultat. À l'examen, note « 1 = plus prioritaire » (ou l'inverse) avant de commencer.
:::

## Exercice 3

::: enonce
Cinq processus arrivent presque en même temps, dans l'ordre P1, P2, P3, P4, P5. Donner le temps moyen d'attente pour : a) tourniquet (2 s, puis 5 s), b) FCFS, c) SJF.

| Processus | P1 | P2 | P3 | P4 | P5 |
|---|---|---|---|---|---|
| Temps d'exécution (s) | 10 | 6 | 2 | 4 | 8 |
| Priorité | 3 | 5 | 2 | 1 | 4 |
:::

| Algorithme | Ordre | Attente P1 à P5 | Moyenne |
|---|---|---|---|
| Tourniquet 2 s | P1 P2 P3 P4 P5 P1 P2 P4 P5 P1 P2 P5 P1 P5 P1 | 20, 16, 4, 12, 20 | **14,4 s** |
| Tourniquet 5 s | P1 P2 P3 P4 P5 P1 P2 P5 | 16, 21, 10, 12, 22 | **16,2 s** |
| FCFS | P1 P2 P3 P4 P5 | 0, 10, 16, 18, 22 | **13,2 s** |
| SJF | P3 P4 P2 P5 P1 | 20, 6, 0, 2, 12 | **8 s** |

SJF donne la plus petite attente moyenne : c'est toujours vrai quand tous les processus arrivent ensemble.

## Exercice 4

::: enonce
| Processus | Arrivée | Temps d'exécution |
|---|---|---|
| A | 0,000 | 3 |
| B | 1,001 | 6 |
| C | 4,001 | 4 |
| D | 6,001 | 2 |

Donner l'ordre d'exécution, le temps moyen d'attente, le temps moyen de restitution et le débit pour FCFS, SJF, SRTF et tourniquet (1, 2).
:::

| Algorithme | Ordre | Attente A, B, C, D | Attente moy. | Restitution moy. |
|---|---|---|---|---|
| FCFS | A[0-3] B[3-9] C[9-13] D[13-15] | 0, 2, 5, 7 | **3,5** | **7,25** |
| SJF | A[0-3] B[3-9] D[9-11] C[11-15] | 0, 2, 7, 3 | **3** | **6,75** |
| SRTF | A[0-3] B[3-4] C[4-8] D[8-10] B[10-15] | 0, 8, 0, 2 | **2,5** | **6,25** |
| Tourniquet 1 | A A B A B C B C D B C D B C B | 1, 8, 6, 4 | **4,75** | **8,5** |
| Tourniquet 2 | A[0-2] B[2-4] A[4-5] B[5-7] C[7-9] D[9-11] B[11-13] C[13-15] | 2, 6, 7, 3 | **4,5** | **8,25** |

**Débit** : 4 processus en 15 unités de temps, soit $4/15 \approx 0{,}27$ pour tous les algorithmes, car le processeur n'est jamais inactif.

::: note Les millièmes comptent
B arrive à 1,001 : en tourniquet de quantum 1, il n'est pas encore là à $t = 1$, donc A garde le processeur. C'est pour cela que l'ordre commence par A A.
:::

## Exercice 5

::: enonce
Sur un système à files d'attente à feedback (MFQ), un processus entièrement tributaire de l'UC a besoin de 14 secondes. La première file utilise un quantum de 2 s, et à chaque niveau le quantum augmente de 5. Combien de fois sera-t-il interrompu, et dans quelle file se trouvera-t-il lorsqu'il s'achèvera ?
:::

| File | Quantum | Exécuté | Reste |
|---|---|---|---|
| 1 | 2 s | 2 s | 12 s, interrompu |
| 2 | 7 s | 7 s | 5 s, interrompu |
| 3 | 12 s | 5 s | terminé |

Il est interrompu **2 fois** et se termine dans la **3e file**.

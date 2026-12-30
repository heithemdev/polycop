# Examen de janvier 2025

Énoncé, puis solution d'après le corrigé officiel. Deux valeurs du corrigé officiel sont fausses : elles sont rectifiées et signalées en rouge.

## Exercice 1 (/4)

::: enonce
1. Définir le contexte d'un processus et la commutation de contexte.
2. Comparer les algorithmes à priorité (préemptif), SRTF et tourniquet (quantum = 5) sur le système suivant.

| Processus | Arrivée | T-exec | Priorité |
|---|---|---|---|
| P1 | 0 | 10 | 4 |
| P2 | 1 | 15 | 3 |
| P3 | 5 | 5 | 2 |
| P4 | 10 | 20 | 1 |
:::

**1.** Le **contexte** est tout ce qui définit le déroulement du processus : code, données, registres, compteur ordinal et pile. La **commutation de contexte** : un processus est interrompu, son contexte est sauvegardé, et celui du processus élu est chargé dans le processeur.

**2.** Ici, 1 est la priorité la plus forte.

| Algorithme | Ordre d'exécution |
|---|---|
| Priorité | P1[0-1] P2[1-5] P3[5-10] P4[10-30] P2[30-41] P1[41-50] |
| SRTF | P1[0-10] P3[10-15] P2[15-30] P4[30-50] |
| Tourniquet 5 | P1[0-5] P2[5-10] P3[10-15] P1[15-20] P4[20-25] P2[25-30] P4[30-35] P2[35-40] P4[40-50] |

| Processus | T-att (priorité) | T-att (SRTF) | T-att (tourniquet) |
|---|---|---|---|
| P1 | 40 | 0 | 10 |
| P2 | 25 | 14 | 24 |
| P3 | 0 | 5 | 5 |
| P4 | 0 | 20 | 20 |
| **Moyenne** | **16,25** | **9,75** | **14,75** |

SRTF donne le meilleur temps d'attente moyen.

::: note Deux erreurs dans le corrigé officiel
- **Priorité** : il annonce 32,5, mais $(40+25+0+0)/4 = 65/4 = 16{,}25$ (la somme a été divisée par 2).
- **Tourniquet** : il fait passer P4 avant P1 à $t = 15$, d'où 15 pour P1 et une moyenne de 16. Or P1 est revenu dans la file à $t = 5$ et P4 n'arrive qu'à $t = 10$ : P1 passe avant.

Le classement ne change pas : SRTF reste le meilleur.
:::

## Exercice 2 (/12)

### A. Graphe de précédence

::: enonce
1. Donner l'algorithme parallèle en utilisant parbegin / parend.
2. On ajoute le lien $T_3 \to T_4$. Peut-on encore utiliser parbegin / parend ? Si oui, donner l'algorithme, sinon expliquer pourquoi.
3. Donner l'algorithme du nouveau graphe avec les sémaphores (six processus ProcA à ProcF, un par tâche).
4. Que concluez-vous ?
:::

<div class="cote">

```dot
digraph { ranksep=0.35; T1->T2; T1->T3; T1->T4; T2->T5; T3->T5; T5->T6; T4->T6; T3->T4 [style=dashed, color="#b8261f", label=" ajouté"]; }
```

```pascal
begin
  T1;
  parbegin
    T4;
    begin
      parbegin T2; T3; parend
      T5;
    end
  parend
  T6;
end
```

</div>

**2.** Non. $T_4$ doit attendre $T_3$ mais pas $T_2$, et $T_5$ doit attendre $T_2$ et $T_3$. Les blocs parbegin / parend s'emboîtent : on ne peut pas faire attendre $T_3$ seul à $T_4$ tout en gardant $T_2$ en parallèle de $T_4$.

**3.** `Shared semaphore S2 = 0, S3 = 0, S4 = 0, S5 = 0, S6 = 0;`

| ProcA | ProcB | ProcC | ProcD | ProcE | ProcF |
|---|---|---|---|---|---|
| `T1;` | `P(S2);` | `P(S3);` | `P(S4);` | `P(S5);` | `P(S6);` |
| `V(S2);` | `T2;` | `T3;` | `P(S4);` | `P(S5);` | `P(S6);` |
| `V(S3);` | `V(S5);` | `V(S4);` | `T4;` | `T5;` | `T6;` |
| `V(S4);` | | `V(S5);` | `V(S6);` | `V(S6);` | |

(Le corrigé officiel ajoute `S1 = 1` autour de $T_1$ ; ce n'est pas nécessaire.)

**4.** Les sémaphores sont plus puissants que parbegin / parend : ils réalisent n'importe quel graphe de précédence.

### B. Lecteurs / rédacteurs

::: enonce
1. Définir le modèle et ses contraintes.
2. Donner l'ordre d'accès à la section critique suivant les 4 variantes pour : Lect1, Redact1, Lect2, Redact2, Lect3, Redact3.
3. Soit la solution ci-dessous. i) Déduire quelle variante est implémentée en la déroulant avec cette liste. ii) Montrer que les contraintes sont vérifiées et donner l'utilité de chaque variable.
:::

**1.** Deux types de processus accèdent à une même donnée : les **lecteurs** la consultent, les **rédacteurs** la modifient. Contraintes : la lecture est simultanée ; l'écriture est en exclusion mutuelle, avec les rédacteurs comme avec les lecteurs.

**2.**

| Variante | Ordre |
|---|---|
| FIFO | L1 ; R1 ; L2 ; R2 ; L3 ; R3 |
| Priorité aux lecteurs | L1 \|\| L2 \|\| L3 ; R1 ; R2 ; R3 |
| Priorité aux rédacteurs | L1 ; R1 ; R2 ; R3 ; L2 \|\| L3 |
| Lecteurs sans famine des rédacteurs | L1 ; R1 ; L2 \|\| L3 ; R2 ; R3 |

**3.** `mutexL = mutexR = LECT = ECR = mutex = 1`, `nbL = nbR = 0`

<div class="cote">

```c
Redacteur() { while (TRUE) {
  P(mutexR);
    nbR++;
    if (nbR == 1) P(LECT);
  V(mutexR);
  P(ECR);
    ecrire();
  V(ECR);
  P(mutexR);
    nbR--;
    if (!nbR) V(LECT);
  V(mutexR);
}}
```

```c
Lect() { while (TRUE) {
  P(mutexL);
  P(LECT);
  P(mutex);
    nbL++;
    if (nbL == 1) P(ECR);
  V(mutex);
  V(LECT);
  V(mutexL);
    lire();
  P(mutex);
    nbL--;
    if (!nbL) V(ECR);
  V(mutex);
}}
```

</div>

**i)** L1 lit et tient `ECR`. R1 prend `LECT` et se bloque sur `ECR`. L2 garde `mutexL` et se bloque sur `LECT`. R2 se bloque sur `ECR`, L3 sur `mutexL`, R3 sur `ECR`. À la fin de L1, `V(ECR)` réveille R1, puis R1 réveille R2, puis R3. R3, dernier rédacteur, fait `V(LECT)` : L2 puis L3 lisent ensemble.

Ordre **L1 ; R1 ; R2 ; R3 ; L2 || L3** : priorité aux rédacteurs.

**ii)**
- `ECR` garantit l'écriture en exclusion mutuelle ; le premier lecteur le prend pour tout le groupe, donc les lectures sont simultanées.
- `LECT` bloque les lecteurs dès qu'un rédacteur est présent ; `mutexL` laisse un seul lecteur attendre sur `LECT`.
- `mutexR` protège `nbR` (rédacteurs présents), `mutex` protège `nbL` (lecteurs actifs).

## Exercice 3 (/4)

::: enonce
| Processus | Allouées R1 R2 R3 | Requises R1 R2 R3 | Disponibles |
|---|---|---|---|
| P1 | 2 0 0 | 0 1 0 | 0 0 0 |
| P2 | 1 2 0 | 0 0 1 | |
| P3 | 0 1 1 | 0 0 0 | |
| P4 | 0 0 1 | 1 1 0 | |

1. Différence entre prévention statique, prévention dynamique et détection de l'interblocage ?
2. Vérifier par réduction du graphe d'allocation que le système n'est pas en interblocage.
3. Montrer que le système serait en interblocage si P3 décidait de requérir une ressource. Proposer une correction.
:::

**1.**
- **Prévention statique** : des règles fixes empêchent tout interblocage, à l'avance.
- **Prévention dynamique** : chaque requête est analysée par l'algorithme du Banquier, pendant l'exécution.
- **Détection** : on vérifie après coup si le système est bloqué, puis on corrige.

**2.**

| Étape | Pourquoi | Disponible après |
|---|---|---|
| Effacer P3 | ne demande rien | 0 1 1 |
| Effacer P1 | 0 1 0 ≤ 0 1 1 | 2 1 1 |
| Effacer P2 | 0 0 1 ≤ 2 1 1 | 3 3 1 |
| Effacer P4 | 1 1 0 ≤ 3 3 1 | 3 3 2 |

Le graphe est vide : pas d'interblocage.

**3.** Si P3 demande une ressource, aucun processus n'a sa requête satisfaite au départ (rien n'est disponible) : l'étape 1 devient impossible et tous sont bloqués. Correction : **tuer P3**, car c'est sa requête qui provoque le blocage, et ses ressources (0 1 1) suffisent à débloquer P1, puis les autres.

# Interrogation 1

Énoncé de novembre 2026 (sur 10), suivi d'une solution rédigée pour Polycop.

## A. Graphe de précédence (/2)

::: enonce
Compléter le code pour réaliser le graphe suivant en utilisant les sémaphores. ProcA contient $T_1$ puis $T_3$, ProcB contient $T_2$, ProcC contient $T_4$.
:::

```dot
digraph { T1->T3; T2->T3; T2->T4; {rank=same; T1; T2} {rank=same; T3; T4} }
```

`Shared semaphore S2 = 0, S3 = 0;`

| ProcA() | ProcB() | ProcC() |
|---|---|---|
| `T1;` | `T2;` | `P(S3);` |
| `P(S2);` | `V(S2);` | `T4;` |
| `T3;` | `V(S3);` | |

::: piege Le piège
Pas de sémaphore pour $T_1 \to T_3$ : les deux tâches sont dans **le même processus**, l'ordre est déjà garanti.
:::

## B. Producteur / consommateur (/3)

::: enonce
Le producteur produit $M$ objets à la fois, qu'il met un à un dans un registre de taille $N$. Le consommateur consomme un seul objet à la fois. Compléter les codes.
:::

`Shared semaphore mutex = 1, vide = N, plein = 0;`

<div class="cote">

```c
Prod() { while (TRUE) {
  produire(obj, M);
  for (i = 0; i < M; i++) {
    P(vide);
    P(mutex);
    mettre(obj[i], Reg);
    V(mutex);
    V(plein);
  }
}}
```

```c
Cons() { while (TRUE) {
  P(plein);
  P(mutex);
  obj = retirer(Reg);
  V(mutex);
  V(vide);
  consommer(obj);
}}
```

</div>

::: piege Le piège
`vide` vaut $N$ (la taille du registre), pas 1. Et les `P` sont **dans** la boucle : si le producteur gardait le mutex pendant tout le dépôt avec $M > N$, il se bloquerait sur un registre plein que personne ne peut vider.
:::

## C. Lecteur / rédacteur (/5)

::: enonce
1. Donner l'ordre d'exécution selon les quatre variantes et le temps cumulé, si une lecture dure 1 s et une écriture 3 s. Les processus arrivent presque simultanément dans cet ordre : Redact1, Lect1, Redact2, Lect2, Lect3, Redact3, Lect4.
:::

| Variante | Ordre | Temps |
|---|---|---|
| Priorité aux lecteurs | R1 ; L1 \|\| L2 \|\| L3 \|\| L4 ; R2 ; R3 | 3 + 1 + 3 + 3 = **10 s** |
| Priorité aux rédacteurs | R1 ; R2 ; R3 ; L1 \|\| L2 \|\| L3 \|\| L4 | 3 + 3 + 3 + 1 = **10 s** |
| FIFO | R1 ; L1 ; R2 ; L2 \|\| L3 ; R3 ; L4 | 3 + 1 + 3 + 1 + 3 + 1 = **12 s** |
| Priorité aux lecteurs sans famine des rédacteurs | R1 ; L1 \|\| L2 \|\| L3 \|\| L4 ; R2 ; R3 | 3 + 1 + 3 + 3 = **10 s** |

Des lectures simultanées comptent **une seule fois** (1 s). En FIFO, seuls les lecteurs qui se suivent dans la file, L2 et L3, lisent ensemble.

::: enonce
2. Compléter le moniteur suivant, sachant que c'est la variante priorité aux rédacteurs.
:::

Les parties à compléter sont suivies de `(*)`.

<div class="cote">

```pascal
monitor prior-redact implements Lect-redact;
var nlect : integer;
    ecriture : boolean;
    LECT, ECR : condition;

procedure demander-lecture;
begin
  if ecriture or not vide(ECR)
    then wait(LECT) endif;    (*)
  nlect := nlect + 1;
  signal(LECT);               (*)
end demander-lecture;

procedure terminer-lecture;
begin
  nlect := nlect - 1;
  if nlect = 0
    then signal(ECR) endif;   (*)
end terminer-lecture;
```

```pascal
procedure demander-ecriture;
begin
  if (nlect > 0 or ecriture)
    then wait(ECR) endif;     (*)
  ecriture := true;
end demander-ecriture;

procedure terminer-ecriture;
begin
  ecriture := false;
  signal(ECR);                (*)
  if not ecriture
    then signal(LECT) endif;  (*)
end terminer-ecriture;

begin
  ecriture := false;
  nlect := 0;
end prior-redact.
```

</div>

- `signal(LECT)` à la fin de `demander-lecture` réveille le lecteur suivant : tous les lecteurs entrent en cascade.
- `signal(ECR)` d'abord dans `terminer-ecriture` : c'est lui qui donne la priorité aux rédacteurs.

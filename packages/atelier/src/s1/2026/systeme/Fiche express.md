# Système : fiche express

## 1. Ordonnancement

$\text{Restitution} = \text{fin} - \text{arrivée}$   $\text{Attente} = \text{restitution} - \text{temps d'exécution}$

| Algorithme | Qui passe ? | Préemptif |
|---|---|---|
| FIFO / FCFS | le premier arrivé | non |
| SJF | le plus court | non |
| SRTF | le plus petit temps **restant** | oui |
| Priorité | le plus prioritaire | les deux |
| Tourniquet (RR) | chacun son quantum, file circulaire | oui |
| MFQ | plusieurs files, on descend si on finit son quantum | oui |

::: exemple Examen 2025
P1 (arrivée 0, durée 10), P2 (1, 15), P3 (5, 5), P4 (10, 20). **SRTF** :
P1[0-10] P3[10-15] P2[15-30] P4[30-50].
Attentes : 0, 14, 5, 20. Moyenne $39/4 = 9{,}75$.
:::

::: piege Pièges
- Écris ta convention de priorité (1 = plus fort, ou l'inverse).
- Tourniquet : un processus interrompu retourne à la **fin** de la file, derrière ceux déjà arrivés.
:::

## 2. Parallélisme

- **Bernstein** : $T_i$ et $T_j$ peuvent être parallèles si $L_i \cap E_j = L_j \cap E_i = E_i \cap E_j = \emptyset$.
- Système **déterminé** : mêmes suites de valeurs écrites, quel que soit l'ordre.
- Accélération $S = T_s / T_p$, efficacité $E = S / p$ ($p$ processeurs).

::: exemple TD 2 (2024)
$[a*(b-c)+(f-g)*d]/e$, addition 1 ms, × et ÷ 3 ms.
$T_s = 12$ ms, $T_p = (1+3)+1+3 = 8$ ms, $S = 1{,}5$.
:::

## 3. Sémaphores

`P(S)` : $e = e-1$, bloque si $e < 0$. `V(S)` : $e = e+1$, réveille si $e \le 0$.

| But | Valeur initiale |
|---|---|
| Exclusion mutuelle (`mutex`) | 1 |
| Ordre entre deux tâches | 0 |
| $N$ places | $N$ |

**Précédence** : `V(S)` après la tâche qui précède, `P(S)` avant celle qui attend.

::: exemple Interrogation 2026
$T_1 \to T_3$, $T_2 \to T_3$, $T_2 \to T_4$ avec A = {T1, T3}, B = {T2}, C = {T4} :

A : `T1; P(S2); T3;`   B : `T2; V(S2); V(S3);`   C : `P(S3); T4;`   avec `S2 = S3 = 0`.
$T_1 \to T_3$ est gratuit : même processus.
:::

**Producteur / consommateur** : `mutex = 1`, `vide = N`, `plein = 0`

<div class="cote">

```c
Prod:
 produire(o);
 P(vide); P(mutex);
 mettre(o);
 V(mutex); V(plein);
```

```c
Cons:
 P(plein); P(mutex);
 o = retirer();
 V(mutex); V(vide);
 consommer(o);
```

</div>

::: piege Piège
Jamais `P(mutex)` avant `P(vide)` ou `P(plein)` : interblocage.
Un sémaphore de précédence vaut **0** au départ, même s'il reçoit deux `V`.
:::

## 4. Lecteurs / rédacteurs

Lectures simultanées, écriture exclusive.

| Variante | R1, L1, R2, L2, L3, R3, L4 (lecture 1 s, écriture 3 s) | Temps |
|---|---|---|
| Priorité lecteurs | R1 ; L1‖L2‖L3‖L4 ; R2 ; R3 | 10 s |
| Priorité rédacteurs | R1 ; R2 ; R3 ; L1‖L2‖L3‖L4 | 10 s |
| FIFO | R1 ; L1 ; R2 ; L2‖L3 ; R3 ; L4 | 12 s |
| Lecteurs sans famine | R1 ; L1‖L2‖L3‖L4 ; R2 ; R3 | 10 s |

Sans famine : après une écriture, **tous** les lecteurs en attente passent ; pendant une lecture, un rédacteur en attente bloque les nouveaux lecteurs.

## 5. Moniteur

Un seul processus actif à la fois, garanti par le compilateur.
`wait(c)` bloque **toujours** ; `signal(c)` réveille un processus, ou ne fait rien si la file est vide.

::: exemple TD 3 et interrogation 2026 : priorité aux rédacteurs
```pascal
demander-lecture:  if ecriture or not vide(ECR)
                     then wait(LECT) endif;
                   nlect := nlect+1; signal(LECT);
terminer-lecture:  nlect := nlect-1;
                   if nlect=0 then signal(ECR) endif;
demander-ecriture: if nlect>0 or ecriture
                     then wait(ECR) endif;
                   ecriture := true;
terminer-ecriture: ecriture := false; signal(ECR);
                   if not ecriture then signal(LECT) endif;
```
:::

## 6. Interblocage

**4 conditions, toutes nécessaires** : exclusion mutuelle, détention et attente, pas de réquisition, attente circulaire.

**Banquier** (prévention dynamique) : $\text{Bes} = \text{Max} - \text{Alloc}$, $\text{Disp} = \text{Initial} - \sum \text{Alloc}$

1. Valide ? $\text{Req} \le \text{Bes}$
2. Satisfiable ? $\text{Req} \le \text{Disp}$
3. État virtuel : Disp −, Alloc +, Bes −
4. État sain ? On cherche une séquence : $\text{Bes}_i \le \text{Disp}$, puis $\text{Disp} \mathrel{+}= \text{Alloc}_i$

::: exemple TD 4, exercice 2 : Disp = 1 2 0
Bes : P1 101, P2 122, P3 130, P4 110. Alloc : P1 101, P2 120, P3 011, P4 101.
P4 → 221, P1 → 322, P2 → 442, P3 → 453. Séquence $\langle P_4,P_1,P_2,P_3 \rangle$, unique.
P2 demande 2 B ? Il ne reste aucun B, P4 ne peut plus commencer : **refusé**.
:::

**Détection** : réduire le graphe d'allocation. Effacer un processus dont la requête ≤ Disp, récupérer ses ressources, recommencer. S'il reste des arcs : interblocage.
**Correction** : réquisition, tuer un processus, retour arrière, intervention humaine.

## 7. Fichiers (SGF)

- **Contiguë** : accès direct. **Chaînée** : il faut suivre les blocs un par un. **Indexée** : on lit les blocs d'index, puis le bloc.
- **Inode** : tout sauf le nom. Compteur de liens : supprimer le fichier seulement à 0.
- Matrice de droits : colonne = **ACL** (par fichier), ligne = **C-list** (par utilisateur).

::: exemple TD 5
- Blocs de 500 o, enregistrements de 60 o : 8 par bloc, 20 o perdus, soit 4 %.
- Inode : 8 adresses directes, 1 simple, 1 double, blocs de 1 Ko, adresses de 2 o : $8 + 512 + 512^2 = 262\,664$ blocs, environ 256,5 Mo.
- Cohérence : (utilisé, libre) doit valoir (1,0) ou (0,1). (0,0) bloc perdu, (2,0) bloc dans deux fichiers, (0,2) doublon.
:::

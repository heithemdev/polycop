# TD 4, analyse LR : corrigé

Énoncé de mai 2025 et corrigé pris en TD, remis au propre. Toutes les tables ont été recalculées par programme pour Polycop.

**D Iₙ** : décaler et aller à l'état Iₙ. **Rₙ** : réduire avec la règle n. **Acc** : chaîne acceptée.

## Exercice 1

::: enonce Énoncé
$G_1$ : $S \to aAC$   $A \to c$   $C \to d$
1. Construire l'ensemble des items LR(0).
2. Construire la table d'analyse LR(0).
3. $G_1$ est-elle LR(0) ? Si oui, analyser acd#.
:::

On augmente la grammaire et on numérote les règles :
(0) $Z \to S$   (1) $S \to aAC$   (2) $A \to c$   (3) $C \to d$

**1. Items LR(0)**

| État | Obtenu par | Items |
|---|---|---|
| **I0** | départ | $Z \to .S$<br>$S \to .aAC$ |
| **I1** | Goto(I0, S) | $Z \to S.$ |
| **I2** | Goto(I0, a) | $S \to a.AC$<br>$A \to .c$ |
| **I3** | Goto(I2, A) | $S \to aA.C$<br>$C \to .d$ |
| **I4** | Goto(I2, c) | $A \to c.$ |
| **I5** | Goto(I3, C) | $S \to aAC.$ |
| **I6** | Goto(I3, d) | $C \to d.$ |

```dot
digraph { rankdir=LR; node [shape=circle, fixedsize=true, width=.5]; I0 -> I1 [label="S"]; I0 -> I2 [label="a"]; I2 -> I3 [label="A"]; I2 -> I4 [label="c"]; I3 -> I5 [label="C"]; I3 -> I6 [label="d"]; }
```

**2. Table LR(0)**

| | a | c | d | # | S | A | C |
|---|---|---|---|---|---|---|---|
| **I0** | D I2 | | | | I1 | | |
| **I1** | | | | Acc | | | |
| **I2** | | D I4 | | | | I3 | |
| **I3** | | | D I6 | | | | I5 |
| **I4** | R2 | R2 | R2 | R2 | | | |
| **I5** | R1 | R1 | R1 | R1 | | | |
| **I6** | R3 | R3 | R3 | R3 | | | |

**3.** Une seule action par case : $G_1$ **est LR(0)**.

| Pile | Chaîne | Action |
|---|---|---|
| I0 | acd# | D I2 |
| I0 a I2 | cd# | D I4 |
| I0 a I2 c I4 | d# | R2 : $A \to c$ |
| I0 a I2 A I3 | d# | D I6 |
| I0 a I2 A I3 d I6 | # | R3 : $C \to d$ |
| I0 a I2 A I3 C I5 | # | R1 : $S \to aAC$ |
| I0 S I1 | # | **Acc** |

## Exercice 2

::: enonce Énoncé
$G_2$ : $S \to bAb \mid A$   $A \to Aa \mid b$
1. Items LR(0)
2. Table LR(0)
3. Table SLR(1)
4. Items LR(1)
5. Table LR(1)
6. Table LALR(1)
7. Que peut-on déduire ?
:::

(0) $Z \to S$   (1) $S \to bAb$   (2) $S \to A$   (3) $A \to Aa$   (4) $A \to b$

**1. Items LR(0)**

| État | Obtenu par | Items |
|---|---|---|
| **I0** | départ | $Z \to .S$<br>$S \to .bAb$<br>$S \to .A$<br>$A \to .Aa$<br>$A \to .b$ |
| **I1** | Goto(I0, S) | $Z \to S.$ |
| **I2** | Goto(I0, b) | $S \to b.Ab$<br>$A \to b.$<br>$A \to .Aa$<br>$A \to .b$ |
| **I3** | Goto(I0, A) | $S \to A.$<br>$A \to A.a$ |
| **I4** | Goto(I2, A) | $S \to bA.b$<br>$A \to A.a$ |
| **I5** | Goto(I2, b) | $A \to b.$ |
| **I6** | Goto(I3, a) = Goto(I4, a) | $A \to Aa.$ |
| **I7** | Goto(I4, b) | $S \to bAb.$ |

```dot
digraph { rankdir=LR; node [shape=circle, fixedsize=true, width=.5]; I0 -> I1 [label="S"]; I0 -> I2 [label="b"]; I0 -> I3 [label="A"]; I2 -> I4 [label="A"]; I2 -> I5 [label="b"]; I3 -> I6 [label="a"]; I4 -> I6 [label="a"]; I4 -> I7 [label="b"]; }
```

**2. Table LR(0)** : on réduit sur **tous** les terminaux.

| | a | b | # | S | A |
|---|---|---|---|---|---|
| **I0** | | D I2 | | I1 | I3 |
| **I1** | | | Acc | | |
| **I2** | R4 | **D I5 / R4** | R4 | | I4 |
| **I3** | **D I6 / R2** | R2 | R2 | | |
| **I4** | D I6 | D I7 | | | |
| **I5** | R4 | R4 | R4 | | |
| **I6** | R3 | R3 | R3 | | |
| **I7** | R1 | R1 | R1 | | |

Deux conflits décaler/réduire : $G_2$ **n'est pas LR(0)**.

**3. Table SLR(1)** : on réduit $X \to \alpha$ seulement sur $suiv_1(X)$.
$suiv_1(S)$ = {#}   $suiv_1(A)$ = {a, b, #}

| | a | b | # | S | A |
|---|---|---|---|---|---|
| **I0** | | D I2 | | I1 | I3 |
| **I1** | | | Acc | | |
| **I2** | R4 | **D I5 / R4** | R4 | | I4 |
| **I3** | D I6 | | R2 | | |
| **I4** | D I6 | D I7 | | | |
| **I5** | R4 | R4 | R4 | | |
| **I6** | R3 | R3 | R3 | | |
| **I7** | | | R1 | | |

Le conflit de I3 disparaît, celui de I2 reste : $G_2$ **n'est pas SLR(1)**.

**4. Items LR(1)** : chaque item garde les symboles qui peuvent le suivre.

| État | Obtenu par | Items |
|---|---|---|
| **I0** | départ | $Z \to .S$, #<br>$S \to .bAb$, #<br>$S \to .A$, #<br>$A \to .Aa$, #/a<br>$A \to .b$, #/a |
| **I1** | Goto(I0, S) | $Z \to S.$, # |
| **I2** | Goto(I0, b) | $S \to b.Ab$, #<br>$A \to b.$, #/a<br>$A \to .Aa$, a/b<br>$A \to .b$, a/b |
| **I3** | Goto(I0, A) | $S \to A.$, #<br>$A \to A.a$, #/a |
| **I4** | Goto(I2, A) | $S \to bA.b$, #<br>$A \to A.a$, a/b |
| **I5** | Goto(I2, b) | $A \to b.$, a/b |
| **I6** | Goto(I3, a) | $A \to Aa.$, #/a |
| **I7** | Goto(I4, b) | $S \to bAb.$, # |
| **I8** | Goto(I4, a) | $A \to Aa.$, a/b |

**5. Table LR(1)** : on réduit seulement sur le symbole de l'item.

| | a | b | # | S | A |
|---|---|---|---|---|---|
| **I0** | | D I2 | | I1 | I3 |
| **I1** | | | Acc | | |
| **I2** | R4 | D I5 | R4 | | I4 |
| **I3** | D I6 | | R2 | | |
| **I4** | D I8 | D I7 | | | |
| **I5** | R4 | R4 | | | |
| **I6** | R3 | | R3 | | |
| **I7** | | | R1 | | |
| **I8** | R3 | R3 | | | |

Aucun conflit : $G_2$ **est LR(1)**. Exemple avec bbab# :

| Pile | Chaîne | Action |
|---|---|---|
| I0 | bbab# | D I2 |
| I0 b I2 | bab# | D I5 |
| I0 b I2 b I5 | ab# | R4 : $A \to b$ |
| I0 b I2 A I4 | ab# | D I8 |
| I0 b I2 A I4 a I8 | b# | R3 : $A \to Aa$ |
| I0 b I2 A I4 | b# | D I7 |
| I0 b I2 A I4 b I7 | # | R1 : $S \to bAb$ |
| I0 S I1 | # | **Acc** |

**6. Table LALR(1)** : on fusionne les états qui ont le même cœur. Ici I6 et I8 deviennent **I68**.

| | a | b | # | S | A |
|---|---|---|---|---|---|
| **I0** | | D I2 | | I1 | I3 |
| **I1** | | | Acc | | |
| **I2** | R4 | D I5 | R4 | | I4 |
| **I3** | D I68 | | R2 | | |
| **I4** | D I68 | D I7 | | | |
| **I5** | R4 | R4 | | | |
| **I68** | R3 | R3 | R3 | | |
| **I7** | | | R1 | | |

La fusion ne crée aucun conflit : $G_2$ **est LALR(1)**.

**7. Conclusion**
$G_2$ n'est ni LR(0) ni SLR(1), mais elle est **LALR(1) et LR(1)**. En général : $LR(0) \subset SLR(1) \subset LALR(1) \subset LR(1)$.

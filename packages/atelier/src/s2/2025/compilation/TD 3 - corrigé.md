# TD 3, analyse LL : corrigé

Énoncé d'avril 2025 et corrigé pris en TD, remis au propre. Ensembles, tables et traces recalculés par programme pour Polycop.

::: long Rappel : quand une grammaire est-elle LL(1) ?
Pour chaque règle $A \to \alpha \mid \beta$ :

- **Cas 1.** Ni $\alpha$ ni $\beta$ ne donne $\varepsilon$ : $deb_1(\alpha) \cap deb_1(\beta) = \emptyset$.
- **Cas 2.** $\beta \Rightarrow^* \varepsilon$ : il faut **aussi** $deb_1(\alpha) \cap suiv_1(A) = \emptyset$.
- Jamais les deux en même temps : $\alpha \Rightarrow^* \varepsilon$ et $\beta \Rightarrow^* \varepsilon$ est interdit.
:::

## Exercice 1

::: enonce Énoncé
$G_1$ : $S \to daA \mid Bf$   $A \to aS \mid baA \mid \varepsilon$   $B \to caAB \mid \varepsilon$
1. Calculer les $deb_1$ et $suiv_1$.
2. $G_1$ est-elle LL(1) ?
3. Analyser cabaca# par la descente récursive, puis avec la table LL(1).
:::

**1. Débuts et suivants**

| | $deb_1$ | $suiv_1$ |
|---|---|---|
| **S** | c, d, f | #, c, f |
| **A** | a, b, ε | #, c, f |
| **B** | c, ε | f |

$deb_1(S)$ contient f, car B peut donner ε dans $Bf$.
$suiv_1(A)$ : dans $caAB$, A est suivi de $deb_1(B) = c$, et de $suiv_1(B) = f$ si B donne ε. Dans $daA$, A est suivi de $suiv_1(S)$.

**2. Conditions LL(1)**

| Règle | Vérification |
|---|---|
| $S \to daA \mid Bf$ | {d} ∩ {c, f} = ∅ |
| $A \to aS \mid baA$ | {a} ∩ {b} = ∅ |
| $A \to aS \mid \varepsilon$ | {a} ∩ $suiv_1(A)$ = {a} ∩ {#, c, f} = ∅ |
| $A \to baA \mid \varepsilon$ | {b} ∩ {#, c, f} = ∅ |
| $B \to caAB \mid \varepsilon$ | {c} ∩ $suiv_1(B)$ = {c} ∩ {f} = ∅ |

$G_1$ **est LL(1)**.

**3. a) Descente récursive**

On ajoute $Z \to S\#$ et on écrit une procédure par non-terminal. `tc` : terme courant, `ts` : terme suivant.

<div class="cote">

```text
Z()
  tc ← 1er terme
  S()
  Si tc = '#' alors "chaîne acceptée"
  Sinon erreur

S()
  Si tc = 'd' alors
    tc ← ts
    Si tc = 'a' alors
      tc ← ts ; A()
    Sinon erreur
  Sinon
    B()
    Si tc = 'f' alors tc ← ts
    Sinon erreur
```

```text
A()
  Si tc = 'a' alors
    tc ← ts ; S()
  Sinon Si tc = 'b' alors
    tc ← ts
    Si tc = 'a' alors
      tc ← ts ; A()
    Sinon erreur
  { sinon : A → ε, ne rien faire }

B()
  Si tc = 'c' alors
    tc ← ts
    Si tc = 'a' alors
      tc ← ts ; A() ; B()
    Sinon erreur
  { sinon : B → ε, ne rien faire }
```

</div>

| Pile des appels | Chaîne | Action |
|---|---|---|
| Z | cabaca# | appel de S |
| Z S | cabaca# | appel de B |
| Z S B | cabaca# | avancer c, avancer a, appel de A |
| Z S B A | baca# | avancer b, avancer a, appel de A |
| Z S B A A | ca# | A → ε : retour |
| Z S B A | ca# | retour |
| Z S B | ca# | appel de B |
| Z S B B | ca# | avancer c, avancer a, appel de A |
| Z S B B A | # | A → ε : retour |
| Z S B B | # | appel de B |
| Z S B B B | # | B → ε : retour |
| Z S B B | # | retour |
| Z S B | # | retour |
| Z S | # | f attendu : **erreur** |

**b) Table d'analyse LL(1)**

| | a | b | c | d | f | # |
|---|---|---|---|---|---|---|
| **S** | | | Bf | daA | Bf | |
| **A** | aS | baA | ε | | ε | ε |
| **B** | | | caAB | | ε | |

Le sommet de pile est à gauche.

| Pile | Chaîne | Action |
|---|---|---|
| S# | cabaca# | $S \to Bf$ |
| Bf# | cabaca# | $B \to caAB$ |
| caABf# | cabaca# | avancer |
| aABf# | abaca# | avancer |
| ABf# | baca# | $A \to baA$ |
| baABf# | baca# | avancer |
| aABf# | aca# | avancer |
| ABf# | ca# | $A \to \varepsilon$ |
| Bf# | ca# | $B \to caAB$ |
| caABf# | ca# | avancer |
| aABf# | a# | avancer |
| ABf# | # | $A \to \varepsilon$ |
| Bf# | # | T[B, #] est vide : **erreur** |

La chaîne cabaca est **rejetée** par les deux méthodes (cabaca**f** serait acceptée).

## Exercice 2

::: enonce Énoncé
$G_2$ : $S \to SA \mid Ba$   $A \to bA \mid \varepsilon$   $B \to aB \mid c$
$G_2$ est-elle LL(1) ? Sinon, la transformer et vérifier.
:::

$G_2$ est **récursive à gauche** ($S \to SA$), donc elle n'est pas LL(1). On élimine la récursivité :

$$S \to BaS' \qquad S' \to AS' \mid \varepsilon \qquad A \to bA \mid \varepsilon \qquad B \to aB \mid c$$

Dans $S' \to AS' \mid \varepsilon$, on a aussi $AS' \Rightarrow^* \varepsilon$, car A donne ε. Les deux règles donnent ε : cette grammaire **n'est toujours pas LL(1)**. Elle est même ambiguë.

::: exemple Aller plus loin : une grammaire équivalente qui est LL(1)
A produit $b^*$, donc $S'$ produit aussi $b^*$. On peut écrire :

$$S \to BaS' \qquad S' \to bS' \mid \varepsilon \qquad B \to aB \mid c$$

- $S'$ : {b} ∩ $suiv_1(S')$ = {b} ∩ {#} = ∅
- $B$ : {a} ∩ {c} = ∅

Elle est LL(1) et produit le même langage : $a^*\,c\,a\,b^*$.
:::

## Exercice 3

::: enonce Énoncé
$G_3$ : $A \to brC$   $C \to Bc \mid bDa$   $B \to bB \mid aD \mid \varepsilon$   $D \to rc \mid b$
1. Calculer $deb_1$, $suiv_1$, $deb_2$, $suiv_2$, $deb_3$, $suiv_3$.
2. Construire les tables LL(1), LL(2), LL(3). Que peut-on déduire ?
3. Analyser brbarca#.
:::

**1. Ensembles**

| | $deb_1$ | $deb_2$ | $deb_3$ |
|---|---|---|---|
| **A** | b | br | bra, brb, brc |
| **C** | a, b, c | ab, ar, ba, bb, bc, br, c | abc, arc, bab, bar, bba, bbb, bbc, bc, brc, c |
| **B** | a, b, ε | ab, ar, b, ba, bb, ε | ab, arc, b, bab, bar, bb, bba, bbb, ε |
| **D** | b, r | b, rc | b, rc |

| | $suiv_1$ | $suiv_2$ | $suiv_3$ |
|---|---|---|---|
| **A** | # | ## | ### |
| **C** | # | ## | ### |
| **B** | c | c# | c## |
| **D** | a, c | a#, c# | a##, c## |

**2. Tables**

**LL(1)**

| | a | b | c | r | # |
|---|---|---|---|---|---|
| **A** | | brC | | | |
| **C** | Bc | **Bc et bDa** | Bc | | |
| **B** | aD | bB | ε | | |
| **D** | | b | | rc | |

**LL(2)**

| | ab | ar | ba | bb | bc | br | c# | rc |
|---|---|---|---|---|---|---|---|---|
| **A** | | | | | | brC | | |
| **C** | Bc | Bc | Bc | **Bc et bDa** | Bc | bDa | Bc | |
| **B** | aD | aD | bB | bB | bB | | ε | |
| **D** | | | b | | b | | | rc |

**LL(3)**

| | abc | arc | bab | bar | bba | bbb | bbc | bc# |
|---|---|---|---|---|---|---|---|---|
| **C** | Bc | Bc | Bc | Bc | **Bc et bDa** | Bc | Bc | Bc |
| **B** | aD | aD | bB | bB | bB | bB | bB | bB |
| **D** | | | | | | | | b |

| | bra | brb | brc | c## | ba# | rca | rcc |
|---|---|---|---|---|---|---|---|
| **A** | brC | brC | brC | | | | |
| **C** | | | bDa | Bc | | | |
| **B** | | | | ε | | | |
| **D** | | | | | b | rc | rc |

Chaque table a une case avec **deux règles** : $G_3$ n'est ni LL(1), ni LL(2), ni LL(3).
Elle est **LL(4)** : après bba, le quatrième symbole décide. $bDa$ donne bba#, alors que $Bc$ donne bbar ou bbab.

**3. Analyse de brbarca#**
La case en conflit (bb) n'est pas utilisée ici, donc la table LL(2) suffit.

| Pile | Chaîne | Action |
|---|---|---|
| A# | brbarca# | T[A, br] : $A \to brC$ |
| brC# | brbarca# | avancer deux fois |
| C# | barca# | T[C, ba] : $C \to Bc$ |
| Bc# | barca# | T[B, ba] : $B \to bB$ |
| bBc# | barca# | avancer |
| Bc# | arca# | T[B, ar] : $B \to aD$ |
| aDc# | arca# | avancer |
| Dc# | rca# | T[D, rc] : $D \to rc$ |
| rcc# | rca# | avancer deux fois |
| c# | a# | c attendu, a trouvé : **erreur** |

La chaîne est **rejetée** (brbarc**c** serait acceptée).

## Exercice 4

::: enonce Énoncé
$G_4$ : $S \to AaAb \mid Bba$   $A \to a \mid \varepsilon$   $B \to b \mid \varepsilon$
$G_4$ est-elle LL(k) ?
:::

**k = 1.** $suiv_1(A)$ = {a, b}, donc $deb_1(a) \cap suiv_1(A)$ = {a} ≠ ∅ : pas LL(1).

**k = 2.** On compare $a \cdot suiv_1(A)$ = {aa, ab} et $suiv_2(A)$ = {aa, ab, b#}. L'intersection {aa, ab} n'est pas vide : pas LL(2).

**k = 3.** {aaa, aab, ab#} ∩ {aab, ab#, b##} = {aab, ab#} ≠ ∅ : pas LL(3).

**k ≥ 4.** De façon générale :

$$suiv_k(A) = \{aab\#^{k-3},\ ab\#^{k-2},\ b\#^{k-1}\} \qquad a \cdot suiv_{k-1}(A) = \{aaab\#^{k-4},\ aab\#^{k-3},\ ab\#^{k-2}\}$$

L'intersection contient toujours $aab\#^{k-3}$ et $ab\#^{k-2}$ : $G_4$ **n'est LL(k) pour aucun k**.

::: exemple Preuve rapide
$G_4$ est **ambiguë** : aab a deux arbres, avec $A = a$ puis $A = \varepsilon$, ou l'inverse. Une grammaire ambiguë n'est jamais LL(k).
:::

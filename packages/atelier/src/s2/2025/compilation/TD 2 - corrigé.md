# TD 2, grammaires et analyse descendante : corrigé

Énoncé d'avril 2025 et corrigé pris en TD, remis au propre, complété et vérifié pour Polycop.

## Exercice 1 : arbres syntaxiques

::: enonce Énoncé
$G_1$ : $A \to 0B1 \mid 2$   $B \to 2AA \mid A$
Donner les arbres syntaxiques de 0220211 et 000222111.
:::

<div class="cote">

```dot
digraph { label="0220211"; labelloc=t; node [shape=plaintext, height=.25]; edge [dir=none]; ranksep=.25; ordering=out;
a [label="A"]; a -> {n1 [label="0"] b [label="B"] n2 [label="1"]}; b -> {n3 [label="2"] c [label="A"] d [label="A"]}; c -> n4; n4 [label="2"];
d -> {n5 [label="0"] e [label="B"] n6 [label="1"]}; e -> f; f [label="A"]; f -> n7; n7 [label="2"]; }
```

```dot
digraph { label="000222111"; labelloc=t; node [shape=plaintext, height=.25]; edge [dir=none]; ranksep=.25; ordering=out;
a [label="A"]; a -> {n1 [label="0"] b [label="B"] n2 [label="1"]}; b -> c; c [label="A"]; c -> {n3 [label="0"] d [label="B"] n4 [label="1"]}; d -> e; e [label="A"];
e -> {n5 [label="0"] f [label="B"] n6 [label="1"]}; f -> {n7 [label="2"] g [label="A"] h [label="A"]}; g -> n8; n8 [label="2"]; h -> n9; n9 [label="2"]; }
```

</div>

## Exercice 2 : factorisation, puis récursivité à gauche

::: enonce Énoncé
$G_2$ : $S \to abcS \mid abdA \mid abdASc$   $A \to Aa \mid Ab \mid c \mid \varepsilon \mid AbS$
1. Factoriser $G_2$.
2. Éliminer la récursivité à gauche.
:::

**1. Factorisation**

On sort le préfixe commun, plusieurs fois si nécessaire.

$S$ : le préfixe est $ab$, puis $dA$.   $A$ : le préfixe est $A$, puis $b$.

$$\begin{aligned}
S &\to abB & B &\to cS \mid dAD & D &\to \varepsilon \mid Sc \\
A &\to AC \mid c \mid \varepsilon & C &\to a \mid bE & E &\to \varepsilon \mid S
\end{aligned}$$

**2. Récursivité à gauche**

Règle : $A \to A\alpha \mid \beta$ devient $A \to \beta A'$ et $A' \to \alpha A' \mid \varepsilon$.
Ici $\alpha = C$, et $\beta$ vaut $c$ ou $\varepsilon$ :

$$A \to cA' \mid A' \qquad A' \to CA' \mid \varepsilon$$

Les autres règles ne changent pas.

## Exercice 3 : récursivité à gauche

::: enonce Énoncé
$G_3$ : $T \to Tr \mid rs \mid tsE$   $E \to Ev \mid TEr \mid kE$
$G_4$ : $T \to Ra \mid rsE$   $E \to Rv \mid rv \mid Tkt$   $R \to Et \mid rv \mid \varepsilon$
:::

**$G_3$** : récursivité **directe** dans T et dans E.

$$\begin{aligned}
T &\to rsT' \mid tsET' & T' &\to rT' \mid \varepsilon \\
E &\to TErE' \mid kEE' & E' &\to vE' \mid \varepsilon
\end{aligned}$$

**$G_4$** : récursivité **indirecte** ($R \to E \to R$ et $T \to R \to E \to T$).

**Étape 1.** Remplacer E dans R :

$$R \to Rvt \mid rvt \mid Tktt \mid rv \mid \varepsilon$$

**Étape 2.** Enlever la récursivité directe de R :

$$R \to rvtR' \mid TkttR' \mid rvR' \mid R' \qquad R' \to vtR' \mid \varepsilon$$

**Étape 3.** Remplacer R dans T :

$$T \to rvtR'a \mid TkttR'a \mid rvR'a \mid R'a \mid rsE$$

**Étape 4.** Enlever la récursivité directe de T :

$$T \to rvtR'aT' \mid rvR'aT' \mid R'aT' \mid rsET' \qquad T' \to kttR'aT' \mid \varepsilon$$

**Résultat** :

$$\begin{aligned}
T &\to rvtR'aT' \mid rvR'aT' \mid R'aT' \mid rsET' & T' &\to kttR'aT' \mid \varepsilon \\
R &\to rvtR' \mid TkttR' \mid rvR' \mid R' & R' &\to vtR' \mid \varepsilon \\
E &\to Rv \mid rv \mid Tkt
\end{aligned}$$

::: note Remarque sur G3
Toutes les règles de E contiennent E : E ne produit **aucun mot**. L'exercice reste valable pour s'entraîner, mais $T \to tsE$ ne sert jamais.
:::

## Exercice 4 : analyse non déterministe

::: enonce Énoncé
$G_5$ : $S \to aSA \mid Aa$   $A \to ab \mid acA$
Analyser la chaîne acaba# par :
1. la descente prédictive avec retour arrière ;
2. la descente parallèle.
3. Donner l'arbre syntaxique si la chaîne est acceptée.
:::

**1. Prédictive avec retour arrière**

On essaie les règles dans l'ordre. En cas d'échec, on revient au dernier choix.

| Pas | Cible | Chaîne | Action |
|---|---|---|---|
| 1 | S | acaba# | essayer $S \to aSA$ |
| 2 | aSA | acaba# | avancer |
| 3 | SA | caba# | essayer $S \to aSA$ |
| 4 | aSAA | caba# | a ≠ c : **échec**, retour au pas 3 |
| 5 | SA | caba# | essayer $S \to Aa$ |
| 6 | AaA | caba# | essayer $A \to ab$ |
| 7 | abaA | caba# | **échec**, retour au pas 6 |
| 8 | AaA | caba# | essayer $A \to acA$ |
| 9 | acAaA | caba# | **échec**, plus de choix : retour au pas 1 |
| 10 | S | acaba# | essayer $S \to Aa$ |
| 11 | Aa | acaba# | essayer $A \to ab$ |
| 12 | aba | acaba# | avancer |
| 13 | ba | caba# | **échec**, retour au pas 11 |
| 14 | Aa | acaba# | essayer $A \to acA$ |
| 15 | acAa | acaba# | avancer |
| 16 | cAa | caba# | avancer |
| 17 | Aa | aba# | essayer $A \to ab$ |
| 18 | aba | aba# | avancer |
| 19 | ba | ba# | avancer |
| 20 | a | a# | avancer |
| 21 | | # | **chaîne acceptée** |

**2. Descente parallèle**

On garde toutes les possibilités en même temps, et on supprime celles qui échouent.

| Pas | Cible | Chaîne | Action |
|---|---|---|---|
| 1 | S | acaba# | remplacer S par toutes ses règles |
| 2 | aSA<br>Aa | acaba#<br>acaba# | avancer<br>remplacer |
| 3 | SA<br>aba<br>acAa | caba#<br>acaba#<br>acaba# | remplacer<br>avancer<br>avancer |
| 4 | aSAA<br>AaA<br>ba<br>cAa | caba#<br>caba#<br>caba#<br>caba# | échec<br>remplacer<br>échec<br>avancer |
| 5 | abaA<br>acAaA<br>Aa | caba#<br>caba#<br>aba# | échec<br>échec<br>remplacer |
| 6 | aba<br>acAa | aba#<br>aba# | avancer<br>avancer |
| 7 | ba<br>cAa | ba#<br>ba# | avancer<br>échec |
| 8 | a | a# | avancer |
| 9 | | # | **chaîne acceptée** |

**3. Arbre syntaxique**

```dot
digraph { node [shape=plaintext, height=.25]; edge [dir=none]; ranksep=.25; ordering=out;
s [label="S"]; s -> {a [label="A"] n1 [label="a"]}; a -> {n2 [label="a"] n3 [label="c"] b [label="A"]}; b -> {n4 [label="a"] n5 [label="b"]}; }
```

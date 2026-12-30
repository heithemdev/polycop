# Interrogation de compilation : corrigé

Interrogation de mai 2025. Énoncé remis au propre, solution rédigée et vérifiée pour Polycop.

## Exercice 1

::: enonce Énoncé
Factoriser puis enlever la récursivité à gauche de :
$S \to aAA \mid aS$   $A \to ASa \mid Ac \mid \varepsilon$
:::

**Factorisation**
$S$ : préfixe commun $a$.   $A$ : préfixe commun $A$.

$$S \to aX \qquad X \to AA \mid S \qquad A \to AY \mid \varepsilon \qquad Y \to Sa \mid c$$

**Récursivité à gauche**
$A \to AY \mid \varepsilon$ devient $A \to A'$ et $A' \to YA' \mid \varepsilon$. Comme $A$ et $A'$ sont alors identiques, on garde un seul nom :

$$S \to aX \qquad X \to AA \mid S \qquad A \to YA \mid \varepsilon \qquad Y \to Sa \mid c$$

## Exercice 2

::: enonce Énoncé
$S \to aAB \mid AB$   $A \to ccBb \mid \varepsilon$   $B \to bB \mid \varepsilon$
Calculer $deb_1$, $suiv_1$, $deb_2$, $suiv_2$. Construire la table d'analyse LL(2).
:::

| | $deb_1$ | $suiv_1$ | $deb_2$ | $suiv_2$ |
|---|---|---|---|---|
| **S** | a, b, c, ε | # | a, ab, ac, b, bb, cc, ε | ## |
| **A** | c, ε | #, b | cc, ε | ##, b#, bb |
| **B** | b, ε | #, b | b, bb, ε | ##, b#, bb |

**Table LL(2)**

| | a# | ab | ac | b# | bb | cc | ## |
|---|---|---|---|---|---|---|---|
| **S** | aAB | aAB | aAB | AB | AB | AB | AB |
| **A** | | | | ε | ε | ccBb | ε |
| **B** | | | | **bB et ε** | **bB et ε** | | ε |

Les cases T[B, b#] et T[B, bb] ont deux règles : la grammaire **n'est pas LL(2)**.

::: exemple Pourquoi
Elle est ambiguë. Pour ccbb, le dernier b vient soit de $B$ après $A$, soit du b de $ccBb$ avec $B = b$ à l'intérieur. Elle n'est donc LL(k) pour aucun k.
:::

## Exercice 3

::: enonce Énoncé
Soit l'analyseur par descente récursive suivant. Déduire la grammaire, puis analyser badca#.

<div class="cote">

```text
Z()
  S()
  Si tc = '#' alors chaîne acceptée
  Sinon erreur

A()
  Si tc = 'b' alors
    tc ← ts ; S() ; B()
```

```text
S()
  Si tc = 'a' alors tc ← ts
  Sinon
    A()
    Si tc = 'c' alors
      tc ← ts
      Si tc = 'a' alors tc ← ts
      Sinon erreur
    Sinon erreur

B()
  Si tc = 'd' alors
    tc ← ts ; B() ; A()
```

</div>
:::

**Grammaire**

$$Z \to S\# \qquad S \to a \mid Aca \qquad A \to bSB \mid \varepsilon \qquad B \to dBA \mid \varepsilon$$

A et B n'ont pas de `Sinon erreur` : si le test échoue, la procédure ne fait rien, c'est la règle ε.

**Analyse de badca#**

| Pile des appels | Chaîne | Action |
|---|---|---|
| Z | badca# | appel de S |
| Z S | badca# | tc ≠ a : appel de A |
| Z S A | badca# | avancer b, appel de S |
| Z S A S | adca# | avancer a, retour |
| Z S A | dca# | appel de B |
| Z S A B | dca# | avancer d, appel de B |
| Z S A B B | ca# | B → ε : retour |
| Z S A B | ca# | appel de A |
| Z S A B A | ca# | A → ε : retour |
| Z S A B | ca# | retour |
| Z S A | ca# | retour |
| Z S | ca# | avancer c, avancer a, retour |
| Z | # | **chaîne acceptée** |

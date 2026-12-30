# TD 1, analyse lexicale : corrigé

Énoncé de janvier 2025 et corrigé pris en TD, remis au propre et vérifiés pour Polycop.

## Exercice 1 : types d'erreurs

::: enonce Énoncé
Pour chaque fragment de programme Java, identifier le type d'erreur.
:::

| | Fragment | Type d'erreur | Pourquoi |
|---|---|---|---|
| a | `int num = 2; float num = 2.5;` | **Sémantique statique** | `num` est déclarée deux fois |
| b | `int ;` | **Syntaxique** | il manque l'identificateur |
| c | `int@` | **Lexicale** | `@` seul n'est pas un caractère permis ici |
| d | `num1 = 12; num2 = num1 / 0;` | **Sémantique dynamique** | division par zéro, vue seulement à l'exécution |
| e | `int num; String str = "dook"; num = str;` | **Sémantique statique** | types incompatibles |
| f | `int int;` | **Syntaxique** | un mot-clé à la place d'un identificateur |
| g | `a.num` hors de A, avec `private int num` | **Sémantique statique** | problème de visibilité |

**Statique** : détectée à la compilation. **Dynamique** : détectée à l'exécution.

## Exercice 2 : lexèmes et table des symboles

::: enonce Énoncé
```pascal
program Exemple;                              { ligne 1 }
function somme(a, b: Integer): Integer;       { 2 }
begin                                         { 3 }
  somme := a + b;                             { 4 }
end;                                          { 5 }
var                                           { 6 }
  nombre1, nombre2, resultat: Integer;        { 7 }
begin                                         { 8 }
  nombre1 := 2;                               { 9 }
  nombre2 := 5;                               { 10 }
  resultat := somme(nombre1, nombre2);        { 11 }
end.                                          { 12 }
```

1. Identifier les lexèmes et leurs modèles. Un identificateur commence par une lettre, peut contenir des chiffres, des lettres et « _ », et se termine par une lettre ou un chiffre.
2. Dresser la table des symboles.
:::

**1. Lexèmes et modèles** (L : lettre, C : chiffre)

| Lexèmes | Unité lexicale | Modèle |
|---|---|---|
| Exemple, somme, a, b, nombre1, nombre2, resultat | identificateur | $L\,(L + C + \_)^*\,(L + C) + L$ |
| program, function, begin, end, var, Integer | mot-clé (une unité par mot) | le mot lui-même |
| := | affectation | := |
| + | opérateur | + (et −, ×, ÷) |
| 2, 5 | nombre entier | $C^+$ |
| ;   :   ,   (   )   . | séparateurs (une unité par symbole) | le symbole lui-même |

**2. Table des symboles**

| Identificateur | Type | Classe | Lignes |
|---|---|---|---|
| Exemple |  | nom du programme | 1 |
| somme | entier | nom de fonction | 2, 4, 11 |
| a | entier | paramètre de somme | 2, 4 |
| b | entier | paramètre de somme | 2, 4 |
| nombre1 | entier | variable globale | 7, 9, 11 |
| nombre2 | entier | variable globale | 7, 10, 11 |
| resultat | entier | variable globale | 7, 11 |

## Exercice 3 : automates

::: enonce Énoncé
Construire un automate d'états finis pour chaque langage sur {a, b} :
L1 : toute séquence de « a » est de longueur **paire**.   L2 : toute séquence de « a » est de longueur **impaire**.
L3 = $X^*abX^*$   L4 = $ab(ab)^*a$   L5 = $(X^*ab^+ + ba^+X^*)^*$, avec X ∈ {a, b}
:::

Double cercle : état final. Une transition absente mène au rejet.

<div class="cote">

```dot
digraph { rankdir=LR; label="L1"; labelloc=t; node [shape=circle]; I [shape=point]; S0 [shape=doublecircle]; I -> S0; S0 -> S0 [label="b"]; S0 -> S1 [label="a"]; S1 -> S0 [label="a"]; }
```

```dot
digraph { rankdir=LR; label="L2"; labelloc=t; node [shape=circle]; I [shape=point]; S0, S1 [shape=doublecircle]; I -> S0; S0 -> S0 [label="b"]; S0 -> S1 [label="a"]; S1 -> S0 [label="b"]; S1 -> S2 [label="a"]; S2 -> S1 [label="a"]; }
```

</div>

<div class="cote">

```dot
digraph { rankdir=LR; label="L3"; labelloc=t; node [shape=circle]; I [shape=point]; S2 [shape=doublecircle]; I -> S0; S0 -> S0 [label="b"]; S0 -> S1 [label="a"]; S1 -> S1 [label="a"]; S1 -> S2 [label="b"]; S2 -> S2 [label="a, b"]; }
```

```dot
digraph { rankdir=LR; label="L4"; labelloc=t; node [shape=circle]; I [shape=point]; S3 [shape=doublecircle]; I -> S0; S0 -> S1 [label="a"]; S1 -> S2 [label="b"]; S2 -> S3 [label="a"]; S3 -> S2 [label="b"]; }
```

</div>

**L5**, version non déterministe, lue directement sur l'expression :

```dot
digraph { rankdir=LR; node [shape=circle]; I [shape=point]; S0, S3, S6 [shape=doublecircle]; I -> S0;
S0 -> S1 [label="ε"]; S1 -> S1 [label="a, b"]; S1 -> S2 [label="a"]; S2 -> S3 [label="b"]; S3 -> S3 [label="b"]; S3 -> S0 [label="ε"];
S0 -> S4 [label="ε"]; S4 -> S5 [label="b"]; S5 -> S6 [label="a"]; S6 -> S6 [label="a, b"]; S6 -> S0 [label="ε"]; }
```

**L5**, version déterministe minimale :

```dot
digraph { rankdir=LR; node [shape=circle]; I [shape=point]; Q0, Q3, Q4 [shape=doublecircle]; I -> Q0;
Q0 -> Q1 [label="a"]; Q0 -> Q2 [label="b"]; Q1 -> Q1 [label="a"]; Q1 -> Q3 [label="b"]; Q2 -> Q4 [label="a"]; Q2 -> Q5 [label="b"];
Q3 -> Q1 [label="a"]; Q3 -> Q4 [label="b"]; Q4 -> Q4 [label="a, b"]; Q5 -> Q1 [label="a"]; Q5 -> Q5 [label="b"]; }
```

## Exercice 4 : analyseurs lexicaux à la main

::: enonce Énoncé
Donner l'expression régulière de chaque langage. Écrire un analyseur lexical à la main pour L1 et L2.
L1 = {aca, aac}   L2 = $aa^*db^*c^+$   L3 = L1 ou L2
:::

**Expressions** : L1 = aca + aac   L2 = $aa^*db^*cc^*$   L3 = $aca + aac + aa^*db^*cc^*$

`tc` : caractère courant. `ts` : caractère suivant. `#` : fin de la chaîne.

<div class="cote">

```text
Analyseur de L1
tc ← 1er caractère
Si tc = 'a' alors
  tc ← ts
  Si tc = 'c' alors
    tc ← ts
    Si tc = 'a' alors
      tc ← ts
      Si tc = '#' alors accepter "aca"
      Sinon erreur
    Sinon erreur
  Sinon Si tc = 'a' alors
    tc ← ts
    Si tc = 'c' alors
      tc ← ts
      Si tc = '#' alors accepter "aac"
      Sinon erreur
    Sinon erreur
  Sinon erreur
Sinon erreur
```

```text
Analyseur de L2
tc ← 1er caractère
Si tc = 'a' alors
  Tant que tc = 'a' faire tc ← ts
  Si tc = 'd' alors
    tc ← ts
    Tant que tc = 'b' faire tc ← ts
    Si tc = 'c' alors
      Tant que tc = 'c' faire tc ← ts
      Si tc = '#' alors accepter
      Sinon erreur
    Sinon erreur
  Sinon erreur
Sinon erreur
```

</div>

## Exercice 5 : identificateurs

::: enonce Énoncé
Construire un automate déterministe pour les identificateurs : une lettre au moins, suivie éventuellement de chiffres, de lettres et de « _ », terminés par une lettre ou un chiffre, de longueur **10 au plus**.
Écrire l'algorithme de reconnaissance par deux méthodes.
:::

**Automate** (la longueur est contrôlée par un compteur)

```dot
digraph { rankdir=LR; node [shape=circle]; I [shape=point]; S1 [shape=doublecircle]; I -> S0; S0 -> S1 [label="L"]; S1 -> S1 [label="L, C"]; S1 -> S2 [label="_"]; S2 -> S2 [label="_"]; S2 -> S1 [label="L, C"]; }
```

| M | L | C | _ | autre |
|---|---|---|---|---|
| **S0** | S1 | −1 | −1 | −1 |
| **S1** (final) | S1 | S1 | S2 | −1 |
| **S2** | S1 | S1 | S2 | −1 |

<div class="cote">

```text
Méthode 1 : avec l'automate
tc ← 1er caractère ; ec ← S0 ; i ← 0
Tant que tc ≠ '#' et M[ec, tc] ≠ -1
         et i < 10 faire
  ec ← M[ec, tc]
  tc ← ts
  i ← i + 1
Fin tant que
Si tc = '#' et ec est final
  alors accepter
  sinon erreur
```

```text
Méthode 2 : à la main
tc ← 1er caractère
Si tc est une lettre alors
  tp ← tc ; tc ← ts ; i ← 1
  Tant que (tc est L, C ou '_')
           et i < 10 faire
    tp ← tc ; tc ← ts ; i ← i + 1
  Fin tant que
  Si tc = '#' et tp ≠ '_'
    alors accepter
    sinon erreur
Sinon erreur
```

</div>

::: note Deux oublis dans le corrigé du TD
- L'algorithme avec l'automate ne vérifie pas la longueur.
- L'algorithme à la main teste `i ≤ 10` alors que `i` vaut déjà 1 après la première lettre : il accepte un identificateur de **11** caractères. Il faut `i < 10`.
:::

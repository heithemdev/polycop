# TD 2, cryptographie classique : corrigé

Énoncé 2024/2025 et corrigé pris en TD, remis au propre. Tous les calculs ont été refaits par programme pour Polycop. Les erreurs trouvées sont signalées en rouge.

| A | B | C | D | E | F | G | H | I | J | K | L | M |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 |
| **N** | **O** | **P** | **Q** | **R** | **S** | **T** | **U** | **V** | **W** | **X** | **Y** | **Z** |
| 13 | 14 | 15 | 16 | 17 | 18 | 19 | 20 | 21 | 22 | 23 | 24 | 25 |

## Exercice 1 : César

::: enonce Énoncé
Chiffrer « Demain matin c'est l'assaut » avec la clé K = 4.
:::

$C = (P + 4) \bmod 26$ : D → H, E → I, M → Q…

$$\boxed{\text{HIQEMR QEXMR G'IWX P'EWWEYX}}$$

## Exercice 2 : transposition

::: enonce Énoncé
Chiffrer « Demain c'est le grand jour » avec la clé « Algiers ».
:::

On écrit le message sous la clé, puis on lit les colonnes dans l'ordre alphabétique de la clé.

| A | L | G | I | E | R | S |
|---|---|---|---|---|---|---|
| **1** | **5** | **3** | **4** | **2** | **6** | **7** |
| DEMAIN | C'EST | LE | GRAND | JOUR |
|---|---|---|---|---|
| 34 31 13 15 23 14 | 33 31 21 22 | 44 31 | 11 52 15 14 34 | 42 45 25 52 |

**2. Playfair** : on découpe en paires et on complète la dernière avec X.

- Même ligne : prendre la lettre à **droite**.
- Même colonne : prendre la lettre en **dessous**.
- Sinon : garder sa ligne, prendre la **colonne de l'autre** lettre.

| DE | MA | IN | CE | ST | LE | GR | AN | DJ | OU | RX |
|---|---|---|---|---|---|---|---|---|---|---|
| FB | NG | QM | DB | TI | HD | YP | GA | BL | ZF | VZ |

$$\boxed{\text{FBNGQMDBTIHDYPGABLZFVZ}}$$

**3. Vigenère** : $C_i = (P_i + K_i) \bmod 26$, avec la clé répétée.

| P | D | E | M | A | I | N | C | E | S | T | L | E | G | R | A | N | D | J | O | U | R |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| **K** | G | Y | M | N | A | S | T | I | Q | U | E | G | Y | M | N | A | S | T | I | Q | U |
| **C** | J | C | Y | N | I | F | V | M | I | N | P | K | E | D | N | N | V | C | W | K | L |

$$\boxed{\text{JCYNIFVMINPKEDNNVCWKL}}$$

::: note Erreurs dans le corrigé du TD
- **Playfair** : les lettres de quatre paires sont inversées (IN → MQ, LE → DH, GR → PY, DJ → LB). La première lettre chiffrée doit rester sur la ligne de la première lettre claire : I est ligne 2, donc IN → **QM**.
- **Vigenère** : la fin est « …NNXCWLL ». D + S = 3 + 18 = 21 = **V**, et U + Q = 20 + 16 = 36 ≡ 10 = **K**.
:::

## Exercice 4 : Hill

::: enonce Énoncé
Chiffrer « La ville de Bejaia » avec la matrice K, puis déchiffrer le cryptogramme.

$$K = \begin{pmatrix} 0 & 0 & 2 \\ 4 & 2 & 3 \\ 3 & 2 & 1 \end{pmatrix}$$
:::

**Chiffrement** : on découpe en blocs de 3, et $C = K \cdot P \bmod 26$.

| Bloc | P | K · P | mod 26 | Chiffré |
|---|---|---|---|---|
| LAV | (11, 0, 21) | (42, 107, 54) | (16, 3, 2) | QDC |
| ILL | (8, 11, 11) | (22, 87, 57) | (22, 9, 5) | WJF |
| EDE | (4, 3, 4) | (8, 34, 22) | (8, 8, 22) | IIW |
| BEJ | (1, 4, 9) | (18, 39, 20) | (18, 13, 20) | SNU |
| AIA | (0, 8, 0) | (0, 16, 16) | (0, 16, 16) | AQQ |

$$\boxed{\text{QDCWJFIIWSNUAQQ}}$$

**Déchiffrement** : il faut $K^{-1} \bmod 26$, qui existe seulement si $\text{pgcd}(\det K,\ 26) = 1$.

$$\det K = 2 \times (4 \times 2 - 2 \times 3) = 4 \qquad \text{pgcd}(4, 26) = 2 \neq 1$$

**K n'est pas inversible modulo 26 : on ne peut pas déchiffrer.** Preuve : LAV et L**N**V donnent tous les deux QDC, car $2 \times 13 = 26 \equiv 0$.

::: note Erreurs dans le corrigé du TD
- Il utilise l'inverse **réel** $\frac{1}{4}\,adj(K)$. Modulo 26, on n'a pas le droit de diviser par 4. Le résultat n'est entier que par chance.
- Trois blocs sont mal calculés (ILL → WNC, EDE → IIA, BEJ → SRW).
:::

::: exemple Le même exercice avec une matrice inversible
On remplace seulement $K_{12} = 0$ par 1 :

$$K = \begin{pmatrix} 0 & 1 & 2 \\ 4 & 2 & 3 \\ 3 & 2 & 1 \end{pmatrix} \qquad \det K = 9 \qquad 9^{-1} \equiv 3 \pmod{26}\ \text{ car } 9 \times 3 = 27$$

$$K^{-1} = 3 \times adj(K) = 3 \times \begin{pmatrix} -4 & 3 & -1 \\ 5 & -6 & 8 \\ 2 & 3 & -4 \end{pmatrix} \equiv \begin{pmatrix} 14 & 9 & 23 \\ 15 & 8 & 24 \\ 6 & 9 & 14 \end{pmatrix} \pmod{26}$$

LAV → (42, 107, 54) ≡ (16, 3, 2) = QDC.
$K^{-1} \cdot (16, 3, 2)$ = (297, 312, 151) ≡ (11, 0, 21) = **LAV**.
Message complet : QDC HJF LIW WNU IQQ.
:::

## Exercice 5 : XOR

::: enonce Énoncé
On remplace la fonction de Vigenère par $E_i = P_i \oplus K_i$.
1. Démontrer que $E_i = P_i \oplus K_i \Leftrightarrow E_i \oplus K_i = P_i$.
2. Chiffrer « Bejaia » avec la clé « P@m » en ASCII.
:::

**1.** On ajoute $\oplus K_i$ des deux côtés. Comme $K_i \oplus K_i = 0$ et $P_i \oplus 0 = P_i$ :

$$E_i = P_i \oplus K_i \iff E_i \oplus K_i = P_i \oplus K_i \oplus K_i = P_i$$

**2.** « Bejaia » avec la clé répétée « P@mP@m » :

| P | K | P (binaire) | K (binaire) | P ⊕ K | Décimal | Caractère |
|---|---|---|---|---|---|---|
| B | P | 1000010 | 1010000 | 0010010 | 18 | DC2 |
| e | @ | 1100101 | 1000000 | 0100101 | 37 | % |
| j | m | 1101010 | 1101101 | 0000111 | 7 | BEL |
| a | P | 1100001 | 1010000 | 0110001 | 49 | 1 |
| i | @ | 1101001 | 1000000 | 0101001 | 41 | ) |
| a | m | 1100001 | 1101101 | 0001100 | 12 | FF |

## Exercice 6 : chiffrement affine

::: enonce Énoncé
$f(x) = (ax + b) \bmod 26$. On connaît deux paires clair/chiffré : [P(15), C(17)] et [P(6), C(25)]. Trouver a et b.
:::

$$\begin{cases} 15a + b \equiv 17 \\ 6a + b \equiv 25 \end{cases} \pmod{26} \quad \Rightarrow \quad 9a \equiv -8 \equiv 18 \pmod{26}$$

$9^{-1} \equiv 3$, donc $a \equiv 18 \times 3 = 54 \equiv 2$. Puis $b \equiv 17 - 30 = -13 \equiv 13$.

$$\boxed{a = 2,\ b = 13}$$

Vérification : $2 \times 15 + 13 = 43 \equiv 17$ et $2 \times 6 + 13 = 25$.

**Attention** : $a = 2$ n'est pas premier avec 26, donc A et N ont le même chiffré. Ce système ne se déchiffre pas de façon unique.

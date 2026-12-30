# TD 3, cryptographie asymétrique : corrigé

Énoncé 2024/2025. L'exercice 3 suit le corrigé pris en TD, les autres solutions ont été rédigées et vérifiées pour Polycop.

## Exercice 1 : arithmétique modulaire

::: enonce Énoncé
1. Trouver l'entier x tel que $3^{2n} - 2^n \equiv x \pmod 7$.
2. Tester la primalité de 98837.
:::

**1.** $3^{2n} = 9^n$ et $9 \equiv 2 \pmod 7$, donc $9^n \equiv 2^n$ et

$$3^{2n} - 2^n \equiv 0 \pmod 7 \qquad \boxed{x = 0}$$

**2. Test de Miller-Rabin**

$n - 1 = 98836 = 2^2 \times 24709$, donc $s = 2$ et $d = 24709$.

Avec $a = 2$ :

- $2^{24709} \bmod 98837 = 53709$ : ni 1, ni $n - 1$, on continue ;
- $53709^2 \bmod 98837 = 98836 = n - 1$ : le test est **réussi**.

Avec $a = 3$ : $3^{24709} \equiv 45128$, puis $45128^2 \equiv 98836$ : réussi aussi.

98837 est donc **probablement premier**. Pour en être sûr : $\sqrt{98837} \simeq 314{,}4$ et aucun nombre premier jusqu'à 313 ne le divise. Il est **premier**.

## Exercice 2 : RSA

::: enonce Énoncé
Chiffrer puis déchiffrer M = 6882326879666683 avec p = 47, q = 71 et e = 79.
:::

**Clés**

$$n = 47 \times 71 = 3337 \qquad \varphi(n) = 46 \times 70 = 3220$$

$\text{pgcd}(79, 3220) = 1$. On cherche d tel que $79\,d \equiv 1 \pmod{3220}$ avec Euclide étendu :

$$3220 = 40 \times 79 + 60 \quad 79 = 60 + 19 \quad 60 = 3 \times 19 + 3 \quad 19 = 6 \times 3 + 1$$

$$1 = 19 - 6 \times 3 = 19 \times 19 - 6 \times 60 = 19 \times 79 - 25 \times 60 = 1019 \times 79 - 25 \times 3220$$

Donc $\boxed{d = 1019}$. Clé publique (79, 3337), clé privée (1019, 3337).

**Découpage** : un bloc doit être plus petit que n = 3337. On prend des blocs de 3 chiffres.

**Chiffrement** : $c = m^{79} \bmod 3337$   **Déchiffrement** : $m = c^{1019} \bmod 3337$

| m | 688 | 232 | 687 | 966 | 668 | 3 |
|---|---|---|---|---|---|---|
| **c** | 1570 | 2756 | 2091 | 2276 | 2423 | 158 |
| **$c^{1019} \bmod n$** | 688 | 232 | 687 | 966 | 668 | 3 |

::: exemple Détail de 688⁷⁹ mod 3337
79 = 64 + 8 + 4 + 2 + 1. À chaque ligne, A est élevé au carré. Si le bit vaut 1, on multiplie r par A.

| i | bit | $A = 688^{2^i}$ | r |
|---|---|---|---|
| 0 | 1 | 688 | 688 |
| 1 | 1 | 2827 | 2842 |
| 2 | 1 | 3151 | 1971 |
| 3 | 1 | 1226 | 458 |
| 4 | 0 | 1426 | 458 |
| 5 | 0 | 1243 | 458 |
| 6 | 1 | 18 | **1570** |
:::

## Exercice 3 : ElGamal

::: enonce Énoncé
Chiffrer puis déchiffrer M = 1299 avec p = 2579, g = 2 et la clé publique A = 765.
:::

**Clé privée** : $A \equiv g^a$, donc $765 \equiv 2^a \pmod{2579}$. On essaie les valeurs de a : $\boxed{a = 819}$.
(Avec un vrai p très grand, cette recherche est impossible : c'est le logarithme discret.)

**Chiffrement**, avec un b choisi au hasard, ici b = 3 :

$$B \equiv g^b = 2^3 = 8 \qquad c \equiv M \cdot A^b = 1299 \times 765^3 \equiv 1299 \times 778 \equiv 2233 \pmod{2579}$$

$$\boxed{(B, c) = (8,\ 2233)}$$

**Déchiffrement** : $x = p - 1 - a = 2578 - 819 = 1759$.

$$M \equiv B^x \cdot c = 8^{1759} \times 2233 \equiv 600 \times 2233 \equiv \boxed{1299} \pmod{2579}$$

::: exemple Détail de 8¹⁷⁵⁹ mod 2579
1759 = 1024 + 512 + 128 + 64 + 16 + 8 + 4 + 2 + 1

| i | bit | $A = 8^{2^i}$ | r |
|---|---|---|---|
| 0 | 1 | 8 | 8 |
| 1 | 1 | 64 | 512 |
| 2 | 1 | 1517 | 425 |
| 3 | 1 | 821 | 760 |
| 4 | 1 | 922 | 1811 |
| 5 | 0 | 1593 | 1811 |
| 6 | 1 | 2492 | 2341 |
| 7 | 1 | 2411 | 1299 |
| 8 | 0 | 2434 | 1299 |
| 9 | 1 | 393 | 2444 |
| 10 | 1 | 2288 | **600** |
:::

## Exercice 4 : Rabin

::: enonce Énoncé
Chiffrer puis déchiffrer M = 12345 avec p = 11 et q = 23.
:::

$n = 253$. Un message doit être plus petit que n : on découpe en **123** et **45**.

**Chiffrement** : $c = m^2 \bmod 253$

$$123^2 = 15129 \equiv 202 \qquad 45^2 = 2025 \equiv 1$$

$$\boxed{C = (202,\ 1)}$$

**Déchiffrement** : $p \equiv q \equiv 3 \pmod 4$, donc

$$m_p = \pm\, c^{\frac{p+1}{4}} = \pm\, c^3 \bmod 11 \qquad m_q = \pm\, c^{\frac{q+1}{4}} = \pm\, c^6 \bmod 23$$

| c | c mod 11 | $m_p$ | c mod 23 | $m_q$ |
|---|---|---|---|---|
| 202 | 4 | $4^3 \equiv \pm 9$ | 18 | $18^6 \equiv \pm 8$ |
| 1 | 1 | ± 1 | 1 | ± 1 |

**Restes chinois** : on cherche $e_p$ (1 modulo 11, 0 modulo 23) et $e_q$ (0 modulo 11, 1 modulo 23).
$e_p = 23$, car $23 = 2 \times 11 + 1$. $e_q = 231$, car $231 = 21 \times 11 = 10 \times 23 + 1$.

$m \equiv 23\, m_p + 231\, m_q \pmod{253}$ : **quatre** solutions, le destinataire garde celle qui a un sens, 123 et 45.

| c | (+, +) | (+, −) | (−, +) | (−, −) |
|---|---|---|---|---|
| **202** | 31 | 130 | **123** | 222 |
| **1** | 1 | **45** | 208 | 252 |

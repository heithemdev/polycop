# Interrogation de sécurité : corrigé

Interrogation 2024/2025 (60 min, sujet 02). Énoncé remis au propre, solution rédigée et vérifiée pour Polycop.

::: enonce Énoncé (14 points)
Alice souhaite envoyer un message M = 10 à Bob. Elle a opté pour ElGamal avec p = 83, g = 5 et a = 15.

1. Donner la clé privée d'Alice.
2. Calculer la clé publique d'Alice.
3. Donner le cryptogramme de M, sachant que Bob a choisi b = 7.
4. Expliquer comment Bob peut déchiffrer le cryptogramme envoyé par Alice.
5. Bob a reçu $M_1 = 9$ avec la signature (R, S) = (42, 39). Expliquer comment il vérifie l'intégrité et l'authenticité de $M_1$.

**Annexe** (toutes les valeurs sont modulo 83)

| i | 0 | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|---|
| $13^{2^i}$ | 13 | 3 | 9 | 81 | 4 | 16 |
| $42^{2^i}$ | 42 | 21 | 26 | 12 | 61 | 69 |
:::

::: note Annexe corrigée
Sur le sujet, les deux dernières lignes sont numérotées 5 et 6. Ce sont les valeurs pour i = **4** et i = **5** : $81^2 = 6561 \equiv 4$ et $4^2 = 16$.
:::

**1. Clé privée** : $\boxed{a = 15}$

**2. Clé publique** : $A \equiv g^a = 5^{15} \pmod{83}$, avec 15 = 8 + 4 + 2 + 1.

| i | 0 | 1 | 2 | 3 |
|---|---|---|---|---|
| $5^{2^i}$ | 5 | 25 | 44 | 27 |
| r | 5 | 42 | 22 | **13** |

$\boxed{A = 13}$. La clé publique complète est (p, g, A) = (83, 5, 13).

**3. Cryptogramme**

$$B \equiv g^b = 5^7 \equiv 22 \pmod{83}$$

Clé partagée : $K \equiv A^b \equiv B^a \equiv g^{ab}$.

$$K \equiv 13^7 = 13 \times 3 \times 9 = 351 \equiv 19 \pmod{83}$$

$$c \equiv K \cdot M = 19 \times 10 = 190 \equiv 24 \pmod{83}$$

$$\boxed{(B, c) = (22,\ 24)}$$

**4. Déchiffrement par Bob**

Bob connaît b = 7 et la clé publique A = 13. Il retrouve la même clé K, puis son inverse :

$$M \equiv A^{\,p-1-b} \cdot c = 13^{75} \times 24 \pmod{83}$$

75 = 64 + 8 + 2 + 1, et $13^{64} \equiv 16^2 \equiv 7$ :

$$13^{75} \equiv 13 \times 3 \times 81 \times 7 \equiv 35 \qquad M \equiv 35 \times 24 = 840 \equiv \boxed{10} \pmod{83}$$

::: exemple Qui déchiffre quoi ?
Dans le cours, Bob chiffre avec la clé publique d'Alice, et **Alice** déchiffre avec $B^{\,p-1-a} \cdot c$. Ici, c'est Alice qui envoie. Le calcul reste le même, car $A^b = B^a$ : les deux ont la même clé K = 19.
Avec la formule du cours : $22^{82-15} = 22^{67} \equiv 35$, et on retrouve 35 × 24 ≡ 10.
:::

**5. Vérification de la signature**

Bob calcule deux valeurs avec la clé **publique** d'Alice et compare.

$$v_1 \equiv g^{M_1} = 5^9 \equiv 52 \pmod{83}$$

$$v_2 \equiv A^R \cdot R^S = 13^{42} \times 42^{39} \pmod{83}$$

- 42 = 32 + 8 + 2, donc $13^{42} \equiv 16 \times 81 \times 3 = 3888 \equiv 70$ ;
- 39 = 32 + 4 + 2 + 1, donc $42^{39} \equiv 69 \times 26 \times 21 \times 42 \equiv 79$.

$$v_2 \equiv 70 \times 79 = 5530 \equiv 52 \pmod{83}$$

$v_1 = v_2$ : la signature est **valide**.

- **Authenticité** : seule Alice connaît a, donc seule Alice a pu produire cette signature.
- **Intégrité** : si $M_1$ avait été modifié, $g^{M_1}$ aurait changé et l'égalité serait fausse.

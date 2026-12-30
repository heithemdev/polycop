# TD 4, signatures numériques : corrigé

Énoncé 2024/2025. Solutions rédigées avec les formules du cours et vérifiées pour Polycop.

## Exercice 1 : signature ElGamal

::: enonce Énoncé
Alice signe M = 35 avec p = 47, g = 5 et a = 7.
1. Calculer k et la signature à envoyer.
2. Vérifier la signature.
:::

Clé privée a = 7. Clé publique : $A \equiv g^a = 5^7 \equiv 11 \pmod{47}$.

**1. Signature**

k est choisi au hasard, **premier avec p − 1 = 46**. On prend $\boxed{k = 3}$ (2 et 23 sont interdits, car ils divisent 46).

$$k^{-1} \equiv 31 \pmod{46} \quad \text{car } 3 \times 31 = 93 = 2 \times 46 + 1$$

$$r \equiv g^k = 5^3 = 125 \equiv 31 \pmod{47}$$

$$s \equiv k^{-1}(M - a\,r) = 31 \times (35 - 7 \times 31) = 31 \times (-182) \equiv 31 \times 2 = 62 \equiv 16 \pmod{46}$$

$$\boxed{(r, s) = (31,\ 16)}$$

**2. Vérification**

$$v_1 \equiv g^M = 5^{35} \equiv 29 \pmod{47}$$

$$v_2 \equiv A^r \cdot r^s = 11^{31} \times 31^{16} \equiv 35 \times 25 = 875 \equiv 29 \pmod{47}$$

$v_1 = v_2$ : la signature est **valide**.

::: piege Piège
k et s se calculent modulo **p − 1**, r et la vérification modulo **p**. Avec un autre k, la signature est différente mais tout aussi valide (k = 5 donne (23, 30)).
:::

## Exercice 2 : signature Rabin

::: enonce Énoncé
Alice signe M = 18 avec p = 7 et q = 47.
:::

$n = 7 \times 47 = 329$. La signature est une **racine carrée** de M modulo n.

**1. Signature**

M doit être un résidu quadratique modulo p et modulo q (critère d'Euler) :
$18^3 \equiv 1 \pmod 7$ et $18^{23} \equiv 1 \pmod{47}$ : c'est bon.

$$s_p \equiv M^{\frac{p+1}{4}} = 18^2 \equiv 4^2 \equiv 2 \pmod 7 \qquad s_q \equiv M^{\frac{q+1}{4}} = 18^{12} \equiv 21 \pmod{47}$$

Restes chinois : $e_p = 141$ (141 = 3 × 47 = 20 × 7 + 1) et $e_q = 189$ (189 = 27 × 7 = 4 × 47 + 1).

$$s \equiv \pm 2 \times 141 \pm 21 \times 189 \pmod{329}$$

Quatre signatures possibles : 26, 68, 261, 303. Alice en envoie une, par exemple $\boxed{s = 26}$.

**2. Vérification** : $26^2 = 676 = 2 \times 329 + 18 \equiv 18 = M$. La signature est **valide**.

## Exercice 3 : signature RSA

::: enonce Énoncé
Alice signe M = 18 avec p = 7, q = 47 et e = 11.
:::

$n = 329$ et $\varphi(n) = 6 \times 46 = 276$. $\text{pgcd}(11, 276) = 1$.

$$d \equiv 11^{-1} \equiv 251 \pmod{276} \quad \text{car } 11 \times 251 = 2761 = 10 \times 276 + 1$$

**1. Signature**, avec la clé **privée** d'Alice :

$$s \equiv M^d = 18^{251} \pmod{329}$$

251 = 128 + 64 + 32 + 16 + 8 + 2 + 1

| i | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
|---|---|---|---|---|---|---|---|---|
| bit | 1 | 1 | 0 | 1 | 1 | 1 | 1 | 1 |
| $18^{2^i}$ | 18 | 324 | 25 | 296 | 102 | 205 | 242 | 2 |
| r | 18 | 239 | 239 | 9 | 260 | 2 | 155 | **310** |

$$\boxed{s = 310}$$

**2. Vérification**, avec la clé **publique** d'Alice :

$$s^e = 310^{11} \equiv 18 = M \pmod{329}$$

La signature est **valide**.

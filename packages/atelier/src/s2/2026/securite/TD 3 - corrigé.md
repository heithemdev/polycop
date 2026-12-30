# TD 3, DES et AES : corrigé

Énoncé 2025/2026. Solution rédigée pour Polycop. Tous les calculs ont été faits par programme avec les tables de l'annexe du TD, et le DES complet redonne le chiffré de référence 85E813540F0AB405.

## Exercice 1 : deuxième ronde du DES

::: enonce Énoncé
Texte clair : 0x0123456789ABCDEF. Clé : 0x133457799BBCDFF1.
Calculer L2 et R2, l'état après la deuxième ronde du DES.
:::

**1. Les sous-clés K1 et K2**

PC-1 garde 56 bits de la clé, coupés en deux moitiés de 28 bits.

| | Moitié C | Moitié D |
|---|---|---|
| **0** | 1111000 0110011 0010101 0101111 | 0101010 1011001 1001111 0001111 |
| **1** (décalage de 1) | 1110000 1100110 0101010 1011111 | 1010101 0110011 0011110 0011110 |
| **2** (décalage de 1) | 1100001 1001100 1010101 0111111 | 0101010 1100110 0111100 0111101 |

PC-2 choisit 48 bits :

$K_1$ = 000110 110000 001011 101111 111111 000111 000001 110010
$K_2$ = 011110 011010 111011 011001 110110 111100 100111 100101

**2. Permutation initiale**

IP(M) = CC00CCFF F0AAF0AA, donc $L_0$ = CC00CCFF et $R_0$ = F0AAF0AA.

**3. Première ronde** : $L_1 = R_0$ et $R_1 = L_0 \oplus f(R_0, K_1)$

| S-Box | S1 | S2 | S3 | S4 | S5 | S6 | S7 | S8 |
|---|---|---|---|---|---|---|---|---|
| $E(R_0)$ | 011110 | 100001 | 010101 | 010101 | 011110 | 100001 | 010101 | 010101 |
| $E(R_0) \oplus K_1$ | 011000 | 010001 | 011110 | 111010 | 100001 | 100110 | 010100 | 100111 |
| ligne, colonne | 0, 12 | 1, 8 | 0, 15 | 2, 13 | 3, 0 | 2, 3 | 0, 10 | 3, 3 |
| sortie | 5 | 12 | 8 | 2 | 11 | 5 | 9 | 7 |
| en hexadécimal | 5 | C | 8 | 2 | B | 5 | 9 | 7 |

P(5C82B597) = 234AA9BB = $f(R_0, K_1)$

$$L_1 = \text{F0AAF0AA} \qquad R_1 = \text{CC00CCFF} \oplus \text{234AA9BB} = \text{EF4A6544}$$

**4. Deuxième ronde** : $L_2 = R_1$ et $R_2 = L_1 \oplus f(R_1, K_2)$

| S-Box | S1 | S2 | S3 | S4 | S5 | S6 | S7 | S8 |
|---|---|---|---|---|---|---|---|---|
| $E(R_1)$ | 011101 | 011110 | 101001 | 010100 | 001100 | 001010 | 101000 | 001001 |
| $E(R_1) \oplus K_2$ | 000011 | 000100 | 010010 | 001101 | 111010 | 110110 | 001111 | 101100 |
| ligne, colonne | 1, 1 | 0, 2 | 0, 9 | 1, 6 | 2, 13 | 2, 11 | 1, 7 | 2, 6 |
| sortie | 15 | 8 | 13 | 0 | 3 | 10 | 10 | 14 |
| en hexadécimal | F | 8 | D | 0 | 3 | A | A | E |

P(F8D03AAE) = 3CAB87A3 = $f(R_1, K_2)$

$$\boxed{L_2 = \text{EF4A6544}} \qquad \boxed{R_2 = \text{F0AAF0AA} \oplus \text{3CAB87A3} = \text{CC017709}}$$

::: exemple Lire une S-Box
Pour S1 et l'entrée **0**1100**0** : les bits 1 et 6 donnent la ligne (00 = 0), les bits 2 à 5 donnent la colonne (1100 = 12). Dans S1, ligne 0, colonne 12 : **5**.
:::

## Exercice 2 : calculs dans GF(2⁸)

::: enonce Énoncé
$P(x) = x^8 + x^4 + x^3 + x + 1$. Calculer :
1. $(x^6 + x^4 + x^2 + x + 1) + (x^7 + x + 1)$
2. $(x^6 + x^4 + x^2 + x + 1) \times (x^7 + x + 1)$ dans GF(2⁸)
3. l'inverse de 0x02, c'est-à-dire de $x$.
:::

**1. Somme** : les coefficients s'ajoutent modulo 2, donc deux termes égaux s'annulent.

$$\boxed{x^7 + x^6 + x^4 + x^2} \qquad (57 \oplus 83 = \text{D4 en hexadécimal})$$

**2. Produit**

On développe, puis on simplifie modulo 2 :

$$x^7 \cdot (\ldots) = x^{13} + x^{11} + x^9 + x^8 + x^7$$
$$x \cdot (\ldots) = x^7 + x^5 + x^3 + x^2 + x \qquad 1 \cdot (\ldots) = x^6 + x^4 + x^2 + x + 1$$

$$\text{Total} = x^{13} + x^{11} + x^9 + x^8 + x^6 + x^5 + x^4 + x^3 + 1$$

On réduit avec $x^8 \equiv x^4 + x^3 + x + 1$ :

$$\begin{aligned}
x^9 &\equiv x^5 + x^4 + x^2 + x \\
x^{11} &\equiv x^7 + x^6 + x^4 + x^3 \\
x^{13} &\equiv x^9 + x^8 + x^6 + x^5
\end{aligned}$$

$x^{13}$ apporte $x^9 + x^8$, qui s'annulent avec ceux du total. Il reste :

$$\underbrace{x^6 + x^5}_{x^{13}} + \underbrace{x^7 + x^6 + x^4 + x^3}_{x^{11}} + x^6 + x^5 + x^4 + x^3 + 1 = \boxed{x^7 + x^6 + 1}$$

En hexadécimal : 57 × 83 = **C1**.

**3. Inverse de x**

$P(x) \equiv 0$, donc $x^8 + x^4 + x^3 + x \equiv 1$. On met x en facteur :

$$x \cdot (x^7 + x^3 + x^2 + 1) \equiv 1$$

$$\boxed{x^{-1} = x^7 + x^3 + x^2 + 1 = \text{0x8D}}$$

# Sécurité : fiche express

## 1. Objectifs et attaques

| Objectif | Attaques qui le visent |
|---|---|
| **Confidentialité** | snooping, traffic analysis |
| **Intégrité** | modification |
| **Disponibilité** | déni de service (DoS) |
| **Authenticité** | masquerading, replaying |
| **Non-répudiation** | repudiation |

**Virus** : besoin d'un utilisateur. **Ver** : se propage seul. **Cheval de Troie** : caché dans un programme utile. **RAT** : cheval de Troie avec accès à distance. **Ransomware** : chiffre les données contre une rançon. **Rootkit** : cache sa présence.

## 2. Cryptographie classique (A = 0 … Z = 25)

| Méthode | Chiffrer | Déchiffrer |
|---|---|---|
| **César** | $C = P + k$ | $P = C - k$ |
| **Affine** | $C = aP + b$ | $P = a^{-1}(C - b)$ |
| **Vigenère** | $C_i = P_i + K_i$ | $P_i = C_i - K_i$ |
| **Hill** | $C = K \cdot P$ | $P = K^{-1} \cdot C$ |
| **XOR** | $E = P \oplus K$ | $P = E \oplus K$ |

**Transposition** : écrire en lignes, lire les colonnes dans l'ordre alphabétique de la clé.
**Polybe** : (ligne, colonne) dans la grille 5 × 5.
**Playfair**, par paires : même ligne → à droite ; même colonne → en dessous ; sinon → sa ligne, colonne de l'autre.

::: piege Inverse modulo 26
$a^{-1}$ existe seulement si $\text{pgcd}(a, 26) = 1$. Pour Hill : $\text{pgcd}(\det K, 26) = 1$. Dans le TD 2, $\det K = 4$ : **pas de déchiffrement possible**.
:::

::: exemple TD 2 : casser un chiffrement affine
15a + b ≡ 17 et 6a + b ≡ 25, donc 9a ≡ 18. Comme $9^{-1} = 3$ : a = 2, b = 13.
:::

## 3. Cryptographie symétrique

Une seule clé, rapide, mais il faut la partager. **Flot** : bit par bit. **Bloc** : DES, 3DES, AES.

**Feistel** : $L_{i+1} = R_i$   $R_{i+1} = L_i \oplus f(R_i, K_i)$
Déchiffrer : le même schéma, avec les clés dans l'ordre **inverse**. f n'a pas besoin d'être inversible.

**DES** : bloc 64 bits, clé 56 bits, **16 rondes**, sous-clés de 48 bits.
$f$ : expansion E (32 → 48), ⊕ $K_i$, S-Box (6 → 4 bits), permutation P.
**S-Box** : ligne = bits 1 et 6, colonne = bits 2 à 5.

::: exemple DES, ronde 1 : entrée 011000 de S1
Ligne 00 = 0, colonne 1100 = 12 : sortie **5** = 0101.
:::

| Mode | Chiffrement |
|---|---|
| **ECB** | $c_i = E(m_i)$ : deux blocs égaux donnent le même chiffré |
| **CBC** | $c_i = E(m_i \oplus c_{i-1})$ |
| **CFB** | $c_i = m_i \oplus E(c_{i-1})$ |
| **OFB** | $z_i = E(z_{i-1})$, $c_i = m_i \oplus z_i$ |
| **CTR** | $c_i = m_i \oplus E(\text{compteur} + i)$ |

## 4. Exponentiation rapide

Écrire l'exposant en binaire. À chaque bit, élever A au carré. Si le bit vaut 1 : $r \leftarrow r \times A$.

::: exemple Interrogation 2025 : 5¹⁵ mod 83
15 = 8 + 4 + 2 + 1. Carrés : 5, 25, 44, 27.
$5 \times 25 \equiv 42$, $42 \times 44 \equiv 22$, $22 \times 27 \equiv$ **13**.
:::

## 5. Cryptographie asymétrique

On chiffre avec la clé **publique** du destinataire. On signe avec sa propre clé **privée**.

**Diffie-Hellman** : $A = g^a$, $B = g^b$, clé commune $K = B^a = A^b \pmod p$.

| | Clés | Chiffrer | Déchiffrer |
|---|---|---|---|
| **RSA** | $n = pq$, $ed \equiv 1 \pmod{\varphi(n)}$ | $c = m^e \bmod n$ | $m = c^d \bmod n$ |
| **ElGamal** | $A = g^a \bmod p$ | $B = g^b$, $c = A^b m$ | $m = B^{p-1-a} c$ |
| **Rabin** | $n = pq$ | $c = m^2 \bmod n$ | 4 racines |

$\varphi(n) = (p-1)(q-1)$. Rabin : $m_p = \pm c^{\frac{p+1}{4}}$, $m_q = \pm c^{\frac{q+1}{4}}$, puis restes chinois ($p \equiv q \equiv 3 \pmod 4$).

::: exemple TD 3 : RSA, p = 47, q = 71, e = 79
n = 3337, φ = 3220, d = 1019. Bloc 688 → $688^{79}$ = **1570**.
Un bloc doit être **plus petit que n** : on découpe le message.
:::

**Sécurité** : RSA et Rabin reposent sur la factorisation, ElGamal et Diffie-Hellman sur le logarithme discret.

**Enveloppe digitale** : message chiffré avec une clé de session symétrique, clé de session chiffrée avec la clé publique du destinataire.

**Miller-Rabin** : $n - 1 = 2^s d$. Si $a^d \equiv 1$, ou si un $a^{2^r d} \equiv -1$ pour $r < s$ : n est probablement premier.

## 6. Hachage et signature

**Hachage** : empreinte de taille fixe, à sens unique, pour l'**intégrité**.
**Signature** : authenticité, intégrité et non-répudiation.

| | Signer | Vérifier |
|---|---|---|
| **RSA** | $s = m^d \bmod n$ | $s^e \equiv m$ |
| **ElGamal** | $r = g^k \bmod p$, $s = k^{-1}(m - ar) \bmod (p-1)$ | $g^m \equiv A^r r^s \pmod p$ |
| **Rabin** | $s = \sqrt{m} \bmod n$ | $s^2 \equiv m$ |

::: exemple TD 4 : ElGamal, p = 47, g = 5, a = 7, m = 35, k = 3
A = 11, r = 31, $k^{-1}$ = 31, s = 31 × (35 − 217) ≡ **16** (mod 46).
Vérification : $5^{35} \equiv 29$ et $11^{31} \times 31^{16} \equiv 29$.
:::

::: piege Pièges
- ElGamal : k et s modulo **p − 1**, le reste modulo **p**. k premier avec p − 1, et **jamais réutilisé**.
- Rabin : m doit être un résidu quadratique. Test d'Euler : $m^{\frac{p-1}{2}} \equiv 1 \pmod p$.
:::

## 7. Certificats et PKI

**Certificat** (X.509) : lie une clé publique à une identité, signé par l'**autorité de certification** (AC). Il évite l'usurpation d'identité.
**PKI** : enregistrer, générer, publier, renouveler et **révoquer** les certificats.
**Cycle de vie** : création, suspension, révocation, expiration.

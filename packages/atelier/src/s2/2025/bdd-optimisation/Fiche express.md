# BDD, optimisation : fiche express

## 1. Stockage et index

| Lire un fichier de $N_p$ pages | Temps |
|---|---|
| Disque dédié | $N_p \times t_{tr}$ |
| Disque partagé, lecture anticipée | $N_p \times t_{ls1}$ |
| Disque partagé, sans anticipation | $N_p \times t_{la1}$ |
| Dédié, $q$ fragments | $N_p t_{tr} + q\,(t_{la1} - t_{tr})$ |

**Index primaire** : la table est rangée dans l'ordre de l'index, donc **un seul** par table.
**Index secondaire** : structure à part, autant qu'on veut.
**B-arbre** : trié, équilibré, bon partout. **Bitmap** : peu de valeurs distinctes. **Hachage** : égalité seulement.

## 2. Fragmentation

| Type | Fragment | Reconstruction |
|---|---|---|
| Horizontale | $\sigma_{cond}(R)$ | $\cup$ |
| Horizontale dérivée | $R \ltimes S_i$ | $\cup$ |
| Verticale | $\pi_{clé,\ attributs}(R)$ | $\bowtie$ sur la clé |
| Mixte (hybride) | $\pi(\sigma(R))$ | $\cup$ et $\bowtie$ |

::: exemple Examen 2025
Véhicule1 = $\sigma_{Apc>2009}$(Véhicule)
Ventes1 = Ventes $\ltimes$ Véhicule1
On met Véhicule1 et Ventes1 sur le **même site** : la jointure est locale.
:::

::: piege Pièges
- Verticale : toujours répéter la **clé**, et n'oublier **aucun** attribut.
- La table n'a pas l'attribut du critère ? C'est une fragmentation **dérivée**.
:::

## 3. Requêtes réparties

Coût = chargement + communication

$$\frac{\text{octets lus}}{\text{taille page}} \times t_{page} + \frac{\text{octets envoyés}}{\text{débit}} + \text{délai}$$

::: exemple TD 1 : R1 lancée à Oran, données à Alger
Exécuter à Alger, envoyer le résultat : $41{,}67 + 75 + 1 =$ **117,67 s**
Envoyer la table à Oran : $25\,000 + 1 + 41{,}67 =$ **25 042,67 s**
:::

**Règle** : exécuter là où sont les données, filtrer **avant** d'envoyer.

::: piege Moyenne sur deux fragments
`AVG … UNION AVG …` est **faux**. Réunir les lignes avec `UNION ALL`, puis `AVG`. Ou envoyer `SUM` et `COUNT`.
:::

## 4. Optimiser une requête

**Arbre canonique** : tables, produit ou jointure, $\sigma$, puis $\pi$ en haut.
**Arbre optimisé** :

1. descendre les **sélections** ;
2. remplacer produit + condition par une **jointure** ;
3. descendre les **projections** (garder les attributs de jointure).

**Tailles estimées**

| Opération | Nombre de tuples |
|---|---|
| $\sigma_{A=v}(R)$ | $\dfrac{CARD(R)}{VAL(R,A)}$ |
| $\sigma_{A>v}(R)$ | $CARD(R) \times \dfrac{max - v}{max - min}$ |
| $R \bowtie_A S$ | $\dfrac{CARD(R) \times CARD(S)}{\max(VAL(R,A),\,VAL(S,A))}$ |

**Coûts de jointure** ($b$ = nombre de pages)

| Méthode | Coût |
|---|---|
| Boucles imbriquées | $b_R + b_R \times b_S$ |
| Tri-fusion, déjà trié | $b_R + b_S$ |
| Index sur S (en tuples) | $m + \dfrac{m \times n}{VAL(S,A)}$ |

::: exemple TD 2 : CARD(R) = 5000, VAL(R,a) = 50, VAL(R,b) = 100, CARD(S) = 2000, VAL(S,b) = 200
**Jointure d'abord** : $\frac{5000 \times 2000}{200} = 50\,000$, puis $\sigma_{a=10}$ : $1\,000$. Total 51 000 tuples.
**Sélection d'abord** : $\frac{5000}{50} = 100$, puis jointure : $\frac{100 \times 2000}{200} = 1\,000$. Total **1 100** tuples.
:::

::: piege CARD / VAL
$VAL(R,a) = 50$ veut dire 50 valeurs **différentes**, pas 50 lignes. $a = 10$ garde $5000/50 = 100$ lignes. Le corrigé du TD 2 (cas avec index) se trompe ici : c'est $13 + 100 \times 11 = 1\,113$ opérations, pas 563.
:::

## 5. Transactions

**ACID** : atomicité (tout ou rien), cohérence, isolation, durabilité.

| Anomalie | Conflit |
|---|---|
| Mise à jour perdue | écriture, écriture |
| Lecture impropre (non validée) | écriture, lecture |
| Lecture non reproductible | lecture, écriture |

### Graphe de précédence

$T_i \to T_j$ si $T_i$ agit **avant** $T_j$ sur le même objet et qu'**au moins une** des deux actions est une écriture.
**Sérialisable $\iff$ aucun cycle.**

::: exemple Cours : R2(Z) R2(Y) W2(Y) R3(Y) R3(Z) R1(X) W1(X) W3(Y) W3(Z) R2(X) R1(Y) W1(Y) W2(X)
X : $T_1 \to T_2$.   Y : $T_2 \to T_3$, $T_2 \to T_1$, $T_3 \to T_1$.   Z : $T_2 \to T_3$.

```dot
digraph { rankdir=LR; node [shape=circle]; T1 -> T2 [label=" X"]; T2 -> T1 [label=" Y"]; T2 -> T3 [label=" Y, Z"]; T3 -> T1 [label=" Y"]; }
```

Cycle $T_1 \to T_2 \to T_1$ : **non sérialisable**.
:::

### Verrous

| Demandé, déjà posé | SLOCK | XLOCK |
|---|---|---|
| **SLOCK** (lire) | accordé | attendre |
| **XLOCK** (modifier) | attendre | attendre |

**Verrouillage à deux phases (V2P)** : on prend tous ses verrous, puis on les rend. Après le **premier** UNLOCK, plus aucun LOCK. Garantit la sérialisabilité, **pas** l'absence d'interblocage.

### Interblocage

Détection : **cycle** dans le graphe d'attente. Prévention :

| T demande un verrou tenu par T′ | T plus ancienne | T plus jeune |
|---|---|---|
| **Wait-Die** | T attend | T est annulée |
| **Wound-Wait** | T′ est annulée | T attend |

### Estampillage

$E(T)$ : ordre de départ. $EL(A)$, $EE(A)$ : dernière lecture, dernière écriture de A.

- **Lire A** : refusé si $E(T) < EE(A)$.
- **Écrire A** : refusé si $E(T) < EL(A)$ ou $E(T) < EE(A)$.

Refusé : T est annulée et repart avec une **nouvelle** estampille.

# Examen BDD, optimisation et gestion des transactions : corrigé

Examen du 1er juin 2025. Énoncé remis au propre, solution rédigée pour Polycop à partir du corrigé officiel. Les points où ce corrigé se trompe sont signalés en rouge.

## Partie 1 : questions de cours (5 points)

**1. Que signifie `EXPLAIN PLAN FOR (requête)` ?**
Le SGBD calcule le **plan d'exécution** choisi par l'optimiseur : opérations, ordre, index utilisés, nombre de lignes et coût estimés. La requête **n'est pas exécutée**, donc ce sont des estimations.

**2. Expliquer `CREATE BITMAP INDEX idx_clients_ville_bitmap ON clients(ville);`**
On crée un index de type **bitmap** sur l'attribut `ville` de la table `clients`. Pour chaque ville, il garde une suite de bits, un par ligne : 1 si le client habite cette ville, 0 sinon. Il convient aux attributs qui ont **peu de valeurs distinctes**.

**3. Citer les quatre propriétés ACID d'une transaction.**
**A**tomicité, **C**ohérence, **I**solation, **D**urabilité.

**4. Pourquoi l'index B-arbre est-il jugé le meilleur en coût pour une jointure ?**
L'arbre est trié et équilibré. Pour chaque ligne de la première table, on descend dans l'arbre jusqu'à la clé cherchée, comme une dichotomie, au lieu de parcourir toute la deuxième table.

**5. À quoi sert le graphe de précédence des transactions ?**
À vérifier la **sérialisabilité** d'une exécution : elle est sérialisable si et seulement si le graphe n'a **aucun cycle**.

::: note Précision sur la question 4
Le corrigé parle d'un « arbre binaire ». Un B-arbre n'est pas binaire : chaque nœud contient beaucoup de clés. C'est pour cela qu'il a très peu de niveaux.
:::

## Partie 2, exercice 1 : fragmentation (9 points)

::: enonce Énoncé
Un concessionnaire automobile a deux tables :
**Véhicule** (<u>N_série</u>, Apc, marque, type, nb_airbag, nb_vitesses, nb_cylindre, couleur, énergie, vitesse_max, climatisation), où Apc est l'année de première circulation.
**Ventes** (<u>N_série, IDClient</u>, date_ventes, montant).
Trois services : après-ventes (**site A**), marketing (**site B**), technique (**site C**).
Le service après-ventes ne s'intéresse qu'aux véhicules mis en service après 2009.
:::

**1. Schéma de fragmentation de Véhicule**
Fragmentation **horizontale** :

$$\text{Véhicule1} = \sigma_{Apc > 2009}(\text{Véhicule}) \qquad \text{Véhicule2} = \sigma_{Apc \le 2009}(\text{Véhicule})$$

**2. Schéma de fragmentation de Ventes, en fonction de Véhicule**
Fragmentation **horizontale dérivée**, avec une semi-jointure :

$$\text{Ventes1} = \text{Ventes} \ltimes \text{Véhicule1} \qquad \text{Ventes2} = \text{Ventes} \ltimes \text{Véhicule2}$$

**3. Allocation sur les sites A et B**

| Site A (après-ventes) | Site B (marketing) |
|---|---|
| Véhicule1, Ventes1 | Véhicule2, Ventes2 |

Les fragments qui se joignent sont sur le même site : les jointures restent locales.

**4. Réécrire R1 sur le schéma fragmenté**

```sql
SELECT nb_vitesses, AVG(montant)
FROM Vehicule V, Ventes T
WHERE T.N_serie = V.N_serie AND V.Apc < 2011;
```

Tous les véhicules de Véhicule2 ont Apc ≤ 2009, donc le filtre `Apc < 2011` n'est utile que sur Véhicule1.

```sql
SELECT nb_vitesses, AVG(montant)
FROM ( SELECT V.nb_vitesses, T.montant
       FROM Vehicule1 V, Ventes1 T
       WHERE T.N_serie = V.N_serie AND V.Apc < 2011
       UNION ALL
       SELECT V.nb_vitesses, T.montant
       FROM Vehicule2 V, Ventes2 T
       WHERE T.N_serie = V.N_serie )
GROUP BY nb_vitesses;
```

::: note Le corrigé officiel calcule une moyenne fausse
Il écrit `SELECT …, AVG(montant) … UNION SELECT …, AVG(montant) …`. On obtient alors **deux moyennes** pour un même nombre de vitesses, une par fragment, et non la moyenne globale. Exemple : ventes {10} et {20, 30}. Les moyennes sont 10 et 25, la vraie moyenne est 20.
Il faut réunir les **lignes**, puis calculer la moyenne. `UNION ALL` garde les doublons, `UNION` les supprimerait.
Il manque aussi `GROUP BY nb_vitesses` dans l'énoncé : sans lui, Oracle refuse la requête.
:::

**5. Stratégies d'exécution si R1 est lancée au site A**
La partie sur Véhicule1 et Ventes1 est toujours exécutée au site A. Pour la partie du site B :

- **Stratégie 1** : envoyer Véhicule2 et Ventes2 au site A, y faire la jointure, puis réunir.
- **Stratégie 2** : faire la jointure au site B, envoyer le résultat au site A, puis réunir.

La stratégie 2 transfère beaucoup moins de données. Le mieux est d'envoyer seulement `SUM(montant)` et `COUNT(montant)` par nombre de vitesses : ces deux valeurs suffisent pour la moyenne globale.

**6. Le marketing utilise Apc, marque, type, couleur, énergie, climatisation. Le service technique utilise nb_airbag, nb_vitesses, nb_cylindre, vitesse_max.**

**a.** Fragmentation **verticale** de chaque fragment. La clé `N_série` est répétée partout pour pouvoir reconstruire. Pour $i = 1, 2$ :

$$\text{Véhicule}_i\text{Comm} = \pi_{N\_série,\ Apc,\ marque,\ type,\ couleur,\ énergie,\ climatisation}(\text{Véhicule}_i)$$

$$\text{Véhicule}_i\text{Tech} = \pi_{N\_série,\ nb\_airbag,\ nb\_vitesses,\ nb\_cylindre,\ vitesse\_max}(\text{Véhicule}_i)$$

Reconstruction : $\text{Véhicule}_i = \text{Véhicule}_i\text{Comm} \bowtie \text{Véhicule}_i\text{Tech}$

**b.** Horizontale puis verticale : c'est une fragmentation **mixte** (ou hybride).

**c.** `nb_vitesses` est dans Tech, `Apc` est dans Comm. Sur le fragment 2, le filtre est inutile, donc Véhicule2Comm aussi.

```sql
SELECT nb_vitesses, AVG(montant)
FROM ( SELECT K.nb_vitesses, T.montant
       FROM Vehicule1Comm C, Vehicule1Tech K, Ventes1 T
       WHERE C.N_serie = K.N_serie AND T.N_serie = K.N_serie
         AND C.Apc < 2011
       UNION ALL
       SELECT K.nb_vitesses, T.montant
       FROM Vehicule2Tech K, Ventes2 T
       WHERE T.N_serie = K.N_serie )
GROUP BY nb_vitesses;
```

## Partie 2, exercice 2 : optimisation (6 points)

::: enonce Énoncé
**Joueur** (<u>licence, cnum</u>, salaire, sport)   **Club** (<u>cnum</u>, nom, division, ville)
**Finance** (<u>cnum</u>, budget, dépense, recette)

```sql
SELECT C.nom, F.budget
FROM Joueur J, Club C, Finance F
WHERE J.cnum = C.cnum AND C.cnum = F.cnum
AND C.division = 1 AND J.salaire = 50000 AND J.sport = 'aviron';
```

Catalogue du SGBD : aucun index ; salaires entre 10 000 et 60 000, uniformément distribués ; 200 sports ; divisions 1 ou 2 ; 50 000 joueurs ; 5 000 clubs ; un nuplet de Finance par club.
:::

**1. Que cherche R1 ?**
Le nom et le budget des clubs de division 1 qui ont au moins un joueur d'aviron payé 50 000.

**2. Arbre algébrique optimisé**
Les sélections descendent au plus près des tables.

```dot
digraph { node [shape=plaintext]; edge [dir=none]; ranksep=.3;
P [label="π C.nom, F.budget"]; J2 [label="⋈ C.cnum = F.cnum"]; J1 [label="⋈ J.cnum = C.cnum"]; F [label="Finance"];
S1 [label="σ salaire = 50000 ∧ sport = 'aviron'"]; S2 [label="σ division = 1"]; J [label="Joueur"]; C [label="Club"];
P -> J2; J2 -> J1; J2 -> F; J1 -> S1; J1 -> S2; S1 -> J; S2 -> C; }
```

**3. a) Nuplets sélectionnés avant les jointures**

| Table | Prédicats | Nombre estimé de nuplets |
|---|---|---|
| Joueur | salaire = 50000 et sport = 'aviron' | $50\,000 \times \frac{1}{50\,001} \times \frac{1}{200} \simeq 0{,}005$, arrondi à **1** |
| Club | division = 1 | $5\,000 \times \frac{1}{2} =$ **2 500** |
| Finance | aucun | **5 000** |

**b) Coût de R1 avec l'arbre optimisé**
Sans index, on lit chaque table une fois. Les résultats des sélections restent en mémoire.

| Étape | Nuplets lus | Résultat |
|---|---|---|
| Sélection sur Joueur | 50 000 | 1 |
| Sélection sur Club | 5 000 | 2 500 |
| Jointure Joueur et Club, en mémoire ($1 \times 2\,500$ comparaisons) | 0 | au plus 1 |
| Jointure avec Finance (parcours de Finance) | 5 000 | au plus 1 |
| Projection | 0 | au plus 1 |
| **Total** | **60 000** | |

::: note Le corrigé officiel mélange deux versions
Il utilise `salaire > 59000` dans l'arbre et `salaire = 50000` dans le tableau. Il compte aussi les jointures avec les 50 000 joueurs **d'avant** la sélection, d'où $50\,000 \times 5\,000 = 250\,000\,000$ : c'est le coût de l'arbre **non** optimisé.
Avec la version `salaire > 59000` : $50\,000 \times \frac{60\,000 - 59\,000}{60\,000 - 10\,000} \times \frac{1}{200} =$ **5 joueurs**. Le coût en lectures reste 60 000.
:::

**c) Le joueur le mieux payé, sans sous-requête. Coût avec un index B+ sur `licence`.**

```sql
SELECT licence FROM Joueur
ORDER BY salaire DESC
FETCH FIRST 1 ROW ONLY;      -- LIMIT 1 sous MySQL et PostgreSQL
```

L'index porte sur `licence`, mais la requête cherche un **salaire**. Il ne sert à rien : on lit les **50 000** nuplets.
Avec un index B+ sur `salaire`, il suffirait d'aller à la dernière feuille (1 opération), puis de lire le joueur (1 opération) : environ **2 opérations**, plus la descente dans l'arbre.

::: note Deux erreurs dans le corrigé officiel
- `ORDER BY salaire LIMIT 1` trie par ordre croissant et renvoie le joueur le **moins** payé. Il faut `DESC`.
- L'autre solution proposée, `WHERE salaire = (SELECT MAX(salaire) …)`, contient une sous-requête, ce que l'énoncé interdit.
:::

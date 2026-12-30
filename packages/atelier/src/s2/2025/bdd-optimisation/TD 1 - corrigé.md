# TD 1, bases de données réparties : corrigé

Corrigé pris en TD, remis au propre et complété pour Polycop. Les erreurs trouvées sont signalées en rouge.

## Exercice 1 : conception descendante

::: enonce Énoncé
Projets de recherche des enseignants de trois universités : Guelma, Constantine, Annaba.
**Enseignant** (<u>Enum</u>, Nom, Prénom, Grade, Université, Pcode)
**Projet** (<u>Pcode</u>, Titre, Description, PUniversité, Année)

1. Proposer une conception descendante avec deux hypothèses :
   **H1.** Chaque université gère ses propres projets.
   **H2.** Numéro, nom et prénom des enseignants sont connus partout. Grade, université et code du projet sont privés.
2. Vérifier qu'on peut reconstruire le schéma global.
3. Créer la vue matérialisée Ens-projet : pour chaque projet de Guelma, sa description et ses enseignants (nom, prénom). Mise à jour tous les trois jours.
:::

**1. Fragmentation**

**H1** : fragmentation **horizontale** de Projet. Pour chaque université $U$ :

$$\text{Projet}_U = \sigma_{PUniversité = 'U'}(\text{Projet}) \qquad U \in \{Guelma,\ Constantine,\ Annaba\}$$

**H2** : la partie publique est une fragmentation **verticale**, copiée sur les trois sites.

$$\text{Chercheur} = \pi_{Enum,\ Nom,\ Prénom}(\text{Enseignant})$$

La partie privée est **hybride** : une sélection, puis une projection.

$$\text{Prof}_U = \pi_{Enum,\ Grade,\ Université,\ Pcode}\big(\sigma_{Université = 'U'}(\text{Enseignant})\big)$$

**Allocation**

| | Site 1 : Guelma | Site 2 : Constantine | Site 3 : Annaba |
|---|---|---|---|
| Projet | Projet_Guelma | Projet_Constantine | Projet_Annaba |
| Chercheur | copie complète | copie complète | copie complète |
| Prof | Prof_Guelma | Prof_Constantine | Prof_Annaba |

**2. Reconstruction**

$$\text{Projet} = \text{Projet}_{Guelma} \cup \text{Projet}_{Constantine} \cup \text{Projet}_{Annaba}$$

$$\text{Enseignant} = \text{Chercheur} \bowtie \big(\text{Prof}_{Guelma} \cup \text{Prof}_{Constantine} \cup \text{Prof}_{Annaba}\big)$$

La jointure se fait sur `Enum`, présent dans tous les fragments. On retrouve toutes les lignes et toutes les colonnes.

**3. Vue matérialisée**, créée à Guelma

```sql
CREATE MATERIALIZED VIEW Ens_projet
REFRESH COMPLETE START WITH SYSDATE NEXT SYSDATE + 3
AS
SELECT P.titre, P.description, C.nom, C.prenom
FROM Projet_Guelma P, Chercheur C,
     ( SELECT Enum, Pcode FROM Prof_Guelma
       UNION ALL
       SELECT Enum, Pcode FROM Prof_Constantine@Site2
       UNION ALL
       SELECT Enum, Pcode FROM Prof_Annaba@Site3 ) E
WHERE E.Pcode = P.Pcode
  AND C.Enum = E.Enum;
```

::: note Erreur dans le corrigé du TD
Il joint Projet et Chercheur **sans condition**, puis ajoute `GROUP BY titre`. Sans condition, chaque projet est associé à tous les enseignants. Le lien projet, enseignant est `Pcode`, qui se trouve dans **Prof** : il faut passer par lui. `GROUP BY` est refusé par Oracle ici, car nom et prénom ne sont ni groupés ni agrégés.
On prend Prof sur les trois sites, car un enseignant d'une autre université peut participer à un projet de Guelma.
:::

## Exercice 2 : requêtes réparties

::: enonce Énoncé
À Guelma, chercher tous les projets faits en 2018, avec une vue répartie, puis avec le connecteur RDA.
:::

**Avec une vue répartie** : l'utilisateur ne voit pas les sites.

```sql
CREATE VIEW Projets AS
SELECT * FROM Projet_Guelma
UNION ALL
SELECT * FROM Projet_Constantine@Site2
UNION ALL
SELECT * FROM Projet_Annaba@Site3;

SELECT * FROM Projets WHERE annee = 2018;
```

**Avec le connecteur RDA** : on se connecte à chaque site, on ramène le résultat dans une table temporaire, puis on réunit.

```sql
-- connecté au site 2 (Constantine)
SELECT * INTO Temp1 FROM Projet_Constantine WHERE annee = 2018;
-- connecté au site 3 (Annaba)
SELECT * INTO Temp2 FROM Projet_Annaba WHERE annee = 2018;
-- au site 1 (Guelma)
SELECT * FROM Projet_Guelma WHERE annee = 2018
UNION ALL SELECT * FROM Temp1
UNION ALL SELECT * FROM Temp2;
```

::: note Erreur dans le corrigé du TD
La dernière requête y est `SELECT P.*, T1.*, T2.* FROM Projet_Guelma P, Temp1 T1, Temp2 T2`. C'est un **produit cartésien** : chaque ligne colle trois projets sans rapport. Il faut une **union**.
Filtrer sur 2018 à distance évite aussi de transférer des lignes inutiles.
:::

## Exercice 3 : fragmentation

::: enonce Énoncé
**Production** (NumSérie, Composant, Modèle, Quantité, Machine)
**Vente** (NumSérie, Lot, NomClient, NomVendeur, Montant)
**Client** (NomClient, RueClient, VilleClient, PaysClient)
**Vendeur** (NomVendeur, RueVendeur, VilleVendeur, PaysVendeur)

Chaque site produit un composant : unité centrale à **Tarf**, clavier à **Sétif**, écran à **Annaba**, câble à **Alger**. Les points de vente sont à Sétif, Annaba et Alger. Les clients de Tarf vont au point de vente d'Annaba, les autres à celui de leur ville.

1. Fragmenter Production, Vente, Client et Vendeur, dans cet ordre.
2. Proposer une allocation.
3. Depuis Annaba, donner le SQL, l'arbre canonique et l'arbre simplifié de :
   **R1** : la quantité disponible du produit de numéro de série '77y6878'.
   **R2** : les clients qui ont acheté un lot du vendeur 'Salim', qui a un bureau à Alger.
   **R3** : la somme des quantités par composant et modèle. Donner aussi ses stratégies d'exécution.
:::

**1. Fragmentation**

**Production** : horizontale, car chaque site produit un composant.

| Fragment | Expression |
|---|---|
| Prod_Tarf | $\sigma_{Composant = 'Unité\ centrale'}(\text{Production})$ |
| Prod_Sétif | $\sigma_{Composant = 'Clavier'}(\text{Production})$ |
| Prod_Annaba | $\sigma_{Composant = 'Écran'}(\text{Production})$ |
| Prod_Alger | $\sigma_{Composant = 'Câble'}(\text{Production})$ |

**Vente** : horizontale **dérivée** de Production (elle n'a pas l'attribut Composant).

| Fragment | Expression |
|---|---|
| Vente_UC | $\text{Vente} \ltimes \text{Prod\_Tarf}$ |
| Vente_Clavier | $\text{Vente} \ltimes \text{Prod\_Sétif}$ |
| Vente_Écran | $\text{Vente} \ltimes \text{Prod\_Annaba}$ |
| Vente_Câble | $\text{Vente} \ltimes \text{Prod\_Alger}$ |

**Client et Vendeur** : horizontales, selon la ville du point de vente.

| Fragment | Expression |
|---|---|
| Client_Sétif, Client_Alger | $\sigma_{VilleClient = 'Sétif'}(\text{Client})$, $\sigma_{VilleClient = 'Alger'}(\text{Client})$ |
| Client_Annaba | $\sigma_{VilleClient = 'Annaba' \,\lor\, VilleClient = 'Tarf'}(\text{Client})$ |
| Vendeur_V | $\sigma_{VilleVendeur = 'V'}(\text{Vendeur})$ pour V = Sétif, Annaba, Alger |

**2. Allocation**

| Site | Fragments |
|---|---|
| Alger | Prod_Alger, Vente_Câble, Vendeur_Alger, Client_Alger |
| Sétif | Prod_Sétif, Vente_Clavier, Vendeur_Sétif, Client_Sétif |
| Annaba | Prod_Annaba, Vente_Écran, Vente_UC, Vendeur_Annaba, Client_Annaba |
| Tarf | Prod_Tarf |

Tarf n'a pas de point de vente : ses ventes sont gérées à Annaba.

**3. R1**

```sql
SELECT Quantite FROM Production WHERE NumSerie = '77y6878';
```

<div class="cote">

```dot
digraph { label="Arbre canonique"; labelloc=t; node [shape=plaintext]; edge [dir=none]; ranksep=.25;
P [label="π Quantité"]; S [label="σ NumSérie = '77y6878'"]; U [label="∪"]; P -> S -> U;
U -> {A [label="Prod_\nTarf"] B [label="Prod_\nSétif"] C [label="Prod_\nAnnaba"] D [label="Prod_\nAlger"]} }
```

```dot
digraph { label="Arbre simplifié (σ = σ NumSérie = '77y6878')"; labelloc=t; node [shape=plaintext]; edge [dir=none]; ranksep=.25;
P [label="π Quantité"]; U [label="∪"]; P -> U;
U -> {a [label="σ"] b [label="σ"] c [label="σ"] d [label="σ"]}
a -> A; b -> B; c -> C; d -> D;
A [label="Prod_\nTarf"]; B [label="Prod_\nSétif"]; C [label="Prod_\nAnnaba"]; D [label="Prod_\nAlger"]; }
```

</div>

On ne peut éliminer aucun fragment : le numéro de série ne dit pas quel est le composant.

**R2**

```sql
SELECT V.NomClient
FROM Vente V, Vendeur W
WHERE V.NomVendeur = W.NomVendeur
  AND W.NomVendeur = 'Salim' AND W.VilleVendeur = 'Alger';
```

Arbre canonique :

```dot
digraph { node [shape=plaintext]; edge [dir=none]; ranksep=.25;
P [label="π NomClient"]; S [label="σ NomVendeur = 'Salim' ∧ VilleVendeur = 'Alger'"]; J [label="⋈ NomVendeur"]; U [label="∪"]; W [label="∪"];
P -> S -> J; J -> U; J -> W;
U -> {A [label="Vente_UC"] B [label="Vente_Clavier"] C [label="Vente_Écran"] D [label="Vente_Câble"]}
W -> {E [label="Vendeur_Sétif"] F [label="Vendeur_Annaba"] G [label="Vendeur_Alger"]} }
```

Arbre simplifié : `VilleVendeur = 'Alger'` élimine Vendeur_Sétif et Vendeur_Annaba. La sélection sur le vendeur descend aussi du côté des ventes.

```dot
digraph { node [shape=plaintext]; edge [dir=none]; ranksep=.25;
P [label="π NomClient"]; J [label="⋈ NomVendeur"]; U [label="∪"]; T [label="σ NomVendeur = 'Salim'"]; G [label="Vendeur_Alger"];
P -> J; J -> U; J -> T; T -> G;
U -> {a [label="σ Salim"] b [label="σ Salim"] c [label="σ Salim"] d [label="σ Salim"]}
a -> A; b -> B; c -> C; d -> D;
A [label="Vente_UC"]; B [label="Vente_Clavier"]; C [label="Vente_Écran"]; D [label="Vente_Câble"]; }
```

::: note Erreur dans le corrigé du TD
Son arbre simplifié ne garde qu'un fragment, « Vente Alger ». Mais Vente est fragmentée par **composant**, pas par ville : Salim peut avoir vendu un clavier ou un écran. Il faut garder les quatre fragments.
Pour n'en garder qu'un, il aurait fallu dériver Vente de Vendeur : $\text{Vente} \ltimes \text{Vendeur\_Alger}$.
:::

**R3**

```sql
SELECT Composant, Modele, SUM(Quantite)
FROM Production
GROUP BY Composant, Modele;
```

<div class="cote">

```dot
digraph { label="Arbre canonique"; labelloc=t; node [shape=plaintext]; edge [dir=none]; ranksep=.25;
P [label="γ Composant, Modèle ; SUM(Quantité)"]; U [label="∪"]; P -> U;
U -> {A [label="Prod_\nTarf"] B [label="Prod_\nSétif"] C [label="Prod_\nAnnaba"] D [label="Prod_\nAlger"]} }
```

```dot
digraph { label="Arbre simplifié (γ = le même regroupement)"; labelloc=t; node [shape=plaintext]; edge [dir=none]; ranksep=.25;
U [label="∪"]; U -> {a [label="γ"] b [label="γ"] c [label="γ"] d [label="γ"]}
a -> A; b -> B; c -> C; d -> D;
A [label="Prod_\nTarf"]; B [label="Prod_\nSétif"]; C [label="Prod_\nAnnaba"]; D [label="Prod_\nAlger"]; }
```

</div>

Chaque composant est sur un seul site, donc un groupe n'est jamais coupé en deux : on peut additionner sur place.

**Stratégies d'exécution de R3**, lancée à Annaba :

1. Envoyer Prod_Tarf, Prod_Sétif et Prod_Alger à Annaba, puis tout calculer à Annaba.
2. Envoyer seulement les colonnes utiles, $\pi_{Composant,\ Modèle,\ Quantité}$, de ces trois fragments, puis calculer à Annaba.
3. Calculer les sommes sur chaque site, envoyer les résultats à Annaba et faire l'union. C'est la **meilleure** : on ne transfère que les totaux.

## Exercice 4 : fragmentation et coût

::: enonce Énoncé
**Utilisateur** (<u>IDU</u>, Nom, Prénom, email, mot_de_passe, Date_Enregistrement, Date_Dernier_Accès, Ville, Pays, Code_Postal, Téléphone, Age)

```sql
-- R1
SELECT Nom, Prenom, email FROM Utilisateur WHERE Date_Dernier_Acces < '01-03-2011';
-- R2
SELECT Ville, Pays, Age FROM Utilisateur WHERE Date_Enregistrement < '01-01-2011';
-- R3
SELECT Nom, Prenom, Ville FROM Utilisateur WHERE Age > 18;
```

On fragmente verticalement en User1, User2 et User3, pour que R1 ne charge que User1 et R2 que User2. User1 est à **Alger**, User2 à **Oran**, User3 à **Constantine**.

Attribut : 50 octets. Table : 1 000 000 tuples. Page : 6 000 octets. Chargement d'une page : 1 ms. Réseau : 10 000 octets/s, avec un délai de 1 s avant l'envoi.
Dernier accès avant le 01-03-2011 : 5 000 utilisateurs. Enregistrés avant le 01-01-2011 : 50 000. Plus de 18 ans : 600 000.
:::

**1. Expressions des fragments**

$$\begin{aligned}
\text{User1} &= \pi_{IDU,\ Nom,\ Prénom,\ email,\ Date\_Dernier\_Accès}(\text{Utilisateur}) \\
\text{User2} &= \pi_{IDU,\ Ville,\ Pays,\ Age,\ Date\_Enregistrement}(\text{Utilisateur}) \\
\text{User3} &= \pi_{IDU,\ mot\_de\_passe,\ Code\_Postal,\ Téléphone}(\text{Utilisateur})
\end{aligned}$$

Reconstruction : $\text{Utilisateur} = \text{User1} \bowtie \text{User2} \bowtie \text{User3}$, sur IDU.

::: note Erreur dans le corrigé du TD
Il prend User3 = (IDU, nom, prénom, ville, age). Mot de passe, code postal et téléphone ne sont alors dans **aucun** fragment : la fragmentation n'est pas complète. User3 doit contenir le reste.
:::

**2. R1 et R2 après fragmentation**

```sql
SELECT Nom, Prenom, email FROM User1 WHERE Date_Dernier_Acces < '01-03-2011';
SELECT Ville, Pays, Age FROM User2 WHERE Date_Enregistrement < '01-01-2011';
```

**3. R3 après fragmentation**

```sql
SELECT U1.Nom, U1.Prenom, U2.Ville
FROM User1 U1, User2 U2
WHERE U1.IDU = U2.IDU AND U2.Age > 18;
```

La fragmentation aide R1 et R2, mais **pénalise R3**, qui a maintenant besoin d'une jointure.

**4. Coût avant fragmentation**

Taille d'un tuple : $12 \times 50 = 600$ octets, donc $6000 / 600 = 10$ tuples par page.
Nombre de pages : $1\,000\,000 / 10 = 100\,000$.
Sans index, chaque requête parcourt toute la table : **100 000 pages**, soit $100\,000 \times 10^{-3} =$ **100 s** pour R1, R2 et R3.

**5. Stratégies pour R1 et R2, lancées à Oran**

Charger User1 ou User2 (5 attributs, 250 octets par tuple) :

$$\frac{10^6 \times 250}{6000} \simeq 41\,667 \text{ pages, soit } 41{,}67 \text{ s}$$

| | Stratégie | Calcul | Coût |
|---|---|---|---|
| **R1** | **S1** : exécuter à Alger, envoyer le résultat (3 attributs, 150 octets) à Oran | $41{,}67 + \frac{5\,000 \times 150}{10\,000} + 1$ | **117,67 s** |
| | **S2** : envoyer User1 à Oran, exécuter à Oran | $\frac{10^6 \times 250}{10\,000} + 1 + 41{,}67$ | **25 042,67 s** |
| **R2** | User2 est déjà à Oran : exécution locale | $41{,}67$ | **41,67 s** |

::: note Différences avec le corrigé du TD
Il envoie 5 attributs dans S1, alors que R1 n'en demande que 3. Avec 5 attributs, on aurait $126 + 41{,}67 = 167{,}67$ s (il écrit 166,66 s).
:::

**a. Conclusion** : le réseau coûte bien plus cher que le disque. On exécute la requête **là où sont les données** et on n'envoie que le résultat.

**b. Stratégies pour R3, lancée à Constantine**
R3 a besoin de User1 (Alger) et User2 (Oran). User3 ne sert pas.

| | Stratégie | Données transférées |
|---|---|---|
| **1** | Envoyer User1 et User2 à Constantine, joindre à Constantine | $250 + 250 = 500$ Mo |
| **2** | Envoyer User1 à Oran, joindre, envoyer le résultat | $250 + 90 = 340$ Mo |
| **3** | Envoyer User2 à Alger, joindre, envoyer le résultat | $250 + 90 = 340$ Mo |
| **4** | Filtrer à Oran (Age > 18), envoyer IDU et Ville à Alger, joindre, envoyer le résultat | $60 + 90 =$ **150 Mo** |
| **5** | Envoyer à Constantine IDU, Nom, Prénom d'Alger et IDU, Ville filtrés d'Oran, joindre | $150 + 60 = 210$ Mo |

Le résultat fait $600\,000 \times 3 \times 50 = 90$ Mo. La stratégie 4 est la meilleure : on réduit **avant** de transférer.

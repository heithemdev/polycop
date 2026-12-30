# Examen BDD, architecture et administration : corrigé

Examen de janvier 2025 (1 h 30), rédigé d'après le corrigé type officiel.

## Exercice 1 : QCM (5 points)

Cocher la ou les bonnes réponses.

| | Question | Réponse |
|---|---|---|
| 1 | De quoi est constitué un serveur de bases de données Oracle ? | **A.** Instance + base de données |
| 2 | Quelle zone mémoire **ne fait pas** partie de la SGA ? | **B.** Zone de tri (elle est dans la PGA) |
| 3 | Quelle est la plus petite unité de stockage ? | **A.** Bloc de données |
| 4 | Qu'est-ce qui regroupe des données de manière logique ? | **A.** Tablespace |
| 5 | Lesquels font partie de l'architecture d'Oracle ? (tablespaces, processus d'arrière-plan, datafiles) | **D.** Toutes les réponses sont correctes |
| 6 | Quels types de privilèges existent dans Oracle ? | **C.** Objet, système |
| 7 | Lorsqu'un index est créé, quelle opération est accélérée ? | **C.** Les recherches sur une colonne et **D.** l'exécution de jointures complexes |
| 8 | Une séquence peut-elle générer des valeurs décroissantes ? | **B.** Oui, avec une valeur négative pour l'incrément |
| 9 | Quel est le rôle principal du dictionnaire de données ? | **B.** Informer sur la structure et les métadonnées des objets de la base |
| 10 | Quelles données sont affichées par une vue consultée ? | **B.** Les données actuelles des tables sous-jacentes, selon la requête de la vue |

::: long Pourquoi les autres réponses sont fausses
- **2** : cache de tampons, tampon de journalisation et zone Java (Java Pool) sont bien dans la SGA.
- **3** : bloc < extent < segment < tablespace. Le fichier de données est une unité physique.
- **7** : un index **ralentit** les `INSERT` et souvent les `DELETE`, car il faut aussi le mettre à jour.
- **8** : `CREATE SEQUENCE s START WITH 100 INCREMENT BY -1 MAXVALUE 100;`
- **10** : une vue simple ne stocke rien. Seule une vue **matérialisée** garde une copie.
:::

## Exercice 2 : privilèges, rôles et vues

::: enonce Schéma
**VOLS** (NumVol, VilleDépart, VilleDestination, DateVol, HeureDépart, Statut)
**PASSAGERS** (idPassager, Nom, Prénom, Tel, Email)
**RESERVATIONS** (idRéservation, idPassager, NumVol, DateRéservation)

- **U1** : responsable des vols.
- **U2** : responsable des réservations.
- **U3** : superviseur des passagers.
- **U4** : employé chargé de modifications.
- **U5** : intervenant sur les réservations.
:::

::: note Page manquante
La page 3/4 de l'énoncé n'est pas dans le scan. Les questions ci-dessous, et le rôle de U5, sont **reconstitués à partir du corrigé officiel** : le sens est bon, la formulation exacte peut différer.
:::

**1. U1 donne à U2 la consultation de VOLS et la mise à jour du statut, avec le droit de les transmettre.**

```sql
-- U1
GRANT SELECT, UPDATE (Statut) ON VOLS TO U2 WITH GRANT OPTION;
```

**2. U2 donne à U4 la mise à jour du statut des vols.**

```sql
-- U2
GRANT UPDATE (Statut) ON VOLS TO U4;
```

**3. U3 donne à U5 la consultation des passagers.**

```sql
-- U3
GRANT SELECT ON PASSAGERS TO U5;
```

**4. U5 peut-il transmettre à U4 le droit de consulter PASSAGERS ?**

Non. U5 n'a pas reçu ce privilège avec l'option `WITH GRANT OPTION`.

**5. U2 donne à U5 la mise à jour de la date de réservation, transmissible, puis U5 la donne à U4.**

```sql
-- U2
GRANT UPDATE (DateRéservation) ON RESERVATIONS TO U5 WITH GRANT OPTION;
-- U5
GRANT UPDATE (DateRéservation) ON RESERVATIONS TO U4;
```

**6. Que se passe-t-il si U2 révoque ce privilège à U5 ?**

U5 ne peut plus modifier `DateRéservation`, **et U4 non plus**, car U4 l'avait reçu de U5. La révocation d'un privilège objet se fait **en cascade**.

```dot
digraph { rankdir=LR; node [shape=box]; U2 -> U5 [label=" GRANT OPTION"]; U5 -> U4 [label=" GRANT", style=dashed]; }
```

**7. U1 donne à U3 la consultation de NumVol, VilleDépart et VilleDestination. Peut-on révoquer seulement VilleDépart ?**

```sql
-- U1
GRANT SELECT (NumVol, VilleDépart, VilleDestination) ON VOLS TO U3;
```

Réponse du corrigé : oui, avec

```sql
REVOKE SELECT (VilleDépart) ON VOLS FROM U3;
```

::: note En vrai dans Oracle
La syntaxe du corrigé est celle du SQL standard. Oracle, lui, n'accepte une liste de colonnes que pour `INSERT`, `UPDATE` et `REFERENCES`, **pas pour `SELECT`**, et `REVOKE` porte toujours sur **toute la table**. En TP, on passe par une vue :

```sql
CREATE VIEW VolsPublic AS SELECT NumVol, VilleDépart, VilleDestination FROM VOLS;
GRANT SELECT ON VolsPublic TO U3;
```
:::

**8. Rôles.** Créer le rôle `AdminVol` (consulter et modifier VOLS) pour U2, et le rôle `ReservEmp` (consulter et modifier `NumVol` et `DateRéservation` de RESERVATIONS) pour U4.

```sql
-- U1
CREATE ROLE AdminVol;
GRANT SELECT, UPDATE ON VOLS TO AdminVol;
GRANT AdminVol TO U2;

CREATE ROLE ReservEmp;
GRANT SELECT (NumVol, DateRéservation), UPDATE (NumVol, DateRéservation)
  ON RESERVATIONS TO ReservEmp;
GRANT ReservEmp TO U4;
```

- **Peut-on révoquer à U2 la mise à jour de VOLS reçue par le rôle AdminVol ?** Non, pas directement : le privilège vient du rôle, pas d'un `GRANT` à U2. Il faut retirer le rôle à U2, ou retirer le privilège au rôle.
- **U4 quitte l'équipe : que faire ?** Révoquer tout ce qu'il a :

```sql
-- U1
REVOKE ReservEmp FROM U4;
-- U2
REVOKE UPDATE (Statut) ON VOLS FROM U4;
-- ou l'administrateur
REVOKE ALL PRIVILEGES FROM U4;
```

::: note Trois détails
- U4 a aussi reçu `UPDATE (DateRéservation)` de U5 : U5 doit aussi le révoquer.
- Dans Oracle, `REVOKE ALL PRIVILEGES FROM U4` ne retire que les privilèges **système**. Pour une table : `REVOKE ALL ON VOLS FROM U4`.
- `REVOKE UPDATE (Statut)` s'écrit `REVOKE UPDATE ON VOLS FROM U4` dans Oracle.
:::

**9. U2 crée une vue des vols retardés et la donne à U4 en consultation.**

```sql
-- U2
CREATE VIEW VolsRetardés AS
SELECT * FROM VOLS WHERE Statut = 'Retardé';

GRANT SELECT ON VolsRetardés TO U4;
```

**Si U2 perd l'accès à VOLS**, la vue devient **invalide** et les privilèges accordés à U4 sur cette vue sont révoqués.

### Tableau récapitulatif

Les questions avec « si » sont des hypothèses : elles ne comptent pas ici.

| | Privilèges acquis (via qui) | Rôle | Privilèges attribués |
|---|---|---|---|
| **U1** | `CREATE ROLE`, `GRANT ANY ROLE`, `GRANT ANY PRIVILEGE` (via l'admin) | | `SELECT, UPDATE(Statut)` sur VOLS → U2<br>`SELECT` de 3 colonnes de VOLS → U3<br>`SELECT, UPDATE` sur VOLS → U2 via AdminVol<br>`SELECT, UPDATE` de 2 colonnes de RESERVATIONS → U4 via ReservEmp |
| **U2** | `GRANT ANY PRIVILEGE`, `CREATE VIEW` (via l'admin)<br>`SELECT, UPDATE(Statut)` sur VOLS (via U1)<br>`SELECT, UPDATE` sur VOLS (via AdminVol) | AdminVol (via U1) | `UPDATE(Statut)` sur VOLS → U4<br>`UPDATE(DateRéservation)` → U5<br>`SELECT` sur VolsRetardés → U4 |
| **U3** | `GRANT ANY PRIVILEGE` (via l'admin)<br>`SELECT` de 3 colonnes de VOLS (via U1) | | `SELECT` sur PASSAGERS → U5 |
| **U4** | `UPDATE(Statut)` sur VOLS (via U2)<br>`UPDATE(DateRéservation)` (via U5)<br>`SELECT, UPDATE` de 2 colonnes de RESERVATIONS (via ReservEmp) | ReservEmp (via U1) | |
| **U5** | `GRANT ANY PRIVILEGE` (via l'admin)<br>`SELECT` sur PASSAGERS (via U3)<br>`UPDATE(DateRéservation)` (via U2) | | `UPDATE(DateRéservation)` sur RESERVATIONS → U4 |

::: note Oubli
U4 a aussi `SELECT` sur la vue VolsRetardés (via U2, question 9). Le corrigé le note chez U2 mais pas dans la ligne de U4.
:::

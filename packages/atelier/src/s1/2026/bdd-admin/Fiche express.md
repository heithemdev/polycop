# BDD administration : fiche express

## 1. Architecture Oracle

**Serveur Oracle = instance (mémoire + processus) + base de données (fichiers)**

| SGA, mémoire partagée | Rôle |
|---|---|
| Database Buffer Cache | Blocs de données lus ou modifiés |
| Redo Log Buffer | Journal des modifications |
| Shared Pool | Requêtes compilées et dictionnaire |
| Java, Large, Stream Pool | Optionnels |

**PGA** : mémoire **privée** de chaque processus serveur (tri, curseurs, variables).

| Processus | Rôle |
|---|---|
| DBWn | Buffer Cache → fichiers de données |
| LGWR | Redo Log Buffer → fichiers redo |
| CKPT | Points de contrôle |
| SMON | Récupération de l'instance |
| PMON | Nettoie les processus en échec |
| ARCn | Archive les fichiers redo |
| RECO | Transactions distribuées |

**Fichiers** : données, contrôle, redo, archives.
**Stockage** : bloc < extent < segment < tablespace.
**ANSI/SPARC** : niveau externe (vues), conceptuel (tables), interne (stockage).

## 2. Contraintes statiques

```sql
CREATE TABLE APPARTEMENTS (
  IdAppart VARCHAR2(15),
  Proprietaire NUMBER,
  Type VARCHAR2(2) CHECK (Type IN ('F1','F2','F3','F4','F5')),
  Adresse VARCHAR2(45) NOT NULL,
  CONSTRAINT pk_app PRIMARY KEY (IdAppart),
  CONSTRAINT fk_app FOREIGN KEY (Proprietaire)
    REFERENCES PERSONNES(IdPersonne) ON DELETE SET NULL);
```

`ON DELETE CASCADE` : supprime les lignes liées.   `SET NULL` : vide la clé étrangère.

::: piege Piège
Le cours donne aussi `ON UPDATE CASCADE` et `SET DEFAULT` : c'est du SQL standard. **Oracle n'accepte que `ON DELETE CASCADE` et `ON DELETE SET NULL`.**
:::

## 3. Triggers

Événement, Condition, Action (ECA).

```sql
CREATE OR REPLACE TRIGGER audit_salaire
AFTER UPDATE OF salaire ON Employe
FOR EACH ROW
WHEN (NEW.salaire <> OLD.salaire)
BEGIN
  INSERT INTO AuditSalaire (empId, ancienSal, nouvSal)
  VALUES (:OLD.empId, :OLD.salaire, :NEW.salaire);
END;
```

| | `:OLD` | `:NEW` |
|---|---|---|
| INSERT | vide | ✓ |
| UPDATE | ✓ | ✓ |
| DELETE | ✓ | vide |

**Ordre** : BEFORE table, BEFORE ligne, **opération**, AFTER ligne, AFTER table.

**BEFORE** : vérifier ou modifier la donnée. **AFTER** : répercuter ailleurs. **INSTEAD OF** : sur une vue.

::: exemple Cours : un appartement doit être libre pour être loué
```sql
CREATE OR REPLACE TRIGGER verif_etat
BEFORE INSERT ON LOCATIONS
FOR EACH ROW
DECLARE e APPARTEMENTS.Etat%TYPE;
BEGIN
  SELECT Etat INTO e FROM APPARTEMENTS
  WHERE IdAppart = :NEW.IdAppart;
  IF e <> 'Libre' THEN
    RAISE_APPLICATION_ERROR(-20001, 'Appartement déjà loué');
  END IF;
END;
```
:::

::: piege Pièges
- `IF (SELECT …)` ne compile pas en PL/SQL : on fait `SELECT … INTO`.
- Sans `FOR EACH ROW`, Oracle crée un trigger **de table**, pas de ligne : `:OLD` et `:NEW` sont alors interdits.
- Code d'erreur entre −20000 et −20999.
- Dans `WHEN`, on écrit `NEW` et `OLD` **sans** les deux-points.
:::

## 4. PL/SQL et curseurs

`DECLARE … BEGIN … EXCEPTION … END;`   `:=` affecte, `%TYPE` copie le type d'une colonne, `%ROWTYPE` celui d'une ligne.

::: exemple TP 4 : les employés du département 30
```sql
DECLARE
  CURSOR c IS SELECT last_name, salary
              FROM EMPLOYEES WHERE department_id = 30;
  v c%ROWTYPE;
BEGIN
  OPEN c;
  LOOP
    FETCH c INTO v;
    EXIT WHEN c%NOTFOUND;   -- juste après le FETCH
    DBMS_OUTPUT.PUT_LINE(v.last_name || ' : ' || v.salary);
  END LOOP;
  CLOSE c;
END;
```
:::

Plus court : `FOR v IN c LOOP … END LOOP;` ouvre, lit et ferme tout seul.
États : `%FOUND`, `%NOTFOUND`, `%ISOPEN`, `%ROWCOUNT`. Curseur implicite : `SQL%ROWCOUNT`.

**Transactions** : après `COMMIT`, un `ROLLBACK` n'annule plus rien. `ROLLBACK TO S1` garde ce qui est avant le `SAVEPOINT S1`.

## 5. Dictionnaire, index, séquences

| Vues | Contenu |
|---|---|
| `USER_…` | Mes objets |
| `ALL_…` | Les objets auxquels j'ai accès |
| `DBA_…` | Tous les objets (administrateur) |
| `V$…` | L'état en temps réel |

| Index | Quand |
|---|---|
| B-tree (défaut) | Beaucoup de valeurs différentes |
| Bitmap | Peu de valeurs (genre, statut) |
| Unique | Créé tout seul avec PRIMARY KEY et UNIQUE |
| Fonctionnel | `WHERE LOWER(nom) = …` |

Un index accélère les lectures et **ralentit les écritures**.

```sql
CREATE SEQUENCE seqEmp START WITH 100 INCREMENT BY 1 NOCYCLE;
INSERT INTO Employees (employee_id) VALUES (seqEmp.NEXTVAL);
```
`CURRVAL` ne marche qu'après un premier `NEXTVAL` dans la session.

## 6. Vues

```sql
CREATE OR REPLACE VIEW HautsSalaires AS
SELECT employee_id, last_name, salary FROM EMPLOYEES
WHERE salary > 4000 WITH CHECK OPTION;
```
`WITH CHECK OPTION` refuse une modification qui ferait sortir la ligne de la vue. `WITH READ ONLY` interdit toute modification.

| Vue dynamique | Vue matérialisée |
|---|---|
| Ne stocke rien, recalculée | Copie physique |
| Toujours à jour | À rafraîchir : FAST, COMPLETE, FORCE |

## 7. Utilisateurs, privilèges, rôles

```sql
CREATE USER ali IDENTIFIED BY mdp QUOTA 10M ON USERS;
GRANT CREATE SESSION TO ali;             -- sinon pas de connexion
GRANT SELECT, UPDATE (Statut) ON VOLS TO ali WITH GRANT OPTION;
CREATE ROLE AdminVol;
GRANT SELECT, UPDATE ON VOLS TO AdminVol;
GRANT AdminVol TO ali;
REVOKE AdminVol FROM ali;
```

| | Privilège système | Privilège objet |
|---|---|---|
| Exemple | `CREATE TABLE` | `SELECT ON VOLS` |
| Transmissible avec | `WITH ADMIN OPTION` | `WITH GRANT OPTION` |
| Révocation en cascade | **Non** | **Oui** |

::: exemple Examen 2025
U2 donne `UPDATE` à U5 `WITH GRANT OPTION`, U5 le donne à U4. U2 révoque U5 : **U4 le perd aussi**.
Un privilège reçu par un **rôle** ne se révoque pas directement à l'utilisateur : on retire le rôle.
:::

**Profil** : limites d'un utilisateur (`SESSIONS_PER_USER`, `FAILED_LOGIN_ATTEMPTS`, `PASSWORD_LIFE_TIME`).

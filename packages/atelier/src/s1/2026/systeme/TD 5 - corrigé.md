# TD 5 : Système de gestion de fichiers

Énoncé de décembre 2026 et solution. Là où la solution vue en TD ou l'énoncé prête à discussion, c'est signalé en rouge.

## Exercice 1

::: enonce
Un système de fichiers utilise des blocs de 256 o et une allocation contiguë. L'entrée de répertoire indique le nom, l'emplacement du premier bloc, la taille et la position du dernier bloc. Combien de blocs doivent être lus pour accéder au bloc à lire si :

a) dernier bloc lu 100, bloc à lire 600 ;   b) dernier lu 500, à lire 200 ;   c) dernier lu 20, à lire 21.

Même question avec une allocation chaînée, puis avec une allocation indexée où l'entrée de répertoire contient l'emplacement du premier bloc d'index. Chaque bloc d'index contient 127 pointeurs vers des blocs du fichier et un pointeur vers le bloc d'index suivant.
:::

Blocs numérotés à partir de 1. On compte **toutes les lectures, y compris le bloc demandé**.

| Allocation | a) 100 puis 600 | b) 500 puis 200 | c) 20 puis 21 |
|---|---|---|---|
| Contiguë | 1 | 1 | 1 |
| Chaînée | 500 | 200 | 1 |
| Indexée | 4 + 1 = 5 | 2 + 1 = 3 | 0 + 1 = 1 |

- **Contiguë** : adresse = premier bloc + numéro − 1. Un calcul suffit, accès direct.
- **Chaînée** : chaque bloc donne l'adresse du suivant. De 100 à 600, on lit 101, 102, …, 600, soit 500 blocs. On ne peut pas reculer : pour 200, on repart du début, soit 200 blocs.
- **Indexée** : l'index 1 couvre les blocs 1 à 127, l'index 2 de 128 à 254, l'index 3 de 255 à 381, l'index 4 de 382 à 508, l'index 5 de 509 à 635.
  - a) l'index 1 est déjà en mémoire (bloc 100) ; il faut lire les index 2, 3, 4, 5, puis le bloc 600.
  - b) l'index 4 est en mémoire ; on repart du début : index 1, index 2, puis le bloc 200. Si le système a gardé l'index 1 en mémoire, 2 lectures suffisent.
  - c) même bloc d'index : seulement le bloc 21.

::: note Différence avec la solution notée en TD
La solution notée en TD donne 599, 199 et 0 pour l'allocation contiguë *et* chaînée, et 4, 1, 0 pour l'indexée. Elle ne compte que les blocs *intermédiaires*, en repartant du premier bloc. Pour la contiguë, ce résultat ne correspond pas à l'accès direct décrit dans l'énoncé (l'emplacement du premier bloc est connu). Demande à ton enseignant quelle convention il attend.
:::

## Exercice 2

::: enonce
Attribution fixe des blocs, enregistrements de 60 octets, blocs de 500 octets : combien d'espace est gaspillé dans chaque bloc ?
:::

$\lfloor 500/60 \rfloor = 8$ enregistrements par bloc, soit $8 \times 60 = 480$ octets utilisés. **20 octets gaspillés**, c'est-à-dire $20/500 = 4\,\%$.

## Exercice 3

::: enonce
Attribution non étendue, blocs de 80 octets, enregistrements de 20, 40, 25, 15, 35, 35 octets. Quel pourcentage d'espace est gaspillé dans les blocs alloués ? Même question avec l'attribution étendue.
:::

**Non étendue** (un enregistrement n'est jamais coupé) :

| Bloc | Contenu | Utilisé | Perdu |
|---|---|---|---|
| 1 | 20 + 40 | 60 | 20 |
| 2 | 25 + 15 + 35 | 75 | 5 |
| 3 | 35 | 35 | 45 |

Perte : $70/240 = 29{,}2\,\%$.

**Étendue** (un enregistrement peut être à cheval sur deux blocs) : $170$ octets, donc $\lceil 170/80 \rceil = 3$ blocs. Les deux premiers sont pleins, le troisième contient 10 octets et en perd 70. Perte : encore $70/240 = 29{,}2\,\%$.

Ici le pourcentage est le même, car il faut 3 blocs dans les deux cas. En étendu, la perte est seulement regroupée dans le dernier bloc.

## Exercice 4

::: enonce
Le système de fichiers d'UNIX utilise des blocs de 1K et des adresses de 16 bits. L'inode contient 8 adresses de blocs de données, 1 adresse de bloc à simple indirection et 1 à double indirection. Taille maximale d'un fichier ?
:::

Un bloc contient $1024 / 2 = 512$ adresses (16 bits = 2 octets).

$$8 + 512 + 512^2 = 262\,664 \text{ blocs de 1 Ko} \approx 256{,}5 \text{ Mo}$$

::: note Limite à connaître
Avec des adresses de 16 bits, on ne peut numéroter que $2^{16} = 65\,536$ blocs, soit 64 Mo. L'inode *permettrait* 256,5 Mo, mais la taille des adresses limite le disque à 64 Mo. L'énoncé écrit « blocs de 1K de 16 bits » ; on l'a lu comme « blocs de 1 Ko, adresses de 16 bits ».
:::

## Exercice 5

::: enonce
Un vérificateur de cohérence a obtenu le résultat suivant. Analyser.

| Bloc | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Utilisés | 1 | 0 | 1 | 0 | 0 | 1 | 0 | 1 | 2 | 0 | 1 | 0 | 0 | 1 | 0 |
| Libres | 0 | 0 | 0 | 1 | 1 | 1 | 0 | 0 | 0 | 2 | 0 | 1 | 1 | 0 | 1 |
:::

Un bloc cohérent est à 1 dans **une seule** des deux lignes.

| Blocs | Utilisés / Libres | Problème | Correction |
|---|---|---|---|
| 1 et 6 | 0 / 0 | bloc disparu | l'ajouter à la liste des blocs libres |
| 5 | 1 / 1 | occupé et marqué libre | le retirer de la liste des libres |
| 8 | 2 / 0 | dans deux fichiers | copier le bloc dans un bloc libre, un exemplaire par fichier |
| 9 | 0 / 2 | deux fois dans la liste des libres | supprimer le doublon (reconstruire la liste) |

Les autres blocs sont cohérents. Le bloc 8 est le cas le plus grave : modifier un fichier abîme l'autre.

## Exercice 6

::: enonce
1. Définir l'inode d'un fichier d'UNIX et son contenu.
2. Le compteur de liens d'UNIX est dit redondant. Qu'indique-t-il ? Pourquoi est-il redondant ? À quoi sert-il vraiment ?
3. Pourquoi un même fichier avec deux noms est-il différent de deux copies d'un même fichier ?
4. Système avec $2^{12}$ utilisateurs et $2^{16}$ fichiers, droits binaires de lecture, écriture, exécution et adjonction dans une matrice. Combien d'octets pour la matrice ?
5. Ce nombre augmente-t-il ou diminue-t-il avec des ACL ou des C-lists ? Pourquoi ?
:::

**1.** L'inode est la structure qui décrit un fichier : type, droits, propriétaire et groupe, taille, dates, nombre de liens, et adresses des blocs (directes, puis indirection simple, double, triple). Il **ne contient pas le nom** : le nom est dans le répertoire.

**2.** Il indique le nombre d'entrées de répertoire (noms) qui pointent vers l'inode. Il est redondant car on peut le recalculer en parcourant tous les répertoires. Il sert à savoir **quand libérer** le fichier : on ne supprime l'inode et ses blocs que lorsque le compteur arrive à 0.

**3.** Deux noms : deux entrées de répertoire, mais **un seul inode**, donc les mêmes données ; une modification se voit par les deux noms. Deux copies : deux inodes et des blocs différents ; elles évoluent séparément.

**4.** 4 droits d'un bit par case :

$$2^{12} \times 2^{16} \times 4 = 2^{30} \text{ bits} = 2^{27} \text{ octets} = 128 \text{ Mo}$$

::: note Énoncé imprimé
La feuille imprime « 212 utilisateurs et 216 fichiers » : les exposants ont été perdus à l'impression. La solution vue en TD utilise bien $2^{12}$ et $2^{16}$.
:::

**5.** Il **diminue** : la matrice est presque vide, car un utilisateur n'a de droits que sur peu de fichiers. L'ACL ne garde, pour chaque fichier, que les utilisateurs qui ont des droits (une colonne sans les cases vides). La C-list ne garde, pour chaque utilisateur, que les fichiers autorisés (une ligne sans les cases vides).

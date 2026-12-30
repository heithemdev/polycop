# TD 5 : Classes et tests

Énoncé et solution. Exercices 1 et 2 : d'après le corrigé de l'enseignante (année 2026). Exercices 3 et 4 : d'après le corrigé du cahier d'exercices du module.

## Exercice 1

::: enonce
Les étudiants peuvent être comparés par rapport à l'attribut moyenne générale et les livres par rapport à leur prix de vente. Tous les objets comparables utilisent la même opération *compareTo(Instance)*. Proposer le diagramme de classes mettant en évidence l'opération de comparaison.
:::

```dot
digraph { rankdir=BT; node [shape=record]; edge [arrowhead=empty, style=dashed, arrowsize=1.1];
C [label="{«interface»\nComparable|compareTo(Instance) : entier}"]; E [label="{Etudiant|moyenneGénérale|compareTo(Instance) : entier}"]; L [label="{Livre|prixVente|compareTo(Instance) : entier}"]; E->C; L->C; }
```

Un étudiant et un livre n'ont rien en commun, sauf l'opération : pas d'héritage de classe, mais une **interface** que les deux classes **réalisent** (trait pointillé, triangle blanc).

## Exercice 2

::: enonce
Un hôtel est composé d'au moins deux chambres. Chaque chambre dispose d'une salle d'eau qui peut être une douche ou une salle de bain. L'hôtel héberge des personnes. Il peut employer du personnel et est dirigé par un des employés. L'hôtel a une adresse, un nombre de pièces, une catégorie. Une chambre est caractérisée par le nombre et le type de lits, le prix et le numéro. On peut calculer le chiffre d'affaires, et le loyer en fonction des occupants. Donner le diagramme de classes.
:::

```dot
digraph { nodesep=0.7; ranksep=0.7; node [shape=record];
H [label="{Hôtel|adresse\lnbrPièces\lcatégorie\l|calculerChiffreAffaires()\l}"]; C [label="{Chambre|numéro\lprix\lnbrLit\ltypeLit\l|calculerLoyer()\l}"]; S [label="{SalleDEau|\ }"]; D [label="{Douche|\ }"]; B [label="{SalleDeBain|\ }"]; P [label="{Personne|\ }"];
H->C [dir=back, arrowtail=diamond, arrowsize=1.1, taillabel="1  ", headlabel="  2..*"]; C->S [dir=back, arrowtail=diamond, arrowsize=1.1, taillabel="1  ", headlabel="  1"];
S->D [dir=back, arrowtail=empty, arrowsize=1.1]; S->B [dir=back, arrowtail=empty, arrowsize=1.1];
H->P [dir=none, label=" héberge", headlabel="*  ", taillabel="1  "]; H->P [dir=none, label=" emploie", headlabel=" 1..*", taillabel="1"]; H->P [dir=none, label=" dirige", headlabel="   1", taillabel="  1"]; C->P [dir=none, label=" louer", headlabel="*  client  ", taillabel=" *"]; }
```

Contraintes entre associations : **{subset}** entre *dirige* et *emploie* (le directeur est un des employés) ; le corrigé ajoute **{OR}** entre *emploie* et *héberge*.

## Exercice 3

::: enonce
Donner 3 jeux d'essai satisfaisant les critères de couverture des instructions, des arcs et des chemins pour :

`if (x > 10) then a = a + 1; endif`
`if (x % 2 = 0) then b = b + 1; endif`
:::

<div class="cote"><div>

```dot
digraph { ranksep=0.3; node [shape=box, style=rounded, height=0.3]; 1 [label="x > 10 ?"]; 2 [label="a = a+1"]; 3 [label="x % 2 = 0 ?"]; 4 [label="b = b+1"]; 5 [label="fin"]; 1->2 [label=" vrai"]; 2->3; 1->3 [label=" faux"]; 3->4 [label=" vrai"]; 4->5; 3->5 [label=" faux"]; }
```

</div><div>

| Critère | Jeu d'essai |
|---|---|
| Toutes les instructions | {x = 12} |
| Tous les arcs | {x = 5, x = 12} |
| Tous les chemins | {x = 5, x = 6, x = 11, x = 12} |

Les 4 chemins :
- 5 : faux, faux
- 6 : faux, vrai
- 11 : vrai, faux
- 12 : vrai, vrai

</div></div>

Couvrir tous les chemins couvre tous les arcs, et couvrir tous les arcs couvre toutes les instructions. L'inverse est faux.

## Exercice 4

::: enonce
```
1. string1, string2 : deux chaînes de caractères
2. lire(string1, string2)
3. si (string1.length = string2.length) alors
4.   i ← 1
5.   tant que i <= string1.length et string1.character[i] = string2.character[i]
6.     i ← i + 1
7.   fin tant que
8. fin si
```
Donner un jeu d'essai couvrant tous les chemins possibles ; on suppose que la plus petite chaîne a une taille ≤ 1. Dessiner le graphe de contrôle en numérotant les nœuds, puis lister tous les chemins.
:::

Les nœuds portent les numéros des lignes du programme (la numérotation du corrigé du module est différente, mais les chemins sont les mêmes).

<div class="cote"><div>

```dot
digraph { ranksep=0.25; node [shape=circle, width=0.35, fixedsize=true]; 2->3; 3->4 [label=" longueurs égales"]; 4->5; 5->6 [label=" vrai"]; 6->7; 7->5; 5->8 [label=" faux"]; 3->8 [label="longueurs différentes "]; }
```

</div><div>

| Chemin | Jeu d'essai |
|---|---|
| 2, 3, 8 | "" et "a" |
| 2, 3, 4, 5, 8 | "a" et "b" |
| 2, 3, 4, 5, 6, 7, 5, 8 | "a" et "a" |

Si les longueurs sont égales, elles valent au plus 1 : la boucle s'exécute donc 0 ou 1 fois. **3 chemins** au total.

</div></div>

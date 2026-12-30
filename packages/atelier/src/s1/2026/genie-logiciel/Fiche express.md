# Génie logiciel : fiche express

## 1. Questions de cours

- **Génie logiciel** : méthodes, techniques et outils pour produire un logiciel **de qualité** en maîtrisant **coûts et délais**. Né à la fin des années 60 avec la *crise du logiciel*.
- **4 facteurs de qualité principaux** : fiabilité, maintenabilité, efficacité, facilité d'emploi. Puis validité, extensibilité, réutilisabilité, compatibilité, portabilité, intégrité.
- **Validation** : a-t-on fait le *bon* logiciel (besoins) ? **Vérification** : l'a-t-on *bien* fait (spécification) ?
- **Couplage** (entre modules) : le plus **faible**. **Cohésion** (dans un module) : la plus **forte**. Du pire au meilleur : aléatoire, logique, temporelle, communication, séquentielle, fonctionnelle.

| Cycle de vie | Pour quel projet |
|---|---|
| Cascade | petit, besoins connus et fixes |
| V | taille moyenne ; à gauche on prépare les tests de droite |
| Prototypage | besoins flous, innovant |
| Incrémental | livraisons rapides : noyau puis incréments |
| Spirale | critique, risqué : analyse des risques à chaque tour |

::: exemple TD 1, exercice 3
Site du Croissant Rouge : **cascade ou V**. Logiciel aéronautique pour la NASA : **spirale**. Vente de voitures en ligne : **incrémental** (ou prototypage).
:::

## 2. Cas d'utilisation

| Relation | Quand | Flèche pointillée vers |
|---|---|---|
| `«include»` | toujours exécuté (« automatiquement », « doit ») | le cas inclus |
| `«extend»` | sous condition (« si », « peut », « au choix ») | le cas de base |
| généralisation | « est une sorte de » | trait plein, triangle vers le général |

- Acteur = **rôle** externe. Cas = verbe à l'infinitif = objectif complet.
- Entre deux acteurs : seulement la généralisation.

::: exemple TD 2, exercice 3 : gestion de stock
```dot
digraph { rankdir=LR; nodesep=0.12; ranksep=0.9; node [shape=ellipse, height=0.35]; edge [style=dashed, arrowhead=vee];
 A [label="Ajouter un article"]; F [label="Éditer la fiche fournisseur"]; C [label="Créer un fournisseur"]; I [label="Éditer l'inventaire"]; P [label="Imprimer l'inventaire"];
 A->F [label="«include»"]; C->F [label="«extend»"]; P->I [label="«extend»"]; }
```
La fiche est éditée **automatiquement** : include. Le fournisseur est créé **s'il** n'existe pas : extend.
:::

::: piege Pièges
- Décrocher, appuyer, reposer, payer enchaînés : **faux**. Ce sont des étapes, pas des cas, et il n'y a pas de temps dans ce diagramme.
- Le pistolet n'est pas un acteur. Un pompiste qui prend de l'essence joue le rôle **Client**.
:::

**Description textuelle** : identification, séquencement, pré-conditions, enchaînement nominal, alternatifs (A1, **revient** au nominal), exceptions (E1, **ne revient pas**), post-conditions.

## 3. Diagramme de classes

| Lien | Signe | Test |
|---|---|---|
| Composition | losange noir côté tout, multiplicité ≤ 1 | la partie meurt avec le tout |
| Agrégation | losange blanc côté tout | la partie peut être partagée |
| Héritage | triangle blanc vers la mère | « est un » |
| Réalisation | pointillé, triangle blanc | la classe fournit l'interface |
| Classe-association | pointillé vers le lien | donnée qui dépend des **deux** classes |

La multiplicité près d'une classe = combien d'objets **de cette classe** pour un objet de l'autre.

::: exemple TD 3
- Répertoire et fichiers : **composition**. Pièce et murs : **agrégation** (un mur sépare deux pièces).
- « Les étudiants s'inscrivent dans les modules à une date » : classe-association **Inscrire**(dateIns, heureIns) entre Etudiant et Module.
- Note à un contrôle : classe-association **Passer**(note) entre Etudiant et Contrôle.
- Étudiants et livres comparables : **interface** Comparable, avec compareTo(Instance).
:::

## 4. Diagramme de séquence

| Trait | Message |
|---|---|
| plein, tête pleine | synchrone : j'attends la réponse |
| plein, tête ouverte | asynchrone : je continue |
| pointillé | retour |

Fragments : **alt** (si / sinon), **opt** (si), **loop**(min,max), **par** (parallèle), **ref** (autre diagramme).
Séquence **système** : acteur principal à gauche, système en boîte noire, acteurs secondaires à droite. Une ligne de l'enchaînement nominal = un message.
Le diagramme de **communication** contient les mêmes messages, numérotés : 1, 1.1, 1.1.1.

## 5. États-transitions

Étiquette : `événement [garde] / action`, tout est facultatif. Dans un état : `entry /`, `do /`, `exit /`.

## 6. Tests (boîte blanche)

::: exemple TD 5 (2025), exercice 3
`if (x > 10) a++;` puis `if (x % 2 = 0) b++;`
Instructions : {12}. Arcs : {5, 12}. Chemins : {5, 6, 11, 12}.
:::

::: note Les règles de correction du module
Ne dessine rien qui ne soit pas dans l'énoncé, n'oublie rien de ce qui y est. S'il manque une information, écris « Hypothèse : … ».
:::

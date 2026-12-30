# Conception de logiciels : fiche express

## 1. Génie logiciel

**1968**, Garmisch (Allemagne), conférence de l'**OTAN**, pour répondre à la **crise du logiciel**.
**Génie logiciel** : méthodes et outils pour fabriquer un logiciel de qualité, dans les délais et le budget.
**Cycle de vie** : analyse des besoins, conception, construction, intégration et tests, maintenance.
**Conception architecturale** : composants, liens, interfaces. **Conception détaillée** : chaque composant en détail.

| Erreur célèbre | Cause |
|---|---|
| **Mariner 1** (1962) | un symbole mal recopié dans le code de guidage |
| **Ariane 5** (1996) | code d'Ariane 4 réutilisé sans nouveaux tests |
| **Therac-25** (1985-87) | logiciel réutilisé, sécurités matérielles retirées : surdoses |
| **Pentium** (1994) | table de division incomplète dans le processeur |

## 2. Fred Brooks, « No Silver Bullet » (1986)

**Silver bullet** : solution présentée comme miracle (POO, IA, UML, langages de haut niveau, IDE, agilité).

| Accidentel | Essentiel |
|---|---|
| vient des outils | vient de la nature du logiciel |
| de meilleurs outils le réduisent | aucun outil ne le supprime |

**Les 4 propriétés essentielles** : complexité, conformité, changement, invisibilité.

::: exemple Examen 2025, question 5
« The anomaly is not that software progress is so slow but that hardware progress is so fast » : le logiciel n'est pas lent, c'est le **matériel** qui progresse exceptionnellement vite.
:::

## 3. Abstraction, cohésion, couplage

**Abstraction** : garder l'essentiel, ignorer les détails.
**2 mécanismes** : par **paramétrisation**, par **spécification** (préconditions, postconditions).
**3 formes** : **procédurale**, de **données**, de **contrôle**.
**Encapsulation** : on accède à l'objet seulement par ses méthodes.

::: piege À retenir
**Forte cohésion** (dans le module) et **faible couplage** (entre les modules).
Test : décrire la fonction en une phrase simple. S'il faut dire « et », elle fait trop de choses.
:::

## 4. Logiciel et environnement

| Loi | Idée |
|---|---|
| **Moore** | le nombre de transistors double tous les 2 ans environ |
| **Wirth** | le logiciel ralentit plus vite que le matériel n'accélère |
| **Eroom** | optimiser le code pour doubler sa performance tous les 2 ans, sans changer de matériel |

« What Andy giveth, Bill taketh away » : les gains d'Intel (Andy Grove) sont consommés par les logiciels de Microsoft (Bill Gates).
**Pollution** : la **fabrication** pèse le plus, puis l'utilisation, puis les déchets. Un logiciel lourd fait remplacer les appareils plus tôt.
**Optimiser** : mesurer d'abord (profiler), mettre en cache, réduire la taille des données, éliminer les calculs inutiles.

## 5. Scalabilité et disponibilité

**Horizontale** : plus de **machines**. **Verticale** : une machine plus **puissante**.

| | 1-9 | 2-9 | 3-9 | 4-9 | 5-9 |
|---|---|---|---|---|---|
| **Taux** | 90 % | 99 % | 99,9 % | 99,99 % | 99,999 % |
| **Arrêt par an** | 36,5 j | 3,65 j | 8 h 46 | 53 min | 5 min 15 |

**Monolithe** : une application en un seul bloc. **Microservices** : petits services indépendants, chacun avec sa base, déployés séparément.
**API** : interface qui fait communiquer deux programmes. **CDN** : copies des fichiers près des utilisateurs.

## 6. UX

**UI** : ce qu'on voit, centré sur le produit. **UX** : ce que l'utilisateur vit, centré sur lui.
**Utilisation** : ce qui est prévu. **Usage** : ce que les gens font vraiment.
**Cycle UX** : collecte, étude d'usage, concepts, prototypes, évaluation, puis on recommence.
**Cascade** : étapes dans un ordre fixe. **Agile** : petites étapes et retours rapides (sprints).

::: exemple Examen 2025, question 10
Allée construite dans un parc = **UI**. Raccourci tracé par les passants = **UX**.
:::

## 7. Patron de conception : Stratégie

**Patron** : solution type à un problème qui revient dans un contexte. Ce n'est pas du code tout fait. Catalogue : le **GoF** (23 patrons).
**Principe** : séparer ce qui **change** de ce qui reste fixe.

```dot
digraph { rankdir=BT; nodesep=0.3; ranksep=0.4;
node [shape=plain, fontsize=12, margin="0.12,0.06"];
Contexte [label=<<table border="0" cellborder="1" cellspacing="0" cellpadding="6"><tr><td>&#160;Contexte&#160;</td></tr><tr><td align="left" balign="left">- strategie&#160;&#160;&#160;</td></tr><tr><td align="left" balign="left">+ executer()&#160;&#160;&#160;</td></tr></table>>];
Strategie [label=<<table border="0" cellborder="1" cellspacing="0" cellpadding="6"><tr><td>«interface»<br/>Strategie</td></tr><tr><td align="left" balign="left">+ algorithme()&#160;&#160;&#160;</td></tr></table>>];
A [label=<<table border="0" cellborder="1" cellspacing="0" cellpadding="6"><tr><td>&#160;StrategieA&#160;</td></tr><tr><td align="left" balign="left">+ algorithme()&#160;&#160;&#160;</td></tr></table>>]; B [label=<<table border="0" cellborder="1" cellspacing="0" cellpadding="6"><tr><td>&#160;StrategieB&#160;</td></tr><tr><td align="left" balign="left">+ algorithme()&#160;&#160;&#160;</td></tr></table>>];
A -> Strategie [arrowhead=empty, style=dashed]; B -> Strategie [arrowhead=empty, style=dashed];
Contexte -> Strategie [arrowtail=odiamond, dir=both, arrowhead=vee, minlen=2];
{rank=same; Contexte; Strategie} }
```

::: exemple Examen 2025, question 12
Contexte = `Canard`. Stratégie = `Cancan`. Concrètes = `CoinCoin`, `Couinement`, `Muet`.
`Canard* c = new CanardPlastique();` puis `c->cancaner();` délègue à la stratégie.
:::

**Composition** (losange plein) : la partie meurt avec le tout (`B b;` dans A). **Agrégation** (losange vide) : la partie peut exister seule (`B* b;` reçu de l'extérieur).

## 8. Patrons architecturaux : MVC et PAC

| | MVC | PAC |
|---|---|---|
| **Parties** | Modèle, Vue, Contrôleur | Présentation, Abstraction, Contrôle |
| **Structure** | un seul trio | une **hiérarchie d'agents**, chacun avec son trio |
| **Avantage** | simple, idéal pour le web | agents autonomes et réutilisables (IoT, domotique) |
| **Limite** | moins souple avec beaucoup de sous-systèmes | plus complexe à écrire et à maintenir |

**PAC** : les agents communiquent seulement par leurs **contrôles**. P et A ne se parlent jamais directement.

::: exemple Examen 2025, question 13
Trois agents : **Application** (menu, liste des livres, Quitter), **Ajout** (saisie), **Liste** (affichage).
:::

## 9. Ingénierie des modèles (IDM)

**Modèle** : vue simplifiée d'un système, dans un but donné. Il **représente** (µ) le système.
**Méta-modèle** : définit le langage du modèle. Un modèle est **conforme** (χ) à son méta-modèle, il n'en est **pas une instance**.

| Niveau | Rôle | UML | Programme |
|---|---|---|---|
| **M3** | méta-méta-modèle | MOF | EBNF |
| **M2** | méta-modèle | UML | grammaire Java |
| **M1** | modèle | mon diagramme | mon programme |
| **M0** | système réel | l'application | l'exécution |

**MDA** (OMG) : CIM (besoins), **PIM** (métier, sans plate-forme), **PSM** (avec plate-forme), puis code.
**Transformation** : **endogène** (même méta-modèle) ou **exogène** (méta-modèles différents, UML vers Java).
**ATL** : déclaratif. **Kermeta** : impératif. **DSL** : langage dédié à un domaine (SQL, HTML).

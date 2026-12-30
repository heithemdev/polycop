# Examen de conception de logiciels : corrigé

Examen 2024/2025. Énoncé remis au propre. Solution rédigée pour Polycop à partir du cours. Le code C++ a été compilé et exécuté.

## 1. Le terme « génie logiciel »

::: enonce Énoncé
En quelle année a été créé le terme Génie Logiciel et à quelle occasion ?
:::

En **1968**, à la conférence de **Garmisch** (Allemagne), parrainée par l'**OTAN**. Le but était de répondre à la **crise du logiciel** : retards, dépassements de budget, logiciels peu fiables.

## 2. Silver bullet

::: enonce Énoncé
Citez deux exemples de silver bullet dans le domaine de l'informatique. Expliquez, pour chacun des cas cités, pourquoi est-ce un silver bullet.
:::

Un *silver bullet* (balle en argent) est une technologie présentée comme une **solution miracle** à tous les problèmes du logiciel.

- **La programmation orientée objet** : elle devait rendre tout code réutilisable et facile à maintenir. Elle organise mieux le code, mais elle ne supprime pas la difficulté de bien concevoir.
- **L'intelligence artificielle** : elle devait écrire les logiciels à la place du développeur. Elle aide à produire du code, mais elle ne remplace pas la compréhension du besoin.

Autres exemples valables : langages de haut niveau, IDE, UML et ingénierie des modèles, méthodes agiles.

## 3. Mécanismes de l'abstraction

::: enonce Énoncé
Citez les deux mécanismes clés de l'abstraction. À ne pas confondre avec les formes d'abstraction.
:::

- **Abstraction par paramétrisation** : on généralise un module avec des paramètres (une fonction `tri(tableau, taille)` marche pour tous les tableaux).
- **Abstraction par spécification** : on décrit **ce que fait** le module (préconditions, postconditions), sans dire comment.

::: piege Piège
Les **formes** d'abstraction sont : procédurale, de données, de contrôle.
:::

## 4. Cohésion et couplage

::: enonce Énoncé
Quelle est la différence entre la cohésion et le couplage d'un logiciel ?
:::

| | Cohésion | Couplage |
|---|---|---|
| **Mesure** | les liens **à l'intérieur** d'un module | les liens **entre** les modules |
| **Question** | les éléments du module servent-ils un seul but ? | combien ce module dépend-il des autres ? |
| **Objectif** | **forte** | **faible** |

## 5. L'anomalie selon Fred Brooks

::: enonce Énoncé
En 1986, Fred Brooks affirme « *the anomaly is not that software progress is so slow but that computer hardware progress is so fast* ». Expliquez brièvement le sens de cette affirmation.
:::

Le logiciel ne progresse pas anormalement lentement : c'est le **matériel** qui progresse anormalement **vite**. Aucune autre technologie n'a connu une telle évolution. Il ne faut donc pas attendre les mêmes gains pour le logiciel, car sa difficulté vient de sa conception, pas de la machine.

## 6. Erreurs accidentelles et essentielles

::: enonce Énoncé
En 1986, Fred Brooks a défini deux types d'erreurs : les erreurs accidentelles et les erreurs essentielles. Quelle est la différence entre ces deux types d'erreurs ?
:::

- **Accidentelles** : elles viennent des **outils** et de la réalisation (syntaxe, langage peu adapté, compilation lente). De meilleurs outils les réduisent.
- **Essentielles** : elles viennent de la **nature du logiciel** : complexité, conformité, changement permanent, invisibilité. Aucun outil ne les supprime.

Les silver bullets corrigent surtout l'accidentel. C'est pour cela qu'il n'y a pas de solution miracle.

## 7. Conception et climat

::: enonce Énoncé
Comment une mauvaise conception de logiciels peut-elle influencer le changement climatique ?
:::

- Un logiciel mal conçu utilise plus de processeur, de mémoire et de réseau. Il consomme donc plus d'**énergie**, sur les postes et dans les centres de données, ce qui émet du CO₂.
- Un logiciel trop lourd rend les appareils lents. On les **remplace** plus tôt, alors que la **fabrication** est l'étape la plus polluante (métaux, eau, énergie).
- Cela crée plus de **déchets électroniques**.

## 8. Disponibilité

::: enonce Énoncé
Quand on parle de scalabilité logicielle, on insiste sur la disponibilité de l'application.
a. Que représentent les termes 1-9, 3-9, 4-9 et 5-9 ? (expliquez brièvement chaque cas)
b. Quelle est la relation avec la sensibilité de la « mise à jour » des applications scalables ?
:::

**a.** C'est le **nombre de 9** dans le taux de disponibilité.

| Terme | Disponibilité | Arrêt maximal par an | Exemple |
|---|---|---|---|
| **1-9** | 90 % | 36,5 jours | outil interne, prototype |
| **3-9** | 99,9 % | 8 h 46 min | site web courant |
| **4-9** | 99,99 % | 53 min | commerce en ligne, banque |
| **5-9** | 99,999 % | 5 min 15 s | télécoms, urgences |

**b.** Une mise à jour peut demander un arrêt. Avec 5-9, on n'a que 5 minutes par an : **une seule mise à jour avec arrêt peut dépasser la limite**. Il faut donc mettre à jour **sans arrêter le service** : serveur par serveur, avec une version de secours et un retour arrière rapide.

## 9. Types de scalabilité

::: enonce Énoncé
Citez les deux types de scalabilité.
:::

- **Horizontale** : on ajoute des **machines** et on répartit la charge.
- **Verticale** : on rend une machine **plus puissante** (processeur, mémoire).

## 10. UI et UX

::: enonce Énoncé
Une photo montre un parc. B est l'allée construite, avec sa bordure. A est un chemin tracé dans l'herbe par les passants. Un homme marche sur le chemin A.
a. Que représentent les chemins A et B en termes d'UI et UX ?
b. Argumentez brièvement votre réponse.
:::

**a.** **A = UX** et **B = UI**.

**b.** B est ce que le concepteur a **prévu** : une interface propre et bien dessinée. A est ce que les gens **font vraiment** : ils prennent le chemin le plus court. Une belle interface ne suffit pas, il faut observer l'usage réel des utilisateurs.

## 11. Patron Stratégie

::: enonce Énoncé
Donner le diagramme de classe du patron de conception Stratégie.
:::

```dot
digraph { rankdir=BT; nodesep=0.35; ranksep=0.55;
node [shape=plain, fontsize=12, margin="0.14,0.08"]; edge [fontsize=11];
Contexte [label=<<table border="0" cellborder="1" cellspacing="0" cellpadding="6"><tr><td>&#160;Contexte&#160;</td></tr><tr><td align="left" balign="left">- strategie : Strategie&#160;&#160;&#160;</td></tr><tr><td align="left" balign="left">+ setStrategie(s)&#160;&#160;&#160;<br/>+ executer()&#160;&#160;&#160;</td></tr></table>>];
Strategie [label=<<table border="0" cellborder="1" cellspacing="0" cellpadding="6"><tr><td>«interface»<br/>Strategie</td></tr><tr><td>&#160; &#160;</td></tr><tr><td align="left" balign="left">+ algorithme()&#160;&#160;&#160;</td></tr></table>>];
A [label=<<table border="0" cellborder="1" cellspacing="0" cellpadding="6"><tr><td>&#160;StrategieA&#160;</td></tr><tr><td>&#160; &#160;</td></tr><tr><td align="left" balign="left">+ algorithme()&#160;&#160;&#160;</td></tr></table>>];
B [label=<<table border="0" cellborder="1" cellspacing="0" cellpadding="6"><tr><td>&#160;StrategieB&#160;</td></tr><tr><td>&#160; &#160;</td></tr><tr><td align="left" balign="left">+ algorithme()&#160;&#160;&#160;</td></tr></table>>];
A -> Strategie [arrowhead=empty, style=dashed];
B -> Strategie [arrowhead=empty, style=dashed];
Contexte -> Strategie [arrowtail=odiamond, dir=both, arrowhead=vee, minlen=2];
{rank=same; Contexte; Strategie} }
```

Le contexte délègue le travail à un objet Stratégie. On peut changer d'algorithme **à l'exécution**, sans modifier le contexte.

## 12. Les canards

::: enonce Énoncé
On suppose trois types de canards : un vrai canard, un canard en plastique et un canard en bois. Les canards ont la caractéristique de cancaner et d'afficher ce qu'ils sont (de s'identifier).
a. Donnez le diagramme de classe approprié.
b. Expliquez comment vous implémentez le patron de conception stratégie en C++. (Identifiez les classes et méthodes du patron de conception)
c. Donnez l'exemple en C++ de l'instanciation du canard en plastique (en respectant votre diagramme de classe).
:::

**a. Diagramme de classe**

```dot
digraph { rankdir=BT; nodesep=0.25; ranksep=0.6;
node [shape=plain, fontsize=11, margin="0.11,0.07"];
Canard [label=<<table border="0" cellborder="1" cellspacing="0" cellpadding="6"><tr><td>&#160;Canard&#160;</td></tr><tr><td align="left" balign="left">- cancan : Cancan&#160;&#160;&#160;</td></tr><tr><td align="left" balign="left">+ cancaner()&#160;&#160;&#160;<br/>+ setCancan(c)&#160;&#160;&#160;<br/>+ afficher() (abstraite)&#160;&#160;&#160;</td></tr></table>>];
Cancan [label=<<table border="0" cellborder="1" cellspacing="0" cellpadding="6"><tr><td>«interface»<br/>Cancan</td></tr><tr><td>&#160; &#160;</td></tr><tr><td align="left" balign="left">+ cancaner()&#160;&#160;&#160;</td></tr></table>>];
V [label=<<table border="0" cellborder="1" cellspacing="0" cellpadding="6"><tr><td>&#160;VraiCanard&#160;</td></tr><tr><td>&#160; &#160;</td></tr><tr><td align="left" balign="left">+ afficher()&#160;&#160;&#160;</td></tr></table>>]; P [label=<<table border="0" cellborder="1" cellspacing="0" cellpadding="6"><tr><td>&#160;CanardPlastique&#160;</td></tr><tr><td>&#160; &#160;</td></tr><tr><td align="left" balign="left">+ afficher()&#160;&#160;&#160;</td></tr></table>>]; W [label=<<table border="0" cellborder="1" cellspacing="0" cellpadding="6"><tr><td>&#160;CanardBois&#160;</td></tr><tr><td>&#160; &#160;</td></tr><tr><td align="left" balign="left">+ afficher()&#160;&#160;&#160;</td></tr></table>>];
C1 [label=<<table border="0" cellborder="1" cellspacing="0" cellpadding="6"><tr><td>&#160;CoinCoin&#160;</td></tr><tr><td>&#160; &#160;</td></tr><tr><td align="left" balign="left">+ cancaner()&#160;&#160;&#160;</td></tr></table>>]; C2 [label=<<table border="0" cellborder="1" cellspacing="0" cellpadding="6"><tr><td>&#160;Couinement&#160;</td></tr><tr><td>&#160; &#160;</td></tr><tr><td align="left" balign="left">+ cancaner()&#160;&#160;&#160;</td></tr></table>>]; C3 [label=<<table border="0" cellborder="1" cellspacing="0" cellpadding="6"><tr><td>&#160;Muet&#160;</td></tr><tr><td>&#160; &#160;</td></tr><tr><td align="left" balign="left">+ cancaner()&#160;&#160;&#160;</td></tr></table>>];
V -> Canard [arrowhead=empty]; P -> Canard [arrowhead=empty]; W -> Canard [arrowhead=empty];
C1 -> Cancan [arrowhead=empty, style=dashed]; C2 -> Cancan [arrowhead=empty, style=dashed]; C3 -> Cancan [arrowhead=empty, style=dashed];
Canard -> Cancan [arrowtail=diamond, dir=both, arrowhead=vee, minlen=2];
{rank=same; Canard; Cancan} {rank=same; V; P; W; C1; C2; C3} }
```

**b. Implémentation**

| Rôle dans le patron | Dans l'exercice |
|---|---|
| **Contexte** | `Canard`, avec l'attribut `cancan` |
| **Stratégie** (interface) | `Cancan`, avec la méthode virtuelle pure `cancaner()` |
| **Stratégies concrètes** | `CoinCoin`, `Couinement`, `Muet` |
| **Délégation** | `Canard::cancaner()` appelle `cancan->cancaner()` |
| **Changement de stratégie** | `setCancan()` |

Le cri **varie** d'un canard à l'autre : on le sort de la classe `Canard`. Un canard en bois ne cancane pas, il reçoit simplement la stratégie `Muet`.

```cpp
// Stratégie : l'interface commune
class Cancan {
public:
    virtual ~Cancan() = default;
    virtual void cancaner() const = 0;
};

// Stratégies concrètes
class CoinCoin : public Cancan {
public:
    void cancaner() const override { cout << "Coin coin" << endl; }
};
class Couinement : public Cancan {
public:
    void cancaner() const override { cout << "Couic" << endl; }
};
class Muet : public Cancan {
public:
    void cancaner() const override { cout << "(silence)" << endl; }
};

// Contexte : il possède une stratégie et lui délègue le travail
class Canard {
    unique_ptr<Cancan> cancan;
public:
    explicit Canard(unique_ptr<Cancan> c) : cancan(move(c)) {}
    virtual ~Canard() = default;
    void cancaner() const { cancan->cancaner(); }
    void setCancan(unique_ptr<Cancan> c) { cancan = move(c); }
    virtual void afficher() const = 0;
};

class VraiCanard : public Canard {
public:
    VraiCanard() : Canard(make_unique<CoinCoin>()) {}
    void afficher() const override { cout << "Je suis un vrai canard" << endl; }
};
class CanardPlastique : public Canard {
public:
    CanardPlastique() : Canard(make_unique<Couinement>()) {}
    void afficher() const override { cout << "Je suis un canard en plastique" << endl; }
};
class CanardBois : public Canard {
public:
    CanardBois() : Canard(make_unique<Muet>()) {}
    void afficher() const override { cout << "Je suis un canard en bois" << endl; }
};
```

**c. Instanciation du canard en plastique**

```cpp
unique_ptr<Canard> c = make_unique<CanardPlastique>();
c->afficher();   // Je suis un canard en plastique
c->cancaner();   // Couic

c->setCancan(make_unique<Muet>());  // changement à l'exécution
c->cancaner();   // (silence)
```

## 13. Gestion de livres en PAC

::: enonce Énoncé
On souhaite implémenter une application de gestion de livres en respectant l'architecture PAC, avec **trois agents**. L'application doit permettre : l'ajout de livre avec titre et auteur, l'affichage de tous les livres, l'arrêt de l'application via une commande « Quitter ».
a. Schématisez votre solution avec les trois agents.
b. Expliquez le rôle de chaque agent.
c. Pour chaque agent, donnez le pseudocode ou l'algorithme de chaque composant.
:::

**a. Schéma**

```dot
graph { nodesep=0.12; ranksep=0.55; node [shape=box, fontsize=11, margin="0.12,0.06"]; edge [penwidth=1.2]; compound=true;
subgraph cluster0 { label="Agent Application (racine)"; fontsize=12; P0 [label="Présentation"]; C0 [label="Contrôle", style=filled, fillcolor="#eeeeee"]; A0 [label="Abstraction"]; {rank=same; P0 -- C0 -- A0} }
subgraph cluster1 { labelloc=b; label="Agent Ajout"; fontsize=12; P1 [label="Présentation"]; C1 [label="Contrôle", style=filled, fillcolor="#eeeeee"]; A1 [label="Abstraction"]; {rank=same; P1 -- C1 -- A1} }
subgraph cluster2 { labelloc=b; label="Agent Liste"; fontsize=12; P2 [label="Présentation"]; C2 [label="Contrôle", style=filled, fillcolor="#eeeeee"]; A2 [label="Abstraction"]; {rank=same; P2 -- C2 -- A2} }
C0 -- C1; C0 -- C2; }
```

Les agents communiquent **seulement par leurs contrôles**. Dans un agent, P et A ne se parlent jamais directement.

**b. Rôle de chaque agent**

| Agent | Rôle |
|---|---|
| **Application** | affiche le menu, lit la commande, garde la liste des livres, lance l'agent demandé, gère « Quitter » |
| **Ajout** | saisit et vérifie le titre et l'auteur d'un livre, puis l'envoie à l'agent Application |
| **Liste** | reçoit les livres et les affiche |

**c. Pseudocode**

**Agent Application**

```text
Abstraction :
    livres ← liste vide
    enMarche ← vrai
    ajouter(livre) : livres.insérer(livre)
    arrêter()      : enMarche ← faux

Présentation :
    lireCommande() : afficher "Ajouter, Afficher ou Quitter ?"
                     lire commande ; retourner commande
    message(texte) : afficher texte

Contrôle :
    démarrer() :
        tant que Abstraction.enMarche faire
            selon Présentation.lireCommande()
                "Ajouter"  : AgentAjout.Contrôle.activer()
                "Afficher" : AgentListe.Contrôle.activer(Abstraction.livres)
                "Quitter"  : Abstraction.arrêter()
                autre      : Présentation.message("Commande inconnue")
    recevoirLivre(livre) :
        Abstraction.ajouter(livre)
        Présentation.message("Livre ajouté")
```

**Agent Ajout**

```text
Abstraction :
    titre, auteur
    fixer(t, a) : titre ← t ; auteur ← a
    valide()    : retourner titre ≠ "" et auteur ≠ ""

Présentation :
    saisir()       : lire t ; lire a ; retourner (t, a)
    erreur(texte)  : afficher texte

Contrôle :
    activer() :
        (t, a) ← Présentation.saisir()
        Abstraction.fixer(t, a)
        si Abstraction.valide() alors
            AgentApplication.Contrôle.recevoirLivre((titre, auteur))
        sinon
            Présentation.erreur("Titre et auteur obligatoires")
```

**Agent Liste**

```text
Abstraction :
    copie
    fixer(livres) : copie ← livres

Présentation :
    afficher(livres) :
        si livres est vide alors afficher "Aucun livre"
        sinon pour chaque livre : afficher livre.titre, livre.auteur

Contrôle :
    activer(livres) :
        Abstraction.fixer(livres)
        Présentation.afficher(Abstraction.copie)
```

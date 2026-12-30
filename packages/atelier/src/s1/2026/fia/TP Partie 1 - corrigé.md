# TP Partie 1, recherche dans un graphe : corrigé

Énoncé du TP, suivi d'une solution rédigée pour Polycop. Le code a été exécuté : les résultats affichés sont les vrais.

::: enonce Énoncé
Coder les stratégies de recherche en Python avec NetworkX, sur le graphe ci-dessous, puis comparer le coût et le nombre de nœuds explorés.
- **Aveugles** : largeur, profondeur, profondeur limitée.
- **Informées** : A\*, Best-First (glouton), Hill Climbing.

État initial : **G**. État désiré : **K**.
:::

```dot
digraph { rankdir=LR; nodesep=.25; ranksep=.45; node [shape=circle width=.42 fixedsize=true]; edge [fontsize=10];
G [style=filled fillcolor="#f8d66d"]; K [style=filled fillcolor="#f8d66d"];
G->A [label=10]; G->C [label=5]; A->B [label=5]; A->D [label=10]; A->H [label=10]; C->D [label=5]; D->G [label=10]; D->E [label=5];
E->A [label=5]; E->C [label=10]; E->K [label=10]; H->B [label=5]; H->K [label=20]; B->F [label=5]; F->G [label=15]; K->B [label=10]; }
```

L'énoncé ne donne pas d'heuristique : on prend celle du chapitre 2.

| $n$ | G | A | B | C | D | E | F | H | K |
|---|---|---|---|---|---|---|---|---|---|
| $h(n)$ | 10 | 10 | 20 | 10 | 5 | 10 | 10 | 0 | 0 |
| Vrai coût jusqu'à K | 25 | 25 | 45 | 20 | 15 | 10 | 40 | 20 | 0 |

$h(n)$ ne dépasse jamais le vrai coût : elle est **admissible**.

## 1. Le graphe

```python
from collections import deque
import heapq
import networkx as nx

G = nx.DiGraph()
G.add_weighted_edges_from([
    ("G","A",10), ("G","C",5), ("A","B",5), ("A","D",10), ("A","H",10),
    ("C","D",5), ("D","G",10), ("D","E",5), ("E","A",5), ("E","C",10),
    ("E","K",10), ("H","B",5), ("H","K",20), ("B","F",5), ("F","G",15), ("K","B",10)])
h = {"G":10, "A":10, "B":20, "C":10, "D":5, "E":10, "F":10, "H":0, "K":0}

def cout(chemin):
    return sum(G[u][v]["weight"] for u, v in zip(chemin, chemin[1:]))
```

Toutes les fonctions renvoient le chemin trouvé et la liste des nœuds explorés, dans l'ordre. Les voisins sont pris par ordre alphabétique.

## 2. Recherche en largeur

Une **file** : on explore le plus ancien, donc niveau par niveau.

```python
def largeur(depart, but):
    file, vus, explores = deque([[depart]]), {depart}, []
    while file:
        chemin = file.popleft()          # le plus ancien
        n = chemin[-1]
        explores.append(n)
        if n == but:
            return chemin, explores
        for v in sorted(G[n]):
            if v not in vus:
                vus.add(v)
                file.append(chemin + [v])
    return None, explores
```

## 3. Recherche en profondeur, limitée ou non

Une **pile** : on explore le plus récent, donc on descend. Sans limite, `limite` vaut l'infini.

```python
def profondeur(depart, but, limite=float("inf")):
    pile, explores = [[depart]], []
    while pile:
        chemin = pile.pop()              # le plus récent
        n = chemin[-1]
        explores.append(n)
        if n == but:
            return chemin, explores
        if len(chemin) - 1 < limite:
            for v in sorted(G[n], reverse=True):
                if v not in chemin:      # pas de cycle dans le chemin
                    pile.append(chemin + [v])
    return None, explores
```

## 4. Approfondissement itératif

On relance la profondeur limitée avec 0, 1, 2…

```python
def approfondissement(depart, but):
    total = []
    for limite in range(len(G)):
        chemin, explores = profondeur(depart, but, limite)
        total += explores
        if chemin:
            return chemin, total
    return None, total
```

## 5. A\* et recherche gloutonne

Même algorithme, seule la priorité change : $f = g + h$ pour A\*, $f = h$ pour le glouton.

```python
def meilleur(depart, but, f):
    file, meilleur_g, explores = [(f(0, depart), [depart])], {depart: 0}, []
    while file:
        _, chemin = heapq.heappop(file)  # le plus petit f
        n = chemin[-1]
        if cout(chemin) > meilleur_g[n]:
            continue                     # un meilleur chemin est déjà connu
        explores.append(n)
        if n == but:
            return chemin, explores
        for v in G[n]:
            g = cout(chemin) + G[n][v]["weight"]
            if g < meilleur_g.get(v, float("inf")):
                meilleur_g[v] = g
                heapq.heappush(file, (f(g, v), chemin + [v]))
    return None, explores

def a_etoile(depart, but):
    return meilleur(depart, but, lambda g, n: g + h[n])

def glouton(depart, but):
    return meilleur(depart, but, lambda g, n: h[n])
```

## 6. Hill Climbing

On va toujours vers le meilleur voisin, sans mémoire et sans retour.

```python
def hill_climbing(depart, but):
    chemin = [depart]
    while chemin[-1] != but:
        v = min(G[chemin[-1]], key=h.get)
        if h[v] >= h[chemin[-1]]:        # aucun voisin n'est meilleur
            return None, chemin          # bloqué : optimum local ou plateau
        chemin.append(v)
    return chemin, chemin
```

## 7. Résultats

| Algorithme | Chemin trouvé | Coût | Nœuds explorés |
|---|---|---|---|
| Largeur | G, A, H, K | 40 | 9 |
| Profondeur | G, A, D, E, K | 35 | 8 |
| Profondeur limitée à 2 | aucun | | 7 |
| Profondeur limitée à 3 | G, A, H, K | 40 | 9 |
| Approfondissement itératif | G, A, H, K | 40 | 20 |
| **A\*** | **G, C, D, E, K** | **25** | **7** |
| Glouton (Best-First) | G, A, H, K | 40 | 4 |
| Hill Climbing | bloqué en G | | 1 |

::: long Détail de A\*
Ordre d'exploration : G, C, D, A, H, E, K.

| On explore | $f$ | On ajoute ou améliore |
|---|---|---|
| G | 10 | A : 10 + 10 = 20, C : 5 + 10 = 15 |
| C | 15 | D : 10 + 5 = 15 |
| D | 15 | E : 15 + 10 = 25 |
| A | 20 | B : 15 + 20 = 35, H : 20 + 0 = 20 |
| H | 20 | K : 40 + 0 = 40 |
| E | 25 | K : 25 + 0 = **25**, meilleur que 40 |
| K | 25 | trouvé |
:::

## 8. Analyse

- **Largeur** : trouve le chemin avec le **moins d'arcs** (3), pas le moins cher. Coûteuse en mémoire.
- **Profondeur** : peu de mémoire, mais le résultat dépend de l'ordre des voisins. Son 35 est un hasard.
- **Profondeur limitée** : échoue si la limite est trop petite. Ici, K est à la profondeur 3.
- **Approfondissement itératif** : même résultat que la largeur, avec peu de mémoire, mais on refait du travail (20 nœuds).
- **A\*** : le seul qui **garantit** le coût minimal, car $h$ est admissible.
- **Glouton** : le plus rapide ici, mais pas optimal. Il est attiré par $h(H) = 0$.
- **Hill Climbing** : en G, les voisins A et C ont $h = 10$, comme G. Aucun n'est meilleur : il est bloqué sur un **plateau**.

::: note Code du cours
La fonction `astar_with_node_weights` du chapitre 2 ajoute le poids $h$ de **chaque** nœud traversé dans `g_score`. Ce n'est pas A\* : $h$ ne doit compter qu'une fois, pour le nœud évalué, dans $f(n) = g(n) + h(n)$.
:::

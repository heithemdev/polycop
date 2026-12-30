# Compilation : fiche express

## 1. Les phases

| Phase | Entrée → sortie | Erreur typique |
|---|---|---|
| **Lexicale** | caractères → unités lexicales | `int@` |
| **Syntaxique** | unités → arbre | `int ;` |
| **Sémantique** | arbre → arbre vérifié | types incompatibles |
| Code intermédiaire, optimisation, code cible | | |

**Statique** : vue à la compilation (double déclaration). **Dynamique** : vue à l'exécution (division par 0).
**Lexème** : `nombre1`. **Unité lexicale** : identificateur. **Modèle** : $L(L+C)^*$.

## 2. Analyse lexicale

À la main (des `Si` et des `Tant que`), avec un automate, ou avec un générateur (LEX).

```text
tc ← 1er caractère ; ec ← S0
Tant que tc ≠ '#' et M[ec, tc] ≠ -1 faire
  ec ← M[ec, tc] ; tc ← ts
Si tc = '#' et ec est final alors accepter
Sinon erreur
```

## 3. Préparer la grammaire

**Factoriser** : $A \to \alpha\beta \mid \alpha\gamma$ devient $A \to \alpha A'$, $A' \to \beta \mid \gamma$.
**Récursivité directe** : $A \to A\alpha \mid \beta$ devient $A \to \beta A'$, $A' \to \alpha A' \mid \varepsilon$.
**Récursivité indirecte** : remplacer jusqu'à obtenir une récursivité directe.

::: exemple Interrogation 2025
$S \to aAA \mid aS$   $A \to ASa \mid Ac \mid \varepsilon$
devient $S \to aX$   $X \to AA \mid S$   $A \to YA \mid \varepsilon$   $Y \to Sa \mid c$
:::

## 4. Début et suivant

**deb(A)** : les terminaux qui peuvent commencer A, plus ε si A peut disparaître.
**suiv(A)** : les terminaux qui peuvent venir juste après A.

- L'axiome a # dans son suivant.
- $X \to \alpha A \beta$ : ajouter $deb(\beta)$ sans ε.
- $X \to \alpha A$, ou $\beta \Rightarrow^* \varepsilon$ : ajouter $suiv(X)$.

::: piege Pièges
- Un **suiv** ne contient jamais ε.
- Un **deb** ne contient jamais #.
- Pour $deb(XYZ)$ : si X peut donner ε, continuer avec Y.
:::

## 5. LL(1)

Non récursive à gauche, factorisée, et pour $A \to \alpha \mid \beta$ :

- $deb(\alpha) \cap deb(\beta) = \emptyset$ ;
- si $\beta \Rightarrow^* \varepsilon$ : $deb(\alpha) \cap suiv(A) = \emptyset$ ;
- $\alpha$ et $\beta$ ne donnent pas ε tous les deux.

**Table** : $A \to \alpha$ dans T[A, t] pour t ∈ $deb(\alpha)$. Si $\alpha \Rightarrow^* \varepsilon$, aussi pour t ∈ $suiv(A)$. Deux règles dans une case : **pas LL(1)**.

::: exemple TD 3 : S → daA | Bf,  A → aS | baA | ε,  B → caAB | ε
| | deb | suiv |
|---|---|---|
| **S** | c, d, f | #, c, f |
| **A** | a, b, ε | #, c, f |
| **B** | c, ε | f |

| T | a | b | c | d | f | # |
|---|---|---|---|---|---|---|
| **S** | | | Bf | daA | Bf | |
| **A** | aS | baA | ε | | ε | ε |
| **B** | | | caAB | | ε | |
:::

**Analyser** : sommet non terminal, on remplace par T[A, tc]. Sommet terminal égal à tc, on avance. Sinon, erreur.

**Descente récursive** : une procédure par non-terminal. Règle ε : pas de `Sinon erreur`.

**LL(k)** : mêmes conditions avec k symboles, on compare $deb_k(\alpha \cdot suiv_k(A))$ et $deb_k(\beta \cdot suiv_k(A))$. **Ambiguë** ou récursive à gauche : jamais LL(k).

## 6. LR

1. **Augmenter** : $Z \to S$. Numéroter les règles.
2. **Fermeture** : si le point est devant B, ajouter tous les $B \to .\gamma$.
3. **Goto(I, X)** : avancer le point après X, puis fermer.
4. **Table** : point devant un terminal, on **décale**. Point à la fin, on **réduit**.

| Méthode | On réduit $A \to \alpha.$ sur | États |
|---|---|---|
| **LR(0)** | tous les terminaux | LR(0) |
| **SLR(1)** | $suiv(A)$ | LR(0) |
| **LR(1)** | le symbole de l'item | plus nombreux |
| **LALR(1)** | le symbole, après fusion des états de même cœur | comme LR(0) |

**Symbole d'un item LR(1)** : pour $A \to \alpha . B \beta,\ a$, on ajoute $B \to .\gamma,\ b$ avec $b \in deb(\beta a)$.

::: exemple TD 4 : (1) S → bAb  (2) S → A  (3) A → Aa  (4) A → b
État I2 = Goto(I0, b) : $S \to b.Ab$   $A \to b.$   $A \to .Aa$   $A \to .b$

| Case T[I2, b] | |
|---|---|
| LR(0) | D I5 et R4 : **conflit** |
| SLR(1) | b ∈ suiv(A) : **conflit** |
| LR(1), LALR(1) | $A \to b.$ suivi de # ou a : **D I5** |
:::

$$LR(0) \subset SLR(1) \subset LALR(1) \subset LR(1)$$

::: piege Pièges
- Réduire $A \to \alpha$ : dépiler $|\alpha|$ symboles (et leurs états), puis empiler A et l'état donné par **Goto**.
- Une case vide est une **erreur**, pas un conflit.
- Conflits : décaler/réduire ou réduire/réduire.
:::

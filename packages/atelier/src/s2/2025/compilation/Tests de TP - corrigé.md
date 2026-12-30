# Tests de TP de compilation : corrigé

Énoncés remis au propre. Les programmes Java ont été compilés et testés pour Polycop.

## Test 1 : analyseur lexical avec automate

::: enonce Énoncé
Écrire le programme d'un analyseur lexical avec cet automate. Le nombre maximal de c est 20.

```dot
digraph { rankdir=LR; node [shape=circle]; I [shape=point]; 0, 2 [shape=doublecircle]; I -> 0; 0 -> 0 [label="a, c"]; 0 -> 1 [label="K, d"]; 1 -> 1 [label="w, x"]; 1 -> 2 [label="R, t"]; 2 -> 2 [label="z"]; }
```
:::

**Matrice de transition** (−1 : pas de transition)

| | a | c | K | d | w | x | R | t | z |
|---|---|---|---|---|---|---|---|---|---|
| **0** (final) | 0 | 0 | 1 | 1 | −1 | −1 | −1 | −1 | −1 |
| **1** | −1 | −1 | −1 | −1 | 1 | 1 | 2 | 2 | −1 |
| **2** (final) | −1 | −1 | −1 | −1 | −1 | −1 | −1 | −1 | 2 |

Les c n'apparaissent que sur l'état 0 : un compteur suffit.

```java
import java.util.Scanner;

public class AnalyseurLexical {
    // Colonnes : a c K d w x R t z       -1 = pas de transition
    static final String ALPHABET = "acKdwxRtz";
    static final int[][] M = {
        { 0,  0,  1,  1, -1, -1, -1, -1, -1 },   // état 0
        { -1, -1, -1, -1,  1,  1,  2,  2, -1 },  // état 1
        { -1, -1, -1, -1, -1, -1, -1, -1,  2 },  // état 2
    };
    static final boolean[] FINAL = { true, false, true };
    static final int MAX_C = 20;

    static boolean accepte(String mot) {
        int etat = 0, nbC = 0;
        for (char tc : mot.toCharArray()) {
            int colonne = ALPHABET.indexOf(tc);
            if (colonne == -1) return false;            // caractère inconnu
            etat = M[etat][colonne];
            if (etat == -1) return false;               // pas de transition
            if (tc == 'c' && ++nbC > MAX_C) return false;
        }
        return FINAL[etat];
    }

    public static void main(String[] args) {
        Scanner clavier = new Scanner(System.in);
        System.out.print("Mot : ");
        String mot = clavier.nextLine();
        System.out.println(accepte(mot) ? "Mot accepté" : "Mot rejeté");
    }
}
```

| Mot | Résultat | Pourquoi |
|---|---|---|
| (vide), acca | accepté | on reste en 0, état final |
| aKwxR, dtzz | accepté | on finit en 2 |
| Kw | rejeté | on finit en 1, non final |
| aKb | rejeté | b n'est pas dans l'alphabet |
| 21 fois c | rejeté | plus de 20 c |

## Test 2 : descente récursive

::: enonce Énoncé
Implémenter un analyseur syntaxique par descente récursive pour $G_3$ :
$S \to (L) \mid a$   $L \to SM$   $M \to\ ,SM \mid \varepsilon$
:::

**$G_3$ est LL(1)** : pour S, { ( } ∩ { a } = ∅. Pour M, { , } ∩ $suiv_1(M)$ = { , } ∩ { ) } = ∅. On écrit donc une méthode par non-terminal, sans retour arrière.

```java
import java.util.Scanner;

public class AnalyseurSyntaxique {
    static String chaine;   // terminée par #
    static int i;
    static char tc;         // terme courant

    static void avancer() { tc = chaine.charAt(++i); }

    static void erreur() {
        throw new RuntimeException("Erreur à la position " + (i + 1) + " : '" + tc + "'");
    }

    static void Z() {                       // Z -> S #
        S();
        if (i != chaine.length() - 1) erreur();   // il reste des caractères
    }

    static void S() {                       // S -> ( L ) | a
        if (tc == '(') {
            avancer();
            L();
            if (tc == ')') avancer(); else erreur();
        } else if (tc == 'a') avancer();
        else erreur();
    }

    static void L() { S(); M(); }           // L -> S M

    static void M() {                       // M -> , S M | epsilon
        if (tc == ',') { avancer(); S(); M(); }
    }

    static boolean analyser(String s) {
        chaine = s + "#";
        i = 0;
        tc = chaine.charAt(0);
        try { Z(); return true; }
        catch (RuntimeException e) { System.out.println(e.getMessage()); return false; }
    }

    public static void main(String[] args) {
        Scanner clavier = new Scanner(System.in);
        System.out.print("Chaîne : ");
        System.out.println(analyser(clavier.nextLine()) ? "Chaîne acceptée" : "Chaîne rejetée");
    }
}
```

| Chaîne | Résultat |
|---|---|
| a   (a)   (a,a)   ((a,a),a) | acceptées |
| (a,) | rejetée : S attendu après la virgule |
| () | rejetée : L ne peut pas être vide |
| (a | rejetée : ) attendue |
| a) | rejetée : il reste des caractères |

# TD 3 : Moniteurs

Énoncé de novembre 2026, suivi d'une solution rédigée pour Polycop. Règle de Hoare : après `signal(c)`, le processus réveillé s'exécute tout de suite, et le signaleur reprend juste après.

## Exercice 1

::: enonce
1. Donner un avantage et un inconvénient du moniteur par rapport aux sémaphores pour l'exclusion mutuelle.
2. Proposer un moniteur pour l'exercice 3 de la série 1 (variables partagées $m$ et $n$).
:::

**1.**
- **Avantage** : l'exclusion mutuelle est garantie par le compilateur. On ne peut pas oublier un `V` ni inverser deux `P`.
- **Inconvénient** : le langage doit offrir les moniteurs, et un seul processus est actif dans le moniteur à la fois, ce qui réduit le parallélisme.

**2.**

```pascal
monitor Partage;
export ajouterM, ajouterN;
var m, n : integer;

procedure ajouterM(x : integer);
begin m := m + x end ajouterM;

procedure ajouterN(x : integer);
begin n := n + x end ajouterN;

begin m := 0; n := 0 end Partage.
```

p1 : `Partage.ajouterM(1); Partage.ajouterN(-1);`   p2 : `Partage.ajouterM(-1);`   p3 : `Partage.ajouterN(1);`

Aucune variable condition : il n'y a personne à attendre, l'exclusion mutuelle suffit. (Les valeurs initiales 0 sont un choix, l'énoncé ne les donne pas.)

## Exercice 2

::: enonce
Donner la solution du producteur / consommateur avec un moniteur et un registre de taille 1.
:::

```pascal
monitor ProdCons;
export mettre, retirer;
var registre : objet;
    occupe : boolean;
    libre, plein : condition;

procedure mettre(x : objet);
begin
  if occupe then wait(libre) endif;
  registre := x;
  occupe := true;
  signal(plein);
end mettre;

procedure retirer(var x : objet);
begin
  if not occupe then wait(plein) endif;
  x := registre;
  occupe := false;
  signal(libre);
end retirer;

begin occupe := false end ProdCons.
```

Producteur : `produire(x); ProdCons.mettre(x);`   Consommateur : `ProdCons.retirer(x); consommer(x);`

`produire` et `consommer` restent **hors** du moniteur : elles sont longues et ne touchent pas le registre.

## Exercice 3

::: enonce
Soit la solution suivante du modèle lecteur / rédacteur. 1) De quelle variante s'agit-il ? 2) Expliquer l'utilité de chaque variable. 3) Vérifier que les contraintes du modèle sont respectées.
:::

<div class="cote">

```pascal
monitor variante implements Lect-redact;
var nlect : integer;
    ecriture : boolean;
    LECT, ECR : condition;

procedure demander-lecture;
begin
  if ecriture or not vide(ECR)
    then wait(LECT) endif;
  nlect := nlect + 1;
  signal(LECT);
end demander-lecture;

procedure terminer-lecture;
begin
  nlect := nlect - 1;
  if nlect = 0
    then signal(ECR) endif;
end terminer-lecture;
```

```pascal
procedure demander-ecriture;
begin
  if (nlect > 0 or ecriture)
    then wait(ECR) endif;
  ecriture := true;
end demander-ecriture;

procedure terminer-ecriture;
begin
  ecriture := false;
  signal(ECR);
  if not ecriture
    then signal(LECT) endif;
end terminer-ecriture;

begin
  ecriture := false;
  nlect := 0;
end variante.
```

</div>

**1.** C'est la variante **priorité aux rédacteurs** : un lecteur attend dès qu'un rédacteur écrit *ou attend* (`not vide(ECR)`), et à la fin d'une écriture on réveille d'abord un rédacteur (`signal(ECR)` avant `signal(LECT)`).

**2.**
- `nlect` : nombre de lecteurs en train de lire.
- `ecriture` : vrai si un rédacteur écrit.
- `LECT`, `ECR` : files d'attente des lecteurs et des rédacteurs.

**3.**
- **Écriture en exclusion mutuelle** : un rédacteur n'entre que si `nlect = 0` et `ecriture = false`. Il est réveillé par le dernier lecteur ou par le rédacteur qui vient de finir : dans les deux cas la donnée est libre.
- **Lecture simultanée** : un lecteur réveillé fait `signal(LECT)`, qui réveille le suivant. Tous les lecteurs en attente entrent en cascade.
- **Le test `if not ecriture`** dans `terminer-ecriture` : si `signal(ECR)` a réveillé un rédacteur, il a déjà remis `ecriture` à vrai, donc on ne réveille pas les lecteurs.

## Exercice 4

::: enonce
Donner la solution du problème de la voie unique en utilisant un moniteur. (Un pont ne doit contenir, à tout moment, que des véhicules allant dans un seul sens.)
:::

C'est le modèle lecteur / rédacteur avec **deux groupes de lecteurs** : plusieurs voitures du même sens passent ensemble, les deux sens s'excluent.

<div class="cote">

```pascal
monitor Pont;
export entrerAB, sortirAB,
       entrerBA, sortirBA;
var nAB, nBA : integer;
    AB, BA : condition;

procedure entrerAB;
begin
  if nBA > 0 or not vide(BA)
    then wait(AB) endif;
  nAB := nAB + 1;
  signal(AB);
end entrerAB;
```

```pascal
procedure sortirAB;
begin
  nAB := nAB - 1;
  if nAB = 0
    then signal(BA) endif;
end sortirAB;

{ entrerBA et sortirBA : pareil,
  en échangeant AB et BA }

begin
  nAB := 0; nBA := 0;
end Pont.
```

</div>

Voiture A vers B : `Pont.entrerAB; traverser(); Pont.sortirAB;`

::: note À quoi sert « not vide(BA) » ?
Sans ce test, la solution respecte déjà la règle du sens unique, mais un flot continu de voitures A vers B ferait attendre B pour toujours. Avec lui, dès qu'une voiture attend en face, on laisse le pont se vider, puis on change de sens.
:::

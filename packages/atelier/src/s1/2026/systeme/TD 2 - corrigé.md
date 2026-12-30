# TD 2 : Sémaphores

Énoncé d'octobre 2026, suivi d'une solution rédigée pour Polycop.

## Exercice 1

::: enonce
Résoudre le problème du producteur / consommateur en supposant un registre de taille 1.
:::

`vide = 1`, `plein = 0`

<div class="cote">

```c
Prod() { while (true) {
  produire(objet);
  P(vide);
  mettre(objet, registre);
  V(plein);
}}
```

```c
Cons() { while (true) {
  P(plein);
  objet = retirer(registre);
  V(vide);
  consommer(objet);
}}
```

</div>

Aucun mutex n'est nécessaire : avec une seule case, `vide + plein` ne dépasse jamais 1, donc un seul processus à la fois touche le registre.

## Exercice 2

::: enonce
P1 produit des messages qu'il dépose dans un tampon T1. P2 prélève les messages de T1, les traite, puis dépose les résultats dans un tampon T2. P3 prélève les messages de T2 et les consomme. Écrire les algorithmes de façon à garantir le non-interblocage.
:::

C'est deux fois le modèle producteur / consommateur. Tailles $N_1$ et $N_2$ :
`vide1 = N1`, `plein1 = 0`, `mutex1 = 1`, `vide2 = N2`, `plein2 = 0`, `mutex2 = 1`

```c
P1() { while (true) {
  produire(m);
  P(vide1);  P(mutex1);  mettre(m, T1);  V(mutex1);  V(plein1);
}}

P2() { while (true) {
  P(plein1); P(mutex1);  m = retirer(T1); V(mutex1);  V(vide1);
  r = traiter(m);
  P(vide2);  P(mutex2);  mettre(r, T2);  V(mutex2);  V(plein2);
}}

P3() { while (true) {
  P(plein2); P(mutex2);  r = retirer(T2); V(mutex2);  V(vide2);
  consommer(r);
}}
```

::: piege Pourquoi il n'y a pas d'interblocage
On fait toujours `P(vide)` ou `P(plein)` **avant** `P(mutex)`. Dans l'autre ordre, un processus pourrait dormir en gardant le mutex, et bloquer celui qui doit le réveiller. De plus, P2 rend tout ce qui concerne T1 avant de demander T2 : pas d'attente circulaire.
:::

## Exercice 3

::: enonce
**A)** Donner l'ordre d'accès à la section critique suivant les 4 variantes du modèle lecteurs / rédacteurs, en supposant que Lect1 était en train de lire quand les autres sont arrivés : Lect1, Redact1, Lect2, Redact2, Lect3, Redact3.

**B)** Même question si Redact1 était en train d'écrire : Redact1, Lect1, Redact2, Lect2, Lect3, Redact3.
:::

Notation : `;` = l'un après l'autre, `||` = en même temps.

| Variante | A) | B) |
|---|---|---|
| Priorité aux lecteurs | L1 \|\| L2 \|\| L3 ; R1 ; R2 ; R3 | R1 ; L1 \|\| L2 \|\| L3 ; R2 ; R3 |
| Priorité aux rédacteurs | L1 ; R1 ; R2 ; R3 ; L2 \|\| L3 | R1 ; R2 ; R3 ; L1 \|\| L2 \|\| L3 |
| FIFO | L1 ; R1 ; L2 ; R2 ; L3 ; R3 | R1 ; L1 ; R2 ; L2 \|\| L3 ; R3 |
| Priorité aux lecteurs sans famine des rédacteurs | L1 ; R1 ; L2 \|\| L3 ; R2 ; R3 | R1 ; L1 \|\| L2 \|\| L3 ; R2 ; R3 |

Quatrième variante : un rédacteur en attente bloque les nouveaux lecteurs, mais **à la fin d'une écriture, tous les lecteurs en attente sont réveillés**.

::: enonce
**C)** Solution avec sémaphores : `nbr_lect = 0`, `nbr_red = 0`, `mutex1 = mutex2 = mutex3 = S1 = S2 = 1`

1. Dérouler la solution pour la séquence A. De quelle variante s'agit-il ?
2. Expliquer l'utilité de chaque variable.
3. Vérifier que les contraintes du modèle sont respectées.
:::

<div class="cote">

```c
Lecteur() {
  P(mutex3);
  P(S1);
  P(mutex1);
  nbr_lect++;
  if (nbr_lect == 1) P(S2);
  V(mutex1);
  V(S1);
  V(mutex3);
      Lire();
  P(mutex1);
  nbr_lect--;
  if (nbr_lect == 0) V(S2);
  V(mutex1);
}
```

```c
Redacteur() {
  P(mutex2);
  nbr_red++;
  if (nbr_red == 1) P(S1);
  V(mutex2);
  P(S2);
      Ecrire();
  V(S2);
  P(mutex2);
  nbr_red--;
  if (nbr_red == 0) V(S1);
  V(mutex2);
}
```

</div>

**1. Déroulement**

| Processus | Ce qui se passe | nbr_lect | nbr_red |
|---|---|---|---|
| Lect1 | prend S2 (premier lecteur), lit | 1 | 0 |
| Redact1 | prend S1 (premier rédacteur), bloqué sur S2 | 1 | 1 |
| Lect2 | prend mutex3, bloqué sur S1 | 1 | 1 |
| Redact2 | bloqué sur S2 | 1 | 2 |
| Lect3 | bloqué sur mutex3 | 1 | 2 |
| Redact3 | bloqué sur S2 | 1 | 3 |
| Lect1 finit | V(S2) réveille Redact1, qui écrit | 0 | 3 |
| Redact1 finit | V(S2) réveille Redact2, qui écrit | 0 | 2 |
| Redact2 finit | V(S2) réveille Redact3, qui écrit | 0 | 1 |
| Redact3 finit | dernier rédacteur : V(S1) réveille Lect2, puis Lect3 | 2 | 0 |

Ordre : **L1 ; R1 ; R2 ; R3 ; L2 || L3**. C'est la variante **priorité aux rédacteurs**.

**2. Utilité des variables**

- `nbr_lect`, `nbr_red` : nombre de lecteurs actifs, nombre de rédacteurs actifs ou en attente.
- `mutex1` protège `nbr_lect`, `mutex2` protège `nbr_red`.
- `S2` protège la donnée : tenu par le rédacteur qui écrit, ou par le groupe des lecteurs.
- `S1` est la porte des lecteurs : le premier rédacteur la ferme, le dernier la rouvre.
- `mutex3` laisse au plus **un** lecteur attendre sur `S1`. Ainsi, un rédacteur qui veut `S1` n'est jamais derrière une file de lecteurs.

**3. Contraintes**

- Écriture en exclusion mutuelle : il faut `S2`, que ni un autre rédacteur ni un lecteur ne possède alors.
- Lectures simultanées : seul le premier lecteur fait `P(S2)`, les suivants entrent directement.

::: note Remarque
La famine des lecteurs est possible si des rédacteurs arrivent sans arrêt.
:::

## Exercice 4

::: enonce
Soit $m$ imprimantes à allouer à $n$ processus. Résoudre le problème avec des sémaphores quand un processus peut demander 1 ou 2 imprimantes :

- si un processus demande 2 imprimantes, la requête est satisfaite si 2 imprimantes sont libres ;
- à la restitution, le processus demandant 2 imprimantes est servi en priorité par rapport à ceux qui en demandent 1.
:::

`libre = m` ($m \ge 2$), `att1 = att2 = 0` ; sémaphores `mutex = 1`, `S1 = 0`, `S2 = 0`

<div class="cote">

```c
Demander(k) {      // k = 1 ou 2
  P(mutex);
  if (libre >= k) {
    libre -= k;
    V(mutex);
  } else {
    att[k]++;
    V(mutex);
    P(S[k]);
  }
}
```

```c
Rendre(k) {
  P(mutex);
  libre += k;
  while (att2 > 0 && libre >= 2) {
    att2--; libre -= 2; V(S2);
  }
  while (att1 > 0 && libre >= 1) {
    att1--; libre--; V(S1);
  }
  V(mutex);
}
```

</div>

Celui qui rend les imprimantes les **réserve lui-même** pour le processus qu'il réveille (`libre -= …` avant `V`). Personne ne peut donc les prendre entre-temps.

## Exercice 5 : le coiffeur endormi

::: enonce
Un salon possède $N$ chaises d'attente, une chaise pour le coiffé et un coiffeur. Si un client arrive et qu'il n'y a pas de chaise libre, il quitte le salon. Si aucun client n'est présent, le coiffeur dort. Un client entre, s'assoit s'il y a une chaise, attend si le coiffeur est occupé, sinon il réveille le coiffeur.
:::

`attente = 0` ; sémaphores `mutex = 1`, `clients = 0`, `coiffeur = 0`

<div class="cote">

```c
Coiffeur() { while (true) {
  P(clients);     // dort si personne
  P(mutex);
  attente--;
  V(coiffeur);    // appelle un client
  V(mutex);
  coiffer();
}}
```

```c
Client() {
  P(mutex);
  if (attente < N) {
    attente++;
    V(clients);   // réveille le coiffeur
    V(mutex);
    P(coiffeur);  // attend son tour
    se_faire_coiffer();
  } else
    V(mutex);     // salon plein, il part
}
```

</div>

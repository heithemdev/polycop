# TD 4 : UML, aspects dynamiques

Énoncé, puis solution d'après le corrigé du cahier d'exercices du module (dossier « Autres »). Les corrigés des TD 1 à 3 sont dans l'année 2026 : ce sont les mêmes exercices.

## Exercice 1

::: enonce
Le diagramme de classes modélise un robot qui dispose d'un bras articulé se terminant par une pince. Le robot déplie son bras, attrape la pièce avec sa pince, replie son bras puis relâche la pièce.

1. Représenter à l'aide d'un diagramme de séquence les interactions entre les objets robot, brasArticulé et pince.
2. Transformer le diagramme de séquence en diagramme de communication.
:::

```dot
digraph { rankdir=LR; node [shape=record, height=0.2]; edge [dir=back, arrowtail=diamond, arrowsize=1.1];
R [label="Robot|\ |chercherPièce()"]; B [label="BrasArticulé|\ |déplier()\nreplier()"]; P [label="Pince|\ |ouvrir()\nfermer()"]; R->B->P; }
```

**1. Diagramme de séquence**

<div class="fig"><svg width="640" viewBox="0 0 640 300" font-family="Atkinson Hyperlegible Next Variable" font-size="14" fill="none" stroke="#1b1c22" stroke-width="1.5">
<rect x="1" y="1" width="638" height="298"/><path d="M1 28H150L164 14V1"/>
<g fill="#1b1c22" stroke="none"><text x="10" y="19">sd AttraperPièce</text><text x="193" y="60" text-anchor="middle" text-decoration="underline">: Robot</text><text x="363" y="60" text-anchor="middle" text-decoration="underline">: BrasArticulé</text><text x="543" y="60" text-anchor="middle" text-decoration="underline">: Pince</text>
<text x="8" y="97">chercherPièce()</text><text x="240" y="118">déplier()</text><text x="425" y="143">fermer()</text><text x="240" y="198">replier()</text><text x="425" y="223">ouvrir()</text></g>
<rect x="150" y="42" width="86" height="28"/><rect x="308" y="42" width="110" height="28"/><rect x="505" y="42" width="76" height="28"/>
<g stroke-dasharray="5 4"><path d="M193 70V290M363 70V290M543 70V290"/></g>
<g fill="#fff"><rect x="188" y="103" width="10" height="165"/><rect x="358" y="125" width="10" height="45"/><rect x="358" y="205" width="10" height="45"/><rect x="538" y="150" width="10" height="16"/><rect x="538" y="230" width="10" height="16"/></g>
<path d="M1 103H180M198 125H350M368 150H530M198 205H350M368 230H530"/>
<g fill="#1b1c22"><path d="M188 103l-10-5v10zM358 125l-10-5v10zM538 150l-10-5v10zM358 205l-10-5v10zM538 230l-10-5v10z"/></g></svg></div>

Le robot ne commande que son bras, et c'est le bras qui commande la pince : on respecte les liens du diagramme de classes. L'émetteur de `chercherPièce()` se trouve dans un diagramme non représenté.

**2. Diagramme de communication**

<div class="fig"><svg width="600" viewBox="0 0 600 220" font-family="Atkinson Hyperlegible Next Variable" font-size="14" fill="none" stroke="#1b1c22" stroke-width="1.5">
<rect x="1" y="1" width="598" height="218"/><path d="M1 28H158L172 14V1"/>
<g fill="#1b1c22" stroke="none"><text x="10" y="19">com AttraperPièce</text><text x="210" y="95" text-anchor="middle" text-decoration="underline">: Robot</text><text x="450" y="95" text-anchor="middle" text-decoration="underline">: BrasArticulé</text><text x="450" y="193" text-anchor="middle" text-decoration="underline">: Pince</text>
<text x="10" y="62">1 : chercherPièce()</text><text x="276" y="62">1.1 : déplier()</text><text x="276" y="120">1.2 : replier()</text><text x="462" y="135">1.1.1 : fermer()</text><text x="462" y="155">1.2.1 : ouvrir()</text></g>
<rect x="165" y="76" width="90" height="28"/><rect x="392" y="76" width="116" height="28"/><rect x="410" y="174" width="80" height="28"/><path d="M1 90H165M255 90H392M450 104V174M30 74H120M285 74H360M436 114V160"/>
<g fill="#1b1c22"><path d="M126 74l-10-5v10zM366 74l-10-5v10zM436 168l-5-10h10z"/></g></svg></div>

La numérotation est emboîtée : `déplier` (1.1) est envoyé pendant `chercherPièce` (1), et `fermer` (1.1.1) pendant `déplier`.

## Exercice 2

::: enonce
Dessiner un diagramme d'états-transitions résumant les états possibles d'un objet « contrat ». Un ensemble de personnes décident d'établir un contrat : elles rédigent un projet par itérations successives. Le contrat est ensuite informellement accepté et devient un préaccord. À ce stade, il peut toujours être modifié et revenir à l'état de projet. Une fois le préaccord établi, le contrat est signé : les partenaires sont liés. Il peut alors être rendu exécutoire par une décision d'une des parties. Un contrat en exécution peut faire l'objet de discussions réglées par un arbitre. Une fois exécuté, le contrat prend fin.
:::

```dot
digraph { compound=true; ranksep=0.42; node [shape=box, style=rounded];
 i [shape=circle, style=filled, fillcolor="#1b1c22", label="", width=0.2];
 subgraph cluster_n { label="En négociation"; style=rounded; fontsize=13; j [shape=circle, style=filled, fillcolor="#1b1c22", label="", width=0.16]; P [label="Projet\nréviser / modifierTermes"]; A [label="Préaccord"]; j->P; P->A [label=" accord"]; A->P [label=" réviser"]; }
 S [label="Contrat signé"]; E [label="Contrat en exécution\ndésaccord / arbitrage"]; f [shape=doublecircle, style=filled, fillcolor="#1b1c22", label="", width=0.16];
 i->j [lhead=cluster_n, label=" décision de faire un contrat"]; A->S [label=" signature"]; S->E [label=" décision d'exécution"]; E->f [label=" contrat exécuté"]; }
```

`Projet` et `Préaccord` sont deux sous-états de l'état composite « En négociation ». Le corrigé du module ajoute deux fins possibles : négociation avortée, et contrat résilié après signature.

## Exercice 3

::: enonce
Décrire le fonctionnement d'un distributeur de billets par un diagramme d'activités. Le client introduit sa carte, dont la validité est vérifiée, puis saisit son code. Après trois tentatives infructueuses, la carte est avalée. Sinon, il indique le montant ; le solde est consulté. Si le solde est insuffisant, le client en est informé et peut saisir un montant inférieur. Sinon, le distributeur restitue la carte et délivre les billets accompagnés d'un reçu.
:::

En jaune : activités du client. Les autres sont faites par le distributeur (sur ta copie, trace deux couloirs).

```dot
digraph { ranksep=0.26; nodesep=0.35; node [shape=box, style=rounded, height=0.3];
 i [shape=circle, style=filled, fillcolor="#1b1c22", label="", width=0.18]; 
 c1 [label="Introduire la carte", style="rounded,filled", fillcolor="#f6d44b"]; v1 [label="Vérifier la carte"]; d1 [shape=diamond, label="", width=0.25, height=0.25];
 dc [label="Demander le code"]; c2 [label="Saisir le code", style="rounded,filled", fillcolor="#f6d44b"]; v2 [label="Vérifier le code"]; d2 [shape=diamond, label="", width=0.25, height=0.25];
 av [label="Avaler la carte"]; f1 [shape=doublecircle, style=filled, fillcolor="#1b1c22", label="", width=0.13];
 dm [label="Demander le montant"]; c3 [label="Saisir le montant", style="rounded,filled", fillcolor="#f6d44b"]; cs [label="Consulter le solde"]; d3 [shape=diamond, label="", width=0.25, height=0.25]; as [label="Informer le client"];
 b1 [shape=box, style=filled, fillcolor="#1b1c22", label="", height=0.06, width=3.6]; r1 [label="Rendre la carte"]; r2 [label="Sortir les billets"]; r3 [label="Imprimer le reçu"]; b2 [shape=box, style=filled, fillcolor="#1b1c22", label="", height=0.06, width=3.6]; f2 [shape=doublecircle, style=filled, fillcolor="#1b1c22", label="", width=0.13];
 i->c1->v1->d1; d1->dc [label=" [valide]"]; d1->av [label=" [invalide]"]; dc->c2->v2->d2; d2->dm [label=" [valide]"]; d2->dc [label=" [invalide et\n tentatives < 3]"]; d2->av [label=" [invalide et\n tentatives = 3]"]; av->f1;
 dm->c3->cs->d3; d3->as [label=" [montant > solde]"]; as->dm; d3->b1 [label=" [montant ≤ solde]"]; b1->r1; b1->r2; b1->r3; r1->b2; r2->b2; r3->b2; b2->f2; }
```

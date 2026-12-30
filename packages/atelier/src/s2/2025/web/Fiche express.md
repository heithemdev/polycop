# Programmation web : fiche express

## 1. Internet et le Web

| Internet | Web |
|---|---|
| infrastructure : réseaux reliés entre eux | un **service** qui utilise Internet |
| TCP/IP | HTTP, HTTPS |
| existe sans le Web (email, FTP) | a besoin d'Internet |

Le **Web** : 1991, **Tim Berners-Lee**, géré par le **W3C**.

| Web 1.0 | Web 2.0 | Web 3.0 | Web 4.0 |
|---|---|---|---|
| statique | dynamique, interactif | sémantique | intelligent |

## 2. Du clic à la page

```dot
digraph { rankdir=LR; nodesep=0.4; ranksep=0.9; node [shape=box, fontsize=12, margin="0.14,0.09"]; edge [fontsize=11];
N [label="Navigateur\n(client)"]; D [label="DNS"]; S [label="Serveur web"]; B [label="Base de\ndonnées"];
N -> D [label="1. nom ?", dir=both, constraint=false]; N -> S [label="2. requête HTTP"]; S -> N [label="4. réponse HTTP"]; S -> B [label="3. SQL", dir=both]; {rank=same; N; D} }
```

**1.** URL, puis le **DNS** traduit le nom de domaine en adresse IP. **2.** Connexion et requête **HTTP**. **3.** Le serveur traite la requête. **4.** Réponse : contenu, code d'état, métadonnées. **5.** Le navigateur affiche HTML, CSS et JavaScript, et demande les autres fichiers.

**2 niveaux** : client et serveur. **3 niveaux** : client, serveur d'application, serveur de données. Plus flexible, plus sûr.

**Front-end** : HTML (structure), CSS (style), JavaScript (interaction).
**Back-end** : PHP, Python, Node.js, Java, et une base de données.

## 3. Le squelette

```html
<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="UTF-8">
  <title>Titre de l'onglet</title>
</head>
<body>
  <!-- contenu visible -->
</body>
</html>
```

| Balise | Rôle |
|---|---|
| `<header>` `<footer>` | en-tête et pied de page |
| `<nav>` | liens de navigation |
| `<section>` | contenu d'un même thème |
| `<article>` | contenu autonome, réutilisable ailleurs |
| `<aside>` | contenu annexe |
| `<div>` | bloc sans signification |

## 4. Texte, listes, liens, médias

| Balise | Effet |
|---|---|
| `<h1>` à `<h6>` | titres, du plus grand au plus petit |
| `<b>` / `<strong>` | gras / important |
| `<i>` / `<em>` | italique / mis en évidence |
| `<sup>` `<sub>` | exposant, indice |
| `<mark>` `<small>` `<br>` | surligné, petit, retour à la ligne |
| `<ol>` `<ul>` + `<li>` | liste numérotée (`type`, `start`), liste à puces |
| `<dl>` + `<dt>` `<dd>` | terme, définition |

| Lien vers | `href` |
|---|---|
| un site | `https://www.site.com` |
| une page | `contenu/page2.html` |
| une ancre | `#nom`, avec `id="nom"` sur la cible |
| un e-mail | `mailto:adresse@mail.com` |

`target="_blank"` ouvre un nouvel onglet. `title` affiche une infobulle.
**Image** : `<img src="photo.jpg" alt="description">`, les deux attributs sont obligatoires.
**Audio, vidéo** : `controls`, `loop`, `autoplay`, `preload`. Vidéo : `poster`, `width`.

## 5. Tableaux

`<table>` contient `<caption>`, puis `<tr>` (ligne), `<th>` (en-tête) et `<td>` (cellule).
Grand tableau : `<thead>`, `<tbody>`, `<tfoot>`.

::: exemple TP 2, tableau 2 (début)
<div class="cote">

<div><table><tr><td>1</td><td rowspan="4">2</td><td rowspan="2">3</td><td>4</td><td>5</td></tr><tr><td rowspan="2">6</td><td>7</td><td rowspan="3">8</td></tr><tr><td>9</td><td rowspan="2">10</td></tr><tr><td>11</td><td>12</td></tr></table></div>

<div>

La ligne 2 s'écrit avec **3 cellules** : 6, 7 et 8.
2 et 3 descendent de la ligne 1.

</div>

</div>

```html
<tr><td>1</td><td rowspan="4">2</td>
    <td rowspan="2">3</td><td>4</td><td>5</td></tr>
<tr><td rowspan="2">6</td><td>7</td>
    <td rowspan="3">8</td></tr>
```
:::

## 6. Formulaires

`<form method="post" action="traitement.php">`

| GET | POST |
|---|---|
| données **dans l'adresse** | données dans le corps de la requête |
| taille limitée | grande quantité de données |
| recherche, lien à partager | mot de passe, inscription |

| Champ | Balise |
|---|---|
| Texte, mail, mot de passe | `<input type="text">`, `email`, `password` |
| Plusieurs choix | `<input type="checkbox">` |
| Un seul choix | `<input type="radio">`, **même `name`** |
| Texte long | `<textarea rows="8" cols="35">` |
| Liste déroulante | `<select>` avec des `<option>` |
| Groupe de champs | `<fieldset>` et `<legend>` |
| Boutons | `type="submit"`, `type="reset"` |

::: piege Pièges
- Sans **`name`**, la valeur n'est pas envoyée.
- **`value`** : valeur par défaut, envoyée. **`placeholder`** : indication, pas envoyée.
- `<label for="x">` va avec `id="x"`, pas avec `name`.
- `maxlength` limite la saisie, `size` change seulement la largeur.
:::

# TP 2, premières pages HTML : corrigé

Énoncé 2024/2025, parties 1 et 2. Solution rédigée pour Polycop et vérifiée dans un navigateur.

## Partie 1 : myFirstPage.html

::: enonce Énoncé
Créer une page avec les sections header (grand titre), nav (liens Home, Portfolio, Contact), aside (présentation et listes), section (photo, audio et vidéo, formules, tableaux), article (titre en gras et italique, paragraphe, citation) et footer (retour au début, liens externes). Le code doit être commenté.
:::

```html
<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="UTF-8">
  <title>Ma première page</title>
</head>
<body>
  <!-- En-tête -->
  <header id="debut">
    <h1>La page Web de Nom Prénom</h1>
  </header>

  <!-- Menu -->
  <nav>
    <ul>
      <li><a href="myFirstPage.html">Home</a></li>
      <li><a href="#portfolio">Portfolio</a></li>
      <li><a href="#contact">Contact</a></li>
      <li><a href="presentation.html">Présentez-vous</a></li>
    </ul>
  </nav>

  <!-- Informations à côté du contenu -->
  <aside>
    <p>Je suis Nom Prénom, je suis étudiant(e) en 3ème année ingénieur</p>
    <p>Mes modules préférés sont :</p>
    <ul>
      <li>Programmation web</li>
      <li>Compilation</li>
    </ul>
    <p>Mes projets futurs sont :</p>
    <ol>
      <li>Trouver un stage</li>
      <li>Créer un site web</li>
    </ol>
  </aside>
```

**Suite : le contenu principal**

```html
  <!-- Contenu principal -->
  <section id="portfolio">
    <div>
      <h3>Ma photo préférée</h3>
      <img src="photo.jpg" alt="Coucher de soleil sur la mer" width="400">
    </div>
    <div>
      <h3>Ma chanson et vidéo préférée</h3>
      <audio src="chanson.mp3" controls></audio>
      <video src="video.mp4" controls width="400"></video>
    </div>
    <div>
      <p>U<sub>n</sub> = 2(U<sub>n-1</sub> + U<sub>n-2</sub>)</p>
      <p>f(x) = 3x<sup>4</sup> + 7x<sup>3</sup> - 9x<sup>2</sup></p>
      <!-- Les deux tableaux, voir plus bas -->
    </div>
  </section>

  <article>
    <h2><b><i>Un titre en gras et en italique</i></b></h2>
    <p>Un paragraphe de votre choix.</p>
    <blockquote>Une citation de votre choix.</blockquote>
  </article>

  <!-- Pied de page -->
  <footer id="contact">
    <a href="#debut">Retourner au début</a>
    <h3>Mes sites préférés</h3>
    <ul>
      <li><a href="https://www.wikipedia.org" target="_blank">Wikipédia</a></li>
      <li><a href="https://developer.mozilla.org/fr/" target="_blank">MDN</a></li>
    </ul>
  </footer>
</body>
</html>
```

::: note Dans l'énoncé
La formule est écrite « Un − 2 ». On a mis $U_{n-2}$ : c'est la suite récurrente attendue.
:::

## Les deux tableaux

::: enonce Énoncé
Reproduire ces deux tableaux de 4 lignes et 5 colonnes.
:::

<div class="cote">

<div><table><tr><td>1</td><td>2</td><td colspan="2">3</td><td>4</td></tr><tr><td>5</td><td colspan="2">6</td><td colspan="2">7</td></tr><tr><td>8</td><td>9</td><td colspan="3">10</td></tr><tr><td colspan="2">11</td><td>12</td><td>13</td><td>14</td></tr></table></div>

<div><table><tr><td>1</td><td rowspan="4">2</td><td rowspan="2">3</td><td>4</td><td>5</td></tr><tr><td rowspan="2">6</td><td>7</td><td rowspan="3">8</td></tr><tr><td>9</td><td rowspan="2">10</td></tr><tr><td>11</td><td>12</td></tr></table></div>

</div>

::: piege La méthode
- `colspan="N"` fusionne N cellules **sur la même ligne**. `rowspan="N"` fusionne N cellules **vers le bas**.
- Une cellule fusionnée s'écrit **une seule fois**, là où elle commence (en haut à gauche).
- Contrôle : sur chaque ligne, la somme des cellules écrites et des cellules qui descendent du dessus doit faire **5**.
:::

**Tableau 1**

```html
<table border="1">
  <tr>
    <td>1</td>
    <td>2</td>
    <td colspan="2">3</td>
    <td>4</td>
  </tr>
  <tr>
    <td>5</td>
    <td colspan="2">6</td>
    <td colspan="2">7</td>
  </tr>
  <tr>
    <td>8</td>
    <td>9</td>
    <td colspan="3">10</td>
  </tr>
  <tr>
    <td colspan="2">11</td>
    <td>12</td>
    <td>13</td>
    <td>14</td>
  </tr>
</table>
```

**Tableau 2**

```html
<table border="1">
  <tr>
    <td>1</td>
    <td rowspan="4">2</td>
    <td rowspan="2">3</td>
    <td>4</td>
    <td>5</td>
  </tr>
  <tr>
    <td rowspan="2">6</td>
    <td>7</td>
    <td rowspan="3">8</td>
  </tr>
  <tr>
    <td>9</td>
    <td rowspan="2">10</td>
  </tr>
  <tr>
    <td>11</td>
    <td>12</td>
  </tr>
</table>
```

Contrôle de la ligne 3 du tableau 2 : 6, 2 et 8 descendent du dessus, on écrit seulement 9 et 10. Total : 5.

## Partie 2 : presentation.html

::: enonce Énoncé
Ajouter un lien « présentez-vous » vers une page qui contient un formulaire : nom, prénom, adresse mail, téléphone, adresse, mot de passe, niveau d'étude, langages préférés, souhait, boutons Soumettre et Mettre à zéro.
:::

::: piege Pièges
- Les boutons **radio** d'un même groupe ont le **même `name`**, sinon on peut en cocher plusieurs.
- `for` du label = `id` du champ : un clic sur le texte active le champ.
- Sans `name`, la valeur n'est **pas envoyée** au serveur.
- « Inconnu » est grisé : c'est un `placeholder`, pas une `value`.
:::

```html
<form method="post" action="traitement.php">
  <fieldset>
    <legend>Vos coordonnées</legend>
    <label for="nom">Quel est votre nom ?</label><br>
    <input type="text" id="nom" name="nom" placeholder="Inconnu"><br>
    <label for="prenom">Quel est votre prénom ?</label><br>
    <input type="text" id="prenom" name="prenom" placeholder="Inconnu"><br>
    <label for="mail">Quel est votre adresse mail ?</label><br>
    <input type="email" id="mail" name="mail"><br>
    <label for="tel">Donnez votre numéro de téléphone</label><br>
    <input type="tel" id="tel" name="tel"><br>
    <label for="adresse">Donnez votre adresse</label><br>
    <textarea id="adresse" name="adresse" rows="8" cols="35"></textarea><br>
    <label for="mdp">Donnez votre mot de passe</label><br>
    <input type="password" id="mdp" name="mdp"><br>
    <label for="niveau">Donnez votre niveau d'étude</label><br>
    <select id="niveau" name="niveau">
      <option value="L1">L1</option>
      <option value="L2">L2</option>
      <option value="L3">L3</option>
    </select>

    <p>Quels sont vos langages préférés ?</p>
    <input type="checkbox" id="java" name="langages[]" value="java">
    <label for="java">JAVA</label><br>
    <input type="checkbox" id="c" name="langages[]" value="c">
    <label for="c">C</label><br>
    <input type="checkbox" id="cpp" name="langages[]" value="cpp">
    <label for="cpp">C++</label>
  </fieldset>

  <fieldset>
    <legend>Votre souhait</legend>
    <p>Faites un souhait que vous voudriez voir exaucé</p>
    <input type="radio" id="riche" name="souhait" value="riche">
    <label for="riche">Être riche</label><br>
    <input type="radio" id="celebre" name="souhait" value="celebre">
    <label for="celebre">Être célèbre</label><br>
    <input type="radio" id="malin" name="souhait" value="intelligent">
    <label for="malin">Être encore plus intelligent</label>
  </fieldset>

  <input type="submit" value="Soumettre">
  <input type="reset" value="Mettre à zéro">
</form>
```

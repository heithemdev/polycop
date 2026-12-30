# TD 1, introduction à la sécurité : corrigé

Énoncé 2024/2025 et corrigé pris en TD, remis au propre pour Polycop.

## Exercice 1

::: enonce Énoncé
Quelle catégorie de malware nécessite qu'un utilisateur le transporte d'un ordinateur à un autre ?
a. Ver   b. Rootkit   c. Adware   d. Virus
:::

**d. Virus.** Il s'attache à un fichier et se propage quand un utilisateur copie ou ouvre ce fichier. Un **ver**, lui, se propage tout seul par le réseau.

## Exercice 2

::: enonce Énoncé
Un utilisateur a téléchargé un programme gratuit de bulletins météo. Ce programme a aussi installé un malware qui donne à l'attaquant un accès illimité à la machine. Quel type de malware a été téléchargé ?
a. Virus   b. Ransomware   c. RAT   d. Cheval de Troie
:::

**c. RAT** (*Remote Access Trojan*). C'est un cheval de Troie particulier : il se cache dans un programme utile **et** il donne un accès à distance complet.

## Exercice 3

::: enonce Énoncé
Expliquer comment la non-répudiation contribue à la sécurité informatique.
:::

Elle **empêche une personne de nier** une action qu'elle a faite (envoi d'un message, signature, transaction), car il existe une **preuve** : signature numérique, certificat, journal horodaté. Elle permet de désigner un responsable en cas de litige.

## Exercice 4

::: enonce Énoncé
Suggérer des protections contre les ransomwares, les virus et le spam.
:::

| Attaque | Protections |
|---|---|
| **Ransomware** | Sauvegardes régulières sur un disque externe ou dans le cloud, déconnectées de la machine. Logiciels à jour. |
| **Virus** | Antivirus installé et à jour, analyses régulières du système, pas de fichier d'origine inconnue. |
| **Spam** | Filtre anti-spam, ne pas cliquer sur des liens douteux, ne pas publier son adresse. |

## Exercice 5

::: enonce Énoncé
Expliquer brièvement : (a) accessibilité, (b) pérennité, (c) authenticité, (d) imputabilité.
:::

| Objectif | Sens |
|---|---|
| **Accessibilité** | Les utilisateurs autorisés accèdent aux ressources et aux services dans un temps raisonnable. |
| **Pérennité** | Les données et les systèmes restent utilisables à long terme. |
| **Authenticité** | Les utilisateurs et les systèmes sont bien ceux qu'ils prétendent être. |
| **Imputabilité** | On peut identifier qui a fait chaque action dans le système. |

## Exercice 6

::: enonce Énoncé
Classer les attaques selon l'objectif de sécurité visé.
:::

| Attaque | Ce que fait l'attaquant | Objectif visé |
|---|---|---|
| **Snooping** | il lit des données sans autorisation | Confidentialité |
| **Traffic analysis** | il observe qui parle à qui, quand et combien | Confidentialité |
| **Masquerading** | il se fait passer pour quelqu'un d'autre | Authenticité |
| **Replaying** | il renvoie un message déjà capturé | Authenticité |
| **Repudiation** | il nie avoir envoyé ou reçu un message | Non-répudiation |
| **Modification** | il change le contenu d'un message | Intégrité |
| **Denial of service** | il rend le service indisponible | Disponibilité |

::: note Dans l'énoncé
« Traffic » et « analysis » sont numérotés séparément : c'est une seule attaque, *traffic analysis*.
:::

# Documentation : rapport Sécurité

## 1. Contexte

### `npm audit`

`npm audit` compare les dépendances installées d'un projet Node.js à une base publique d'avis de sécurité. Les identifiants **GHSA** correspondent à la *GitHub Advisory Database*.

## 2. Bonnes pratiques de sécurité

### Principe du moindre privilège

Chaque entité (utilisateur·ice, application, service) ne doit disposer que des droits minimaux nécessaires à son fonctionnement.

> **Pourquoi ?** Si l'application web est compromise, l'attaquant ne peut faire que ce que l'application peut faire, pas plus.

### Rotation des secrets

En production, les secrets doivent être changés **régulièrement** et **immédiatement** en cas de compromission suspectée. Un processus de rotation bien documenté participe à la résilience du système.

| Secret | Fréquence de rotation |
| --- | --- |
| `JWT_SECRET` | Tous les 90 jours en production |

### Le niveau de risques 

Le risque des dependances accepter est **moderate** au dela **hight**, **critical** ne sont pas accepter 

## 3. Commandes utiles

### Générer un secret JWT

| Longueur | Commande |
| --- | --- |
| 32 octets (64 caractères hex) | `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"` |
| 64 octets (128 caractères hex) | `node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"` |

> **Note :** `randomBytes(32)` produit 32 *octets*, soit 64 caractères en hexadécimal. Idem pour 64 octets

### Audit et gestion des dépendances

| Objectif | Commande |
| --- | --- |
| Voir les vulnérabilités | `npm audit` |
| Corriger automatiquement ce qui peut l'être | `npm audit fix` |
| Voir les packages obsolètes | `npm outdated` |
| Mettre à jour dans les contraintes SemVer du `package.json` | `npm update` |
| Mettre à jour un package spécifique (⚠️ *breaking changes* possibles) | `npm install express@latest` |
| Détecter les packages inutilisés | `npx depcheck` |

### Débogage

| Objectif | Commande |
| --- | --- |
| Trouver le commit qui a introduit un bug | `git bisect` |

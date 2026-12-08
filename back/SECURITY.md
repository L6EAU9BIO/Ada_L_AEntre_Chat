# Documentation : rapport `npm audit`
 
## Ce que c'est
 
`npm audit` est la commande qui compare les dépendances installées d'un projet Node.js à une base publique d'avis de sécurité (les identifiants **GHSA** sont ceux de GitHub Advisory Database).
 
Rapport : **19 vulnérabilités de sévérité modérée**, toutes issues de deux paquets : `glob` et `minimatch`. Les autres paquets (Jest, Babel, etc.) apparaissent uniquement parce qu'ils dépendent de ces deux-là.
 
---
 
## Les deux paquets en cause
 
### `glob` (versions ≤ 14.0.5)
 
Bibliothèque qui retrouve des fichiers à partir de motifs comme `src/**/*.js`.
 
| Avis | Description |
|---|---|
| GHSA-3g3m-2fjr-6pw4 | Une recherche annulée par `AbortSignal` peut continuer à parcourir le système de fichiers après l'annulation ou le timeout. |
| GHSA-qxr8-q827-836c | Les motifs d'exclusion `ignore` ne sont pas soumis à la limite `braceExpandMax` (limite d'expansion des accolades, ex. `{a,b,c}`), contrairement aux motifs `pattern`. |
| GHSA-c6wh-w8c3-cv3g | Un motif `ignore` absolu est ignoré sans avertissement quand le chemin `root`/`cwd` contient des accolades. |
 
### `minimatch` (versions 7.0.0 à 11.0.7)
 
Bibliothèque qui vérifie si un chemin correspond à un motif glob. `glob` s'en sert en interne.
 
| Avis | Description |
|---|---|
| GHSA-g3hv-75wg-m249 | Déni de service possible par amplification lors du traitement des « globparts » (segments d'un motif). |
| GHSA-c859-jr93-m5j4 | `minimatch.escape()` produit une chaîne qui correspond à plus ou moins que le texte littéral fourni. |
 
---
 
## Les paquets impactés indirectement
 
| Paquet | Rôle |
|---|---|
| `swagger-jsdoc` (6.3.0) | Génère une spécification OpenAPI/Swagger à partir des commentaires JSDoc. Dépend directement de `glob`. |
| `jest` et `jest-cli` | Framework de test et son interface en ligne de commande. |
| `@jest/core`, `@jest/reporters` | Cœur de Jest et production des rapports de test. |
| `jest-config`, `jest-runtime`, `jest-runner`, `jest-circus` | Configuration, exécution et orchestration des tests. |
| `jest-snapshot`, `@jest/expect`, `@jest/globals`, `jest-resolve-dependencies` | Tests par snapshots, assertions, variables globales et résolution des dépendances. |
| `@jest/transform`, `babel-jest` | Transformation du code avant exécution des tests. |
| `test-exclude` | Détermine quels fichiers sont exclus de la couverture de code. Dépend de `glob` et `minimatch`. |
| `babel-plugin-istanbul` | Instrumentation du code pour mesurer la couverture de tests. |
 
---
 
## Emplacements concernés
 
- `node_modules/glob`
- `node_modules/swagger-jsdoc/node_modules/glob`
- `node_modules/test-exclude/node_modules/glob`
- `node_modules/minimatch`
- `node_modules/test-exclude/node_modules/glob/node_modules/minimatch`
 
---
 
## Informations du rapport
 
- **Sévérité** : modérée (19 occurrences).
- **Correctif signalé par npm** : `npm audit fix --force`, qui installerait `swagger-jsdoc@6.2.8` et est marqué comme changement majeur (*breaking change*).
 
 <!-- Version original -->
# npm audit report

glob  <=14.0.5
Severity: moderate
Glob: AbortSignal cancellation bypass allows post-timeout filesystem traversal - https://github.com/advisories/GHSA-3g3m-2fjr-6pw4
Glob : `ignore` patterns lack the braceExpandMax limit applied to `pattern` - https://github.com/advisories/GHSA-qxr8-q827-836c
Glob: Absolute `ignore` pattern silently bypassed when `root`/`cwd` path contains braces - https://github.com/advisories/GHSA-c6wh-w8c3-cv3g
Depends on vulnerable versions of minimatch
fix available via `npm audit fix --force`
Will install swagger-jsdoc@6.2.8, which is a breaking change
node_modules/glob
node_modules/swagger-jsdoc/node_modules/glob
node_modules/test-exclude/node_modules/glob
  @jest/reporters  >=30.5.0
  Depends on vulnerable versions of @jest/transform
  Depends on vulnerable versions of glob
  node_modules/@jest/reporters
    @jest/core  >=30.5.0
    Depends on vulnerable versions of @jest/reporters
    Depends on vulnerable versions of @jest/transform
    Depends on vulnerable versions of jest-config
    Depends on vulnerable versions of jest-resolve-dependencies
    Depends on vulnerable versions of jest-runner
    Depends on vulnerable versions of jest-runtime
    Depends on vulnerable versions of jest-snapshot
    node_modules/@jest/core
      jest  >=30.5.0
      Depends on vulnerable versions of @jest/core
      Depends on vulnerable versions of jest-cli
      node_modules/jest
      jest-cli  >=30.5.0
      Depends on vulnerable versions of @jest/core
      Depends on vulnerable versions of jest-config
      node_modules/jest-cli
  jest-config  >=30.5.0
  Depends on vulnerable versions of babel-jest
  Depends on vulnerable versions of glob
  Depends on vulnerable versions of jest-circus
  Depends on vulnerable versions of jest-runner
  node_modules/jest-config
  jest-runtime  >=30.5.0
  Depends on vulnerable versions of @jest/globals
  Depends on vulnerable versions of @jest/transform
  Depends on vulnerable versions of glob
  Depends on vulnerable versions of jest-snapshot
  node_modules/jest-runtime
    jest-circus  >=30.5.0
    Depends on vulnerable versions of @jest/expect
    Depends on vulnerable versions of jest-runtime
    Depends on vulnerable versions of jest-snapshot
    node_modules/jest-circus
    jest-runner  >=30.5.0
    Depends on vulnerable versions of @jest/transform
    Depends on vulnerable versions of jest-runtime
    node_modules/jest-runner
  swagger-jsdoc  6.3.0
  Depends on vulnerable versions of glob
  node_modules/swagger-jsdoc
  test-exclude  >=7.0.0
  Depends on vulnerable versions of glob
  Depends on vulnerable versions of minimatch
  node_modules/test-exclude
    babel-plugin-istanbul  >=8.0.0
    Depends on vulnerable versions of test-exclude
    node_modules/babel-plugin-istanbul
      @jest/transform  >=30.5.0
      Depends on vulnerable versions of babel-plugin-istanbul
      node_modules/@jest/transform
        babel-jest  >=30.5.0
        Depends on vulnerable versions of @jest/transform
        Depends on vulnerable versions of babel-plugin-istanbul
        node_modules/babel-jest
        jest-snapshot  >=30.5.0
        Depends on vulnerable versions of @jest/transform
        node_modules/jest-snapshot
          @jest/expect  >=30.5.0
          Depends on vulnerable versions of jest-snapshot
          node_modules/@jest/expect
            @jest/globals  >=30.5.0
            Depends on vulnerable versions of @jest/expect
            node_modules/@jest/globals
          jest-resolve-dependencies  >=30.5.0
          Depends on vulnerable versions of jest-snapshot
          node_modules/jest-resolve-dependencies

minimatch  7.0.0 - 11.0.7
Severity: moderate
minimatch has potential denial of service via globparts amplification - https://github.com/advisories/GHSA-g3hv-75wg-m249
minimatch: minimatch.escape() output matches more or less than the literal input - https://github.com/advisories/GHSA-c859-jr93-m5j4
fix available via `npm audit fix --force`
Will install swagger-jsdoc@6.2.8, which is a breaking change
node_modules/minimatch
node_modules/test-exclude/node_modules/glob/node_modules/minimatch

19 moderate severity vulnerabilities
# Gaming Outlaws Launcher — Add-ons

# Language

**[🇫🇷 Lire en Français](#-français)** • **[🇬🇧 Read in English](#-english)**

---

Dépôt officiel des add-ons pour **Gaming Outlaws Launcher**.  
Official add-on repository for **Gaming Outlaws Launcher**.

Ce dépôt publie des paquets installables par **Paramètres → Add-ons**, plus des modèles à copier.  
This repository publishes packages the launcher can install from **Settings → Add-ons**, plus templates you can copy.

Les adresses brutes prévues sont :

```text
https://raw.githubusercontent.com/Draoolia/GO-Launcher-Addons/main/addons/<id>.zip
```

Elles répondent une fois ces fichiers présents sur la branche `main`.

---

## Français

### Ce que le launcher fait aujourd'hui

L'implémentation inspectée est celle du projet Gaming Outlaws Launcher :

| Chemin demandé | Dans le code |
| --- | --- |
| `src/main/services/addons-manager.ts` | Absent. Le gestionnaire est `src/main/services/addons.ts`, `addon-store.ts` et `addon-zip.ts`. |
| `window.GOAddonAPI` dans `src/renderer` | Absent. Aucun objet de ce nom n'est exposé au renderer. |
| `addons-export/` | Absent. |

Un add-on est un dossier lu depuis le **userData** de l'application en cours :

```text
<userData>/addons/<id>/manifest.json
<userData>/addons/<id>/<entry>
```

`<userData>` vaut `app.getPath("userData")`. Ce n'est pas un dossier fixe unique :

- lancement de développement : `%APPDATA%\gaming-outlaws-launcher\`
- exécutable installé : `%APPDATA%\Gaming Outlaws Launcher\`

Le bouton **Ouvrir le dossier Add-ons** ouvre le dossier de l'application qui tourne. L'état activé ou désactivé est dans `<userData>/addons-state.json`, **à côté** du dossier `addons`, pas dedans. Une clé absente signifie désactivé. Une installation neuve reste désactivée.

Le fichier `entry` (en pratique `index.js`) est **vérifié et copié**. Le launcher **ne l'exécute pas**. Le modèle créé par le bouton **Créer un modèle d'add-on** le dit dans le fichier lui-même.

Le filtre **Catalogue en ligne** affiche les add-ons **déjà installés** dont `type` vaut `catalogue`. Il ne télécharge pas `addons-catalog.json`. Ce fichier est l'index du dépôt GitHub, prêt pour un client futur.

### Créer un add-on

1. Copiez un dossier de `templates/`.
2. Changez `id` pour qu'il soit unique. Gardez les autres champs valides (règles plus bas).
3. Laissez `entry` à `index.js`, dans le même dossier que `manifest.json`.
4. Testez l'installation dans le launcher.
5. Zippez le paquet et proposez-le par pull request ou par issue.

Structure minimale :

```text
mon-extension/
  manifest.json
  index.js
```

Le zip peut contenir ces deux fichiers à la racine, ou **un seul** sous-dossier qui contient `manifest.json`. Le dossier installé prend le nom du champ `id`, pas le nom du fichier zip.

Exemple de manifeste accepté par `parseAddonManifest` :

```json
{
  "id": "mon-extension",
  "name": "Nom de l'extension",
  "author": "Auteur",
  "version": "1.0.0",
  "type": "generic",
  "description": "Description de la fonctionnalité ajoutée.",
  "entry": "index.js"
}
```

Les clés en plus sont ignorées. Un manifeste illisible ou hors limites est refusé (`invalid`).

#### Champs de `manifest.json`

| Champ | Règle réelle |
| --- | --- |
| `id` | Obligatoire. `a-z`, `0-9` et tirets, 1 à 64 caractères, commence par une lettre ou un chiffre. Il devient le nom du dossier. Il doit être égal au nom du dossier une fois installé. |
| `name` | Obligatoire. 1 à 80 caractères. Pas de caractère de contrôle. |
| `author` | Facultatif (chaîne vide acceptée). 80 caractères maximum. |
| `version` | Obligatoire. Exactement `X.Y.Z` avec des entiers, par exemple `1.0.0`. `1.0` et `1.0.0-beta` sont refusés. |
| `type` | Obligatoire. Une seule valeur : `metadata`, `library`, `generic`, `extension`, `catalogue`. |
| `description` | Facultative (chaîne vide acceptée). 400 caractères maximum. |
| `entry` | Obligatoire. Nom de fichier `.js` dans la racine de l'add-on, pas un chemin. Motif : une lettre ou un chiffre, puis lettres, chiffres, `.`, `_` ou `-`, et le suffixe `.js`. `index.js` est le nom attendu. `lib/index.js` et `../index.js` sont refusés. Le fichier doit exister, ne pas être un lien, et peser au plus 1 Mio. |

Filtres de l'onglet, après installation :

| Filtre | Types affichés |
| --- | --- |
| Tous | tous |
| Métadonnées | `metadata` |
| Bibliothèques | `library` |
| Extensions | `generic` et `extension` |
| Catalogue en ligne | `catalogue` |

#### `index.js`

Le seul contrat écrit par le launcher est celui-ci. Il n'est pas appelé.

```js
"use strict";

// Entry listed by manifest.json. The launcher does not execute this file.
module.exports = {
  activate(api) {
    if (api && typeof api.log === "function") api.log("mon-extension");
  },
  deactivate() {},
};
```

`activate` et `deactivate` sont un emplacement pour un hôte futur. Aujourd'hui, activer la carte ne lance pas ce module.

### Méthodes demandées pour `GOAddonAPI`

Ces noms ne sont pas des méthodes d'add-on. Les documenter comme appelables rendrait ce guide faux. Voici le résultat de l'inspection, et l'endroit où le **launcher lui-même** fait le travail équivalent.

#### `registerSettingsPage(...)`

Absente. Les pages de Paramètres sont compilées dans `src/renderer/src/pages/settings/settings.tsx`. L'onglet Add-ons est la section `part: "addons"`, sous Input. Un paquet installé ne peut pas y insérer une page.

#### `registerHudTile(...)`

Absente. Les tuiles GO HUD / Xbox Game Bar sont compilées dans `game-bar-widget/HudWidget.xaml` et `HudWidget.xaml.cs`. Les identifiants actuels sont `pad`, `screen`, `keyboard`, `monitor`, `fps`, `battery`, `rgb`, `end`, `autotdp`, `resolution`, `lossless`, `cpuboost`. Un add-on ne peut pas en ajouter.

#### `registerTelemetryProvider(...)`

Absente. Les capteurs CPU, GPU, ventilateurs et TDP sont lus par les services du launcher (`src/main/services/game-bar/` et le matériel ASUS du processus principal). Il n'y a pas de fournisseur branchable pour Intel, AMD, Legion ou ASUS.

#### `onGameLaunch(...)` et `onGameExit(...)`

Absentes. Le suivi de session est interne (`src/main/services/game-overlay/launcher-session.ts` et le contrôleur d'overlay). Aucun add-on n'est notifié.

#### `showToast(...)`

Absente pour les add-ons. L'interface utilise son propre magasin de toasts. Le preload expose `window.electron.showToastInMainWindow({ title, message?, type, duration? })` avec `type` égal à `success`, `error` ou `warning`. Cet appel appartient à l'application, pas à un `index.js` d'add-on, et cet `index.js` n'est de toute façon pas exécuté.

#### `getLibrary()`

Absente pour les add-ons. Le preload expose `window.electron.getLibrary(includeConcealed = false)` pour l'interface. Ce n'est pas une méthode de `GOAddonAPI`, et un add-on ne peut pas l'appeler.

### Tester en local

1. Ouvrez **Paramètres → Add-ons** (sous Input / Saisie). Si l'onglet manque, le processus lancé date d'avant cette page : relancez l'application.
2. **Installer (.zip / Dossier)**, puis **Archive .zip** ou **Dossier**. Windows ouvre un sélecteur de fichiers **ou** un sélecteur de dossier, pas les deux dans la même boîte.
3. La carte apparaît, interrupteur sur **Désactivé**.
4. **Activé** écrit `"<id>": true` dans `addons-state.json`. Le script n'est pas lancé.
5. **Supprimer**, puis **Confirmer**, retire le dossier et la clé d'état.

Limites du zip et de la copie de dossier (`addon-zip.ts`, `addon-store.ts`) :

- compression **store** (méthode 0) ou **deflate** (méthode 8) ;
- 400 fichiers maximum, 32 Mio décompressés au total, 8 Mio par fichier, archive d'au plus 48 Mio ;
- manifeste d'au plus 64 000 caractères ;
- profondeur de dossier 8 à la copie ;
- `node_modules`, `.git`, `__MACOSX` et `.DS_Store` sont ignorés ;
- liens, chemins absolus, segments `..`, zip chiffré et zip64 sont refusés.

Pour zipper sous PowerShell, placez-vous **dans** le dossier de l'add-on afin que `manifest.json` soit à la racine de l'archive :

```powershell
Compress-Archive -Path manifest.json, index.js -DestinationPath ..\mon-extension.zip -Force
```

### Proposer un add-on sur ce dépôt

1. Forkez [Draoolia/GO-Launcher-Addons](https://github.com/Draoolia/GO-Launcher-Addons).
2. Ajoutez `addons/<id>.zip`.
3. Ajoutez une entrée dans `addons-catalog.json` avec les mêmes champs que le manifeste, plus `download` :

```text
https://raw.githubusercontent.com/Draoolia/GO-Launcher-Addons/main/addons/<id>.zip
```

4. Ouvrez une pull request vers `main`, ou une issue avec le formulaire [`.github/ISSUE_TEMPLATE/submit-addon.md`](.github/ISSUE_TEMPLATE/submit-addon.md).

Après le merge, le launcher pourra installer le zip à la main. Il n'ira pas le chercher seul tant qu'aucun client du catalogue en ligne n'est branché sur ce JSON.

### Contenu de ce dépôt

| Chemin | Rôle |
| --- | --- |
| `addons-catalog.json` | Index GitHub. Pas encore lu par l'onglet Catalogue en ligne. |
| `templates/starter-generic/` | Modèle `type: generic`, même forme que le bouton du launcher. |
| `templates/starter-hardware-hud/` | Modèle `type: extension`. Commentaires sur le HUD et les capteurs **déjà compilés** dans le launcher. |
| `templates/starter-metadata/` | Modèle `type: metadata`. |
| `addons/lossless-scaling.zip` | Fiche installable. Lossless Scaling reste la page déjà présente dans les Paramètres. |
| `addons/asus-rog-control.zip` | Fiche installable. Le contrôle ASUS reste la page Appareil ASUS. |
| `addons/session-timer-toast.zip` | Fiche installable. Aucun toast n'est émis, car `index.js` n'est pas exécuté. |

Les trois archives s'installent par **Installer → Archive .zip**. Elles démarrent désactivées. Leur `index.js` reprend le modèle non exécuté du launcher.

---

## English

### What the launcher does today

Inspected implementation in Gaming Outlaws Launcher:

| Requested path | In the source |
| --- | --- |
| `src/main/services/addons-manager.ts` | Missing. The manager is `src/main/services/addons.ts`, `addon-store.ts`, and `addon-zip.ts`. |
| `window.GOAddonAPI` in `src/renderer` | Missing. The renderer does not expose that object. |
| `addons-export/` | Missing. |

An add-on is a folder under the running app's **userData**:

```text
<userData>/addons/<id>/manifest.json
<userData>/addons/<id>/<entry>
```

`<userData>` is `app.getPath("userData")`:

- development: `%APPDATA%\gaming-outlaws-launcher\`
- installed executable: `%APPDATA%\Gaming Outlaws Launcher\`

**Open the Add-ons folder** opens the folder of the app that is running. Enabled state lives in `<userData>/addons-state.json`, **beside** the `addons` directory. A missing key means disabled. A new install stays disabled.

The `entry` file (usually `index.js`) is **checked and copied**. The launcher **does not execute it**. The in-app **Create an add-on template** button writes that sentence into the file.

The **Online catalogue** filter lists **installed** add-ons whose `type` is `catalogue`. It does not download `addons-catalog.json`. That file is the GitHub index, ready for a future client.

### Create an add-on

1. Copy a folder from `templates/`.
2. Set a unique `id`. Keep every other field inside the rules below.
3. Keep `entry` as `index.js`, next to `manifest.json`.
4. Install it in the launcher.
5. Zip the package and send a pull request or an issue.

Minimum layout:

```text
my-extension/
  manifest.json
  index.js
```

The zip may store both files at the archive root, or inside **one** subdirectory that contains `manifest.json`. The installed folder name is the `id` field, not the zip file name.

Manifest accepted by `parseAddonManifest`:

```json
{
  "id": "mon-extension",
  "name": "Nom de l'extension",
  "author": "Auteur",
  "version": "1.0.0",
  "type": "generic",
  "description": "Description de la fonctionnalité ajoutée.",
  "entry": "index.js"
}
```

Unknown keys are ignored. A manifest that fails these rules is rejected (`invalid`).

#### `manifest.json` fields

| Field | Real rule |
| --- | --- |
| `id` | Required. `a-z`, `0-9`, and hyphens, 1 to 64 characters, starting with a letter or digit. It becomes the folder name and must match that folder after install. |
| `name` | Required. 1 to 80 characters. No control characters. |
| `author` | Optional (empty string allowed). 80 characters maximum. |
| `version` | Required. Exactly `X.Y.Z` with integers, for example `1.0.0`. `1.0` and `1.0.0-beta` are rejected. |
| `type` | Required. One of `metadata`, `library`, `generic`, `extension`, `catalogue`. |
| `description` | Optional (empty string allowed). 400 characters maximum. |
| `entry` | Required. A `.js` file name in the add-on root, not a path. Pattern: a letter or digit, then letters, digits, `.`, `_`, or `-`, then `.js`. `index.js` is the expected name. `lib/index.js` and `../index.js` are rejected. The file must exist, must not be a link, and must be at most 1 MiB. |

Filters after install:

| Filter | Types shown |
| --- | --- |
| All | every type |
| Metadata | `metadata` |
| Libraries | `library` |
| Extensions | `generic` and `extension` |
| Online catalogue | `catalogue` |

#### `index.js`

The only entry the launcher writes is below. It is never called.

```js
"use strict";

// Entry listed by manifest.json. The launcher does not execute this file.
module.exports = {
  activate(api) {
    if (api && typeof api.log === "function") api.log("mon-extension");
  },
  deactivate() {},
};
```

`activate` and `deactivate` are a slot for a future host. Turning the card on does not load this module.

### Requested `GOAddonAPI` methods

These names are not add-on methods. Documenting them as callable would make this guide wrong. Inspection result, and where the **launcher itself** does the similar work:

#### `registerSettingsPage(...)`

Missing. Settings pages are compiled in `src/renderer/src/pages/settings/settings.tsx`. The Add-ons tab is the section `part: "addons"`, under Input. An installed package cannot insert a page.

#### `registerHudTile(...)`

Missing. GO HUD / Xbox Game Bar tiles are compiled in `game-bar-widget/HudWidget.xaml` and `HudWidget.xaml.cs`. Current ids: `pad`, `screen`, `keyboard`, `monitor`, `fps`, `battery`, `rgb`, `end`, `autotdp`, `resolution`, `lossless`, `cpuboost`. An add-on cannot add one.

#### `registerTelemetryProvider(...)`

Missing. CPU, GPU, fan, and TDP sensors are read by launcher services (`src/main/services/game-bar/` and the main-process ASUS hardware path). There is no pluggable provider for Intel, AMD, Legion, or ASUS.

#### `onGameLaunch(...)` and `onGameExit(...)`

Missing. Session tracking is internal (`src/main/services/game-overlay/launcher-session.ts` and the overlay controller). No add-on is notified.

#### `showToast(...)`

Missing for add-ons. The UI uses its own toast store. Preload exposes `window.electron.showToastInMainWindow({ title, message?, type, duration? })` where `type` is `success`, `error`, or `warning`. That call belongs to the application, not to an add-on `index.js`, and that file is not executed anyway.

#### `getLibrary()`

Missing for add-ons. Preload exposes `window.electron.getLibrary(includeConcealed = false)` for the UI. It is not a `GOAddonAPI` method, and an add-on cannot call it.

### Test locally

1. Open **Settings → Add-ons** (under Input). If the tab is missing, the running process is older than this page: restart the app.
2. Choose **Install (.zip / Folder)**, then **Zip archive** or **Folder**. Windows shows a file picker **or** a folder picker, not both in one dialog.
3. The card appears with the switch **Disabled**.
4. **Enabled** writes `"<id>": true` in `addons-state.json`. The script does not run.
5. **Delete**, then **Confirm**, removes the folder and the state key.

Zip and folder-copy limits (`addon-zip.ts`, `addon-store.ts`):

- **store** (method 0) or **deflate** (method 8);
- 400 files, 32 MiB uncompressed total, 8 MiB per file, zip container at most 48 MiB;
- manifest at most 64,000 characters;
- copy depth 8;
- `node_modules`, `.git`, `__MACOSX`, and `.DS_Store` are skipped;
- links, absolute paths, `..` segments, encrypted zips, and zip64 are rejected.

From PowerShell, run the command **inside** the add-on folder so `manifest.json` sits at the archive root:

```powershell
Compress-Archive -Path manifest.json, index.js -DestinationPath ..\my-extension.zip -Force
```

### Submit an add-on to this repository

1. Fork [Draoolia/GO-Launcher-Addons](https://github.com/Draoolia/GO-Launcher-Addons).
2. Add `addons/<id>.zip`.
3. Add an `addons-catalog.json` entry with the same fields as the manifest, plus `download`:

```text
https://raw.githubusercontent.com/Draoolia/GO-Launcher-Addons/main/addons/<id>.zip
```

4. Open a pull request to `main`, or an issue with [`.github/ISSUE_TEMPLATE/submit-addon.md`](.github/ISSUE_TEMPLATE/submit-addon.md).

After the merge, the launcher can install the zip by hand. It will not fetch it until an online-catalog client is wired to this JSON.

### Repository map

| Path | Role |
| --- | --- |
| `addons-catalog.json` | GitHub index. The Online catalogue tab does not read it yet. |
| `templates/starter-generic/` | `type: generic` template, same shape as the in-app button. |
| `templates/starter-hardware-hud/` | `type: extension` template. Comments point at the HUD and sensors **already compiled** into the launcher. |
| `templates/starter-metadata/` | `type: metadata` template. |
| `addons/lossless-scaling.zip` | Installable record. Lossless Scaling stays the built-in Settings page. |
| `addons/asus-rog-control.zip` | Installable record. ASUS control stays the built-in ASUS device page. |
| `addons/session-timer-toast.zip` | Installable record. No toast is shown, because `index.js` is not executed. |

Install the three archives with **Install → Zip archive**. They start disabled. Their `index.js` files use the launcher's non-executed template.

# Gaming Outlaws Launcher — Add-ons

# Language

**[🇫🇷 Lire en Français](#français)** • **[🇬🇧 Read in English](#english)**

---

Dépôt officiel des add-ons pour **Gaming Outlaws Launcher**, installables en 1 clic depuis **Catalogue → Source → Add-ons** ou manuellement via **Paramètres → Add-ons**.  

---

## Français

### Structure d'un Add-on

Un add-on est un dossier (ou une archive `.zip` contenant ces deux fichiers à la racine) :

```text
mon-addon/
├── manifest.json
└── index.js
```

#### Exemple de `manifest.json`
```json
{
  "id": "mon-addon",
  "name": "Mon Add-on",
  "author": "VotrePseudo",
  "version": "1.0.0",
  "type": "extension",
  "description": "Courte description de l'add-on.",
  "entry": "index.js"
}
```
* **`id`** : lettres minuscules `a-z`, chiffres `0-9` et tirets `-` uniquement (1 à 64 caractères).
* **`version`** : format exact `X.Y.Z` (ex: `1.0.0`).
* **`type`** : `extension`, `generic`, `metadata`, `library` ou `catalogue`.
* **`entry`** : nom du fichier `.js` à la racine (ex: `index.js`, max 1 Mio).

---

### API disponible dans `index.js` (`activate(api)`)

#### 1. Créer une page dans Paramètres (`api.registerSettingsPage`)
Permet à n'importe quel créateur (Intel, AMD Ryzen, Lenovo Legion, MSI Claw, utilitaires) d'ajouter une page native dans **Paramètres** (navigable à la manette, au clavier et à la souris) :

```javascript
"use strict";

module.exports = {
  activate(api) {
    let boostEnabled = true;
    let tdpLimit = 15;
    let activeProfile = "Balanced";

    api.registerSettingsPage({
      id: "hardware-tuning",
      title: "Hardware Control",
      render(context) {
        // context contient { addonId, pageId }
        // render() doit retourner l'objet de manière synchrone
        return {
          sections: [
            {
              title: "Performance & TDP",
              description: "Réglages matériels personnalisés",
              controls: [
                {
                  type: "toggle",
                  id: "boost",
                  label: "CPU Boost",
                  value: boostEnabled,
                  onChange(val) {
                    boostEnabled = Boolean(val);
                  }
                },
                {
                  type: "slider",
                  id: "tdp",
                  label: "Limite TDP (W)",
                  min: 5,
                  max: 35,
                  step: 1,
                  unit: "W",
                  value: tdpLimit,
                  onChange(val) {
                    tdpLimit = Number(val);
                  }
                },
                {
                  type: "select",
                  id: "profile",
                  label: "Profil actif",
                  options: ["Silent", "Balanced", "Turbo"],
                  value: activeProfile,
                  onChange(val) {
                    activeProfile = String(val);
                  }
                },
                {
                  type: "button",
                  id: "apply",
                  label: "Appliquer maintenant",
                  variant: "primary",
                  async onClick() {
                    // Les promesses sont attendues jusqu'à 2s puis la page est rafraîchie
                  }
                },
                {
                  type: "info",
                  label: "Profil sélectionné",
                  value: `${activeProfile} • ${tdpLimit}W`
                }
              ]
            }
          ]
        };
      }
    });
  }
};
```
*(Note : les pages internes `{ page: "asus" }` et `{ page: "lossless" }` sont réservées aux add-ons officiels `asus-rog-control` et `lossless-scaling`.)*

#### 2. Ajouter une tuile dans GO HUD & Xbox Game Bar (`api.registerHudTile`)
```javascript
api.registerHudTile({
  id: "custom-profile",
  title: "Power Profile",
  subtitle: "Balanced",
  icon: "power",
  section: "power",
  onClick() {
    // Action exécutée au clic dans GO HUD ou Game Bar
  },
  getState() {
    return { subtitle: "Turbo", active: true };
  }
});
```

#### 3. Autres hooks disponibles
* **`api.registerTelemetryProvider(() => ({ cpuTemp, gpuTemp, cpuFanRpm, gpuFanRpm, tdpWatts }))`** : alimente les capteurs affichés dans **GO HUD**.
* **`api.onGameLaunch((game) => ...)` / `api.onGameExit((game) => ...)`** : réagit au démarrage et à l'arrêt d'un jeu.

---

### Proposer un add-on sur ce dépôt

1. Empaquetez `manifest.json` et `index.js` directement à la racine d'un fichier `addons/<id>.zip`.
2. Ajoutez une entrée dans `addons-catalog.json` pointant vers `https://githubusercontent.com<id>.zip`.
3. Ouvrez une Pull Request ou une Issue sur [Draoolia/GO-Launcher-Addons](https://github.com).

---

## English

Official add-on repository for **Gaming Outlaws Launcher**, installable in 1 click from **Catalogue → Source → Add-ons** or manually via **Settings → Add-ons**.

### Add-on Structure

An add-on is a folder (or a `.zip` archive with both files at its root):

```text
my-addon/
├── manifest.json
└── index.js
```

#### `manifest.json` Example
```json
{
  "id": "my-addon",
  "name": "My Add-on",
  "author": "YourHandle",
  "version": "1.0.0",
  "type": "extension",
  "description": "Short description of the add-on.",
  "entry": "index.js"
}
```
* **`id`**: lowercase `a-z`, digits `0-9`, and hyphens `-` only (1 to 64 characters).
* **`version`**: strict `X.Y.Z` format (e.g. `1.0.0`).
* **`type`**: `extension`, `generic`, `metadata`, `library`, or `catalogue`.
* **`entry`**: `.js` file name at the add-on root (e.g. `index.js`, max 1 MiB).

---

### Available API in `index.js` (`activate(api)`)

#### 1. Add a Native Settings Page (`api.registerSettingsPage`)
Allows any third-party creator (Intel, AMD Ryzen, Lenovo Legion, MSI Claw, utilities) to render a native **Settings** page fully navigable with controller, keyboard, and mouse:

```javascript
"use strict";

module.exports = {
  activate(api) {
    let boostEnabled = true;
    let tdpLimit = 15;
    let activeProfile = "Balanced";

    api.registerSettingsPage({
      id: "hardware-tuning",
      title: "Hardware Control",
      render(context) {
        // context provides { addonId, pageId }
        // render() must return the schema synchronously
        return {
          sections: [
            {
              title: "Performance & TDP",
              description: "Custom hardware controls",
              controls: [
                {
                  type: "toggle",
                  id: "boost",
                  label: "CPU Boost",
                  value: boostEnabled,
                  onChange(val) {
                    boostEnabled = Boolean(val);
                  }
                },
                {
                  type: "slider",
                  id: "tdp",
                  label: "TDP Limit (W)",
                  min: 5,
                  max: 35,
                  step: 1,
                  unit: "W",
                  value: tdpLimit,
                  onChange(val) {
                    tdpLimit = Number(val);
                  }
                },
                {
                  type: "select",
                  id: "profile",
                  label: "Active Profile",
                  options: ["Silent", "Balanced", "Turbo"],
                  value: activeProfile,
                  onChange(val) {
                    activeProfile = String(val);
                  }
                },
                {
                  type: "button",
                  id: "apply",
                  label: "Apply Now",
                  variant: "primary",
                  async onClick() {
                    // Promises are awaited up to 2s before the page refreshes
                  }
                },
                {
                  type: "info",
                  label: "Selected Profile",
                  value: `${activeProfile} • ${tdpLimit}W`
                }
              ]
            }
          ]
        };
      }
    });
  }
};
```
*(Note: internal `{ page: "asus" }` and `{ page: "lossless" }` views are reserved for the official `asus-rog-control` and `lossless-scaling` add-ons.)*

#### 2. Add a GO HUD & Xbox Game Bar Tile (`api.registerHudTile`)
```javascript
api.registerHudTile({
  id: "custom-profile",
  title: "Power Profile",
  subtitle: "Balanced",
  icon: "power",
  section: "power",
  onClick() {
    // Action triggered on click in GO HUD or Game Bar
  },
  getState() {
    return { subtitle: "Turbo", active: true };
  }
});
```

#### 3. Additional Hooks
* **`api.registerTelemetryProvider(() => ({ cpuTemp, gpuTemp, cpuFanRpm, gpuFanRpm, tdpWatts }))`**: feeds live sensors into **GO HUD**.
* **`api.onGameLaunch((game) => ...)` / `api.onGameExit((game) => ...)`**: runs callbacks when a game starts or exits.

---

### Submit an Add-on

1. Package `manifest.json` and `index.js` directly at the root of `addons/<id>.zip`.
2. Add an entry in `addons-catalog.json` pointing to `https://githubusercontent.com<id>.zip`.
3. Open a Pull Request or Issue on [Draoolia/GO-Launcher-Addons](https://github.com).

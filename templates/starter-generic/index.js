"use strict";

// Entry listed by manifest.json. The launcher does not execute this file.
// Point d'entrée listé par manifest.json. Le launcher n'exécute pas ce fichier.
//
// Copiez ce dossier, changez l'id du manifeste, puis installez-le par
// Paramètres → Add-ons → Installer → Dossier, ou zippez manifest.json et index.js.
// Copy this folder, change the manifest id, then install it from
// Settings → Add-ons → Install → Folder, or zip manifest.json and index.js.
module.exports = {
  activate(api) {
    if (api && typeof api.log === "function") api.log("starter-generic");
  },
  deactivate() {},
};

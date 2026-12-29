"use strict";

// Entry listed by manifest.json. The launcher does not execute this file.
// Point d'entrée listé par manifest.json. Le launcher n'exécute pas ce fichier.
//
// type "metadata" sert au filtre Métadonnées / Metadata.
// Il n'ajoute pas une source de jaquettes ou de synopsis tant que le launcher
// n'exécute pas ce fichier.
// type "metadata" is for the Metadata filter.
// It does not add a cover or synopsis source while this file stays unexecuted.
module.exports = {
  activate(api) {
    if (api && typeof api.log === "function") api.log("starter-metadata");
  },
  deactivate() {},
};

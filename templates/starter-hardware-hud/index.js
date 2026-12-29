"use strict";

// Entry listed by manifest.json. The launcher does not execute this file.
// Point d'entrée listé par manifest.json. Le launcher n'exécute pas ce fichier.
//
// Il n'existe pas de window.GOAddonAPI, ni de registerSettingsPage,
// registerHudTile ou registerTelemetryProvider.
// There is no window.GOAddonAPI, and no registerSettingsPage,
// registerHudTile, or registerTelemetryProvider.
//
// Le HUD et les capteurs déjà livrés avec le launcher :
// HUD and sensors already shipped with the launcher:
// - game-bar-widget/HudWidget.xaml
// - game-bar-widget/HudWidget.xaml.cs (TileIds)
// - src/main/services/game-bar/
// - page ASUS : src/renderer/src/pages/settings/asus-device-settings.tsx
//
// Changer ces fichiers demande une modification du launcher, pas un add-on.
// Changing them means a launcher change, not an add-on.
module.exports = {
  activate(api) {
    if (api && typeof api.log === "function") api.log("starter-hardware-hud");
  },
  deactivate() {},
};

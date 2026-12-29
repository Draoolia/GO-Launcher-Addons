"use strict";

module.exports = {
  activate(api) {
    api.registerCatalogSource({
      id: "example-source",
      name: "Example source",
      async fetchGames() {
        const response = await fetch("https://example.com/games.json");
        const payload = await response.json();
        if (!payload || !Array.isArray(payload.games)) return [];
        return payload.games;
      },
    });
  },
};

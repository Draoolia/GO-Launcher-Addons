"use strict";

module.exports = {
  activate(api) {
    api.registerSettingsPage({
      id: "starter",
      title: "Starter",
      icon: "gear",
      order: 80,
      render() {
        return { text: "Starter add-on" };
      },
    });
    api.registerHudTile({
      id: "starter-note",
      title: "Starter",
      subtitle: "Ready",
      icon: "dot",
      section: "addon",
      getState() {
        return { subtitle: "Ready" };
      },
    });
    api.registerTelemetryProvider(function () {
      return {};
    });
  },
};

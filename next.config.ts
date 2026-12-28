import type { NextConfig } from "next";

/** Les anciennes adresses .html restent valides. */
const config: NextConfig = {
  async redirects() {
    return [
      { source: "/index.html", destination: "/", permanent: true },
      { source: "/plat.html", has: [{ type: "query", key: "id", value: "(?<id>[a-z0-9-]+)" }], destination: "/plat/:id", permanent: true },
      { source: "/plat.html", destination: "/menu", permanent: true },
      { source: "/:page(menu|a-propos|commande|reservation|contact)\\.html", destination: "/:page", permanent: true },
    ];
  },
};

export default config;

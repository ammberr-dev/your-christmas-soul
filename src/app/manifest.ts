import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "The Christmas Within 2026",
    short_name: "Christmas Within",
    description:
      "An interactive Christmas story in thirteen questions. Discover your Christmas Soul.",
    start_url: "/",
    display: "standalone",
    background_color: "#070a14",
    theme_color: "#070a14",
    orientation: "portrait",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
      { src: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  };
}

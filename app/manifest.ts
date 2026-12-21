import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "BloomStory — Send Something Beautiful",
    short_name: "BloomStory",
    description:
      "Create a beautiful digital bouquet, write a personal message, and send it to someone special. Free, no account required.",
    start_url: "/",
    scope: "/",
    id: "/",
    lang: "en",
    display: "standalone",
    background_color: "#faf6ef",
    theme_color: "#8c1f2e",
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/favicon.ico", sizes: "any", type: "image/x-icon" },
    ],
  };
}

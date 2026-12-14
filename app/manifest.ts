import type { MetadataRoute } from "next";

// Web app manifest. Makes the site installable and is the basis of the
// Android app (a Trusted Web Activity in android/), which opens this site
// full-screen. Keep colours in sync with android/app/src/main/res/values/colors.xml.
export default function manifest(): MetadataRoute.Manifest {
  return {
    id: "/",
    name: "SYNERGIC BOND — Chemistry OS",
    short_name: "Synergic Bond",
    description:
      "The Chemistry Operating System for NEET, JEE, Olympiad and GATE. AI-powered, expert-built.",
    start_url: "/",
    scope: "/",
    display: "standalone",
    orientation: "any",
    background_color: "#060708",
    theme_color: "#060708",
    categories: ["education"],
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/icons/maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}

export const dynamic = "force-static";

export default function manifest() {
  return {
    name: "Chetan Shrestha | AI/ML Engineer",
    short_name: "Chetan S.",
    description: "Portfolio of Chetan Shrestha, AI/ML engineer and MS in Artificial Intelligence student.",
    start_url: "/",
    display: "standalone",
    background_color: "#07070c",
    theme_color: "#7c3aed",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}

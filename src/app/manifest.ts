import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Copycat Crowd",
    short_name: "Copycat Crowd",
    description: "Copy the leader. Don't mess up! A free 3D multiplayer party game for Android.",
    start_url: "/",
    display: "standalone",
    background_color: "#fff7e6",
    theme_color: "#ff5d8f",
    icons: [
      { src: "/icon.png", sizes: "512x512", type: "image/png" },
      { src: "/apple-icon.png", sizes: "180x180", type: "image/png" },
    ],
    related_applications: [{ platform: "play", url: "https://play.google.com/store/apps/details?id=com.hasan.copycatcrowd", id: "com.hasan.copycatcrowd" }],
  };
}

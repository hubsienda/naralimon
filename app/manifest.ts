import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Naralimon",
    short_name: "Naralimon",
    description: "Algo extraordinario está tomando forma. Una nueva etapa de Naralimon, muy pronto.",
    start_url: "/",
    display: "standalone",
    background_color: "#fff8e9",
    theme_color: "#252525",
    icons: [{ src: "/logo/favicon.png", sizes: "any", type: "image/png" }],
  };
}

import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Prasanth Kathi — Web Developer & Software / AI Engineer",
    short_name: "Prasanth Kathi",
    description:
      "Portfolio of Prasanth Kathi — Full-Stack Web Developer & AI Engineer in Kakinada, Andhra Pradesh.",
    start_url: "/",
    display: "standalone",
    background_color: "#F4F1EA",
    theme_color: "#181816",
  };
}

import { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: "https://mercurionconsulting.com", lastModified: new Date(), changeFrequency: "monthly", priority: 1 },
    { url: "https://mercurionconsulting.com/contact", lastModified: new Date(), changeFrequency: "monthly", priority: 0.9 },
  ];
}

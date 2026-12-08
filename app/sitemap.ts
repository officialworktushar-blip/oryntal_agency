import type { MetadataRoute } from "next";
import { caseStudies } from "@/lib/content/caseStudies";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://oryntal.com";
  const lastModified = new Date();

  const routes = [
    { path: "", priority: 1, changeFrequency: "weekly" as const },
    { path: "/packages", priority: 0.9, changeFrequency: "weekly" as const },
    { path: "/services", priority: 0.9, changeFrequency: "weekly" as const },
    { path: "/ai-agents", priority: 0.9, changeFrequency: "weekly" as const },
    { path: "/digital-workforce", priority: 0.9, changeFrequency: "weekly" as const },
    { path: "/products", priority: 0.9, changeFrequency: "weekly" as const },
    { path: "/process", priority: 0.7, changeFrequency: "monthly" as const },
    { path: "/contact", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/legal/terms", priority: 0.3, changeFrequency: "yearly" as const },
    { path: "/legal/privacy", priority: 0.3, changeFrequency: "yearly" as const },
    {
      path: "/legal/third-party-fees",
      priority: 0.3,
      changeFrequency: "yearly" as const,
    },
    { path: "/legal/refunds", priority: 0.3, changeFrequency: "yearly" as const },
  ];

  const caseStudyRoutes: MetadataRoute.Sitemap = caseStudies.map((study) => ({
    url: `${base}/case-studies/${study.slug}`,
    lastModified: new Date(study.dateISO),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [
    ...routes.map((route) => ({
      url: `${base}${route.path}`,
      lastModified,
      changeFrequency: route.changeFrequency,
      priority: route.priority,
    })),
    ...caseStudyRoutes,
  ];
}

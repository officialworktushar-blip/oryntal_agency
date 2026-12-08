import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CaseStudyDetail from "@/components/case-studies/CaseStudyDetail";
import {
  caseStudies,
  caseStudyBySlug,
  sortedCaseStudies,
  type CaseStudy,
} from "@/lib/content/caseStudies";

type PageProps = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return caseStudies.map((study) => ({ slug: study.slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const study = caseStudyBySlug(slug);

  if (!study) return {};

  return {
    title: study.metaTitle,
    description: study.metaDescription,
    keywords: study.keywords,
    alternates: { canonical: `/case-studies/${slug}` },
    openGraph: {
      title: study.metaTitle,
      description: study.metaDescription,
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title: study.metaTitle,
      description: study.metaDescription,
    },
  };
}

export default async function Page({ params }: PageProps) {
  const { slug } = await params;
  const study = caseStudyBySlug(slug);

  if (!study) notFound();

  const related: CaseStudy[] = sortedCaseStudies()
    .filter((item) => item.slug !== study.slug)
    .slice(0, 2);

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: study.title,
    description: study.metaDescription,
    datePublished: study.dateISO,
    keywords: study.keywords.join(", "),
    author: { "@type": "Organization", name: "ORYNTAL" },
    publisher: { "@type": "Organization", name: "ORYNTAL" },
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: "/",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Case Studies",
        item: "/case-studies",
      },
      {
        "@type": "ListItem",
        position: 3,
        name: study.title,
        item: `/case-studies/${study.slug}`,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <CaseStudyDetail study={study} related={related} />
    </>
  );
}

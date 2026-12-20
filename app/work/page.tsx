import type { Metadata } from "next";
import WorkGallery from "@/components/WorkGallery";
import { getCaseStudies, sortCaseStudies } from "@/lib/case-studies";
import { SITE_URL } from "@/lib/site-url";

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: "Work",
    alternates: { canonical: "/work" },
    description:
      "Enterprise UX and product design work by Abdul Kaleem across AI-assisted systems, SaaS platforms, operations and client projects.",
    openGraph: {
      title: "Work | Abdul Kaleem",
      description:
        "Enterprise UX and product design work across AI-assisted systems, SaaS platforms and operational products.",
      type: "website",
      url: new URL("/work", SITE_URL),
      siteName: "Abdul Kaleem — UX Portfolio",
      images: ["/opengraph-image"],
    },
  };
}

export default async function WorkPage() {
  const caseStudies = sortCaseStudies(await getCaseStudies());
  return <WorkGallery caseStudies={caseStudies} />;
}

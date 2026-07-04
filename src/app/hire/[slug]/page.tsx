import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  getHirePageBySlug,
  getHirePageSlugs,
} from "@/lib/data";
import { hirePageToPageConfig, generateConfigMetadata } from "@/lib/seo-page-data";
import { SEOPageTemplate } from "@/components/templates/seo-page-template";

export function generateStaticParams() {
  return getHirePageSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const hirePage = getHirePageBySlug(slug);
  if (!hirePage) return {};

  const config = hirePageToPageConfig(hirePage);
  return generateConfigMetadata(config);
}

export default async function HirePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const hirePage = getHirePageBySlug(slug);
  if (!hirePage) notFound();

  const config = hirePageToPageConfig(hirePage);

  return <SEOPageTemplate config={config} />;
}

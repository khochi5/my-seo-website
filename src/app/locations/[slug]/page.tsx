import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  getLocationBySlug,
  getLocationSlugs,
} from "@/lib/data";
import { locationToPageConfig, generateConfigMetadata } from "@/lib/seo-page-data";
import { SEOPageTemplate } from "@/components/templates/seo-page-template";

export function generateStaticParams() {
  return getLocationSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const location = getLocationBySlug(slug);
  if (!location) return {};

  const config = locationToPageConfig(location);
  return generateConfigMetadata(config);
}

export default async function LocationPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const location = getLocationBySlug(slug);
  if (!location) notFound();

  const config = locationToPageConfig(location);

  return <SEOPageTemplate config={config} />;
}

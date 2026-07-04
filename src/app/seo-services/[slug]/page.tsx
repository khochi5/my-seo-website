import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  getServiceBySlug,
  getServiceSlugs,
} from "@/lib/data";
import { serviceToPageConfig, generateConfigMetadata } from "@/lib/seo-page-data";
import { SEOPageTemplate } from "@/components/templates/seo-page-template";

export function generateStaticParams() {
  return getServiceSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return {};

  const config = serviceToPageConfig(service);
  return generateConfigMetadata(config);
}

export default async function ServicePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  const config = serviceToPageConfig(service);

  return <SEOPageTemplate config={config} />;
}

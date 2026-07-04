/**
 * Unified Data Access Layer — Pipeline-first data source.
 *
 * The CSV pipeline is now the primary data source for all dynamic pages.
 * Legacy static data files remain available as a fallback for pages
 * not yet covered by the pipeline.
 *
 * Exports:
 * - Pipeline data (services, locations, hire) from CSV clusters
 * - Pipeline slug lists for generateStaticParams()
 * - Pipeline data access by slug
 * - FAQ data (shared across all pages)
 * - Keyword data (for analytics/debugging)
 * - CSV parser utilities
 */

// ── Pipeline Data (Primary Source) ──
import {
  pipelineServices as _pipelineServices,
  pipelineLocations as _pipelineLocations,
  pipelineHire as _pipelineHire,
  batch1Services,
  batch1Locations,
  batch1Hire,
  getPipelineServiceBySlug,
  getPipelineLocationBySlug,
  getPipelineHireBySlug,
  getPipelineLocationsByRegion,
  getPipelineAllRegions,
} from "@/lib/pipeline-pages";

// ── Legacy Data (Fallback) ──
import { services as legacyServices, getServiceBySlug as legacyGetServiceBySlug } from "@/data/services";
import {
  locations as legacyLocations,
  getLocationBySlug as legacyGetLocationBySlug,
  getLocationsByRegion as legacyGetLocationsByRegion,
  getAllRegions as legacyGetAllRegions,
} from "@/data/locations";
import { hirePages as legacyHirePages, getHirePageBySlug as legacyGetHirePageBySlug } from "@/data/hire-pages";

// ── Shared Data ──
import { faqItems } from "@/data/faq";
import { keywords, getKeywordsByGroup, getAllGroups } from "@/data/keywords";

// ── Merge: Pipeline data is primary, legacy fills gaps ──

function mergeServices() {
  const pipelineSlugs = new Set(_pipelineServices.map((s) => s.slug));
  const legacyOnly = legacyServices.filter((s) => !pipelineSlugs.has(s.slug));
  return [..._pipelineServices, ...legacyOnly];
}

function mergeLocations() {
  const pipelineSlugs = new Set(_pipelineLocations.map((l) => l.slug));
  const legacyOnly = legacyLocations.filter((l) => !pipelineSlugs.has(l.slug));
  return [..._pipelineLocations, ...legacyOnly];
}

function mergeHirePages() {
  const pipelineSlugs = new Set(_pipelineHire.map((h) => h.slug));
  const legacyOnly = legacyHirePages.filter((h) => !pipelineSlugs.has(h.slug));
  return [..._pipelineHire, ...legacyOnly];
}

// Merged data arrays (pipeline first, then legacy gaps)
const mergedServices = mergeServices();
const mergedLocations = mergeLocations();
const mergedHirePages = mergeHirePages();

// ── Public data exports (used by components like RelatedServices, etc.) ──

export const services = mergedServices;
export const locations = mergedLocations;
export const hirePages = mergedHirePages;

// ── Data access by slug ──

export function getServiceBySlug(slug: string) {
  return (
    getPipelineServiceBySlug(slug) ??
    legacyGetServiceBySlug(slug)
  );
}

export function getLocationBySlug(slug: string) {
  return (
    getPipelineLocationBySlug(slug) ??
    legacyGetLocationBySlug(slug)
  );
}

export function getHirePageBySlug(slug: string) {
  return (
    getPipelineHireBySlug(slug) ??
    legacyGetHirePageBySlug(slug)
  );
}

// ── Region helpers ──

export function getLocationsByRegion(region: string) {
  // Pipeline locations have richer region data
  const pipelineResult = getPipelineLocationsByRegion(region);
  if (pipelineResult.length > 0) return pipelineResult;
  return legacyGetLocationsByRegion(region);
}

export function getAllRegions(): string[] {
  // Merge pipeline and legacy regions
  const pipelineRegions = getPipelineAllRegions();
  const legacyRegions = legacyGetAllRegions();
  return [...new Set([...pipelineRegions, ...legacyRegions])];
}

// ── Slug lists for generateStaticParams ──
// These use the BATCH 1 curated list (top 25 pages by keyword count)

export function getServiceSlugs(): string[] {
  return batch1Services.map((s) => s.slug);
}

export function getLocationSlugs(): string[] {
  return batch1Locations.map((l) => l.slug);
}

export function getHirePageSlugs(): string[] {
  return batch1Hire.map((h) => h.slug);
}

// ── Shared data re-exports ──

export { faqItems, keywords, getKeywordsByGroup, getAllGroups };

// ── CSV Pipeline Utilities ──

export {
  parseCSV,
  getGroupCounts,
  getKeywordsForGroups,
  countKeywordsForGroups,
} from "@/lib/csv-parser";

export {
  buildKeywordClusters,
  getClusterBySlug,
  getClustersByType,
  type KeywordCluster,
  type ClusterResult,
} from "@/lib/keyword-cluster";

export {
  groupToSlug,
  groupToPageType,
  groupToTitle,
  slugify,
  deslugify,
  isValidSlug,
} from "@/lib/slug-generator";

export {
  generateServiceData,
  generateLocationData,
  generateHireData,
  generateAllPageData,
  generateDynamicPageSEO,
} from "@/lib/page-data-generator";

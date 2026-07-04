/**
 * Pipeline Pages — Curated first batch of dynamic SEO pages generated
 * from the CSV data pipeline.
 *
 * This module selects the top 25 highest-value pages by keyword count
 * (a proxy for search demand) and exports typed data access functions
 * and slug lists for Next.js generateStaticParams().
 *
 * Architecture:
 *   CSV → csv-parser → keyword-cluster → page-data-generator → pipeline-pages
 *
 * The generated Service, Location, and HirePage objects are the same
 * types used by the legacy data files, so the SEOPageTemplate and all
 * shared components work without changes.
 */

import { buildKeywordClusters } from "./keyword-cluster";
import { generateServiceData, generateLocationData, generateHireData } from "./page-data-generator";
import type { Service, Location, HirePage } from "./types";

// ── Build all clusters from CSV ──
const clusterResult = buildKeywordClusters();

// Generate ALL page data from the pipeline
const allPipelineServices: Service[] = clusterResult.services.map(generateServiceData);
const allPipelineLocations: Location[] = clusterResult.locations.map(generateLocationData);
const allPipelineHire: HirePage[] = clusterResult.hire.map(generateHireData);

// ── Batch 1: Top 25 pages by keyword count ──
// Services: top 8 (keywords ≥ 8)
// Locations: top 12 (keywords ≥ 6)
// Hire: top 5 (keywords ≥ 9)
// Total: 25 pages

const BATCH_SERVICE_COUNT = 8;
const BATCH_LOCATION_COUNT = 12;
const BATCH_HIRE_COUNT = 5;

// Select top pages (clusters are already sorted by keyword count descending)
const batchServices = allPipelineServices.slice(0, BATCH_SERVICE_COUNT);
const batchLocations = allPipelineLocations.slice(0, BATCH_LOCATION_COUNT);
const batchHire = allPipelineHire.slice(0, BATCH_HIRE_COUNT);

// ── Public exports ──

/** All pipeline-generated services (for internal linking) */
export const pipelineServices = allPipelineServices;

/** All pipeline-generated locations (for internal linking) */
export const pipelineLocations = allPipelineLocations;

/** All pipeline-generated hire pages (for internal linking) */
export const pipelineHire = allPipelineHire;

/** Batch 1 services — the pages we actually generate */
export const batch1Services = batchServices;

/** Batch 1 locations — the pages we actually generate */
export const batch1Locations = batchLocations;

/** Batch 1 hire pages — the pages we actually generate */
export const batch1Hire = batchHire;

/** Pipeline stats */
export const pipelineStats = clusterResult.stats;

// ── Slug lists (for generateStaticParams) ──

export function getPipelineServiceSlugs(): string[] {
  return batchServices.map((s) => s.slug);
}

export function getPipelineLocationSlugs(): string[] {
  return batchLocations.map((l) => l.slug);
}

export function getPipelineHireSlugs(): string[] {
  return batchHire.map((h) => h.slug);
}

// ── Data access by slug ──

export function getPipelineServiceBySlug(slug: string): Service | undefined {
  // Search all pipeline services (not just batch) for data richness,
  // but only batch services get generated as pages
  return allPipelineServices.find((s) => s.slug === slug);
}

export function getPipelineLocationBySlug(slug: string): Location | undefined {
  return allPipelineLocations.find((l) => l.slug === slug);
}

export function getPipelineHireBySlug(slug: string): HirePage | undefined {
  return allPipelineHire.find((h) => h.slug === slug);
}

// ── Region helpers (for RelatedLocations) ──

export function getPipelineLocationsByRegion(region: string): Location[] {
  return allPipelineLocations.filter((l) => l.region === region);
}

export function getPipelineAllRegions(): string[] {
  return [...new Set(allPipelineLocations.map((l) => l.region))];
}

// ── Batch summary (for debugging / logging) ──

export function getBatchSummary() {
  return {
    total: batchServices.length + batchLocations.length + batchHire.length,
    services: batchServices.map((s) => ({
      slug: s.slug,
      title: s.title,
      keywords: s.keywordCount,
      groups: s.csvGroups.length,
    })),
    locations: batchLocations.map((l) => ({
      slug: l.slug,
      name: l.name,
      keywords: l.keywordCount,
      groups: l.csvGroups.length,
      region: l.region,
    })),
    hire: batchHire.map((h) => ({
      slug: h.slug,
      title: h.title,
      keywords: h.keywordCount,
      groups: h.csvGroups.length,
    })),
  };
}

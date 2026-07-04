import { parseCSV, getAllGroups, getKeywordsByGroup, countKeywordsForGroups } from "./csv-parser";
import { groupToSlug, groupToPageType, groupToTitle } from "./slug-generator";
import type { KeywordEntry } from "./types";

/**
 * Keyword Clustering Engine — Groups raw CSV keywords into page-level
 * clusters ready for dynamic page generation.
 *
 * A "cluster" is the set of all keyword groups that map to the same
 * page (same slug). For example, "sri lanka", "services sri lanka",
 * "company sri lanka", and "expert sri lanka" all cluster into the
 * /locations/sri-lanka page.
 */

// ── Cluster Types ──

export interface KeywordCluster {
  /** Target page slug (e.g., "local-seo", "sri-lanka", "seo-expert") */
  slug: string;
  /** Page type determined from the cluster */
  pageType: "service" | "location" | "hire";
  /** All CSV group names that map to this cluster */
  csvGroups: string[];
  /** All keywords across all groups in this cluster (deduplicated) */
  keywords: string[];
  /** Total keyword count */
  keywordCount: number;
  /** Human-readable title generated from the primary group */
  title: string;
}

export interface ClusterResult {
  services: KeywordCluster[];
  locations: KeywordCluster[];
  hire: KeywordCluster[];
  skipped: string[]; // Groups that don't map to any page
  stats: {
    totalGroups: number;
    totalKeywords: number;
    servicePages: number;
    locationPages: number;
    hirePages: number;
    skippedGroups: number;
  };
}

/**
 * Build keyword clusters from the CSV data.
 *
 * This is the main entry point for the clustering pipeline.
 * It groups all 123 CSV groups into page-level clusters,
 * merging groups that target the same page slug.
 */
export function buildKeywordClusters(entries?: KeywordEntry[]): ClusterResult {
  const data = entries ?? parseCSV();
  const groups = getAllGroups(data);

  // Step 1: Map each group to its slug and page type
  const groupMap = new Map<string, { slug: string; pageType: "service" | "location" | "hire" | "skip" }>();
  for (const group of groups) {
    const slug = groupToSlug(group);
    const pageType = groupToPageType(group);
    groupMap.set(group, { slug, pageType });
  }

  // Step 2: Build clusters — merge groups with the same slug
  const clusterMap = new Map<string, KeywordCluster>();

  for (const group of groups) {
    const mapping = groupMap.get(group)!;
    if (mapping.pageType === "skip") continue;

    const { slug, pageType } = mapping;
    const keywords = getKeywordsByGroup(group, data);

    if (clusterMap.has(slug)) {
      // Merge into existing cluster
      const existing = clusterMap.get(slug)!;
      existing.csvGroups.push(group);
      existing.keywords = [...new Set([...existing.keywords, ...keywords])];
      existing.keywordCount = existing.keywords.length;
    } else {
      // Create new cluster
      clusterMap.set(slug, {
        slug,
        pageType,
        csvGroups: [group],
        keywords: [...new Set(keywords)],
        keywordCount: keywords.length,
        title: groupToTitle(group),
      });
    }
  }

  // Step 3: Recalculate keyword counts (merge may have added duplicates)
  for (const cluster of clusterMap.values()) {
    cluster.keywords = [...new Set(cluster.keywords)];
    cluster.keywordCount = cluster.keywords.length;
  }

  // Step 4: Separate by page type
  const services: KeywordCluster[] = [];
  const locations: KeywordCluster[] = [];
  const hire: KeywordCluster[] = [];
  const skipped: string[] = [];

  for (const group of groups) {
    const mapping = groupMap.get(group)!;
    if (mapping.pageType === "skip") {
      skipped.push(group);
    }
  }

  for (const cluster of clusterMap.values()) {
    switch (cluster.pageType) {
      case "service":
        services.push(cluster);
        break;
      case "location":
        locations.push(cluster);
        break;
      case "hire":
        hire.push(cluster);
        break;
    }
  }

  // Sort each category by keyword count (descending)
  services.sort((a, b) => b.keywordCount - a.keywordCount);
  locations.sort((a, b) => b.keywordCount - a.keywordCount);
  hire.sort((a, b) => b.keywordCount - a.keywordCount);

  return {
    services,
    locations,
    hire,
    skipped,
    stats: {
      totalGroups: groups.length,
      totalKeywords: data.length,
      servicePages: services.length,
      locationPages: locations.length,
      hirePages: hire.length,
      skippedGroups: skipped.length,
    },
  };
}

/**
 * Get a specific cluster by slug.
 */
export function getClusterBySlug(
  slug: string,
  clusters?: ClusterResult
): KeywordCluster | undefined {
  const result = clusters ?? buildKeywordClusters();
  return (
    result.services.find((c) => c.slug === slug) ??
    result.locations.find((c) => c.slug === slug) ??
    result.hire.find((c) => c.slug === slug)
  );
}

/**
 * Get all clusters for a given page type.
 */
export function getClustersByType(
  pageType: "service" | "location" | "hire",
  clusters?: ClusterResult
): KeywordCluster[] {
  const result = clusters ?? buildKeywordClusters();
  switch (pageType) {
    case "service":
      return result.services;
    case "location":
      return result.locations;
    case "hire":
      return result.hire;
  }
}

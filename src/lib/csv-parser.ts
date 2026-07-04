import type { KeywordEntry } from "@/lib/types";

/**
 * CSV Parser — Reads the raw CSV data and transforms it into structured
 * KeywordEntry objects. Used as the single source of truth for all
 * dynamic page data generation.
 *
 * The CSV format is: group,keyword (with a BOM-prefixed header row).
 */

// ── Raw CSV data (embedded from /upload/data.csv) ──
// In production, this could be replaced with fs.readFileSync at build time.
// For Next.js compatibility (client/server), we embed the data directly.

const CSV_RAW = `﻿group,keyword
sri lanka,best seo expert sri lanka
sri lanka,best seo service in sri lanka
sri lanka,seo services in sri lanka
sri lanka,seo service sri lanka
sri lanka,seo consulting sri lanka
sri lanka,seo service in sri lanka
sri lanka,seo services sri lanka
sri lanka,seo expert sri lanka
sri lanka,best seo service sri lanka
sri lanka,seo sri lanka
sri lanka,best seo expert in sri lanka
sri lanka,sri lanka seo
sri lanka,best seo sri lanka
sri lanka,ecommerce seo company sri lanka
sri lanka,seo consultant sri lanka
sri lanka,seo specialist sri lanka
sri lanka,seo specialist in sri lanka
sri lanka,seo in sri lanka
sri lanka,youtube seo company sri lanka
sri lanka,seo companies in sri lanka
sri lanka,seo price in sri lanka
sri lanka,seo services company sri lanka
sri lanka,best seo company in sri lanka
content writer,seo content writer
content writer,hire seo content writer
content writer,freelance seo content writer
content writer,seo website content writer
content writer,professional freelance seo content writer
content writer,seo content writer freelancer
content writer,seo content writer for hire
content writer,seo content writer jobs
content writer,content writer seo
content writer,seo friendly content writer
content writer,professional seo content writer
content writer,content seo writer
content writer,seo web content writer
content writer,cannabis seo content writer
content writer,content writer for seo
content writer,content writer seo jobs
expert india,hire seo expert india
expert india,hire seo expert in india
expert india,seo expert india
expert india,freelance seo expert in india
expert india,freelance seo expert india
expert india,seo expert in india
expert india,best seo expert in india
expert india,hire seo expert from india
expert india,hire a shopify seo expert in india
expert india,hire dedicated seo expert india
expert india,google certified seo expert india
digital marketing,digital marketing freelance seo
digital marketing,seo digital marketing expert
digital marketing,digital marketing and seo expert
digital marketing,seo digital marketing jobs
digital marketing,digital marketing and seo expert in bangladesh
digital marketing,digital marketing consultants and seo expert usa
digital marketing,digital marketing & seo expert
digital marketing,digital marketing seo careers
digital marketing,digital marketing & seo consultant
digital marketing,digital marketing seo consultant
digital marketing,digital marketing seo specialist
hire expert,hire seo expert
hire expert,hire a seo expert
hire expert,hire an seo expert
hire expert,hire seo expert uk
hire expert,hire seo expert india
hire expert,hire seo expert in india
hire expert,hire seo expert philippines
hire expert,hire an seo expert remotely
hire expert,hire seo expert from india
hire expert,how to hire an seo expert
san jose,san jose seo expert
san jose,seo expert san jose
san jose,seo consultant san jose
san jose,seo strategist san jose ca
san jose,seo expert san jose ca
san jose,seo in san jose
san jose,seo company in san jose costa rica
san jose,seo consulting san jose ca
san jose,seo san jose ca
san jose,seo consultant san jose ca
hire company,hire seo company
hire company,hire seo company india
hire company,hire an seo company
hire company,hire seo company to fix broken links
hire company,hire seo company london
hire company,hire seo company kuwait
hire company,hire seo company in uk
hire company,how to hire an seo company
hire company,how much to hire seo company
freelance expert,freelance seo expert
freelance expert,freelance seo expert surrey
freelance expert,freelance seo expert london
freelance expert,hire freelance seo expert
freelance expert,freelance seo expert uk
freelance expert,freelance seo expert in india
freelance expert,freelance seo expert india
freelance expert,freelance seo expert delhi
experts india,hire saas seo experts in india
experts india,hire ecommerce seo experts in india
experts india,hire seo experts india
experts india,seo experts india
experts india,hire ai seo experts india
experts india,top seo experts in india
experts india,shopify seo experts india
experts india,seo experts in india
content writing,seo content writing company
content writing,seo content writing jobs
content writing,what's the best freelance copywriter for seo content writing
content writing,seo content writing companies
content writing,seo content writing perth
content writing,seo content writing company in bangalore
content writing,seo content writing for beginners
content writing,what is seo content writing
local services,hire local seo services
local services,local seo services local seo services
local services,local seo services local seo services
local services,professional local seo services
local services,social media marketing local seo services
local services,google local seo services
local services,small business local seo services
local services,local seo services
local expert,local seo expert
local expert,hire local seo expert
local expert,local seo expert near me
local expert,vancouver local seo expert
local expert,local seo expert in bangladesh
local expert,best local seo expert
local expert,best local seo expert in bangladesh
expert services,seo expert services
expert services,expert seo services
expert services,web seo expert services
expert services,seo expert services uk
expert services,wordpress seo expert services
expert services,looking for seo expert services
expert services,expert seo services india
marketing expert,seo marketing expert
marketing expert,seo internet marketing expert
marketing expert,seo digital marketing expert
marketing expert,digital marketing and seo expert
marketing expert,youtube marketing expert seo digital
marketing expert,digital marketing and seo expert in bangladesh
marketing expert,search engine marketing seo expert chicago
internet marketing,internet marketing seo consultant
internet marketing,seo internet marketing expert
internet marketing,internet marketing seo consulting
internet marketing,seo internet marketing amman
internet marketing,wordpress internet marketing seo experts
internet marketing,chicago consultant internet marketing seo
internet marketing,make money seo internet marketing
marketing consultante,internet marketing seo consultant
marketing consultante,seo marketing consultant
marketing consultante,seo marketing consultant london
marketing consultante,background marketing seo consultant
marketing consultante,digital marketing seo consultant
marketing consultante,seo marketing consultant near me in dallas texas
marketing consultante,marketing seo consultant
specialist philippines,seo specialist in the philippines
specialist philippines,seo specialist philippines
specialist philippines,seo specialist in philippines
specialist philippines,seo audit specialist philippines
specialist philippines,freelance seo specialist philippines
specialist philippines,best seo specialist philippines
specialist philippines,best seo specialist in the philippines
las vegas,las vegas seo specialist
las vegas,seo expert las vegas
las vegas,expert seo las vegas
las vegas,las vegas seo expert
las vegas,las vegas trusted seo expert
las vegas,top las vegas seo expert
las vegas,las vegas seo consultant
los angeles,seo expert los angeles
los angeles,seo specialist los angeles
los angeles,expert seo los angeles
los angeles,leading seo expert in los angeles
los angeles,technical seo los angeles
los angeles,top seo expert los angeles
los angeles,seo expert los angeles ca
search engine,search engine optimisation seo services
search engine,seo search engine optimization services
search engine,search engine optimization seo expert
search engine,seo search engine optimization companies
search engine,seo search engine optimization specialist
search engine,wordpress website development and search engine optimisation seo specialist
search engine,search engine marketing seo expert chicago
south africa,seo marketing south africa
south africa,seo south africa
south africa,seo specialist south africa
south africa,seo specialists south africa
south africa,seo optimization south africa
south africa,south africa seo
south africa,seo in south africa
freelance consultante,freelance seo consultant
freelance consultante,seo freelance consultant
freelance consultante,freelance seo consultant surrey
freelance consultante,freelance seo consultant jobs
freelance consultante,freelance seo consultant london
freelance consultante,connecticut seo freelance consultant
services sri lanka,best seo service in sri lanka
services sri lanka,seo services in sri lanka
services sri lanka,seo service sri lanka
services sri lanka,seo service in sri lanka
services sri lanka,seo services sri lanka
services sri lanka,best seo service sri lanka
expert bangladesh,seo expert in bangladesh
expert bangladesh,local seo expert in bangladesh
expert bangladesh,best seo expert in bangladesh
expert bangladesh,digital marketing and seo expert in bangladesh
expert bangladesh,top seo expert in bangladesh
expert bangladesh,best local seo expert in bangladesh
wordpress expert,wordpress seo expert
wordpress expert,hire wordpress seo expert
wordpress expert,wordpress seo expert services
wordpress expert,denver wordpress seo expert
wordpress expert,wordpress expert designer seo online marketing
expert uk,hire seo expert uk
expert uk,seo expert uk
expert uk,freelance seo expert uk
expert uk,seo expert in uk
expert uk,expert seo uk
shopify expert,shopify seo expert
shopify expert,hire a shopify seo expert
shopify expert,seo shopify expert
shopify expert,hire a shopify seo expert in india
shopify expert,shopify seo expert audit
web design,web design and seo services
web design,seo and web design services
web design,web design and seo service
web design,affordable web design and seo
web design,professional seo web design
technical consultante,freelance technical seo consultant
technical consultante,technical seo consultant
technical consultante,chicago technical seo consultant
technical consultante,technical seo consultant austin
technical consultante,technical seo consultant near me
top experts,top seo experts
top experts,top seo experts in india
top experts,top seo experts miami
top experts,top seo experts in pakistan
top experts,top seo experts in the world
expert los,seo expert los angeles
expert los,expert seo los angeles
expert los,leading seo expert in los angeles
expert los,top seo expert los angeles
expert los,seo expert los angeles ca
expert los angeles,seo expert los angeles
expert los angeles,expert seo los angeles
expert los angeles,leading seo expert in los angeles
expert los angeles,top seo expert los angeles
expert los angeles,seo expert los angeles ca
jobs description,seo job description
jobs description,seo expert job description
jobs description,seo optimization job description
jobs description,seo analyst job description
jobs description,job description seo specialist
top expert,top seo expert
top expert,top seo expert vancouver
top expert,top seo expert in pakistan
top expert,top seo expert los angeles
top expert,top seo expert in bangladesh
expert usa,seo expert usa
expert usa,seo expert in usa
expert usa,expert seo usa
expert usa,digital marketing consultants and seo expert usa
expert usa,best seo expert in usa
optimization services,seo search engine optimization services
optimization services,local seo optimization services
optimization services,seo website optimization services
optimization services,seo optimization services near me
optimization services,best seo optimization services
company sri lanka,ecommerce seo company sri lanka
company sri lanka,youtube seo company sri lanka
company sri lanka,seo companies in sri lanka
company sri lanka,seo services company sri lanka
company sri lanka,best seo company in sri lanka
colorado springs,colorado springs expert seo
colorado springs,seo expert colorado springs co
colorado springs,colorado springs seo expert
colorado springs,seo consultant colorado springs co
colorado springs,seo expert colorado springs
experts pakistan,seo experts in pakistan
experts pakistan,best seo experts in pakistan
experts pakistan,seo experts pakistan
experts pakistan,top seo experts in pakistan
experts pakistan,top 10 seo experts in pakistan
marketing services,expert marketing seo services
marketing services,seo marketing services jordan
marketing services,seo marketing services in pakistan
marketing services,seo marketing services amman
marketing services,local marketing seo services
jose ca,seo strategist san jose ca
jose ca,seo expert san jose ca
jose ca,seo consulting san jose ca
jose ca,seo san jose ca
jose ca,seo consultant san jose ca
san jose ca,seo strategist san jose ca
san jose ca,seo expert san jose ca
san jose ca,seo consulting san jose ca
san jose ca,seo san jose ca
san jose ca,seo consultant san jose ca
marketing specialist,web marketing seo specialist
marketing specialist,seo marketing specialist
marketing specialist,digital marketing seo specialist
marketing specialist,marketing seo specialist
marketing specialist,#1 local seo marketing specialist pennsylvania
marketing experts,seo marketing experts
marketing experts,marketing seo experts
marketing experts,seo marketing experts dubai
marketing experts,wordpress internet marketing seo experts
freelance specialist,freelance seo specialist
freelance specialist,freelance seo specialist london
freelance specialist,freelance seo specialist uk
freelance specialist,freelance seo specialist philippines
consultante freelance,consultant seo freelance
consultante freelance,seo consultant freelance
consultante freelance,consultant freelance seo
consultante freelance,consultant seo freelance paris
hire specialist,hire seo specialist
hire specialist,hire an seo specialist
hire specialist,how to hire seo specialist
hire specialist,how much does it cost to hire an seo specialist
expert london,freelance seo expert london
expert london,seo expert london
expert london,best seo expert london
expert london,seo expert in london
hire expert india,hire seo expert india
hire expert india,hire seo expert in india
hire expert india,hire seo experts india
hire expert india,hire seo expert from india
service sri,best seo service in sri lanka
service sri,seo service sri lanka
service sri,seo service in sri lanka
service sri,best seo service sri lanka
hire local,hire local seo expert
hire local,hire local seo services
hire local,hire local seo
hire local,hire best local seo company
hire copywriter,hire seo copywriter
hire copywriter,hire a seo copywriter
hire copywriter,hire an seo copywriter
hire copywriter,how to hire an seo copywriter
consultante london,freelance seo consultant london
consultante london,seo consultant london uk
consultante london,seo expert consultant london
consultante london,seo marketing consultant london
san francisco,seo expert san francisco
san francisco,seo specialist san francisco
san francisco,san francisco seo consultant
san francisco,san francisco seo experts
consultante austin,seo consultant austin
consultante austin,seo consultant in austin
consultante austin,technical seo consultant austin
consultante austin,seo consultant austin tx
abu dhabi,seo abu dhabi
abu dhabi,abu dhabi seo
abu dhabi,seo in abu dhabi
abu dhabi,seo services abu dhabi
engine optimization,seo search engine optimization services
engine optimization,search engine optimization seo expert
engine optimization,seo search engine optimization companies
engine optimization,seo search engine optimization specialist
search engine optimization,seo search engine optimization services
search engine optimization,search engine optimization seo expert
search engine optimization,seo search engine optimization companies
search engine optimization,seo search engine optimization specialist
small business,freelance seo for small business
small business,denver small business seo
small business,is seo worth it for small business
small business,small business local seo services
company nepal,seo company nepal
company nepal,top seo company in nepal
company nepal,best seo company in nepal
company nepal,seo company in nepal
company sri,ecommerce seo company sri lanka
company sri,youtube seo company sri lanka
company sri,seo services company sri lanka
company sri,best seo company in sri lanka
local company,hiring a local seo company
local company,hire best local seo company
local company,local seo company near me jaipur
local company,professional local seo company
professional services,professional seo services in uk
professional services,professional seo services near me
professional services,miami professional seo services
professional services,professional seo services
company philippines,seo company in philippines
company philippines,digital seo company philippines
company philippines,best seo company philippines
company philippines,top seo company in philippines
freelance services,freelance seo services for wordpress websites
freelance services,freelance seo services
freelance services,seo freelance services
freelance specialists,freelance seo specialists
freelance specialists,freelance seo specialists services
freelance specialists,freelance seo specialists uk
local specialist,local seo specialist
local specialist,local seo specialist near me
local specialist,local seo specialist pittsburgh pa
expert consultante,expert seo consultant
expert consultante,seo expert consultant
expert consultante,seo expert consultant london
freelance experts,freelance seo experts
freelance experts,how to find freelance seo experts
freelance experts,top freelance seo experts enterprise saas ai europe us
ecommerce experts,ecommerce seo experts
ecommerce experts,hire ecommerce seo experts in india
ecommerce experts,hire ecommerce seo experts
local consultante,local seo consultant
local consultante,local seo consultant services
local consultante,freelance local seo consultant
hire freelance,hire freelance seo expert
hire freelance,hire seo freelance
hire freelance,hire freelance seo
expert hire,seo expert for hire
expert hire,seo expert hire
expert hire,on-page seo expert for hire
dedicated expert,dedicated seo expert
dedicated expert,hire dedicated seo expert
dedicated expert,hire dedicated seo expert india
local experts,local seo experts
local experts,tampa local seo experts
local experts,local seo experts melbourne
consultante services,seo consultant services
consultante services,consultant seo services
consultante services,local seo consultant services
specialist london,freelance seo specialist london
specialist london,seo specialist london
specialist london,seo specialist in london
web expert,seo web expert
web expert,web seo expert services
web expert,web seo expert
hourly rates,seo hourly rate
hourly rates,seo consultant hourly rate
hourly rates,seo expert hourly rate
hire consultante,hire seo consultant
hire consultante,hire an seo consultant
hire consultante,how to hire an seo consultant
jobs boards,seo job boards
jobs boards,best job boards for seo positions
jobs boards,best job boards for seo jobs
web design services,web design and seo services
web design services,seo and web design services
web design services,web design and seo service
find expert,find a seo expert
find expert,find seo expert
find expert,find an seo expert
freelance jobs,freelance seo jobs
freelance jobs,seo freelance jobs
freelance jobs,seo specialist freelance jobs
expert york,seo expert new york
expert york,seo expert in new york
expert york,seo audit expert new york
london expert,london seo expert
london expert,seo london expert
london expert,top london seo expert
expert philippines,seo expert philippines
expert philippines,hire seo expert philippines
expert philippines,seo expert in the philippines
freelancer india,seo freelancer india
freelancer india,seo freelancer in india
freelancer india,best seo freelancer in india
expert sri,best seo expert sri lanka
expert sri,seo expert sri lanka
expert sri,best seo expert in sri lanka
expert sri lanka,best seo expert sri lanka
expert sri lanka,seo expert sri lanka
expert sri lanka,best seo expert in sri lanka
services local,seo services for local business
services local,seo services local
services local,local seo services local seo services
technical audit,shopify technical seo audit service expert
technical audit,shopify technical seo audit service
technical audit,technical seo audit florida
hiring company,hiring an seo company
hiring company,hiring seo company from india
hiring company,hiring seo company
jobs remote,seo jobs remote
jobs remote,seo jobs near me remote
jobs remote,jobs seo remote
content writing company,seo content writing company
content writing company,seo content writing companies
content writing company,seo content writing company in bangalore
company india,hire seo company india
company india,hiring seo company from india
company india,professional seo company india
writing jobs,seo content writing jobs
writing jobs,seo article writing jobs
writing jobs,seo writing jobs
consultante india,seo consultant in india
consultante india,seo consultant india
consultante india,best seo consultant india
expert pakistan,best seo expert in pakistan
expert pakistan,seo expert in pakistan
expert pakistan,top seo expert in pakistan
expert san,seo expert san francisco
expert san,seo expert san jose
expert san,seo expert san jose ca
google expert,google seo expert
google expert,hire google seo expert
google expert,seo google expert
services india,hire seo services india
services india,seo consulting services india
services india,expert seo services india
writer jobs,seo content writer jobs
writer jobs,seo writer jobs
writer jobs,content writer seo jobs
miami fl,seo miami fl
miami fl,seo in miami fl
miami fl,seo for contractors miami fl
expert dubai,seo expert dubai
expert dubai,seo expert in dubai
expert dubai,best seo expert dubai
expert wordpress,seo expert wordpress
expert wordpress,expert seo wordpress
expert wordpress,expert wordpress seo service
services uk,hire seo services in uk
services uk,seo expert services uk
services uk,professional seo services in uk
local agency,local seo agency near me
local agency,local seo agency services
local agency,local seo agency
expert denver,seo expert denver
expert denver,seo expert in denver
expert denver,seo expert denver co
local marketing,local seo marketing service
local marketing,local marketing seo services
local marketing,#1 local seo marketing specialist pennsylvania
experts dubai,seo experts dubai
experts dubai,seo experts in dubai
experts dubai,seo marketing experts dubai
expert vancouver,top seo expert vancouver
expert vancouver,expert vancouver seo
expert vancouver,seo expert vancouver
charlotte nc,seo expert charlotte nc
charlotte nc,seo consultant charlotte nc
charlotte nc,seo charlotte nc
expert delhi,seo expert in delhi
expert delhi,freelance seo expert delhi
expert delhi,seo expert delhi
content marketing,seo content marketing perth
content marketing,seo lebanon content marketing
content marketing,start a content marketing and seo cmpany
digital marketing expert,seo digital marketing expert
digital marketing expert,digital marketing and seo expert
digital marketing expert,digital marketing and seo expert in bangladesh
costa rica,experienced seo company costa rica
costa rica,costa rica seo
costa rica,seo company in san jose costa rica
services pakistan,seo services pakistan
services pakistan,seo marketing services in pakistan
services pakistan,best seo services in pakistan
top company,top seo company in nepal
top company,top seo company vizag
top company,top seo company in philippines
consultant san jose,seo consultant san jose
consultant san jose,seo consulting san jose ca
consultant san jose,seo consultant san jose ca
work home,seo work from home jobs
work home,seo work from home
work home,work from home seo jobs
professional local,professional local seo consultants
professional local,professional local seo company
professional local,professional local seo services
virtual assistant,seo virtual assistant philippines
virtual assistant,seo specialist virtual assistant
virtual assistant,seo virtual assistant`;

/**
 * Parse raw CSV string into structured KeywordEntry array.
 * Handles BOM, whitespace trimming, and duplicate removal.
 */
export function parseCSV(csv: string = CSV_RAW): KeywordEntry[] {
  const lines = csv
    .replace(/^\uFEFF/, "") // Remove BOM
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);

  // Skip header row
  const dataLines = lines.slice(1);

  const entries: KeywordEntry[] = [];
  const seen = new Set<string>();

  for (const line of dataLines) {
    const firstComma = line.indexOf(",");
    if (firstComma === -1) continue;

    const group = line.slice(0, firstComma).trim().toLowerCase();
    const keyword = line.slice(firstComma + 1).trim().toLowerCase();

    if (!group || !keyword) continue;

    // Deduplicate
    const key = `${group}::${keyword}`;
    if (seen.has(key)) continue;
    seen.add(key);

    entries.push({ group, keyword });
  }

  return entries;
}

/**
 * Get all unique group names from the parsed CSV data.
 */
export function getAllGroups(entries?: KeywordEntry[]): string[] {
  const data = entries ?? parseCSV();
  return [...new Set(data.map((e) => e.group))].sort();
}

/**
 * Get all keywords belonging to a specific group.
 */
export function getKeywordsByGroup(group: string, entries?: KeywordEntry[]): string[] {
  const data = entries ?? parseCSV();
  return data.filter((e) => e.group === group).map((e) => e.keyword);
}

/**
 * Get a map of group → keyword count.
 */
export function getGroupCounts(entries?: KeywordEntry[]): Map<string, number> {
  const data = entries ?? parseCSV();
  const counts = new Map<string, number>();
  for (const entry of data) {
    counts.set(entry.group, (counts.get(entry.group) ?? 0) + 1);
  }
  return counts;
}

/**
 * Get keywords for multiple groups (merged, deduplicated).
 */
export function getKeywordsForGroups(groups: string[], entries?: KeywordEntry[]): string[] {
  const data = entries ?? parseCSV();
  const groupSet = new Set(groups);
  return [...new Set(data.filter((e) => groupSet.has(e.group)).map((e) => e.keyword))];
}

/**
 * Count total keywords across multiple groups.
 */
export function countKeywordsForGroups(groups: string[], entries?: KeywordEntry[]): number {
  const data = entries ?? parseCSV();
  const groupSet = new Set(groups);
  return data.filter((e) => groupSet.has(e.group)).length;
}

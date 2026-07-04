---
Task ID: 1
Agent: Main Agent
Task: Review entire website and fix structural problems

Work Log:
- Read all 19 page files, all components, all data files, layout, navigation, schema
- Identified 12 structural issues across the codebase
- Fixed critical double title suffix bug in generateConfigMetadata
- Fixed footer grid from 5 to 6 columns to accommodate 5 nav sections
- Converted 7 inner pages from HeroSection to PageHero (consistent breadcrumbs, layout)
- Added missing og:url to all pages and generateConfigMetadata
- Created custom not-found.tsx (404 page) matching site design
- Added Case Studies link to main navigation header
- Fixed Schema JSON-LD placement in Privacy Policy & Terms of Service (moved outside section)
- Removed 3 conflicting layout.tsx files (seo-services, locations, hire) that broke page widths
- Fixed CaseStudyCard broken links (linked to /case-studies/[slug] which doesn't exist)
- Changed legal page links from emerald to brand-600 color for consistency
- All pages now use consistent PageHero with breadcrumbs (except homepage which correctly uses HeroSection)
- Build passes with 53 pages, zero errors

Stage Summary:
- 12 structural issues identified and fixed
- Build passes: 53 pages (static + dynamic)
- Key fixes: double title bug, broken case study links, layout conflicts, inconsistent page heroes, missing 404 page, footer overflow, missing nav link

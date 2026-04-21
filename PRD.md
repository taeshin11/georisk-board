# GeoRisk Board — PRD

> Short Title: Geopolitical Risk Scores for Every Region on Earth
> Last Updated: 2026-04-14

---

## Overview

GeoRisk Board is a publicly accessible geopolitical risk intelligence dashboard that assigns composite risk scores to world regions based on real-time and regularly updated data across five key dimensions: political instability, active conflict, international sanctions, economic fragility, and governance breakdown. Each region receives an overall risk score (0–100) along with a breakdown of its contributing factors, displayed through intuitive charts and visual indicators.

The platform serves researchers, journalists, travel planners, investors, and policy analysts who need a quick, reliable, and visually clear snapshot of where in the world conditions are deteriorating or stabilising. Rather than requiring users to parse dense intelligence reports, GeoRisk Board surfaces the signal — risk level, trend direction, and recent events — in a clean interface that anyone can navigate.

The site is fully internationalised across 8 languages and statically generated, meaning pages load fast anywhere in the world and are SEO-optimised to rank for high-intent queries around country risk, political instability maps, and geopolitical threat assessments. An ad monetisation layer via Adsterra and Google AdSense supports sustainable operation on the Vercel free tier.

---

## Target Users & Pain Points

| User Type | Pain Point | How This Solves It |
|---|---|---|
| Business traveller / expat | Doesn't know which regions are safe to travel to or operate in | Quick risk score per region with trend indicators and recent events |
| Investor / fund manager | Needs to assess sovereign risk before deploying capital | Structured risk breakdown across political, conflict, sanctions, economic axes |
| Journalist / researcher | Spends hours cross-referencing sources to understand regional instability | Aggregated risk events timeline per region with links and context |
| Government / NGO analyst | Needs a shareable, visual summary of risk for reports or briefings | Embeddable charts and clean URLs for each region detail page |
| Student / educator | No free, accessible source for comparative geopolitical risk data | Free, open, multi-language platform with methodology transparency |
| General news reader | Wants to understand why a region is in the news | Region pages contextualise current events within broader risk history |

---

## Tech Stack

- Framework: Next.js 15 (App Router, SSG)
- Styling: Tailwind CSS
- i18n: next-intl (8 languages: en, ar, zh, es, fr, de, ru, ja)
- Data: JSON files in /public/data/ (events.json, regions.json)
- Charts: Recharts or Chart.js (risk breakdown radar/bar charts)
- Ads: Adsterra + Google AdSense ca-pub-7098271335538021
- Deployment: Vercel free tier
- Domain: georisk-board.vercel.app

---

## Pages & Routes

### `[locale]/` — Homepage
- Global risk heatmap or sortable table of all regions with current risk scores
- Top 5 highest-risk and most-changed regions highlighted
- Latest risk events feed (pulled from events.json)
- Language switcher, hero headline, CTA to explore regions

### `[locale]/about/` — About Page
- Explains the platform's purpose, data sources, and update cadence
- Team/methodology overview (links through to methodology if available)
- Contact information

### `[locale]/regions/[slug]/` — Region Detail Page
- Region name, flag, overall risk score badge (color-coded: low/medium/high/critical)
- Risk breakdown chart (radar or horizontal bar): political, conflict, sanctions, economic, governance
- Historical trend line (risk score over time)
- Related recent events list filtered to this region
- Neighboring regions quick-links
- Meta: region-specific title/description for SEO

### `[locale]/events/[id]/` — Event Detail Page
- Individual risk event: headline, date, affected region(s), event type
- Risk impact score for this event
- Narrative description and source attribution
- Related region links
- Breadcrumb: Home > Events > [Event Title]

### `[locale]/faq/` — FAQ Page
- How risk scores are calculated
- How often data is updated
- What the score ranges mean
- How to cite/use the data

### `[locale]/privacy/` — Privacy Policy
- Data collection practices
- Cookie and ad network disclosures (Adsterra, AdSense)
- GDPR-aligned language

### `[locale]/terms/` — Terms of Service
- Acceptable use policy
- Disclaimer: data is informational, not professional advice
- Limitation of liability

### `api/` — API Routes (internal)
- `api/regions` — returns regions.json payload
- `api/events` — returns events.json payload
- Used for client-side filtering/search if needed

---

## Data Model

### `public/data/regions.json`
```json
[
  {
    "slug": "middle-east",
    "name": "Middle East",
    "subregions": ["Iran", "Iraq", "Syria", "Lebanon", "Yemen", "Israel", "Gaza"],
    "riskScore": 84,
    "riskLevel": "critical",
    "trend": "stable",
    "breakdown": {
      "political": 88,
      "conflict": 92,
      "sanctions": 75,
      "economic": 70,
      "governance": 80
    },
    "history": [
      { "date": "2026-01-01", "score": 82 },
      { "date": "2026-02-01", "score": 83 },
      { "date": "2026-03-01", "score": 84 }
    ],
    "lastUpdated": "2026-04-01",
    "summary": "Ongoing armed conflicts, fragile ceasefires, and international sanctions maintain the region at critical risk levels.",
    "neighbors": ["central-asia", "north-africa"]
  }
]
```

### `public/data/events.json`
```json
[
  {
    "id": "evt-001",
    "title": "New sanctions package imposed on Iranian energy sector",
    "date": "2026-04-10",
    "region": "middle-east",
    "country": "Iran",
    "eventType": "sanctions",
    "riskImpact": 7,
    "summary": "The US Treasury announced a new round of sanctions targeting Iranian oil exports and financial institutions.",
    "source": "Reuters",
    "sourceUrl": "https://reuters.com/..."
  }
]
```

**Event types:** `conflict`, `sanctions`, `political`, `economic`, `governance`, `ceasefire`, `election`, `coup`
**Risk levels:** `low` (0–24), `moderate` (25–49), `high` (50–74), `critical` (75–100)
**Trend values:** `rising`, `stable`, `falling`

---

## Milestones & Git Push Points

| Milestone | Description | Deliverable |
|---|---|---|
| M0 | Project scaffold | Next.js 15 + Tailwind + next-intl setup, folder structure, Vercel deploy |
| M1 | Data layer | regions.json and events.json populated with 30+ regions, 50+ events |
| M2 | Core pages | Homepage risk table, region detail page with charts, events list |
| M3 | Event detail + SEO | events/[id] pages, meta tags, sitemap.xml, robots.txt |
| M4 | i18n | All 8 languages wired up, translation JSON files complete |
| M5 | Monetisation | AdSense + Adsterra ad units placed, consent banner added |
| M6 | Polish & launch | FAQ, About, Privacy, Terms pages; performance audit; final Vercel push |

---

## Agent Team

### Frontend Agent
- Responsibilities: All React components, Tailwind styling, Recharts integration, responsive layout
- Key files: `app/[locale]/page.tsx`, `app/[locale]/regions/[slug]/page.tsx`, `components/RiskChart.tsx`, `components/RegionCard.tsx`, `components/EventCard.tsx`

### Backend / Data Agent
- Responsibilities: JSON data schema design, data population, API route handlers, data validation scripts
- Key files: `public/data/regions.json`, `public/data/events.json`, `app/api/regions/route.ts`, `app/api/events/route.ts`

### SEO / Content Agent
- Responsibilities: Meta tags per page, Open Graph images, sitemap generation, robots.txt, translation strings, page copy
- Key files: `messages/en.json` (and 7 other locales), `app/sitemap.ts`, `public/robots.txt`

### QA Agent
- Responsibilities: Link validation, broken route checks, mobile/desktop screenshot review, Lighthouse audits, i18n string completeness
- Key files: `tests/`, Vercel preview URL checks

---

## SEO Strategy

| Target Keyword | Monthly Search Volume (est.) | Page |
|---|---|---|
| geopolitical risk tracker | 3,600 | Homepage |
| country risk score | 2,400 | Homepage / Region pages |
| political risk map | 1,900 | Homepage |
| geopolitical risk 2026 | 1,200 | Homepage |
| country risk assessment | 1,800 | Region detail pages |
| political instability index | 900 | Homepage / About |
| sanctions risk country | 700 | Region detail pages |
| geopolitical risk by country | 1,100 | Region detail pages |
| conflict risk map | 800 | Homepage |
| [region name] risk score | varies | `regions/[slug]` |

**On-page SEO rules:**
- Each `regions/[slug]` page title: `[Region Name] Geopolitical Risk Score 2026 | GeoRisk Board`
- Each `events/[id]` page title: `[Event Title] — Risk Event | GeoRisk Board`
- Homepage H1: "Global Geopolitical Risk Scores — Live Tracker 2026"
- Canonical tags on all pages
- JSON-LD structured data (NewsArticle for events, WebSite for homepage)
- Alt text on all chart images/screenshots

---

## Launch Checklist

- [ ] All regions populated in regions.json (minimum 30 regions)
- [ ] All events populated in events.json (minimum 50 events)
- [ ] All 8 language translation files complete (no missing keys)
- [ ] Homepage loads in < 2s on mobile (Lighthouse Performance > 85)
- [ ] All `regions/[slug]` pages statically generated (no 404s)
- [ ] All `events/[id]` pages statically generated (no 404s)
- [ ] Sitemap.xml submitted to Google Search Console
- [ ] robots.txt present and correct
- [ ] Google AdSense ca-pub-7098271335538021 verified and serving
- [ ] Adsterra ad units active and rendering
- [ ] Cookie/consent banner present (GDPR)
- [ ] Privacy policy and Terms pages published
- [ ] Open Graph meta image set for homepage and region pages
- [ ] Vercel domain georisk-board.vercel.app live and HTTPS
- [ ] 404 page customised
- [ ] No console errors on production build
- [ ] Mobile responsive on iOS Safari and Android Chrome
- [ ] All internal links resolve correctly
- [ ] About and FAQ pages reviewed for accuracy

# GridPulse Platform

> Power Outage & Maintenance Mediator Platform | Real-Time GIS Telemetry & Spatial Clustering

GridPulse is a production-ready Web & PWA platform designed for Indian urban and semi-urban communities (such as Noida, Delhi NCR, and Bengaluru). It mediates between local residents, Resident Welfare Associations (RWAs), and power distribution companies (DISCOMs) through crowdsourced outage reporting and spatial neighborhood clustering.

---

## ⚡ Key Highlights & Specifications Met

### 1. Product Requirements (PRD)
* **One-Tap Outage Reporting:** Instant incident reporting with automatic high-precision GPS capture and fallback locality/pincode detection.
* **Spatial Neighborhood Clustering Engine:** Implements the $500\text{m}$ proximity threshold rule ($\ge 3$ reports within 10 minutes automatically triggers a *Confirmed Outage*).
* **Crowdsourced Verification:** Interactive push verification prompts to validate whether power has recovered or remains out.
* **Scheduled Maintenance & Relays:** Live bulletins from official DISCOM circulars and RWA committee messages.

### 2. Technical Architecture & Database
* **Client Layer:** Next.js (App Router), React, Tailwind CSS, Leaflet GIS.
* **Spatial Engine:** PostGIS-compliant Haversine proximity calculations & SQL schema (`src/database/schema.sql`).
* **Database Models:** Ready-to-deploy schema for `users`, `outage_reports`, and `outage_clusters`.

### 3. Light Glassmorphic GIS Design System
* **Dual-View Viewport Split:** Top 60% viewport interactive GIS map; bottom 40% telemetry cards grid.
* **Design Tokens:** Exact color palette (`#F0F4F8` primary canvas, `#0F172A` dark HUD badge, `#EF4444` outage alert pins, `#10B981` active feeders, `#0284C7` / `#F59E0B` highlights).
* **HUD Badge:** Real-time floating telemetry indicator showing live fault counts, affected households, and estimated restoration timers.
* **Component Grid:** Substation & Weather card, DISCOM Crew Dispatch card with on-site photos, Community Impact radial progress dial, and RWA bulletin feed.

---

## 🚀 Getting Started

### Prerequisites
* Node.js v18+ (tested on Node.js v24)
* npm

### Running the App
```bash
# Navigate to project folder
cd gridpulse-app

# Start the local development server
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000) in your browser.

### Building for Production
```bash
npm run build
npm run start
```

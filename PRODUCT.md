# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary users:
- **LPU Students:** Campus residents and day scholars lodging sanitation, cleanliness, and infrastructure maintenance requests across Lovely Professional University blocks, hostels, and dining areas.
- **Sanitation Supervisors & Maintenance Staff:** Campus facility managers triaging incoming tickets, assigning ground maintenance personnel, updating resolution milestones, and generating audit manifests.

## Product Purpose

LPU EcoClean bridges the communication gap between university students and campus maintenance operations. It turns unstructured complaints into actionable, prioritized dispatch manifests with photographic evidence, location coordinates, and community urgency voting.

## Core Capabilities & Workflows

1. **Student Incident Submission (`index.html`):**
   - Reporter verification enforcing 8-digit numeric registration IDs with regex verification (`/^\d{8}$/`).
   - Privacy protection with one-click anonymous reporting toggle.
   - Multi-tier campus location mapping across academic blocks (32, 34, 36, 38), residences (BH-1 to BH-3, GH-1, GH-2), and common hubs (Uni Mall, Central Library).
   - HTML5 `FileReader` client-side image attachment with instant local thumbnail preview.
   - Character counter enforcing 20-character minimum descriptive threshold.

2. **Community Incident Registry & Verification:**
   - Instant search by Ticket ID (`LPU-CLN-xxx`) or keywords.
   - Segmented status tabs (`All`, `Pending`, `In Progress`, `Resolved`).
   - Anti-spam toggle voting (`ecoclean_user_votes`) allowing one vote per ticket per browser.

3. **Administrative Triage Console (`admin.html`):**
   - Protected access overlay requiring authenticated credentials (`admin` / `ecoclean2026`).
   - Real-time animated KPI workload counters.
   - Multi-parameter filtering by zone, category, priority, and progress status.
   - Triage modal dialog to update status, assign crew, and log resolution notes.
   - Native HTML5 Canvas bar charts rendering zone and category distributions with Retina HiDPI scaling.
   - One-click CSV manifest export via Blob URLs and clean `@media print` audit stylesheets.

## Key Constraints

- **Stack:** Pure Vanilla HTML5, CSS3, ES6 JavaScript with zero external frameworks or runtime dependencies (strict CSE326 course syllabus alignment).
- **Persistence:** High-reliability client-side storage (`localStorage` & `sessionStorage`) with pre-seeded campus records for offline/demo reliability.
- **Deployment:** 100% static hosting on GitHub Pages with no backend infrastructure requirements.

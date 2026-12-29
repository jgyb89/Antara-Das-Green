# Working State Baseline

This file records the approved current state of the **Antara Das Green** portfolio site (`astro` static site) as of December 28, 2026.

## Build & Deployment

- **Framework:** Astro `^7.4.12` (static output to `dist/`)
- **Build check:** `npm run build` (5 static routes generated)
- **Repository:** `https://github.com/jgyb89/Antara-Das-Green.git` (`main` branch)

## Case Study Routes & Content

All case study content is defined in `src/data/portfolio.ts` and rendered by `src/pages/case-studies/[slug].astro`:

1. **`/case-studies/used-ev-tco-modeling/`** — *Depreciation Dynamics of Electric vs. Internal Combustion Engine Vehicles in the U.S. Car Market* (`ERL 2026`)
   - `Research Question` — rendered as a subtitle (`.lead-prose`, not a bullet)
   - `Research Objective & Dataset` — bullets
   - `Quantitative Modeling in R` — bullets
   - `Outcome` — two `blocks`, each with a clickable lightbox chart image followed by its bullets:
     - `/images/depreciation-pattern-of-sedans.png`
     - `/images/vehicle-depreciation-curves-by-type.png`
   - `Published Journal` — link to *Environmental Research Letters* (`https://doi.org/10.1088/1748-9326/ae38f8`)

2. **`/case-studies/low-cost-wind-sensor/`** — *Low-Cost Drag Anemometer for Remote Air-Quality Networks* (`A&WMA 2022`)
   - `Monitoring Motivation (U.S. EPA IMPROVE Network)` — bold non-bullet subtitle (`IMPROVE- Interagency Monitoring of Protected Visual Environments`) + 4 bullets
   - `Hardware, Signal Conditioning & Field Setup` — bullets + side-by-side `images` row (clickable lightbox, full descriptive `alt` text):
     - `/images/young-81000-ultrasonic-anemometer.png` (`320 × 407`)
     - `/images/drag-anemometer-concept.jpg` (`960 × 540`)
   - `Validation Results & Sensor Diagnostics` — bullets + side-by-side `images` row (clickable lightbox, full descriptive `alt` text including regression statistics and legends):
     - `/images/results-wind-speed.jpg` (`960 × 540`)
     - `/images/results-wind-speed-direction.jpg` (`960 × 540`)

3. **`/case-studies/facility-controls-and-energy-systems/`** — *Campus Energy Audits & Building Energy Systems* (`Energy Audits`)
   - `Campus-Scale Energy Auditing` — bullets
   - `Benchmarking, Documentation & Retrofit Scope` — bullets
   - *(Removed `Systems & Sustainability Perspective` section)*

4. **`/case-studies/civilian-acquirer-for-fire-safety/`** — *Civilian Acquirer for Fire Safety (CAFS)* (`B.S. Thesis`)
   - `System Objective` — rendered as a subtitle (`.lead-prose`)
   - `Multi-MCU PCB & Sensor Architecture` — bullets + blueprint drawing (clickable lightbox, full descriptive `alt` text):
     - `/images/autonomous-rover-blueprint-drawing.jpg` (`717 × 507`)
   - `Embedded Navigation & Qualification` — rendered as a subtitle (`.lead-prose`)

## UI & Accessibility Conventions

- **Single-item sections:** Use `subtitle` (`.lead-prose`) instead of a single-item bullet list.
- **Bold lead line above bullets:** Use `subtitle` with `subtitleBold: true` alongside `bullets`.
- **Artifact / journal link heading:** Uses `<h2>Published Journal</h2>` when `study.artifactLink` is present.
- **Images & lightbox:**
  - Single stacked figures (`.case-figure`) use `inline-size: 75%` with a white frame (`background: #fff`) and border for legibility in both light and dark modes.
  - Multi-image rows (`.case-figure-row`) use aspect-ratio-balanced flex items (`--aspect`) so paired portrait/landscape images share a matching height on desktop and stack cleanly at `<= 600px`.
  - Every case study image is wrapped in `<button class="case-figure-trigger">` and opens in the native `<dialog class="lightbox">` (supports `Escape`, backdrop click, close button, and keyboard focus management).
  - Every image includes `width`/`height` (for row images) and accessible `alt` text transcribing all visible text, legends, and labels on the image.

## Media Assets (`public/images/`)

- `autonomous-rover-blueprint-drawing.jpg`
- `depreciation-pattern-of-sedans.png`
- `drag-anemometer-concept.jpg`
- `results-wind-speed-direction.jpg`
- `results-wind-speed.jpg`
- `vehicle-depreciation-curves-by-type.png`
- `young-81000-ultrasonic-anemometer.png`
- `Photo-Antara.jpeg`
- `portrait-placeholder.svg`
- `Antara_Michigan_University_RACK_GradExercise_01.jpg` – `04.jpg`
- `Antara_Tesla_Semi_01.jpg` – `02.jpg`

# Evergreen Portfolio Strategy & Working Guide — Antara Das Green

## a. Project Objectives

- **Primary goal:** Build a clean, evergreen personal academic and engineering portfolio for Antara Das Green that strengthens doctoral applications (including Electrical and Computer Engineering PhD programs) and remains durable across graduate research, fellowships, and long-term technical careers.
- **Target audiences:** Faculty PIs and PhD admissions committees (ECE, mechanical/thermal engineering, environmental and sustainable systems), research collaborators, and engineering leaders.
- **Core positioning:** Highlight Antara's verified interdisciplinary trajectory across three pillars:
  - **Electronics & hardware foundations:** B.S. in Electronics Engineering Technology; analog filter design and Arduino-based environmental sensor prototyping.
  - **Mechanical, controls & systems engineering:** M.S.E. in Mechanical Engineering; building-automation controls engineering, EV service scaling, and manufacturing process engineering.
  - **Quantitative sustainability & lifecycle analysis:** M.S. in Environment and Sustainability; multivariate statistical modeling in R, campus energy audits, and peer-reviewed total cost of ownership (TCO) research.
- **Institution-agnostic ECE alignment:** Web search review of the Harvard SEAS ECE PhD Model Program (`https://seas.harvard.edu/electrical-engineering/graduate-program/overview-phd-program/ece-phd-model-program`) confirms a flexible, multidisciplinary structure spanning Devices & Circuits, Computer Engineering, Signals & Information Processing, Control & Robotics, and Photonics & Electromagnetism, alongside technical communication. The portfolio aligns organically with these engineering themes without referencing Harvard-exclusive courses, labs, or claims. *(Raw page HTML was not directly fetched; re-verify on the live page if curriculum details are ever needed offline.)*

## b. Key Research Discoveries and Themes (Plain-Language Summary)

Synthesized from Antara's PhD research abstract summary and resume research interests:

- **Core engineering problem — PFAS across data center infrastructure:** Perfluoroalkyl and polyfluoroalkyl substances (PFAS) appear across multiple physical stages of modern computing infrastructure, creating persistent environmental challenges as compute demand scales.
- **Three lifecycle touchpoints under study:**
  1. **Semiconductor manufacturing:** Use of fluorinated chemistries during chip fabrication processes.
  2. **Thermal management and cooling systems:** Deployment of fluorinated fluids in two-phase cooling, immersion cooling, and other data-center cooling architectures.
  3. **End-of-life hardware management:** Persistent chemical fate, handling, and emission risks when servers, chips, and cooling equipment are retired.
- **Emission control and treatment pathways:** Evaluating technical approaches across **capture, destruction, reduction, and substitution**, including activated carbon adsorption, ion exchange, high-temperature incineration, and thermal/catalytic oxidation.
- **Substitution feasibility and trade-offs:** Replacing PFAS requires analyzing engineering trade-offs across environmental persistence, thermal/dielectric performance, process reliability, and system efficiency.
- **System-level drivers and levers:**
  - **AI-driven infrastructure growth:** Expanding compute and cooling capacity amplifies upstream chemical use and downstream waste streams.
  - **Hardware lifetime extension:** Extending component and server longevity reduces cumulative material and PFAS demand.
  - **Supply-chain and flow-data transparency:** Reliable material-flow accounting across semiconductor and data-center supply chains is essential for rigorous environmental assessment and targeted mitigation.
- **Continuity with broader research interests (from resume):** Connects directly to life-cycle analysis (LCA), environmental assessment of semiconductor manufacturing, sustainable materials/processes, multi-objective optimization for energy-efficient computing, and power-grid/electrification resilience.

## c. Working Rules

- **Evergreen content policy:**
  - Never include institution-specific pitches, "Applying to [School]" banners, or time-bound admissions language.
  - Frame bio and headline around durable engineering problems and verified work (e.g., *"Interdisciplinary Engineer & Sustainability Researcher"*), making future transitions (doctoral student, PhD candidate, researcher) single-line edits.
- **No Harvard-exclusive claims:**
  - Keep all public pages institution-agnostic.
  - At most, include a light, optional line noting doctoral research alignment with electrical and computer engineering / sustainable computing infrastructure (`[TO CONFIRM]` with Antara).
- **Tone and voice:**
  - Neutral, precise, evidence-led academic-engineering tone suited for faculty and admissions reviewers.
  - Lead with engineering methods, systems context, and verifiable outcomes; avoid promotional superlatives.
- **Sourcing, accuracy, and confidentiality rules:**
  - Never invent credentials, GPAs, coursework, awards, publications, or affiliations. Mark all missing or unverified items as `[TO CONFIRM]`.
  - Verify employer NDA and confidentiality boundaries before adding technical details, client names, internal metrics, or visuals from Sunbelt Controls, Tesla, Fluence Energy, or HBD/Thermoid beyond public resume statements.
  - Confirm public disclosure scope for unpublished PFAS/data-center research before posting detailed findings or figures.
- **Privacy and contact hygiene:**
  - Confirm whether to omit personal phone number (`620-704-7446`) from public web pages (recommended: keep public web contact limited to email + LinkedIn/ORCID/Google Scholar, and reserve phone number for PDF CV if desired).
  - Confirm long-term email permanence (`dasgreen@umich.edu` alumni forwarding vs. permanent personal/custom domain email).
- **File and folder conventions (aligned with existing Astro workspace):**
  - `working.md` — Living strategy, editorial rules, and open-items tracker at repository root.
  - `src/pages/` — Top-level static routes (`index.astro`, `about.astro`, `research.astro`, `experience.astro`, `skills.astro`, `publications.astro`, `contact.astro`).
  - `src/layouts/` — Shared `BaseLayout.astro` with semantic landmarks, page titles, canonical/OpenGraph metadata, and navigation/footer.
  - `src/components/` — Reusable UI components (`Header.astro`, `Footer.astro`, `ProjectCard.astro`, `PublicationEntry.astro`, `SectionHeading.astro`).
  - `src/content/` — Typed Astro Content Collections (`projects/`, `publications/`, `research/`) using lowercase `kebab-case.md` files for easy evergreen additions.
  - `src/styles/` — Design tokens (`tokens.css`) and base/print styles (`global.css`).
  - `public/files/` — Downloadable static PDFs (e.g., `Antara_Das_Green_CV.pdf`); `src/assets/` for optimized images with mandatory descriptive `alt` text.

## d. Tech / Code Setup Decisions

- **Recommended stack:** Build on the **Astro (`^7.4.12`) static site generator** already initialized in this workspace (`package.json`, `astro.config.mjs`, `tsconfig.json`), paired with **semantic HTML and plain CSS with custom properties** (no heavy client-side JS framework).
- **Rationale:**
  - **Already scaffolded:** Matches the existing repository (`node >=22.23.4`, `astro ^7.4.12`) and `AGENTS.md` workflow (`astro dev --background`, `astro build`, `astro preview`).
  - **Zero-JS static output by default:** Delivers fast load times, clean crawlability for academic search, and strong accessibility without runtime bloat.
  - **Evergreen content updates:** Astro Content Collections allow Antara to add future publications, posters, and projects in plain Markdown/YAML without editing layout code.
  - **Lean dependency footprint:** Keep interactions CSS-first and respectful of `prefers-reduced-motion`. Note that `gsap` (`^3.15.1`) is currently installed in `package.json`; recommend keeping motion minimal or removing `gsap` unless purposeful, subtle motion is explicitly requested.
  - **Simple, free hosting:** Static `dist/` build deploys directly to GitHub Pages, Cloudflare Pages, or Netlify with HTTPS and custom domain support.
- **Visual & UX baseline:**
  - Clean academic-editorial styling: high-contrast neutral palette (off-white surface, charcoal text, restrained muted navy or slate-teal accent), legible typography (`65–72ch` line measure, tabular numerals for dates/DOIs), generous whitespace.
  - WCAG 2.1 AA accessibility: semantic landmarks, skip-to-content link, visible focus indicators, `>=4.5:1` text contrast, keyboard-accessible navigation, `prefers-reduced-motion` support.
  - Mobile-first single-column flow with `>=44px` tap targets and a clean `@media print` stylesheet.

## e. Checklist of Open Items & Information Needed from Antara

### Positioning & Research Scope
- [ ] Reconcile resume Academic Profile ("seeking doctoral research in environmental science and sustainability") with ECE / sustainable computing infrastructure positioning `[TO CONFIRM]`.
- [ ] Confirm whether to include a subtle reference to ECE doctoral research alignment or keep framing strictly discipline-based `[TO CONFIRM]`.
- [ ] Confirm what level of detail from the PFAS / data-center abstract can be published publicly now vs. kept high-level while manuscripts or applications are in progress `[TO CONFIRM]`.

### Academic Credentials & Background
- [ ] Confirm exact graduation months, optional GPAs, faculty advisors/PIs (e.g., confirm Center for Sustainable Systems advisor), and M.S./M.S.E. thesis or capstone titles `[TO CONFIRM]`.
- [ ] Confirm relevant graduate/undergraduate coursework in electronics, thermal/mechanical systems, controls, and sustainability `[TO CONFIRM]`.
- [ ] Clarify affiliation context for UC Davis Air Quality Research Center (Aug 2021 – May 2022: post-baccalaureate, visiting researcher, or course-linked research?) `[TO CONFIRM]`.
- [ ] Confirm awards, honors, fellowships, scholarships, or grants (none currently listed on resume; confirm whether to omit section) `[TO CONFIRM]`.

### Skills, Projects & NDA-Safe Artifacts
- [ ] Provide a verified Skills list (no dedicated Skills section on resume): confirm programming languages beyond R/Arduino (e.g., Python, MATLAB, SQL), LCA tools (OpenLCA, SimaPro, GREET), controls/protocols (BACnet, Modbus), CAD/circuit/simulation tools, and Git `[TO CONFIRM]`.
- [ ] Identify NDA-safe project highlights and any shareable artifacts (UC Davis wind sensor schematic/code/plots, UM used-EV TCO figures/repo, UM campus energy audit summary, academic capstone projects) `[TO CONFIRM]`.
- [ ] Confirm public-safe scope for Sunbelt Controls, Tesla, Fluence Energy, and HBD/Thermoid descriptions `[TO CONFIRM]`.

### Publications, Profiles & Assets
- [ ] Provide verified URLs for LinkedIn (text appears on resume without visible URL), Google Scholar, ORCID, and GitHub (if used) `[TO CONFIRM]`.
- [ ] Confirm any manuscripts in preparation/under review, conference posters/talks, or technical reports `[TO CONFIRM]`.
- [ ] Provide a professional headshot (optional, recommended for academic sites) and confirm public contact details (keep `dasgreen@umich.edu` vs. personal/domain email; omit phone `620-704-7446` on public pages?) `[TO CONFIRM]`.
- [ ] Provide sanitized downloadable PDF CV and confirm preferred custom domain and static host (GitHub Pages / Cloudflare Pages / Netlify) `[TO CONFIRM]`.

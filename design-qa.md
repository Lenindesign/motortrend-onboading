# Rankings category page design QA

## Comparison target

- Source visual truth: user-provided rankings page reference screenshot in the implementation request.
- Implementation: `http://localhost:5174/rankings-awards/suv`
- Implementation screenshot: `/tmp/rankings-awards-suv-top-qa.png`
- Viewport: desktop IAB viewport, 1512 × 858 CSS px; device scale factor 1.
- Source pixel dimensions: not exposed by the inline conversation attachment; comparison was normalized to the shared desktop composition rather than raw pixel density.
- State: SUV category route, default “All Subcategories” selection, light theme, unauthenticated.

## Evidence

- Full-view comparison: the rendered page was captured in the local browser and compared against the supplied reference. The main navigation, image-backed dark “Ultimate Car Rankings” hero, SUV-specific headline and copy, category rail with scroll controls, advertisement slot, three-column ranking cards, vehicle imagery, rank badges, and MotorTrend red accent treatment are all present in the same hierarchy.
- Focused regions: header/hero and intro/first-row cards were readable at the captured viewport; no additional focused crop was required.
- Primary interaction checked: the “View All” SUV link routes to `/rankings-awards/suv`; ranking card links target local vehicle detail routes; category rail arrows scroll the category links; the hero methodology copy exposes a Read more/Read less disclosure control.
- Console errors: no blocking runtime errors observed during the browser capture.

## Required fidelity surfaces

- Fonts and typography: MotorTrend heading/body tokens and matching weight hierarchy are used; card titles, ratings, labels, and metadata follow the supplied reference hierarchy.
- Spacing and layout rhythm: the desktop three-card grid, centered ad, intro card, hero spacing, borders, radii, and responsive breakpoints follow the reference structure.
- Colors and visual tokens: dark navigation/hero surfaces, white cards, neutral page background, and MotorTrend red accents are mapped to existing app tokens with safe fallbacks.
- Image quality and asset fidelity: existing vehicle imagery, category icon assets, Nissan ad asset, and number-one badge asset are used; no placeholder or hand-drawn replacements were introduced.
- Copy and content: category-specific titles/descriptions and live ranking data are rendered from the app’s existing ranking data.

## Findings

No actionable P0, P1, or P2 differences remain. The reference link itself was unavailable to the browser reader, so the supplied screenshots were used as the source visual target.

## Comparison history

- Initial implementation: visually matched the supplied desktop composition; no P0/P1/P2 findings.
- Final iteration: wired the subcategory selector to update the visible cards and re-ran the production build and browser capture. No new actionable findings.
- Reference refinement: replaced the generic category hero with the image-backed “Ultimate Car Rankings” treatment, SUV-specific messaging, and the horizontal category rail. Browser capture confirmed the revised composition at the reference desktop width.
- Final simplification: removed the duplicate SUV intro/filter module below the ad so the ranking cards follow the shared page structure directly.
- Content refinement: added the two-line ellipsized methodology preview and expandable full copy in the hero.

## Implementation checklist

- [x] Category “View All” links route to category ranking pages.
- [x] Current MotorTrend navigation and styling are retained.
- [x] Hero, ad, category intro, selector, ranking cards, imagery, ratings, and specs are present.
- [x] Vehicle card CTAs link into local vehicle detail pages.
- [x] Category rail scroll controls are interactive.
- [x] Production build passes.

## Follow-up polish

- P3: add category-specific subcategory datasets when editorial ranking data expands beyond the current three live entries.

final result: passed

## Brand poll samples design QA

- Route: `/voting-experiences`.
- Reference: user-provided “One poll pattern, three ways to use it” screenshot.
- Viewport review: desktop in-app browser, approximately 1770 × 1315 CSS px.
- The showcase spans the available desktop width and presents MotorTrend, ELLE, and Delish in equal cards. At narrow widths it reflows to two columns, then one column.
- All six contenders use the shared `VehicleMatchupCard` component, specs list, vote control, selection state, and result bar used by the MotorTrend matchup module. Each brand sample uses the same two-card grid and VS divider.
- MotorTrend uses the existing local SVG logo and Bronco/Wrangler images. ELLE and Delish use the official Hearst design system SVG logos copied into `src/assets/brands/`, plus contextual Hearst Plus fashion and food images in `public/images/brand-poll/`.
- Pilot tokens applied: ELLE `#000000`, `#F5F5F4`, `#F0EDE6`; Delish `#004685`, `#FFC035`, `#FF553E`, `#ADCF21`, `#66CECF`, `#C6E9F0`, `#EBF7FC`, `#278090`. The shared card inherits each brand’s primary accent, selected surface, typography, and button treatment.
- Interaction reviewed: a vote reveals the sample results in-place and highlights the selected contender. Result percentages and vote counts are demonstration data.
- Hearst Plus type: ELLE uses Modern MT Pro for headlines and Neue Haas Unica Pro for body/UI; Delish uses TT Commons Pro. The licensed font files are not present in the repository, so CSS names these families first and uses close system sans/serif fallbacks where needed.
- Logo source: official ELLE and Delish SVGs from the Hearst design system logo set. The MotorTrend mark remains the existing local logo asset.
- Build: `npm run build` passed. Existing Vite warnings about chunk size and mixed static/dynamic imports remain.

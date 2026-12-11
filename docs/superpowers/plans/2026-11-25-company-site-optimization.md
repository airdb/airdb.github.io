# Airdb company website optimization

Goal: implement the approved research direction as a bilingual service-led company website.
Spec: reports/Airdb 公司定位与主站优化.md
Architecture: keep Astro, existing layouts and yellow/orange brand. Share typed bilingual content and page components. Preserve article/product URLs. Native HTML diagrams describe delivery, never impersonate a product screenshot. No backend or new tracking.

- [x] Replace the two home pages with task-based services, public engineering evidence, collaboration steps, procurement FAQ and a project enquiry CTA.
- [x] Replace the six-way services narrative and unverified statistics with three bounded service lines. Replace duplicate product classifications with one capability directory preserving four detail URLs.
- [x] Add bilingual collaboration and about pages; update navigation, active states and footer links.
- [x] Give contact pages clear preparation guidance, prefilled email links and honest next steps, retaining existing business address and privacy links.
- [x] Align metadata with company positioning. Retire homepage references to unverified SaaS pricing and imagery.
- [x] Build and run route/content/link/metadata tests; inspect desktop/mobile using available browser tooling. Do not commit or push without the user's next instruction.

Checks: pnpm test; pnpm build; pnpm check:site. Verify every primary CTA, both languages, all legacy routes, meaningful mobile descriptions, FAQ keyboard operation and working native contact links. Core enquiry does not require JavaScript; no invented clients, credentials, SLA, performance figures or delivery timelines.

Validation: full build passed; 6 unit tests passed; 41 generated pages and 35 metadata sets checked. Browser checked both themes, desktop/mobile layouts, mobile menu, bilingual navigation, native FAQ keyboard operation and the main enquiry route. No real email was sent.

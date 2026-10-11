# Corporate positioning update — 12 October 2026

## Scope and sources

Updated the existing React/Vite project, using its brand, imagery, components, routes and Firebase integration. No dependencies or backend features were added. Nothing was deployed or pushed as part of this update.

The October 2026 Company & Product Definition PDF was not available among the supplied files or in the workspace. The detailed owner-provided brief was used as the implementation source. Direct cross-checking against the PDF remains outstanding.

The web retrieval tool could not open the live site, but HTTP and browser access succeeded. The live homepage showed “To Useful, Scalable Solutions.”, the previous introduction, “From Science to Impact”, and the older solution presentation. It also confirmed the existing partner and Brazil–Africa sections.

## Changes

| Area | Implementation |
| --- | --- |
| Home | New supplied headline and supporting copy; official tagline; solution and partnership CTAs; corporate introduction; five business platforms; seven-stage value model; flagships; six-stage development pathway; partners; training and expert network; contact CTA. Existing imagery retained. |
| Solutions | Exact five platform names and requested coverage. All 11 legacy service categories retained once: 10 beneath the platforms, institutional support as a complementary section. Financial-control detail removed from the general service catalogue. |
| About | Exact proposition, vision, mission and objective; geographic focus qualified to avoid implying offices or operations; seven-stage value model. Historical FARA support claim preserved separately. |
| Biofactory | Development, demonstration, validation, training, commissioning and technology transfer. Existing module detail retained as capabilities to develop and transfer, not proof of installed or operational facilities. |
| Projects | GreenPulse “Programme Concept”, exact proposed targets and explicit disclaimer; Date Palm “In Development”, including future commercial propagation, plantation development and market opportunities. |
| Technology | Six evidence-led development stages. Existing research, IP, regulatory, product, quality and commercialisation topics retained beneath those stages. Unverified Active/Development/Exploration badges removed; no substitute maturity stages invented. |
| Brazil–Africa Gateway | Existing prospecting areas, assessment/adaptation/transfer sequence and enquiry links preserved; intent-based summary, with no claim of signed agreements, confirmed providers or completed transfers. |
| Training / experts | Operator readiness, SOP adoption, quality, commissioning, transfer and independent enterprise capability. Existing form fields, consent, CV upload and submission logic preserved. Youth target corrected from 1,500+ to 1,500. |
| Partners | Clarifies customer/partner audiences and possible engagement mechanisms. Existing four owner-supplied logos retained; no new names or affiliations introduced. |
| Shared layout | Navigation preserves all URLs and places Biofactory, Projects and Training in Platforms & Initiatives. Full official contact details, corrected address, enterprise positioning and closing statement in footer. |
| SEO | Updated static title, description, Open Graph and Twitter text; route-specific runtime metadata and canonical URLs; article metadata continues to use article fields; training/expert URLs added to sitemap. |

## Content ownership and Firebase

The audit found that public Solutions, Projects, company copy and footer are static React content. Admin Solutions/Projects manage separate Firestore collections which those public pages did not consume. Public Insights and article detail do read Firestore. Contact and expert forms write to Firestore, and expert CVs use Storage.

Static corporate copy, business platforms, pathways and target figures now share `src/content/company.js`. Existing service details were extracted to `src/content/solutions.js`, rather than duplicated. Metadata is in `src/content/seo.js`.

Only Admin Settings fallback copy changed. Existing persisted settings still override these defaults in that screen; they were not overwritten. The existing public pages do not consume that settings document. Connecting those existing disconnected CMS collections is outside this content update and would require a deliberate schema and migration decision.

No Firebase records, authentication logic, upload code, security rules, indexes or admin CRUD handlers were changed. All existing public and admin routes remain. Four previously deleted, unused image files remain untouched.

## Claim corrections

- Removed the homepage Date Palm wording that implied current production/commercialisation; now explicitly a developing pathway.
- Reframed Biofactory facilities and modules as development/transfer capabilities, not installed assets or verified production capacity.
- Removed unverified technology-readiness badges without guessing new stages.
- Removed the hero's misleading “8+ solution areas” / “3 flagship platforms” counters and out-of-context targets.
- GreenPulse uses 20,000+ farmers, 1,500 youth, 50,000+ households and 10,000 MT annual feed production, each labelled Proposed target. Existing target disclaimers remain; the requested explicit capacity disclaimer is visible on Home and Projects.
- Replaced Gateway language implying proven solutions or established bilateral networks with intended sourcing, assessment and partnership activity.
- Nigeria, Ghana, Kenya and Africa are framed as geographic focus, not confirmed offices/contracts.

## Owner verification required

1. Supply/review the actual October 2026 PDF to verify the detailed brief against its source, including platform wording and target figures.
2. Approve the Brazil–Africa Gateway summary and confirm which activities, networks and engagement mechanisms may be described publicly. PDF section 7.4's duplicated Biofactory text was not used.
3. Verify the retained historical FARA AASW9 / 10th General Assembly support claim, event details, scope and permission to reference the relationship. “Institutionally Trusted” and related historical experience statements also need supporting evidence; they were not discarded merely because the new brief omits them.
4. Confirm current relationships and logo-use permissions for InvestJigawa, Kano State Investment Promotion Agency, Basani and Afrizônia Hub. Existing owner-supplied assets were preserved, not newly asserted as Gateway partners.
5. Confirm Biofactory module readiness, facility ownership, testing/certification evidence and any operational capacity before adding commercial or installed status. Confirm Date Palm milestones and the existing market/planting-material constraint claims before strengthening them.
6. Validate any scientific, regulatory, certification or commercial-readiness claims in existing Firebase articles/records separately. Historical records were not rewritten or deleted.
7. Review stored Firebase settings for legacy text before any future CMS integration. Database content was not silently migrated.

## Validation

- `npm run lint`: passed.
- `npm run build`: passed.
- `git diff --check`: passed.
- Content assertions: five exact platform definitions; seven value stages; six development stages; exact GreenPulse figures; every legacy service category retained once.
- Production browser: 12 public routes at 360, 768 and 1440 px (36 route/viewport checks). One H1 per page, valid local route links, populated metadata, no broken loaded images, no horizontal document overflow, no browser exceptions or console errors.
- Verified homepage text and target disclaimer, solution anchor scrolling, Gateway prefilled enquiry, empty contact validation, expert consent validation and presence of CV input, mobile menu navigation.
- Verified unauthenticated access to articles, contacts, media, solutions, projects, experts and settings redirects to admin login.
- Reviewed mobile homepage and Projects screenshots. Public Firebase-backed Insights rendered without console errors.

Authenticated CRUD, real contact/expert submissions, CV uploads and article-specific SEO were not exercised with a test account or test data. No real records were created for testing. Browser metadata updates are client-rendered; non-JavaScript crawlers may still see the shared HTML metadata on deep links, as in the existing SPA architecture.

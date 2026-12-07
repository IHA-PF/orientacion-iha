# Refonte commerciale — vivienda digital (phase 1)

Branche de revue uniquement. Pas de fusion ni de publication autorisée à ce stade.

- Accueil dynamique : positionnement logement et hébergement numérique, quatre langues.
- Catalogues : trois catégories sectorielles; tarifs et fiches existants conservés. Évaluation professionnelle sur devis, sans promesse de prestations nouvelles.
- Fiches, anciens liens, outils et données conservés.
- Restent à réaliser : centre de guides et menu, questionnaire complet par profil/plateforme/situation, validation du périmètre professionnel et des conflits d’intérêts avec Andrea, contrôle SEO et mobile, recette navigateur et prévisualisation isolée.
- Le portail IHA LEGAL 360, INFORMATION DNA, les permissions, les paiements et les bases de données ne sont pas modifiés.

## Phase 2
- Menu spécialisé et bibliothèque secondaire conservant les liens antérieurs (ES/EN/FR/PT).
- Classification facultative du dossier par profil, plateforme et situation, avec prévisualisation avant envoi volontaire. Aucun stockage ou envoi automatique.
- Les accès au portail privé et les règles juridiques restent inchangés. Le branchement opérationnel et le contrôle d’accès doivent être validés séparément.
- Tests statiques dédiés ajoutés à la CI. Recette navigateur et validation Andrea encore nécessaires.

## Conversion design — requested 7 Dec 2026
Active service detail CTA is larger (62px minimum) with a finite entrance nudge and arrow hover. Existing language, URL and price preserved; wait-list actions unchanged. Reduced-motion preference disables animation; mobile CTA uses available width. Original concept photos were not available as exact source assets; no replacement photographs were imported in this commit.

## Sector catalogue organization (7 Dec 2026)
The three primary segments now appear as guests/tenants, hosts/owners, professionals. Housing fraud is listed under guests; hosts retain platform disputes, compliance and alert/annual plans. Professionals emphasize the existing 2–5 property plan and platform disputes, plus a written individual assessment (no invented fee). Existing detailed terms and links are retained in the reference catalogue. Historical #platforms points to hosts, #professionals to professional panel, #travel and #consumers to guests. Profile parameters are passed to the existing explicit-send form. POT remains a waiting-list offer. This is a commercial focus change, not a revision of legal contracts or the portal.

## Homepage and SEO
Explicit guest/host/professional selector, preserved separate written-lawyer link, housing imagery and service cards ordered consistently; independent accommodation-platform names and commercial services before portal explanation. Metadata on root and localized catalogs updated, with canonical URLs, hreflang, inline scripts/CSP, legal terms and original guide destinations preserved. No paid acquisition, ranking claim or production publication. The earlier hash navigation test failed before the asynchronous hashchange; wait for expected panel and retain assertions. Updated historical browser checks to select by stable profile IDs.

Release correction: the premium test exposed a genuine stale-hash edge case when a visitor changed profile while #hosts remained in the URL. Profile buttons now replace the hash with the corresponding canonical profile; direct links remain compatible. Tests assert both the visible panel and URL after each selection. No weakening of the previous checks.

## Editorial modernization, first delivery
Four-language orientation wording, legacy shortcuts, shared process text, four intake pages and four catalogue introductions revised. Shared service-detail presentation uses professional action and heading labels; existing destinations, prices, detailed catalogue terms and planned/paused offer actions are retained. Root inline CSP hashes regenerated and must be verified by existing Node crypto test. Form submissions remain visitor-controlled and the existing response time is retained. Full individual guide/title revision, legal-text review, service related links and express/evidence sector review remain separate next batches. No production publication before CI and review.

## Editorial phase 2 — express housing scope
All four express guide pages retain housing, hotel, rental and host sections, with existing legal paragraphs and citations intact. Five unrelated sections removed per language; individual historical guides remain accessible. The interactive express engine filters categories after existing legal initialization, before rendering and selection. Old non-housing express deep links redirect to their corresponding informational guide; homepage sample tabs drop flight and general payment examples. Strict CSP hashes updated. Added eight browser tests plus static assertions. Other individual guides and residual service cross-links remain a separate batch. No new legal conclusions or changes to pricing, portal or data. Publication requires CI.

## Editorial phase 3 — priority legal guides
12 priority housing dispute subjects in 4 languages (48 pages) revised: professional H1/page title, exact heading and orientation phrase replacements, 36 related links to non-housing guides removed. Legal ordered/unordered lists and source lists preserved, except related navigation lists. URLs unchanged. The first batch prioritizes disputes; remaining host compliance guides, service-specific copy/related links, localized CTA polishing, metadata beyond page title and evidence guides are not yet fully revised. Full CI before merge.

## Editorial refinement — consolidated compliance and service scope
Additional 44 housing guides (11 subjects × four languages), all four guide indexes, all four evidence guides, eight specific service pages, four catalogues and shared navigation/service copy revised. All 92 specialized guide titles now intended to match index links, verified by added tests. Existing legal lists, original URLs, amounts and established service delivery conditions preserved; new overseas claims limited to housing, fraud title and introduction explicitly tied to accommodation, prior agreed engagements remain unaffected. The evidence guide preserves four unrelated topic blocks per language within collapsed reference sections and keeps housing-linked payment evidence visible. Shared navigation filters archive related links, with browser assertions covering active service pages. Remaining editorial review concerns specific long-form wording, old archive content, SEO descriptions, and the visual confirmation of public deployment. No portal/database change. CI must pass before merge.

## Final editorial consistency and publication gate
Synchronize menu labels for fraud and overseas claims with the current detail titles, refine resource descriptions, and keep the dynamic facts label professional on initial load and topic change. Upgrade post-merge verification from stylesheet/marker checks to exact expected bytes on 29 public resources (home, scripts, multilingual indexes/catalogues, guides and two service pages per language). This verifies the rollout of the specific editorial release, not an exhaustive visual or legal audit. No changes to commercial amounts, submitted marker format or contractual conditions. Public byte check is intentionally strict; if the hosting pipeline transforms HTML, investigate mismatches before claiming exact deployment.

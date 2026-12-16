# Naralimon · Creative transition

`naralimon.com` is temporarily a bilingual **coming-soon** landing page while Naralimon prepares a new original-production direction. Spanish is the default language; English uses `/en`.

## Public pages

Spanish: `/`, `/privacidad`, `/cookies`, `/aviso-legal`

English: `/en`, `/en/privacy`, `/en/cookies`, `/en/legal`

The footer retains only the legal navigation and **Gestionar Cookies / Manage Cookies** control, alongside the company's legal identity and email address.

## Unavailable sections

`/nosotros`, `/contacto`, `/en/about`, `/en/contact` and `/api/contact` return 404 via `middleware.ts`. Their implementation is retained in the repository for future revision, but the form is not publicly available.

The former brokerage, commercial representation and sourcing route files were **deleted** from the active Next.js route tree in this change. Other archived games, stories and legacy paths remain inactive and unavailable. Old history remains recoverable through Git.

The 404 responses include `X-Robots-Tag: noindex, nofollow, noarchive`. The sitemap lists only the homepage and legal pages in each language.

## Preserved

- Original logo and lemon/orange branding.
- Legal identity and pages, updated to reflect that the contact form is currently unavailable.
- Existing bilingual cookie preferences and consent-only optional analytics.
- Contact-form SMTP code and Google Workspace configuration remain in the repository, but the API route is blocked. No credentials were changed.
- `naralimon.es` and `klanz.naralimon.com` are entirely separate and are not changed.

## Validation

```bash
npm install
npm run content:check
npm run typecheck
npm run build
```

Check the published homepages and legal URLs, and confirm the disabled pages and the POST contact endpoint return HTTP 404. Verify cookie preferences on desktop and mobile.

## Legal identity

Naralimon S.C. · Calle Tamarindos 7 · Mijas Costa · 29651 (Málaga) · España  
CIF ES J01837269 · naralimongroup@naralimon.com

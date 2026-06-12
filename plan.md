# Plan: Add KINETIQ-FIT Cart Page

Add a new page for the "KINETIQ-FIT Cart" to the application, following the existing design patterns. This includes creating the page component, updating navigation, and integrating the provided brand assets.

## Scope & Non-Goals
- **Scope**: Create `KinetiqFitCart` page, update `Navbar`, update `App.tsx` routing, and ensure responsive design.
- **Non-Goals**: No changes to existing blog, armoury, or shop logic beyond navigation. No database or auth changes required.

## Auth & RLS model
**Auth in scope:** no
**Model:** no_auth_public_read
**RLS strategy:** N/A (no database interaction)
**Frontend implication:** Static content page.

## Migration baseline
**Local migrations in project:** none
**User confirmed proceed on connected DB:** not_applicable

## Affected areas
- `src/pages/KinetiqFitCart.tsx`: New page component.
- `src/App.tsx`: Routing for the new page.
- `src/components/Navbar.tsx`: Navigation link addition.
- `src/components/Footer.tsx`: (Optional) update if it contains site-wide links.

## Phases

### Phase 1: Page Creation
- Create `src/pages/KinetiqFitCart.tsx`.
- Implement a Hero section with the attached banner image (`Kinetiq Cart.jpeg`).
- Content sections:
    - **Header**: "MOVE ENERGY. ANYWHERE. Turn Every Event Into An Experience."
    - **Description**: The provided text about mobile sound, engagement, and e-bike integration.
    - **Usage Scenarios**: Community runs, product launches, corporate wellness, etc.
- **Owner**: `frontend_engineer`

### Phase 2: Routing & Navigation
- Update `src/App.tsx` to include the new route `/kinetiq-fit-cart`.
- Update `src/components/Navbar.tsx` to add "KINETIQ-FIT Cart" after "Corporate Wellness".
- **Owner**: `frontend_engineer`

## Execution Handoff

**Plan status:** ready

**Dispatch order:**
1. frontend_engineer — Create the new page and update navigation/routing in one pass.

**Per-agent instructions:**
### 1. frontend_engineer
- **Phases:** 1 & 2
- **Scope:** 
    - Create `src/pages/KinetiqFitCart.tsx`. Use the image URL: `https://storage.googleapis.com/dala-prod-public-storage/attachments/feef3a73-9686-47df-8862-b9f256974671/1781245531170_Kinetiq_Cart.jpeg`.
    - Follow the design of `CorporateWellness.tsx` for consistency.
    - Register the route in `App.tsx` (lazy load it).
    - Add the link to `Navbar.tsx` specifically *after* Corporate Wellness.
- **Files:** 
    - `src/pages/KinetiqFitCart.tsx` (new)
    - `src/App.tsx`
    - `src/components/Navbar.tsx`
- **Depends on:** none
- **Acceptance criteria:**
    - New page is accessible at `/kinetiq-fit-cart`.
    - Page title and content match the user request exactly.
    - Responsive layout (mobile/desktop).
    - Navbar link works and is correctly positioned.

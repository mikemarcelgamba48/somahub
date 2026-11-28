# SOMAHUB v3 — Supabase-connected prototype

This development version lives in `/v3` and does not replace the current GitHub Pages site at the repository root.

## Included
- Supabase email/password sign-up and sign-in.
- Student profile creation.
- School list selection and membership request.
- School feed access only when an existing membership is approved.
- Post creation and feed reading through the existing Row Level Security policies.
- Responsive dark-purple mobile interface.

## Deploy preview
Open `https://mikemarcelgamba48.github.io/somahub/v3/` after enabling GitHub Pages for the repository's main branch. This branch is currently isolated as `v3-supabase`; it is not the live Pages deployment yet.

## Required before student launch
1. Add and verify school records in `public.schools` through a trusted administrator.
2. Build a secure school reviewer workflow for approving membership requests. Do not manually approve unknown users.
3. Configure Supabase Auth email confirmation and allowed redirect URLs for the final site URL.
4. Review RLS policies and run Supabase security/performance advisors.
5. Add reporting review, blocking, moderation, rate limits and account recovery before opening to learners.
6. Test with non-sensitive test accounts and confirm that pending/rejected members cannot read school posts.

## Safety and privacy
This is a prototype for a community that may include minors. It deliberately has no public student directory, direct messages, calls, location sharing, media uploads or public profiles. Do not add these features without an age-appropriate safety and moderation design. Never place a Supabase service-role or secret key in browser code. The browser uses only a publishable key; database access must remain protected by RLS.

The project currently has no school rows, so the school selector will remain empty until verified schools are added by an authorized maintainer. This prototype is not yet ready for public student use.

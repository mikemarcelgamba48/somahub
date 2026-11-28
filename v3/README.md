# SOMAHUB v3 — Supabase-connected prototype

This development version lives in `/v3` on the `v3-supabase` branch. It does not replace the current live website at the repository root.

## Included
- Supabase email/password sign-up and sign-in.
- Student profile creation.
- School selection and membership requests.
- School feed access only for approved members.
- School reviewer dashboard for membership approval and rejection.
- Report queue for assigned reviewers.
- Ability for assigned reviewers to hide reported posts and comments.
- Row Level Security for reviewer assignments, membership decisions, and moderation actions.
- Unique membership requests per school and account.

## Reviewer governance — required before use
Reviewer assignments are deliberately not self-service. No student can make their own account a reviewer through the app.

A project owner must first confirm a school and independently verify an appropriate adult school representative through the school's official channel. Only then may the project owner create a row in `public.school_reviewers` for that representative's authenticated account and school. Never assign a student, unknown account, or unverified person as a reviewer. Remove the assignment promptly if the representative leaves the role.

The reviewer dashboard appears only for accounts already assigned in `public.school_reviewers`. It can approve/reject pending memberships, review school reports, and hide reported posts/comments. Reviewer access is restricted to the assigned school by database policies. The app does not allow reviewers to assign other reviewers.

## School setup
The database currently has no school records and no reviewer assignments. A trusted project owner must add verified school records, then arrange adult reviewer access before student membership requests can be processed. Do not populate schools with guessed or unverified entries.

## Deploy preview
The v3 files are on the separate `v3-supabase` branch. The existing GitHub Pages site remains unchanged. To preview v3, the repository owner must configure a deployment for this branch or merge it only after review and testing. The root Pages deployment does not automatically publish this branch's `/v3` folder.

## Required before student launch
1. Verify school records and adult reviewer identities through official school channels.
2. Assign at least one appropriate adult reviewer per school.
3. Configure Supabase Auth email confirmation and allowed redirect URLs for the final site URL.
4. Test membership approval/rejection with separate test accounts.
5. Test report submission, report visibility, and hiding content using separate reviewer/student accounts.
6. Confirm that pending/rejected members cannot read school posts and that reviewers cannot access schools they are not assigned to.
7. Establish a real human moderation process, escalation route, response times, and safeguarding procedures before inviting learners.
8. Run a security review and test on the final deployed domain.

## Safety and privacy
This prototype may be used by minors. It has no public student directory, direct messages, calls, location sharing, media uploads, or public profiles. Do not add these features without a strong age-appropriate safety and moderation design. Never put a Supabase service-role or secret key in browser code. The browser uses only a publishable key; database access must remain protected by RLS.

This is a development prototype, not a verified school service and not ready for public student use.
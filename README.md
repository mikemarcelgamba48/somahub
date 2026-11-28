# SOMAHUB 🇰🇪

A mobile-friendly student learning and community prototype.

## Included
- Local demo profile (stored in the current browser only)
- Subject/topic study corner
- Daily multiple-choice quiz with points
- Device-local discussion feed and sample community spaces
- Example opportunity cards
- Privacy reminders and basic hide/report interface
- Responsive black-and-purple layout

## Publish on GitHub Pages
1. Upload the contents of this folder to the root of your `somahub` repository.
2. Commit to the `main` branch.
3. In **Settings → Pages**, choose **Deploy from a branch**, `main`, and `/(root)`.
4. Wait for the Pages deployment to finish.

## Important prototype limitations
This is a static front-end prototype. Profiles, posts and points are stored in the visitor's browser using localStorage. They are not shared with other users and are not secure online accounts. The report control is only a demonstration and does not contact moderators. Opportunity cards are examples, not verified listings.

A production platform for school-age users needs a secure backend, authentication, database rules, moderation and reporting workflows, privacy controls, age-appropriate safeguards, and trusted review before launch. Do not collect sensitive student information or enable unrestricted public contact.


## v3 deployment
The v3 Supabase-backed app is maintained on the `v3-supabase` branch and is published under `/v3/`. The GitHub Pages workflow runs from `main` and assembles the v3 branch into the published site. Commit changes to `main` to trigger deployment; then check the Actions tab for a successful Pages run.


## v3 school directory update
The v3 learner dashboard links directly to the national directory when no verified schools are available. Directory records are suggestions only; a school community becomes joinable only after independent verification.


## November 2026 dashboard update
The v3 school directory is the general school finder. It no longer contains a Maranda-specific shortcut; learners can search by school name or county and suggest a directory entry for verification.


Dashboard assets were versioned on 2026-11-28 to ensure browsers fetch the latest school-directory interface.


<!-- Deployment refresh: school directory search wording update -->


# SomaHub 🇰🇪

A mobile-first student learning and discovery website prototype.

## Included
- Responsive landing page and feature sections
- Local demo profile (saved only in the current browser/device)
- Five-question quiz with instant feedback and local points
- Study subject cards
- Opportunity information cards with verification warning
- Sample leaderboard clearly labelled as demo data

## Run locally
Open `index.html` in a browser. No build tools or package installation are required.

## Publish with GitHub Pages
1. Create a GitHub repository named `somahub`.
2. Upload `index.html`, `styles.css`, `app.js`, and this README to the repository root.
3. Open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select `main` and `/ (root)`, then save.
6. Wait for GitHub Pages to publish the site.

## Important prototype limitations
This first version is a front-end prototype. Profiles and quiz points are stored in browser `localStorage`, so they do not sync across devices and are not secure online accounts. The leaderboard uses sample data. Opportunity cards are examples, not live verified listings. There is no real chat, AI service, moderation system, or shared database yet.

Before inviting students, add a secure backend, server-side validation, age-appropriate moderation, reporting/blocking, privacy controls, and a clear safeguarding process. Do not collect sensitive personal information. Never publish student contact details or private school information.

# LA-DFW website (restyle)

A full static restyle of the Lohana Association of Dallas-Fort Worth site. Plain **HTML + CSS + vanilla JS**,
no build step. Open the folder in VS Code and edit directly.

## Preview
- Easiest: double-click `index.html` (opens in your browser).
- Best while editing: VS Code -> install the **Live Server** extension -> right-click `index.html` -> "Open with Live Server" (auto-reload).
- No `npm`, nothing to compile.

## What's in here (all 15 pages)
```
index.html              Home
about-us.html           About / history / heritage
become-a-member.html    Membership intro + form slot
upcoming-events.html    Upcoming events + RSVP slot
smart-money-talks.html  Financial education series
events-2025.html        Summer Picnic 2025, Holiday Party & Appreciation Day
events-2024.html        Jalaram Jayanti & Diwali, Smart Money Talks, Yoga, Picnic, Garba workshop, Navratri
events-2023.html        Picnics, two Garba nights, Jalaram Jayanti & Diwali Sneh Milan
events-2022.html        Founding year
summer-picnic-2023.html / garba-1.html / garba-2.html   2023 sub-events
sponsors.html           Sponsor grid
leadership.html         Committee + volunteers
sponsorship.html        Donate / become a sponsor

css/tokens.css          ALL colors, fonts, spacing. Re-theme the whole site from here.
css/styles.css          Components + layout.
js/main.js              Nav dropdowns, mobile menu, active-link state, scroll reveals.
assets/img/             Images (ladfw-seal.webp is the real seal; favicon.png sits at the root).
```
The header and footer are identical on every page. If you change one, change it in all (there's no build
system to share them). A Python generator under `/_src` was used to author them consistently; it is NOT
needed to run or edit the site, it's included only for reference. (If repeating the header/footer becomes a
chore, this ports to Astro cleanly, same as the TLS site.)

## Design
Modern cultural hybrid. Palette grounded in the LADFW seal: deep navy + gold, with saffron and maroon
festive accents on a warm cream canvas. Headings Fraunces, body Inter (Google Fonts). Content is the same as
the current Google Sites page, restyled; event info that lived in flyer JPEGs is now real, styled event cards.

---

## Done from the flyers and the live-site image set (2026-12-08)
- Real LADFW seal in the header, footer and favicon.
- Instagram (@LADFW) and the Facebook community group wired in; LinkedIn icon removed until there is a URL.
- Footer email is LohanaDFW@gmail.com (the org's general address). LaDFWpay@gmail.com stays on Sponsorship as the Zelle address.
- **Square is live:** "Pay with Square" and the QR both go to the association's Square checkout (decoded from the QR on the live site).
- **Leadership:** real headshots for all 14 committee members and 7 volunteers (`assets/img/leaders/`).
- **Sponsors:** real cards and logos for Mudra Wealth Creation, Cadre US, Sopan Inc, Talod, Rajula's Kitchen, GarbaLovers and India Bazaar (`assets/img/sponsors/`).
- Higher-resolution hero painting, Jalaram crowd photo, Summer Picnic 2025 group photo, 2023 Garba photo, and the About page temple photo.
- Archive pages filled in from the flyers. The Oct 6, 2023 Garba Night moved from the 2024 page to 2023 (it is the 1st Garba; the live site labels it 2023). The Oct 5, 2023 Meet & Greet with Satishbhai Vithalani was added to 2023. The Thanksgiving Food Drive sits on 2024, where the live site shows it, undated as on its flyer.

## Still needed to finish (placeholders are marked in the pages)
1. **Member enrollment form link** (Google Form) -> `become-a-member.html`.
2. **RSVP form links** for Jalaram Jayanti (Nov 14, 2026) and the Holiday Party (Dec 12, 2026) -> `upcoming-events.html`.
3. **LinkedIn URL**, if the association has a page.

**Open questions**
- The **Sharad Punima Garba (Saturday, Oct 24, 2026, McKinney)** was on the live Home page and is now past. There is no Events 2026 page yet. Add one?
- Footer phone (847) 754-0675 is Mayur Thakkar's, now listed as Former President. Keep it as the sitewide contact?

**Nice to have**
- Sponsor logos for HOCCO, Aarti Jewelers, Delta Food Supplies, Frog Roofing, Modern Touch Creations, ASV Financial Services, Gwalia and Gopal (they show as styled name cards).

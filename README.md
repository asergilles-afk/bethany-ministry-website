# Bethany Ministry of God — standalone website

## Open locally
Unzip the folder and open it in VS Code. Open index.html directly in your browser, or use VS Code’s Live Server extension and choose “Open with Live Server”. No installation or build step is required.

Alternatively, from this folder run `python3 -m http.server 8000`, then visit http://localhost:8000.

## Edit
Each page is a separate HTML file. Edit text and links in those files, shared styling in styles.css, and mobile-menu and calendar behavior in script.js. Supplied images are bundled in images/ and all website and image links are relative. Google Fonts loads online; local Georgia and sans-serif fallbacks work offline. Changes to repeated headers and footers must be made in each HTML page.

The Church Calendar on events.html holds one `calendar-panel` block per month. To add a future event, copy an existing day cell (`<div class="calendar-day has-event">…</div>`) into the right month panel, or copy a whole panel and change its `data-month` value. The month arrows in script.js move between those panels.

## The editable source
The source/ folder holds the same website as a TanStack Start project. Event dates, times, titles, and the no-gathering day live in one file: source/src/lib/church-events.json. Add a date to that file and the calendar, the event list, and the schedule all update together. The approved donation link lives in source/src/lib/church.ts as `donationUrl`. Run `npm install` then `npm run dev` in the source folder to preview it.

## Design
Deep plum, warm ivory, and a subtle blush section balance the supplied logo’s colors. The navigation stays light, gold accents underline the active page, and serif headlines with generous spacing create a welcoming, calm church identity. The worship illustration opens the site; the confirmed pastor portrait and original French event flyer appear on dedicated pages.

## Confirmed content
Bethany Ministry of God was founded in 2006 by Pastor Claudette Benoit. The church is at 1833 N. Dixie Highway, Pompano Beach, FL 33060; (561) 476-1860; Bethanyministry@yahoo.com. Call for regular service times, which have not been confirmed.

The revival is December 13–20, 2026, 7:30–10:00 p.m. Eastern, with no gathering Saturday December 19. The original French title and theme are preserved. Prayer and giving buttons open email drafts; no payment is collected on the website and no prayer request is stored or published here. The calendar is view-only — it never asks a visitor to subscribe. Approved recording and donation URLs have not been supplied. The worship image is an illustration, not a documentary photo. All four attachments were identified and used.

## Publication
This website is kept in preview pending your approval. Nothing has been published.

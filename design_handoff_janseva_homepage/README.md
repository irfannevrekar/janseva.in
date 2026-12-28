# Handoff: Janseva Homepage

## Overview
Homepage redesign for Janseva Cooperative Credit Society Ltd., Mumbai (janseva.in), a member-owned, interest-free Multi-State Cooperative Credit Society. Goals, in order: (1) receive an online request for finance or investment, (2) start a membership application, (3) help people find and contact a branch.

**Status:** homepage design only, awaiting client approval. Do not build inner pages or publish until the client approves. No database, admin panel or form exists. Their requirements are in "Still to build" below.

## About the design files
The files in this bundle are **design references created in HTML**: a prototype of the intended look and behaviour, not production code to copy directly. Recreate the design in the target codebase using its established patterns. If there is no codebase yet, choose a suitable framework. The client's preferred platform is Cloudflare Pages with D1, R2 and secure server functions, in accounts owned by Euro Digital. The content must be server-rendered or static HTML, so the headline and buttons appear before any 3D.

## Fidelity
**High-fidelity.** Colours, type, spacing, copy and interactions are intended as final, subject to client approval. Exceptions: items tagged "Sample", text marked `[Confirm ...]`, and the AI-generated photographs.

## Compliance rules (these override design choices)
- Never call Janseva a bank or describe its services as banking. Do not use bank structured data.
- Never show interest rates, profit percentages, expected returns, EMI or return calculators.
- Never promise or imply guaranteed returns, safety or approval.
- Say "finance", not "loan", in headings and buttons. "Interest-based loan" is allowed only in comparisons.
- State that products are for members only, subject to the bye-laws and applicable law, and that deposits are not covered by DICGC deposit insurance.
- Do not invent testimonials, member counts, amounts, awards, partners, scholars, schemes, circulars, names or dates.
- Do not copy articles from the current website. It contains injected gambling spam.
- Light theme only. No dark sections, footer or dark mode.

## Screen: Homepage
Page container: max content width 1280px plus side margin `clamp(20px, 3.4vw, 48px)`. Section padding `clamp(76px, 9vw, 140px)`. Text is left-aligned.

| # | Section | Layout and content |
|---|---|---|
| 0 | Notice bar | Pale Blue strip, 16px text, 1px rule below. Hidden when empty or outside its dates. |
| 1 | Header | Sticky, solid white, 76px high (66px on mobile), max 1440px. Logo 162px wide (142px mobile), nav 17px, search icon, "Become a member" (outline), "Make a request" (red, opens two choices). |
| 2 | Hero | Grid 5fr / 8fr, min-height `min(760px, 100svh - header)`. Left: visitor switch, H1, second line, text, two buttons. Right: Pale Blue scene with the 3D asset, five connector lines, Open Bill and a three-way asset control. |
| 3 | Fact line | One sentence, `clamp(19px, 1.7vw, 23px)`, rule below. |
| 4 | Two paths | Grid 7fr / 5fr, second column offset down up to 130px. Photo, heading, text, product list, one button. |
| 5 | How it works | Pale Blue. Pinned 3D scene, section height 330svh (about 2.3 screens of travel). Heading, one step at a time, "Skip this animation" link to `#compare`. |
| 6 | Comparison | Grid 4fr / 8fr, five-row table: Murabaha with Janseva against an interest-based loan. |
| 7 | Finance Finder | Grid 5fr / 7fr, full-bleed photo (min 600px), three questions, then a suggested product. |
| 8 | Where your savings go | Four-row table, then the Pale Blue risk note. On mobile each row becomes a labelled block. |
| 9 | Open schemes | Grid 5fr / 5fr / auto. Hidden when no scheme is live. |
| 10 | Who checks us | Pale Blue, grid 4fr / 8fr. Document list and 3D desk (aspect 1000:680). |
| 11 | Branches | Grid 7fr / 5fr. Sticky 3D map (aspect 760:820), searchable list grouped by state. |
| 12 | Our story | Full-width photo `clamp(300px, 52vw, 680px)` high, then a four-point timeline: 1984, 2002, 2010, Today. |
| 13 | Events and updates | Grid 5fr / 7fr. Next two events, latest three updates. |
| 14 | Questions | Grid 4fr / 8fr. Six native `details` items, second one open. |
| 15 | Become a member | Janseva Blue with Ink text. Heading `clamp(54px, 8.6vw, 132px)`. White button and outline call button. |
| 16 | Footer | Pale Blue. Address, link columns, "Statutory notice" box, policy links, 3D model credits. |

### Exact hero copy
- H1: "Fund your business without interest."
- Second line: "Or put your savings to work the same way."
- Text: "Janseva is a member-owned cooperative credit society. We finance real goods and real work, with terms you can see before you sign."
- Buttons: "Request finance", "Request to invest"
- Bill: Item / Sewing machine for your workshop (or "Delivery van for your business", "Stock for your shop"); Cost price / Shown to you; Our margin / Agreed before you sign; Total price / Fixed in writing; Interest / None.
- Bill label: "Illustration of a Murabaha sale. Terms apply."

All other copy is in `Janseva Homepage.html` (fixed text) and `js/data.js` (content lists). Use it as written.

### Components
- **Primary button:** min-height 46px (big: 56px), padding `9px 20px 7px` (big: 28px sides, 19px text), radius 3px, 1.5px border, weight 600, Deep Red with white text. Hover `#A50F15`.
- **Outline button:** white, Ink border and text. Hover Pale Blue. **On blue:** white with Deep Red text, or transparent with Ink border.
- **Open Bill:** width `clamp(262px, 24vw, 336px)`, background `#FFFDF8`, inner 1px border inset 7px, rotated 0.8deg on desktop and flat on mobile. The Item value has a 3px Marigold bar. Used only in the hero, How it works, request forms and finance pages.
- **Asset control:** joined buttons, min-height 46px, Ink border; the selected one has a 3px Ink underline.
- **Focus:** 3px Ink outline, 3px offset. **Sample tag:** 14px, dashed Ink border.
- **`[Confirm ...]` text (`.cf`):** dashed underline. Remove each one when its fact is confirmed.

## Interactions and behaviour
- **Visitor switch** (Business finance / Save & invest): moves the matching path and hero button first, moves the savings section before or after the finance block in the DOM, and changes the mobile Request button. Saved in `localStorage` as `jv-aud`.
- **Asset control:** changes the 3D model, bill Item line, still image and connector anchors.
- **Finance Finder:** need, business type, quotation. Mapping: stock = Bridge Trade, equipment = Asset Creation, grow = Business Development, vehicle = Vehicle, start earning = Empowerment, group = SHLG. The mapping needs client confirmation. Back and Start again are supported, and focus moves to the new heading.
- **Search:** button or Ctrl/Cmd+K. Covers products, branches, documents, questions, schemes, updates and events. Escape closes it.
- **Branches:** choosing a state on the map or in the list raises that state and opens its list. Text search filters by city, state, address or PIN code.
- **Documents:** choosing a paper opens its description and brings the 3D sheet forward. View and Download links appear when `file` is set.
- **Unbuilt links:** elements with `data-next` open a "not built yet" dialog. Replace these with real routes. Links generated in `js/site.js` get a future file name from the page title; links written in the HTML currently point to `#main`.
- **Member links:** https://ecloud.copass.in/netbanking/JansevaCooperativeCreditSocietyLimited.aspx (new tab).
- **Timing:** controls 180ms. Bill lines draw once in 550-600ms, staggered 280ms. Main easing `cubic-bezier(.22, 1, .36, 1)`.
- There are no loading or error states for forms yet, because there are no forms.

### Responsive breakpoints
| Width | Change |
|---|---|
| 1399px and below | Header "Become a member" hidden |
| 1179px and below | Nav becomes a full-screen white menu |
| 1023px and below | Hero and most two-column sections stack |
| 899px and below | Paths, branches and news stack; timeline becomes vertical |
| 767px and below | Bottom bar with Call, Request, Join (62px); bill sits below the asset; one connector line |

### 3D scenes
- `src/scenes.src.js` is the readable source. `js/scenes.js` is its minified build. Built with three 0.170.0, gsap 3.15.1 and esbuild 0.28.2:
  `npx esbuild src/scenes.src.js --bundle --minify --format=iife --global-name=JScenes --outfile=js/scenes.js`
- Four exports: `hero`, `story`, `map`, `desk`. Each loads when its canvas is within 700px of the screen and renders only when something changes.
- Pixel ratio is capped at 2 (1.6 below 800px wide).
- Still images replace 3D with reduced motion, data saver, 2G, under 3GB reported memory, no WebGL 2, or a failed load. Add `?3d=off` or `?3d=on` to force either version.
- Connector positions for the still images are stored as `ANCH` in `js/site.js`. If you change the hero camera or models, re-render the stills and update these values.

## State management
- Client: visitor type, selected asset, finder answers, open state, branch query, open document, search query, whether 3D is active.
- Server data needed: notice, products, schemes, events, updates, documents, branches, questions, contact details. `js/data.js` shows the field names. Each array maps to one table.
- Notices and schemes show only between `start` and `end`. Events are upcoming when `date` is today or later.

## Design tokens
**Colour**

| Token | Value | Use |
|---|---|---|
| White | `#FFFFFF` | Main background |
| Pale Blue | `#EAF4FB` | Alternate sections, footer |
| Janseva Blue | `#479FDA` | Few bold areas, always with Ink text |
| Ink | `#0B2A42` | Text, icons, thin rules; never a section background |
| Deep Red | `#C8141B` (hover `#A50F15`) | Main buttons, key links |
| Marigold | `#E0A526` | Marks the real asset only |
| Rule / soft text | Ink at 22% / 76% | Lines / secondary text |

The logo's own red, `#ED1C24`, stays in the logo.

**Typography:** Anek Latin variable (weight 300-800, width 75-125%), tabular figures.

| Style | Size | Weight / width / line height |
|---|---|---|
| H1 | `clamp(44px, 4.8vw, 78px)` | 720 / 80% / 0.96 |
| H2 | `clamp(36px, 4.5vw, 62px)` | 680 / 84% / 1.02 |
| H3 | `clamp(23px, 2vw, 28px)` | 680 / 84% / 1.12 |
| Body | 18px (17px mobile) | 400 / 100% / 1.6, max 62ch |

Headings use letter-spacing `-0.012em`.

**Radius:** 3px on controls, 1px on the bill, square elsewhere. **Shadow (bill only):** `0 1px 0 #D9D2C0, 1px 2px 0 #EFE9DA, 2px 3px 0 #D9D2C0, 14px 26px 34px -14px rgba(11,42,66,.34)`.

## Assets
- **Logo:** `assets/brand/janseva-logo.png`, supplied by the client. Use as is, on white.
- **Font:** `assets/fonts/anek-latin.woff2`, from Google Fonts. Latin only; other Indian scripts need other Anek files.
- **Photos:** `assets/img/`, AI-generated placeholders at 1600px with `-800` copies. Keep the file names and the "Representative image" caption until real photos replace them.
- **Sewing machine:** "Sewing Machine from India" by 3dmodelsmith, Sketchfab, CC BY 4.0, modified. https://sketchfab.com/3d-models/f02a510759254e5584eac643a36f8844
- **Van:** "Suzuki Carry Minivan" by ProPolyModels, Sketchfab, CC BY 4.0, modified. https://sketchfab.com/3d-models/5c0007c0c6ed4d298b8c80646efa09d2
- Both CC BY models need visible credit. Keep the footer credits link or an equivalent.
- **Shelf, carton, crate, table, clipboard, oak texture:** Poly Haven, CC0.
- **Map:** `assets/data/india-states.json`, simplified from github.com/udit-001/india-maps-data. This is **not an official source**. Check it against the Survey of India boundary, and check the dataset's licence, before launch.
- **Stills:** `assets/stills/`, rendered from the same scenes.

## Still to build (client requirements)
**Pages:** Vision & Mission, Values, History & Milestones, Board, Management Team, How We Work, ten product pages, Schemes, Circulars & Notices, Information Updates, Election Results, AGM Notices, Brochures, two Fatwas, Events, Branches, Reach Us, two request pages, policies.
- **Product template:** who it is for, what it does, how it works, what to bring, terms to confirm, questions, request button.
- **Lists:** search, year and category filters, detail page with WhatsApp share. Events also need photo albums.
- **Board and team:** initials, never generated faces. Chairman and Vice Chairman first.

**Request finance:** three steps with progress, Back, answers kept on reload, and a side slip in the bill style.
1. Need, item, approximate cost, supplier quotation (Yes / Not yet).
2. Business stage, type of work, time in business, city, preferred repayment period.
3. Name, mobile, optional email, nearest branch, member (Yes / No / Not sure), language, best time, consent.

**Request to invest:** aim, matched to one of four products; then amount, one time or monthly, period, living in India or abroad; then contact and a required tick box: "I understand that returns are not guaranteed, deposits are not insured by DICGC, and only eligible members can invest." If abroad, show: "Eligibility must be confirmed by the Society."

**Form rules**
- No payments. No Aadhaar, PAN, bank details, passwords, income proof or uploads.
- Consent is unticked and links to the Privacy Policy. Marketing consent is separate and optional.
- Spam protection, validation, and loading, success and error states.
- After sending: reference number, summary, documents to prepare, branch contact, next steps, and "This is not an approval or a contract."
- Accept non-members, explain that membership is required and show the membership button.
- Each step offers WhatsApp, call back and branch visit. Also build an "Am I ready?" five-question check with no approval score, and branch visit booking.

**Accounts:** exactly two, no public registration, no branch logins, no multi-person approval.
- **webadmin** (head office role account): the only account that edits and publishes content and handles requests. The panel shows "Webadmin on duty: [name], since [date]", never the public site. "Hand over duty" records the new name and date, sets a new password, reconnects two-factor login and signs out other devices. One active session only.
- **System Admin** (Euro Digital Admin): hosting, database, backups, security and recovery. Does not publish. Can reset webadmin access; each reset is logged and emailed to head office. Access to requests is for support only and is logged.

**Content panel**
- Manages events, schemes, circulars (with "Replaces circular no."), information updates, notice bar, documents, board, team, branches, questions, contact details and every website image.
- Works on a phone. Save draft, Preview, Schedule, Publish, Unpublish, Archive.
- Pre-publish check: "No interest rates, guaranteed returns or the word bank. Do we have permission for the photos?"
- Required alt text, image compression, JPG/PNG/WebP/PDF only, version history, restore and a change log naming the webadmin on duty. Colours, fonts and layout are not editable.

**Requests area:** reference, type, product, branch, consent time, notes and status (New, Contacted, Documents needed, Under review, Approved, Declined, Closed). Search, filter and logged export. Notification emails must not contain full personal details.

**Data and security**
- All data belongs to the Society. Provide an encrypted, logged full export in CSV, JSON and original files, plus code and setup notes. Avoid lock-in to one host.
- Two-factor login, strong passwords, login limits, session timeout, server-side permission checks, sanitised text, validated uploads, daily backup with a tested restore. No comments or author pages. Set secrets only in the hosting account.

**Targets:** LCP under 2.5s on mobile 4G, 60fps desktop, 30fps mid-range Android, hero 3D under 2.5MB, WCAG 2.2 AA, 44px touch targets, unique page titles, sitemap.xml, Organization, Event and FAQ data.

## Test status
- No sideways overflow at 360, 768, 1280 or 1440px. 3D viewed at 360 and 1440px; stills viewed at 360, 768 and 1280px.
- First load with hero: about 2.5MB uncompressed. Hero 3D code and model: about 1.7MB.
- **Not tested:** frame rate, LCP, real phones, screen readers, full WCAG audit.

## Open questions for the client
- 33 branches in 13 states is claimed, but the current website gave 30 addresses in 10 states and union territories. Pins are approximate.
- Late payment terms: "No interest is added" is unconfirmed.
- Fatwa descriptions were written without seeing the documents. All document PDFs are needed.
- How margins are set, membership rules, documents needed, SPVFD full name, General Investment Deposits contribution method.
- The 1984 history, taken from the current website.
- Statutory notice wording, WhatsApp number, reply time, and role-based email and phone for webadmin.

## Files
- `Janseva Homepage.html`: page structure and fixed copy
- `css/site.css`: all styles
- `js/data.js`: content in its future database structure
- `js/site.js`: behaviour
- `js/scenes.js`: minified 3D build
- `src/scenes.src.js`: readable 3D source
- `assets/`: images, stills, models, font, logo and map data
- `source/`: the client's content and sitemap documents

Open the page through a local web server, not by double-clicking, because the 3D models and map load by request.

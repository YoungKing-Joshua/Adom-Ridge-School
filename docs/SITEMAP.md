# Sitemap and page content

Seven pages. Shared across all pages: utility bar, main nav, footer.

Routes: `/`, `/about`, `/academics`, `/admissions`, `/school-life`, `/news`, `/contact`.

## Shared elements

- **Utility bar** (top): "Admissions open · Nursery to JHS 3" on the left; links on the right: Parent Portal, Staff Login, Pay Fees, WhatsApp number. All link targets come from content config.
- **Nav**: logo + wordmark, links (About, Academics, Admissions, School life, News, Contact), a primary "Apply online" button. Collapses to an accessible mobile menu.
- **Footer**: school blurb, link columns (School, Families, Follow), contact details, copyright with a "fictional sample school" note.

## Home `/`
A summary with teasers that link to inner pages. It must not repeat full page content.
- Photo-led hero with headline, short text, primary "Apply online" and secondary "Book a campus visit".
- Quick links strip: How to apply, Fees and payments, Term dates, Download prospectus.
- Headteacher welcome (short, with portrait) linking to About.
- "Why families choose us": four points (curriculum, small classes, safe campus, parent communication).
- Three stage teasers (Early Years, Primary, JHS) linking to Academics.
- Results snapshot (sample figures) linking to Academics.
- Latest news (3 items) linking to News.
- Closing "Book a visit" strip.

## About `/about`
School story and history, full headteacher's message, values/ethos, leadership and staff highlights, facilities overview.

## Academics `/academics`
The three stages in detail: ages, classes, subjects (follow the Ghana basic school curriculum: English, Mathematics, Science/Integrated Science, Ghanaian Language, Our World Our People/Social Studies, RME, Computing, Creative Arts, Career Technology, French, PE as appropriate to each stage). JHS: BECE preparation, mock exams, revision classes. Assessment and reporting to parents. Results and achievements block.

## Admissions `/admissions`
Five steps (Enquire, Visit, Assessment and interview, Submit documents, Enrol and pay). Documents checklist. Fees table per stage per term with what is and is not included, payment options (mobile money, bank transfer). FAQ. Enquiry form with level selector. Prospectus download.

## School life `/school-life`
Clubs and activities, sports and houses, cultural days, trips, gallery, practical info: uniform, transport, meals, boarding (config-driven so it can be switched off for day-only schools).

## News `/news`
News and events list (cards), term dates table, a simple event calendar list. Individual posts may be handled by a lightweight dynamic route driven by content files.

## Contact `/contact`
Address, Ghana Post GPS code, phone, WhatsApp, email, office hours, map slot, enquiry form, parent portal and payment links.

## Content config

One typed config layer under `content/` holds: school identity (name, motto, founded, town, contact, social, portal links), nav, stages and subjects, fees, results, news, term dates, clubs, practical info, and home-page copy. Features such as boarding or results can be switched off by config so the template adapts to schools that do not offer them.

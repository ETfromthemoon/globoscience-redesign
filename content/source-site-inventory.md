# GloboScience source-site content inventory

Source: `https://globoscience.com/`  
Discovery source: `https://globoscience.com/page-sitemap.xml` and WordPress REST API  
Captured: 2026-08-02  
Coverage: all 12 published pages in the official page sitemap/API.

The production-ready, edited content lives in `src/content/site-content.ts`. This inventory preserves source provenance, unique copy, shared modules, legacy placeholders, and the old-to-new URL decision for every published page.

## Optimized public architecture

| New route | Purpose | Source pages |
|---|---|---|
| `/` | Approved overview experience | `/` |
| `/about` | Company, team, culture and mission | `/who/`, `/why/`, `/` |
| `/services` | What GloboScience does and lifecycle outcomes | `/what/`, `/` |
| `/expertise` | Nine medical-product domains and breadth | All six W-pages and `/` |
| `/approach` | When to engage and how GloboScience works | `/when/`, `/how/` |
| `/why-globoscience` | Differentiators, evidence and verified statement | `/why/`, `/testimonial/`, `/` |
| `/global-network` | Global scope and seven offices | `/where/`, `/` |
| `/contact` | Canonical strategic inquiry | `/contact-us/`, `/previous-contact/` |

## Shared source modules

These blocks appeared repeatedly across the home and WHO/WHAT/WHEN/WHERE/WHY/HOW pages. They are stored once in `src/content/site-content.ts` and reused selectively instead of being duplicated on every route.

### Metrics

- 4,000+ Health Authority Meetings
- 2,000+ Therapeutic Programs
- 100+ Countries

### Expertise

- Cell Therapy
- Gene Therapy
- Rare Diseases
- Immunotherapy
- Advanced Tissue Products
- Drugs
- Biologics
- Devices
- Combination Products

### Why Choose Us

Ten source differentiators are retained in the exported `reasons` collection: We Solve Problems; We Help You Avoid Pitfalls; We Are Transformative; You Gain Critical Insights; Unmatched Strategic Expertise; We Deliver Wins for Clients; We Offer Breakthrough Regulatory Strategies; Accomplishments Drive Us; We Offer a Unique Perspective; We Help Fuel Your Growth. Their source Vimeo evidence links are retained where provided.

### Global offices

London; EMA/CHMP Team HQ in Amsterdam; Europe HQ in Lyon; Toronto; LATAM HQ in Chile; Boston; and Rawalpindi, Pakistan. Source addresses and telephone numbers are retained in `site-content.ts` and `locations-data.ts`.

## Page-by-page source map

### 1. Home — `/`

Source concepts:

- IDEAS: Insight, Direction, Experience, Advice, Strategies.
- New regulatory pathways where no precedent or guidance exists.
- Strategies that transform innovative discoveries into differentiated therapeutics.
- Experience with products comprising the 10 fastest FDA approvals.
- Advice for optimizing a medical product to win a therapeutic area.
- Innovative strategies that fuel growth.
- “We are a collective of the best and brightest, comprised of thought leaders who have been there and done that.”
- Global expertise from laboratory to approved product label.
- Partnership from concept to commercialization across therapeutic areas, technologies, administration routes, dosage forms and company sizes.
- The statement “GloboScience is the regulatory problem solver and product development consulting partner of choice.” attributed to Lorna L. Langdon, Chairwoman.
- The shared metrics, expertise, ten differentiators and seven locations documented above.
- Mission: regulatory science and medical product development as a weapon to fight disease and improve health outcomes.

Disposition: retained as the approved redesigned home. The new internal pages deepen and reorganize its source material.

### 2. WHO — `/who/`

Heading: “Architects of innovative regulatory pathways from molecule to marketplace.”

Unique source copy:

- Rapidly evolving medical-product regulations and regulatory conservatism create a complex environment for developing and commercializing therapeutics and treatment modalities.
- GloboScience has helped startups launch first approved products, supported globally recognized brands throughout their lifecycles and advanced clinical-to-commercial pipelines.
- The organization is a collective of experienced thought leaders with access to key opinion leaders, regulators and executives; it is passionate about rare diseases and curious about novel science.
- The team is globally distributed, unconventional and collaborative, with flexibility to work from home offices, co-working spaces and locations around the world, supported by benefits for employees and families.

Repeated source modules: metrics, expertise and Why Choose Us.

Disposition: `/about`. The culture and collective-intelligence copy is preserved without repeating the shared modules.

### 3. WHAT — `/what/`

Heading: “Create new regulatory pathways to accelerate time to approval.”

Unique source copy:

- Transform innovative discoveries into differentiated therapeutics that improve patients' lives and reach prescribers sooner.
- Help pharmaceutical, biotechnology and medical-product companies obtain timely, comprehensive first-cycle approvals.
- Combine the perspectives of prescribers, former sponsors and reviewers from around the world with international experience guiding and rescuing programs.
- Optimize programs from proof of concept through clinical development, regulatory filing and review, approved label and commercialization.
- Explore new ways to move development to market sooner and create new or accelerated regulatory pathways.

Repeated source modules: metrics, expertise and Why Choose Us.

Disposition: `/services`.

### 4. WHEN — `/when/`

Heading: “Regulatory strategy, problem solving, and pathway creation is what we do.”

Unique source copy:

- Focus on clients receiving devastating health-authority responses or needing to create a regulatory pathway where none exists.
- Do not augment staff or provide ancillary regulatory-affairs services.
- Transform nonclinical and clinical data into new pathways from concept to commercialization.
- Choose clients and programs deliberately: solve the problem, create the path, accelerate development and exit.

Repeated source modules: metrics, expertise and Why Choose Us.

Disposition: `/approach`, combined with HOW.

### 5. WHERE — `/where/`

Heading: “Across all therapeutic areas, with all technologies, in all routes of administration, with all dosage forms, and with all company types.”

Unique source copy:

- Experience spans all therapeutic areas, technologies, routes, dosage forms and organizations of every size.
- Pre- and post-market adverse events affect medical-product availability and act as regulatory cues and predictors of conservatism.
- GloboScience creates pathways without precedent; each program is treated individually and distilled to its benefit-risk essence so regulators understand it.

Repeated source modules: metrics, expertise and Why Choose Us.

Disposition: `/global-network`, combined with all seven office records.

### 6. WHY — `/why/`

Heading: “Rapidly evolving scientific advancements and increasing regulatory uncertainty necessitates experiential advice.”

Unique source copy:

- Regulatory science and medical-product development are treated as weapons to fight disease and improve health outcomes.
- The interplay between innovation, regulation and approval stakeholders is delicate.
- Work ranges from rescuing programs after devastating results or unfavorable authority outcomes to shortening development and review time.
- Direct access to key opinion leaders, regulators and executives supports successful outcomes.

Repeated source modules: metrics, expertise and Why Choose Us.

Disposition: mission content in `/about`; evidence and differentiators in `/why-globoscience`.

### 7. HOW — `/how/`

Heading: “We provide critical insights that allow you to win your therapeutic area.”

Unique source copy:

- Deliver insight into regulators' thinking at every step of development across therapeutic areas and product types.
- Translate discoveries from the research bench and shepherd them through development challenges, avoiding pitfalls until they reach patients.

Repeated source modules: metrics, expertise and Why Choose Us.

Disposition: `/approach`, combined with WHEN.

### 8. Contact Us — `/contact-us/`

Source form fields: interested service, name, country, email, street address, phone, city, postal code and comment. Source options: Engineering Services; Sciences Services; Contract Talent Solutions; Managed Talent Solutions; General Inquiries.

Source contact information:

- +1 617 583 5727
- `innovate@globoscience.com` (source page visibly omitted `.com`; canonical address from the site footer retained)
- One Washington Mall, Suite #1066, Government Center, Boston, MA 02108
- Google Maps directions link: `https://goo.gl/maps/WcxAJqA14gwHnAVr6`

Disposition: `/contact`. The approved progressive form interface is retained; the strategic categories are aligned with the actual business rather than the apparent inherited template options.

### 9. Previous Contact — `/previous-contact/`

Legacy duplicate form fields: first name, last name, email, subject and message. Contact details repeat the Boston telephone, incomplete visible email and Boston address.

Disposition: permanent redirect to `/contact`; source schema remains documented here.

### 10. Services — `/services/`

This page contains inherited laboratory-template content rather than GloboScience service content:

- “Pathologycam Testing” — “Nulla viverra egestas sapien mollis a molest ullamcorper aenean.”
- “Mineral Assay” — “Magna non in suspendisse arcu, lacus ut euismod arcu velit amet lacinia.”
- “Pharmaceutical Research” — “Est velit cursus eu in amet tortor, in egestas tortor euismod diam.”
- Generic expertise labels: Blood Bank & Chemistry; Coagulation & Cytology; Hematology & Histology.
- Placeholder contact data: 123 5th Avenue, New York; +1 123 456 7890; info@example.com.

Disposition: archived here but excluded from corporate copy because it is demonstrably unrelated placeholder material. `/services` uses verified WHAT and Home content.

### 11. Testimonial — `/testimonial/`

This page contains inherited placeholder review data: 4.7 overall; 4.8/5 from 1,860 reviews; 4.6/5 from 1,630 reviews; 4.7/5 from 2,100 reviews; the name Ethan Shaw; generic lorem ipsum; and the same New York/example.com contact placeholders.

Disposition: archived here but excluded as unverified evidence. Permanent redirect to `/why-globoscience`; the verified Lorna L. Langdon statement from Home is retained.

### 12. Sample Page — `/sample-page/`

Default WordPress sample-page content describing an example About page, including fictional bike messenger and XYZ Doohickey Company examples, followed by instructions to delete the page.

Disposition: archived here, excluded from the public information architecture and permanently redirected to `/`.

## Preservation policy

- Verified GloboScience copy is lightly edited for grammar, clarity and duplication without changing its meaning.
- Repeated modules are centralized and surfaced only where they support the visitor's intent.
- Demonstrably inherited WordPress/demo content is preserved in this inventory but never presented as company fact.
- Old meaningful URLs receive permanent redirects to their canonical new destinations.

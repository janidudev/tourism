# Software Requirements Specification (SRS)
## Luxury Sri Lanka Private Tours & Travel Website

| Document detail | Value |
|---|---|
| Version | 1.0 – Proposed baseline |
| Date | 19 December 2026 |
| Prepared for | Janidu Dev Studio |
| Project | Luxury private-tour operator website |
| Business name | To be provided by client |
| Status | Draft for client approval before development |

## 1. Executive summary

The client operates a Sri Lankan luxury private-tour business targeting international travellers. The client requires a premium, responsive, interactive, multi-page business website that presents Sri Lanka's destinations and experiences, builds confidence in the operator and converts visitors into qualified direct enquiries.

The website must make it easy to discover curated tours, understand what a trip includes, customize a holiday and contact the business without repeatedly exchanging basic planning questions over WhatsApp.

The initial release is an enquiry-based website, not an instantly confirmed travel-booking marketplace. The operator will verify availability, pricing and suitability before confirming a reservation.

**Document basis:** This is a simulated client's specification, consolidated from the requirements discussion. Additional implementation details, measurable targets and operational decisions below are proposed defaults, not facts about an existing business or already-approved commercial terms.

## 2. Business objectives and success criteria

| ID | Objective | Proposed measurement |
|---|---|---|
| OBJ-01 | Generate qualified direct leads from international markets | Successful enquiry submissions, qualified lead rate |
| OBJ-02 | Reduce repetitive pre-sales questions | Enquiries arrive with dates, party size, interests and relevant tour information |
| OBJ-03 | Establish premium brand credibility | Clear operator identity, verified reviews, authentic photography and transparent service information |
| OBJ-04 | Improve organic search discovery | Indexable destination and tour pages; organic traffic and enquiries |
| OBJ-05 | Reduce dependence on third-party travel channels | Direct enquiry count and share of direct leads |
| OBJ-06 | Make content manageable by the operator | Authorized staff can update tours, destinations and site content without code |

Business conversion targets will be agreed after a baseline period. No traffic, ranking or booking-volume guarantees are implied.

## 3. Scope and users

### 3.1 In scope
- Premium branded multi-page marketing website in English.
- Tour catalogue, destination catalogue and individual detail pages.
- Guided tailor-made trip planner and itinerary previews.
- Tour-specific and general enquiry forms; WhatsApp contact.
- Reviews, FAQs, travel guide/blog, contact and trust information.
- Authorized content and enquiry management interface.
- Email notifications, basic analytics, SEO, mobile responsiveness and technical accessibility.
- Deployment, testing, handover and documentation.

### 3.2 Out of scope for initial release
- Live hotel/flight inventory or external supplier reservation APIs.
- Real-time availability guarantees, automatic price quotes unless approved rules are supplied, online payments and refunds.
- Customer accounts, loyalty programs, driver dispatch, multi-vendor marketplace and mobile apps.
- Full CRM automation, live chatbots, multilingual content and currency conversion. These can be evaluated as future enhancements.

### 3.3 Users
| Role | Needs | Permissions |
|---|---|---|
| Traveller | Explore, compare tours, plan a trip, enquire | Public access; no login required |
| Owner / operator | Manage website content and incoming leads | Authorized admin access |
| Staff (optional) | Respond to enquiries and update lead status | Scoped access defined by owner |

Target visitors are primarily international travellers interested in private tours, premium service, couples' holidays, family holidays, wildlife, culture and flexible itineraries.

## 4. Information architecture and page specification

The primary navigation should be simple: Home, Tours, Destinations, Experiences, About, Travel Guide and a prominent Plan My Trip action. Contact and policy links should remain easy to locate.

| Page / route (illustrative) | Required content and primary actions |
|---|---|
| Home / | Full homepage specification in section 5 |
| Tours /tours | Tour cards, filter controls, relevant summaries, enquiry calls to action |
| Tour detail /tours/[slug] | Hero, duration, route, itinerary, inclusions, exclusions, price basis if published, gallery, reviews, FAQs and enquire button |
| Destinations /destinations | Destination cards and discovery map or list |
| Destination detail /destinations/[slug] | Location introduction, highlights, suitable experiences, practical visiting information, related tours and enquiry link |
| Experiences /experiences | Categories such as wildlife, heritage, beaches, wellness, scenic rail and luxury stays; related tours |
| Tailor-made holidays /plan-my-trip | Interactive itinerary builder; editable review and enquiry submission |
| About /about | Brand story, team/guide information, service standards and verified credentials where supplied |
| Reviews /reviews | Authentic customer feedback, attributable only with permission, and link to relevant external review source if supplied |
| Travel guide /travel-guide | Articles covering planning, culture, seasons and practical tips; category listing |
| Article /travel-guide/[slug] | Readable article, publication/update date, related content and relevant calls to action |
| Contact /contact | Business contact details, hours, enquiry form, WhatsApp link and map only if appropriate |
| Privacy /privacy | Client-approved data collection, retention, contact and rights information |
| Terms /terms | Client-approved enquiry, quotation, cancellation and service terms |
| Confirmation /thank-you | Enquiry acknowledgement and expected next steps; no sensitive information in URL |
| Error /404 | Helpful navigation to active tours, destinations and home |
| Admin /admin | Authenticated content and enquiry management; not indexed |

Route names may change without altering required functionality.

## 5. Homepage sections

| Order | Section | Requirements |
|---|---|---|
| 1 | Header | Brand logo, navigation, mobile menu, Plan My Trip action; clear keyboard focus |
| 2 | Cinematic hero | Authentic Sri Lankan scenery, concise value proposition, Explore Tours and Plan My Trip actions; optimized image fallback for optional video |
| 3 | Trust signals | Verified reviews, experience, credentials or memberships only when evidence and authorized assets are supplied |
| 4 | Featured private tours | Selected cards displaying image, title, duration and trip highlights; link to details |
| 5 | Explore Sri Lanka | Visual destination cards and optional accessible interactive map; link to destination pages |
| 6 | Signature experiences | Wildlife, culture, nature, coast and premium travel experiences with relevant links |
| 7 | Tailor-made journeys | Explain personalized itinerary process and link to guided trip planner |
| 8 | Why choose us | Real service differentiators: local knowledge, private service and customization, subject to client verification |
| 9 | Reviews | Approved testimonials; never fabricate ratings, customer names or endorsements |
| 10 | Travel inspiration | Selected blog articles and practical tips |
| 11 | FAQs | Expandable answers for booking, transport, customization and common planning questions |
| 12 | Final enquiry CTA | Simple invitation to plan a trip, enquiry and WhatsApp options |
| 13 | Footer | Contact details, primary links, social links, policy links and copyright |

The home page must not become a substitute for detailed tour and destination pages. Content should be concise and focused on helping visitors choose the next step.

## 6. Functional requirements

Priority key: M = must have for initial release; S = should have if approved; C = candidate for later scope.

### 6.1 Public discovery and navigation
| ID | Priority | Requirement |
|---|---|---|
| FR-01 | M | Display all published public pages with consistent navigation, footer and clear enquiry actions on desktop, tablet and mobile. |
| FR-02 | M | List published tours; allow filtering by duration, travel interest and destination where applicable; provide reset and empty states. |
| FR-03 | M | Each tour detail shall contain itinerary by day, route/destinations, inclusions/exclusions, duration, images and trip-specific enquiry action. Undisclosed prices shall be clearly marked as available on request. |
| FR-04 | M | Display destination detail pages with related tours and experiences. |
| FR-05 | S | Provide a destination discovery map with clickable locations and equivalent accessible destination list. |
| FR-06 | M | Display an experience catalogue linked to relevant tours or tailor-made trips. |
| FR-07 | M | Provide blog/article listing, article pages and relevant internal links. |
| FR-08 | M | Provide authorized review content and FAQs; FAQ controls must support keyboard operation. |
| FR-09 | M | Galleries shall be responsive, optimized and navigable without relying exclusively on gestures or animation. |
| FR-10 | M | Contact actions shall open the correct configured WhatsApp number or enquiry form, with appropriate optional context. |

### 6.2 Interactive itinerary builder
| ID | Priority | Requirement |
|---|---|---|
| FR-11 | M | Offer a guided planning flow accessible without login. |
| FR-12 | M | Collect travel period (dates or approximate month), duration, adult/child counts, interests, preferred destinations and accommodation preferences; budget range and special requests may be optional. |
| FR-13 | M | Allow selections to be reviewed and edited before submission; show validation inline without erasing valid inputs. |
| FR-14 | M | Generate an illustrative proposed route or suggested itinerary using approved destination and tour data. Indicate clearly that feasibility and final price require operator confirmation. |
| FR-15 | M | Preserve planner context when the traveller proceeds to enquiry, including selections and itinerary summary. |
| FR-16 | M | Support a flexible-dates option and a “not sure yet” choice for optional planning questions. |
| FR-17 | S | Display indicative daily route/travel estimates only if client-approved data is available; show estimate caveats. |
| FR-18 | C | Shareable itinerary links or downloadable travel proposals, subject to privacy and scope approval. |

**Planner journey:** Travel preferences → Dates and group → Interests/destinations → Accommodation and optional budget → Suggested itinerary → Review/edit → Contact details → Submit enquiry → Confirmation.

The itinerary preview is an inspiration tool, not a promise of supplier availability or exact travel times. Suggested routes should use manageable travel days and avoid contradictions in configured duration and selections.

### 6.3 Enquiries and notifications
| ID | Priority | Requirement |
|---|---|---|
| FR-19 | M | Support general, tour-specific and tailor-made enquiries through a unified backend. |
| FR-20 | M | Require name and valid email, relevant trip information and acknowledgement of the privacy notice; phone/WhatsApp number with country code is optional unless a contact preference requires it. |
| FR-21 | M | A tour-specific enquiry shall retain the selected tour; a planner enquiry shall retain the submitted itinerary and selections. |
| FR-22 | M | Validate input on client and server; apply anti-spam measures and reject invalid submissions with clear recovery guidance. |
| FR-23 | M | Persist accepted enquiries before showing success, assign a reference, record submission time and prevent duplicate records on repeated identical submission attempts. |
| FR-24 | M | Deliver an acknowledgement email to the traveller and a lead notification to configured business staff. If email delivery fails, preserve the enquiry and surface failure to staff with a retry mechanism. |
| FR-25 | M | Show confirmation text stating that an enquiry is received and bookings remain subject to quotation and availability. |
| FR-26 | M | Track statuses: New, Contacted, Quoted, Confirmed and Closed; store status change time and authorized staff actor where applicable. |
| FR-27 | M | Allow authorized staff to view/search/filter enquiries and add internal notes. Staff notes shall never be included in public responses. |
| FR-28 | S | Export selected enquiries as CSV with authorization and appropriate handling of personal data. |

### 6.4 Admin and content management
| ID | Priority | Requirement |
|---|---|---|
| FR-29 | M | Require secure authentication for all admin functions and apply authorization server-side. |
| FR-30 | M | Allow authorized users to create, edit, preview, publish, unpublish and archive tours, destinations, experiences, articles, FAQs and reviews. |
| FR-31 | M | Manage tour relationships, itinerary days, durations, images, inclusions/exclusions, SEO metadata and optional indicative price with currency and basis. |
| FR-32 | M | Manage business contact details, WhatsApp, selected homepage content and featured tours/destinations. |
| FR-33 | M | Prevent broken references and duplicate public slugs; archived/unpublished content must no longer appear in public lists. |
| FR-34 | M | Restrict media uploads by file size and allowed formats; supply accessible alternative text and attribution where required. |
| FR-35 | M | Provide simple dashboard summaries of new enquiries, status counts and recent enquiries. |
| FR-36 | S | Separate owner/editor/enquiry-staff permissions and maintain an audit trail of important administrative changes. |

### 6.5 SEO and analytics
| ID | Priority | Requirement |
|---|---|---|
| FR-37 | M | Provide unique configurable title, description, canonical URL and share preview for each published content page. |
| FR-38 | M | Generate sitemap and robots rules; keep admin, private enquiry data and non-public content out of the sitemap and search index. |
| FR-39 | M | Use descriptive URLs, semantic headings, meaningful image descriptions and internal linking; redirect changed published URLs where appropriate. |
| FR-40 | M | Add accurate structured data where suitable; no fabricated ratings or misleading pricing markup. |
| FR-41 | M | Record privacy-conscious analytics for page visits, tour-detail views, planner starts/completions, successful enquiry submissions and WhatsApp clicks. Never send names, emails, phone numbers or free-text enquiries to analytics. |
| FR-42 | S | Provide approved consent controls where required by selected tracking technologies and applicable jurisdictions. |

## 7. User experience and visual design

- Brand direction: sophisticated, editorial, cinematic and distinctly Sri Lankan; original design rather than copying an existing travel brand.
- Use imagery with documented rights, natural colours, generous whitespace, clear typography and consistent spacing. Proposed visual palette, to be approved: warm ivory, deep forest tones and restrained gold accents.
- Prioritize concise useful content and prominent direct-enquiry actions, not excessive decorative UI or distracting animation.
- Maintain readable text and controls on mobile; avoid horizontal overflow at 320 CSS px.
- Optional hero video must not autoplay audio; allow pause and provide reduced-motion alternatives and a static fallback.
- Forms should be short, clearly labelled, progressively disclosed where useful and usable by keyboard and touch.
- Provide informative loading, empty, error and success states.
- All claims about tour quality, credentials, safety, hotels, prices and reviews require verified client content.

## 8. Data requirements

Logical entities are technology-agnostic; exact SQL schema and indexes are part of technical design.

| Entity | Essential information |
|---|---|
| Tour | ID, slug, title, summary, duration, publish status, featured flag, optional indicative price and currency, images, SEO fields |
| Itinerary day | Tour ID, sequence, title, destination association, activities and optional accommodation details |
| Destination | ID, slug, name, location, summary, highlights, images, publishing/SEO data |
| Experience | ID, slug, title, description, images and related tour/destination references |
| Enquiry | Reference, type, customer contact, trip inputs, selected tour reference if relevant, submitted itinerary snapshot, status, timestamps |
| Enquiry note/event | Enquiry ID, private note or status event, authorized actor, timestamp |
| Article | ID, slug, title, body, category, cover, published/updated date, SEO fields |
| Review | Approved display name, review text, source/permission information, optional verified rating, status |
| FAQ | Question, answer, category, display order, status |
| Media | Asset reference, alternative text, rights/credit metadata, type and size |
| Settings | Business contact data, approved display preferences, featured content and notifications configuration |
| Admin user | ID, authentication identity, role, active state |

Relationships: tours can reference multiple destinations and experiences; a tour may contain ordered itinerary days; enquiries optionally reference a tour and retain a snapshot of the relevant submitted details even if content changes later. Dates, counts and any displayed monetary values require consistent formats and validation.

## 9. Non-functional requirements

The following are proposed engineering and acceptance targets, to be ratified with the client and developer.

| ID | Requirement |
|---|---|
| NFR-01 Performance | Aim for Core Web Vitals at the 75th percentile: LCP ≤ 2.5 s, INP ≤ 200 ms, CLS ≤ 0.1. Use representative mobile testing before launch; confirm field performance after enough production traffic exists. |
| NFR-02 Media | Use responsive optimized images, appropriate lazy loading below the fold, compressed media and lightweight initial payloads. Hero assets must not unnecessarily block primary content. |
| NFR-03 Accessibility | Target WCAG 2.2 AA for core pages and flows; test keyboard navigation, contrast, labels, focus, errors, alternatives and motion preferences. |
| NFR-04 Responsive | Support common modern versions of Chrome, Safari, Firefox and Edge; verify mobile and desktop layouts and interaction. |
| NFR-05 Security | HTTPS, secure session handling, server-side authorization/validation, anti-spam rate limiting, safe output rendering, protected secrets and upload restrictions. |
| NFR-06 Privacy | Collect only necessary traveller data; define retention, access and deletion procedures with client-approved privacy wording. No sensitive data in URLs or analytics. |
| NFR-07 Reliability | Accepted enquiries must be durably stored independently of email delivery. Provide operator-visible error recovery, monitoring and backup/restore procedures. |
| NFR-08 Availability | Target 99.9% monthly production availability, excluding agreed maintenance and external-service outages; final SLA depends on hosting plan and contract. |
| NFR-09 Maintainability | Modular implementation, reusable design components, documented schema/configuration, separate dev/staging/production configuration, version control and automated tests for critical flows. |
| NFR-10 Localization readiness | English at launch; support international characters, country codes, flexible date formats and explicit currency labels. Design for potential future translation without claiming multilingual support. |
| NFR-11 SEO quality | Published content must be accessible to search crawlers without requiring user interaction; validated sitemap, metadata, redirects and indexation settings at launch. |
| NFR-12 Observability | Record useful technical errors and delivery failures without exposing personal data or secrets; document how the operator can report failures. |

## 10. External interfaces and deployment

- Email service: verified sending identity for enquiry acknowledgements and owner alerts; production deliverability setup and delivery monitoring.
- WhatsApp: approved operator number and pre-filled non-sensitive context, with the traveller controlling whether to actually send the message.
- Maps: accessible map links or embedded/interactive maps where approved; credentials and provider costs must be considered if an API is used.
- Analytics: selected provider and deployment settings subject to privacy approval.
- Storage: secure media storage, application data database and documented backup strategy.
- Hosting: CDN-enabled deployment with HTTPS, suitable global delivery for international visitors, separate preview/staging environment and client-owned domain configuration.
- Proposed implementation (not a client requirement): Next.js, TypeScript, responsive component system, managed PostgreSQL, secure admin authentication and transactional email. Select actual services and regions during architecture/budget approval.

No specific vendor, subscription, paid API or ongoing hosting cost has yet been approved.

## 11. Acceptance criteria and testing

| Test | Requirements | Pass condition |
|---|---|---|
| UAT-01 | FR-01–10 | On phone and desktop, a visitor can navigate from home to a tour and destination detail; filters return relevant results and empty states work. |
| UAT-02 | FR-11–18 | A traveller completes the planner, edits selections, reviews an explicitly indicative itinerary and can continue to enquiry with no context lost. |
| UAT-03 | FR-19–25 | Each accepted enquiry type creates a single durable record and reference, displays correct confirmation, and produces configured notifications or observable retryable failure. |
| UAT-04 | FR-22–23, NFR-05 | Invalid dates/counts/contact input and spam attempts are handled safely; double submission does not create duplicate accepted records. |
| UAT-05 | FR-26–28 | Authorized staff can locate and update a lead and add a private note; unauthorized users cannot access lead data. |
| UAT-06 | FR-29–36 | Owner can create a tour with itinerary and images, preview, publish, edit and unpublish it; public state reflects the change and permissions are enforced. |
| UAT-07 | FR-37–42 | Published pages have correct SEO fields/canonicals, valid sitemap, crawlable content and approved analytics events without personal data. |
| UAT-08 | NFR-01–04 | Test key pages on representative mobile and desktop devices; complete enquiry and planner by keyboard; document accessibility and performance results. |
| UAT-09 | NFR-05–08, 12 | Test authorization, session protections, error recovery, notification failure, backup/restore and safe logging. |
| UAT-10 | Sections 5 and 7 | Client approves visual design, mobile layout, final content, authentic assets and branding. |
| UAT-11 | All | Confirm no sample data, placeholder contacts, fabricated reviews, hidden fees or test credentials are exposed in production. |

Development should include automated unit/integration tests for validation and authorization plus end-to-end tests for the critical public enquiry and admin publishing flows. Acceptance requires completion of must-have requirements, resolved launch-blocking defects and written client sign-off.

## 12. Delivery plan

1. Requirements approval: confirm content, scope, priorities, business rules and estimates.
2. Information architecture and design: prototype mobile/desktop homepage, detail pages, planner and admin.
3. Core implementation: content model, public pages, navigation, responsive design and CMS.
4. Lead conversion: itinerary logic, validated enquiry persistence, email delivery and admin enquiry management.
5. SEO, accessibility, performance and security checks.
6. Client UAT, content review, domain/deployment configuration and operational handover.

Deliverables: working source code, deployed website, admin access, setup/deployment instructions, content management guide, test results and agreed maintenance/backup instructions. Pricing, schedule, support period and ownership/hosting arrangements require a separate agreement.

## 13. Assumptions and client decisions required

| Topic | Proposed baseline / outstanding question |
|---|---|
| Brand identity | Client supplies business name, logo, colours, contact details and verified service differentiators. |
| Content | Client supplies or approves tour itineraries, destination copy, licensed imagery and genuine reviews. |
| Markets/languages | International English-speaking audience initially; confirm top markets and translation requirements. |
| Tour pricing | Price on request by default; confirm whether starting prices should be shown, in which currency and per person/group basis. |
| Enquiry workflow | Operator manually confirms availability and quote; confirm staff recipients, response-time expectations and status rules. |
| Itinerary suggestions | Confirm actual route feasibility, activity availability, suitable durations and editable recommendation rules before enabling suggestions. |
| Booking and payment | Excluded from initial release; confirm whether deposits/online checkout belong to a separately approved version. |
| Admin roles | Owner account initially; confirm whether multiple staff need different permissions. |
| Privacy and terms | Business owner supplies approved policy text, retention requirements, and applicable market-specific obligations with qualified advice if needed. |
| Hosting & fees | Confirm domain, recurring budget, third-party services and responsibility for renewals. |
| Maintenance | Agree support scope, updates, monitoring and backup recovery expectations. |

## 14. Sign-off

This SRS defines a proposed complete initial-release scope based on the client simulation. Must-have requirements become the agreed baseline only after review and approval. Later scope changes should be documented, assessed for cost/timeline and approved before implementation.

Client representative: ____________________
Developer representative: ____________________
Date: ____________________

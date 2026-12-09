# Mahir Realtors — Website Requirements Document

**Client:** Mahir Realtors  
**Budget:** KSh 7,000 (tight — plan accordingly)  
**Benchmark:** Must be better than [realtyboris.com](https://realtyboris.com/)  
**Goal:** Scalable real estate marketplace across Kenya, not just a listing site  

---

## Architecture Decision: C# / ASP.NET Core Backend

Full custom backend in C# with ASP.NET Core. Clean separation of concerns, proper API, scalable.

### Tech Stack

| Layer | Tool | Why |
|-------|------|-----|
| **Backend / API** | ASP.NET Core 8 Web API (C#) | Strongly typed, fast, excellent for REST APIs |
| **Database** | SQL Server (Express — free) or PostgreSQL | Relational, suits property data well. EF Core as ORM |
| **Authentication** | ASP.NET Identity + JWT tokens | Admin & agent login, role-based access |
| **Image Storage** | Local disk (dev) → Cloudinary or Azure Blob (prod) | Property photos, agent avatars |
| **Payments** | M-Pesa Daraja API (REST — works natively with HttpClient) | STK Push for deposits, rent, booking fees |
| **Email** | SMTP (Gmail/Outlook) or SendGrid free tier | Enquiry notifications, viewing confirmations |
| **Frontend** | Next.js + Tailwind CSS (calls the C# API) | SEO-friendly SSR, modern UI |
| **Hosting** | Backend: Azure App Service free tier, Railway, or any VPS. Frontend: Vercel free tier | Affordable |
| **Maps** | Google Maps API or Leaflet + OpenStreetMap | Listing pins, area maps |
| **WhatsApp** | wa.me deep links (free) + WhatsApp Business API (future) | No cost for basic integration |

### Why C# Works Here

- **M-Pesa (Daraja API):** Just REST calls. `HttpClient` → authenticate with OAuth → STK Push. NuGet packages like `MpesaLib` exist but raw `HttpClient` is simple enough.
- **Admin dashboard:** ASP.NET Core serves API endpoints; frontend consumes them. Role-based auth (Admin, Agent, User) via ASP.NET Identity.
- **Property search:** EF Core + SQL queries handle complex filters (region → county → town, price ranges, amenities). Full-text search with SQL Server or PostgreSQL `tsvector`.
- **File uploads:** `IFormFile` for property images, resize with `ImageSharp`, store locally or push to cloud storage.
- **Background jobs:** Hangfire (free) for email queues, image processing, listing expiry checks.

### API Structure (REST)

```
/api/auth          — login, register, refresh token
/api/properties    — CRUD, search, filter, paginate
/api/categories    — property types, listing types
/api/locations     — regions, counties, towns, neighbourhoods (cascading)
/api/agents        — agent profiles, assigned listings
/api/enquiries     — contact forms, viewing requests
/api/submissions   — public property submissions (owner lists their property)
/api/blog          — articles, categories, tags
/api/payments      — M-Pesa STK Push, payment status callbacks
/api/admin         — dashboard stats, manage users, approve listings
/api/media         — image upload, gallery management
```

---

## 1. CORE PAGES & STRUCTURE

### 1.1 Homepage
- [ ] Hero section with search bar (location, property type, buy/rent, budget)
- [ ] Featured / promoted listings carousel
- [ ] Property categories grid (Sales, Rentals, Airbnb, Land, Commercial, Hotels, Developments)
- [ ] "Why Mahir Realtors" value proposition section
- [ ] Area/region highlights with property counts
- [ ] Testimonials / Google reviews
- [ ] Stats counter (listings, transactions, happy clients, counties covered)
- [ ] Latest blog posts / market insights
- [ ] Call-to-action: "List Your Property" and "Talk to an Agent"
- [ ] WhatsApp floating button (always visible)

### 1.2 Property Listings Page
- [ ] Grid/list view toggle
- [ ] Sort by: price (high/low), newest, most popular
- [ ] Pagination or infinite scroll
- [ ] Map view option (Google Maps or Leaflet — free)
- [ ] Property cards showing: image, title, location, price, beds/baths/size, type badge, "For Sale"/"For Rent" badge

### 1.3 Single Property Page
- [ ] Image gallery / carousel (multiple photos)
- [ ] Price, location (region → county → town → neighbourhood breadcrumb)
- [ ] Property details: beds, baths, size (sqm/sqft), parking, year built, floor
- [ ] Property description (rich text)
- [ ] Features & amenities checklist (pool, gym, security, etc.)
- [ ] Location map (embedded Google Maps pin)
- [ ] Nearby amenities (schools, hospitals, malls — manual or auto)
- [ ] Agent card with photo, name, phone, WhatsApp link
- [ ] "Enquire About This Property" form
- [ ] "Schedule a Viewing" form
- [ ] "Share" buttons (WhatsApp, Twitter/X, Facebook, copy link)
- [ ] Similar/related properties section
- [ ] Price history or "price on application" option

### 1.4 Search & Filters (MUST be better than Boris)
Boris only has: keyword, location, type, buy/rent, use, budget.
Mahir should have:

- [ ] **Region** (Nairobi, Coast, Central, Rift Valley, Western, etc.)
- [ ] **County** (47 counties, filtered by region)
- [ ] **Town / Area** (filtered by county)
- [ ] **Neighbourhood** (filtered by town)
- [ ] **Property type** (apartment, house, villa, townhouse, bungalow, mansion, studio, bedsitter, land, commercial, hotel, farm)
- [ ] **Listing type** (buy, rent, Airbnb/short-stay)
- [ ] **Price range** (min–max slider or dropdowns, in KSh)
- [ ] **Bedrooms** (studio, 1, 2, 3, 4, 5+)
- [ ] **Bathrooms** (1, 2, 3, 4+)
- [ ] **Size range** (sqm or acres for land)
- [ ] **Furnishing** (furnished, semi-furnished, unfurnished)
- [ ] **Amenities** (parking, pool, gym, garden, security, elevator, etc.)
- [ ] **New/Resale/Off-plan**
- [ ] Keyword search across titles and descriptions
- [ ] "Clear all filters" button
- [ ] URL-based filters (shareable search links)
- [ ] Result count shown live

### 1.5 Property Categories (dedicated pages)
Each with its own intro, relevant filters, and listings:

- [ ] Properties for Sale
- [ ] Properties for Rent
- [ ] Airbnb & Short-Stay Accommodation
- [ ] Land & Plots
- [ ] Commercial Properties
- [ ] Agricultural Land / Farms
- [ ] Hotels & Hospitality
- [ ] Property Developments (off-plan / new builds)

### 1.6 Location Pages
Dedicated pages per region/county/town for SEO:

- [ ] Region overview pages (8 regions)
- [ ] Key county pages (at minimum: Nairobi, Mombasa, Kiambu, Nakuru, Kajiado, Machakos, Kilifi, Uasin Gishu)
- [ ] Town/neighbourhood pages for top areas
- [ ] Each page: area description, property stats, featured listings, lifestyle info

### 1.7 About Us
- [ ] Company story and mission
- [ ] Team section with agent cards (photo, name, role, areas of expertise, WhatsApp link)
- [ ] Office locations
- [ ] Values / what sets Mahir apart
- [ ] Licence / registration info (if applicable)

### 1.8 Services Pages
- [ ] Property Sales
- [ ] Property Rentals
- [ ] Airbnb & Short-Stay Management
- [ ] Property Management
- [ ] Property Valuation
- [ ] Diaspora Property Services (future)
- [ ] Developer Partnerships (future)

### 1.9 Blog / Insights
- [ ] Market updates, area guides, buying guides, investment tips
- [ ] Category and tag filtering
- [ ] SEO-optimised articles (this is how Boris gets traffic)
- [ ] Author attribution

### 1.10 Contact Us
- [ ] Contact form (name, email, phone, message, property interest)
- [ ] Office address(es) with Google Maps embed
- [ ] Phone numbers, email, WhatsApp
- [ ] Social media links
- [ ] Working hours

---

## 2. KEY FEATURES

### 2.1 WhatsApp Integration
- [ ] Floating WhatsApp button on every page
- [ ] Per-listing WhatsApp button with pre-filled message: "Hi, I'm interested in [Property Name] - [URL]"
- [ ] Per-agent WhatsApp links
- [ ] WhatsApp for property submissions
- [ ] WhatsApp for viewing requests

### 2.2 Enquiry & Viewing System
- [ ] "Enquire" form on each listing → sends to agent email + stores in CMS/database
- [ ] "Schedule Viewing" form → preferred date/time, property, contact details
- [ ] "Call Back Request" form
- [ ] All enquiries visible in admin dashboard
- [ ] Email notifications to assigned agent

### 2.3 Property Submission (by owners/sellers)
- [ ] "List Your Property" form:
  - Property type, listing type (sale/rent)
  - Location (region → county → town)
  - Price (or "price on application")
  - Bedrooms, bathrooms, size
  - Description
  - Photos upload (up to 10–15)
  - Owner contact details
- [ ] Submissions go to admin for review before publishing
- [ ] Status tracking: submitted → under review → approved / rejected

### 2.4 Agent Management
- [ ] Agent profiles with: photo, bio, areas served, specialities, contact info
- [ ] Listings linked to agents
- [ ] Agent directory page
- [ ] "Contact this agent" on each agent profile
- [ ] Admin can add/edit/remove agents from dashboard

### 2.5 Admin Dashboard (CMS-based, not custom-built)
Using Supabase Studio or Sanity Studio (free):

- [ ] Add / edit / delete property listings
- [ ] Upload and manage property images
- [ ] Manage agents
- [ ] View and respond to enquiries
- [ ] Review property submissions from public
- [ ] Manage blog posts
- [ ] View basic analytics (page views from Vercel/Google Analytics)
- [ ] Manage featured/promoted listings

### 2.6 Search Engine Optimisation (SEO)
This is where you beat Boris — his content game is strong. Mahir needs:

- [ ] Clean URLs: `/properties/kilimani/3-bedroom-apartment-for-sale`
- [ ] Meta titles and descriptions per listing
- [ ] Location pages with unique content (not just filtered listings)
- [ ] Blog with area guides and buying tips
- [ ] Schema.org structured data for real estate
- [ ] Sitemap.xml and robots.txt
- [ ] Open Graph tags for social sharing (WhatsApp preview cards)
- [ ] Fast page load (Lighthouse 90+)
- [ ] Mobile-first responsive design

---

## 3. DESIGN REQUIREMENTS

### 3.1 Look & Feel (beat Boris)
Boris uses a dark luxury theme. Mahir should:

- [ ] Use a **clean, modern, light design** — white/light backgrounds with bold accent colours
- [ ] Professional but approachable (not intimidating like Boris's dark theme)
- [ ] Clear typography, generous spacing
- [ ] High-quality property photography as the star
- [ ] Consistent card design across all listing types
- [ ] Smooth transitions and micro-interactions
- [ ] Trust signals throughout (reviews, stats, certifications)

### 3.2 Responsive / Mobile-First
- [ ] Mobile-optimised (most Kenyan users browse on phone)
- [ ] Touch-friendly filters and search
- [ ] Sticky bottom bar on mobile: WhatsApp, Call, Share
- [ ] Fast loading on slow connections (lazy loading images, minimal JS)
- [ ] Progressive Web App (PWA) consideration for repeat visitors

### 3.3 Branding
- [ ] Mahir Realtors logo placement
- [ ] Consistent colour scheme (client to provide, or we propose)
- [ ] Favicon and social media preview images

---

## 4. WHAT BORIS DOES WRONG (AND MAHIR WILL DO BETTER)

| Boris's weakness | Mahir's fix |
|------------------|-------------|
| Listing data errors (wrong bedrooms, "1 SQM" sizes, mismatched locations) | Validation on data entry, required fields |
| Contact form labels broken | Properly tested forms |
| Only covers Nairobi (mostly 5 suburbs) | All 47 counties, 8 regions |
| No land, commercial, hotels, or agricultural listings | Full property type coverage |
| No cascading location filters (just a flat dropdown) | Region → County → Town → Neighbourhood |
| Dark theme feels heavy | Clean, modern, light design |
| No map view | Google Maps integration on listings + map search |
| Relies entirely on WhatsApp (forms are broken) | WhatsApp + working forms + email |
| No property submission by owners | Public property submission form |
| No clear agent directory | Dedicated agent pages with profiles |
| Limited mobile experience | Mobile-first design, sticky action bar |
| Airbnb is an afterthought | Dedicated short-stay category with availability |
| No price range filter (only max budget) | Min–max price slider |
| Blog exists but basic | Strong content strategy for SEO |

---

## 5. FUTURE PHASE (not in initial build, but architecture should allow it)

- [ ] **Online payments** — M-Pesa integration for deposits, rent, booking fees
- [ ] **Diaspora services portal** — virtual tours, international payment support
- [ ] **Developer partnerships** — dedicated developer/project pages with unit availability
- [ ] **Featured / promoted listings** — paid placement for sellers
- [ ] **User accounts** — saved properties, search alerts, viewing history
- [ ] **Mortgage calculator** — integration with Kenyan banks
- [ ] **Virtual tours / 360° photos**
- [ ] **SMS notifications** (Africa's Talking API)
- [ ] **Multi-language** (English, Swahili)
- [ ] **Property comparison tool** — side-by-side comparison of 2–3 listings
- [ ] **Neighbourhood data** — crime stats, school ratings, infrastructure (when data becomes available)

---

## 6. TECH STACK (C# Backend + Next.js Frontend)

```
Backend:        ASP.NET Core 8 Web API (C#)
ORM:            Entity Framework Core 8
Database:       SQL Server Express (free, 10GB) or PostgreSQL
Auth:           ASP.NET Identity + JWT Bearer tokens
Image handling: ImageSharp (resize/optimise) → Cloudinary or local storage
Background:     Hangfire (free) — email queues, image processing, listing expiry
Email:          SMTP or SendGrid (free: 100 emails/day)
Payments:       M-Pesa Daraja API via HttpClient (OAuth2 + STK Push)

Frontend:       Next.js 14+ (App Router) + Tailwind CSS
State:          React Query / TanStack Query (API caching)
Maps:           Leaflet + OpenStreetMap (free) or Google Maps
SEO:            Next.js built-in (SSR/SSG, metadata API, sitemaps)
WhatsApp:       wa.me deep links (free, no API needed)
Analytics:      Google Analytics 4

Hosting:
  Backend →     Azure App Service (free tier), Railway (free tier), or a cheap VPS (Hetzner ~$4/mo)
  Frontend →    Vercel (free tier)
  Database →    Same server as backend, or Azure SQL free tier
```

### M-Pesa Integration Detail (Daraja API)

```csharp
// How it works — straightforward REST with HttpClient:
// 1. Auth: POST to OAuth endpoint → get access token
// 2. STK Push: POST to /mpesa/stkpush/v1/processrequest → prompts buyer's phone
// 3. Callback: M-Pesa POSTs result to your callback URL → update payment status
// 4. Query: Check transaction status if callback missed

// Endpoints your API exposes:
POST /api/payments/initiate    — triggers STK Push to buyer's phone
POST /api/payments/callback    — M-Pesa sends payment result here
GET  /api/payments/status/{id} — frontend polls or checks payment status
GET  /api/payments/history     — admin views all transactions
```

**Monthly running cost: KSh 0–500** on free tiers. A cheap VPS (KSh 500–1,000/mo) if you outgrow them.

---

## 7. DELIVERY PHASES

### Phase 1 — MVP (what the 7K covers)

**Backend (C#):**
- ASP.NET Core Web API project setup with EF Core + SQL Server/PostgreSQL
- Database schema: Properties, Categories, Locations, Agents, Enquiries, Media
- Property CRUD API with search/filter/pagination
- Cascading location API (Region → County → Town → Neighbourhood)
- Enquiry and viewing request endpoints (store + email notification)
- Image upload and management
- Admin authentication (JWT + ASP.NET Identity)
- Seed data for Kenya's 47 counties and regions

**Frontend (Next.js):**
- Homepage with hero, search bar, featured listings, categories
- Property listings page with filters, sort, grid/list toggle
- Single property page with gallery, details, agent card, enquiry form
- Category pages (Sales, Rentals, Airbnb, Land, Commercial)
- About, Contact, Services pages
- WhatsApp integration (floating button + per-listing links)
- Mobile-responsive, Tailwind CSS
- SEO basics (meta tags, clean URLs, sitemap)

**Deploy:**
- Backend to Azure/Railway/VPS
- Frontend to Vercel
- Database on same host as backend

### Phase 2 — Growth (next budget cycle)

**Backend additions:**
- Blog API (articles, categories, tags)
- Agent management API (profiles, assigned listings)
- Property submission API (public form → admin approval queue)
- Background jobs with Hangfire (email queues, listing expiry)
- Full-text search optimisation

**Frontend additions:**
- Blog / insights section
- Location pages with SEO content (auto-generated from DB)
- Agent directory and profile pages
- Property submission form for owners
- Map view (Leaflet + OpenStreetMap)
- Testimonials / reviews section
- Enhanced admin dashboard (stats, charts, approval workflows)

### Phase 3 — Marketplace (future)

**Backend additions:**
- M-Pesa Daraja integration (STK Push, callbacks, transaction history)
- User registration and accounts (buyers/sellers)
- Saved properties and search alerts
- Featured/promoted listings (payment-gated)
- Developer partnership portal API
- SMS notifications (Africa's Talking API)

**Frontend additions:**
- User accounts (saved properties, viewing history, search alerts)
- Payment flow UI (M-Pesa checkout)
- Diaspora services portal
- Developer/project pages with unit availability
- Mortgage calculator
- Virtual tours / 360° photos
- Property comparison tool

---

## 8. OPEN QUESTIONS FOR CLIENT

1. **Branding:** Do you have a logo, colour scheme, and brand guidelines? If not, should we design them?
2. **Content:** Who will write property descriptions and blog posts? Do you have existing listings to migrate?
3. **Agents:** How many agents will be on the platform at launch?
4. **Photos:** Do you have professional property photos, or do we need placeholder/stock images?
5. **Regions:** Which counties/towns should we prioritise at launch?
6. **Domain:** Do you have a domain (mahirrealtors.com or similar)?
7. **Email:** Do you need business email setup (info@mahirrealtors.com)?
8. **Legal:** Any regulatory requirements for Kenyan real estate platforms?

---

*Document prepared for project planning. Requirements are prioritised by phase to match budget constraints.*

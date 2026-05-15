# JourneyPlay — Full Lovable Build Prompt
## "The Digital Entertainment & Commerce Layer for India's Travel Industry"

---

## 🧠 PROJECT OVERVIEW

Build a full-stack B2B travel-tech SaaS web platform called **JourneyPlay**. It is a multi-sided platform connecting three actor types: **Travel Operators** (bus companies, travel agencies, railways), **Travelers** (end users who scan QR codes to access entertainment), and **Local Businesses** (restaurants, hotels, shops who advertise to travelers). JourneyPlay also exposes an **Admin Super Panel** for platform-wide control.

The product is India-first, mobile-optimized, and built for low-bandwidth environments. Every design decision should reflect a **futuristic dark-theme startup aesthetic** — dark navy backgrounds, glassmorphism cards, cyan and purple accents, clean typography, and high information density without clutter.

---

## 🎨 DESIGN SYSTEM

### Color Palette (use as CSS variables)
```css
--bg-primary: #080C1F;        /* main background */
--bg-card: #0F1535;           /* card backgrounds */
--bg-card-hover: #161B40;     /* card hover */
--accent-cyan: #00D4FF;       /* primary accent */
--accent-purple: #7C3AED;     /* secondary accent */
--accent-purple-light: #A855F7;
--accent-green: #10B981;      /* success/active */
--accent-amber: #F59E0B;      /* warning/premium */
--accent-pink: #EC4899;       /* highlight */
--text-primary: #FFFFFF;
--text-muted: #94A3B8;
--text-faint: #475569;
--border-subtle: rgba(0, 212, 255, 0.15);
--glow-cyan: 0 0 20px rgba(0, 212, 255, 0.3);
--glow-purple: 0 0 20px rgba(124, 58, 237, 0.3);
```

### Typography
- **Display font**: `Sora` or `DM Sans` (Google Fonts) — headings, KPIs
- **Body font**: `Inter` — body text, descriptions
- **Mono font**: `JetBrains Mono` — codes, tokens, QR IDs

### Component Style Rules
- All cards: `border: 1px solid var(--border-subtle)`, `backdrop-filter: blur(12px)`, subtle box-shadow glow
- Buttons primary: `bg-cyan-400 text-bg-primary font-bold`, hover scale 1.02
- Buttons secondary: `border border-cyan-400 text-cyan-400`, glassmorphism bg
- Inputs: dark bg `#0F1535`, cyan focus ring, rounded-xl
- Badges/Pills: small rounded-full with color-coded backgrounds
- Sidebar: `width: 260px`, dark navy, cyan active indicator on left edge
- All modals: centered, dark glassmorphism overlay, spring-animated entrance
- Loading states: animated cyan skeleton loaders
- Empty states: illustrated with a relevant SVG icon + CTA button
- Toast notifications: top-right, glassmorphism, auto-dismiss 3s

### Animations
- Page transitions: fade + slide-up (150ms)
- Cards hover: `transform: translateY(-2px)`, glow intensifies
- Sidebar items: staggered slide-in on mount
- KPI counters: count-up animation on dashboard load
- Route map lines: SVG stroke-dashoffset animation (draw-in effect)
- QR display: pulsing border glow

---

## 🏗️ APPLICATION ARCHITECTURE

### Tech Stack
- **Framework**: React 18 + TypeScript + Vite
- **Styling**: Tailwind CSS with custom config matching design system
- **State Management**: Zustand (global) + TanStack Query (server state)
- **Routing**: React Router v6 with nested routes and role-based guards
- **Backend**: Supabase (PostgreSQL + Auth + Realtime + Storage)
- **Charts**: Recharts (customized with dark theme)
- **QR**: `qrcode.react` for generation, `html5-qrcode` for scanning
- **Icons**: Lucide React + React Icons (fa, md, si)
- **Animations**: Framer Motion
- **Forms**: React Hook Form + Zod validation
- **Tables**: TanStack Table
- **Maps**: React Simple Maps (India SVG map with D3)
- **Payments**: Razorpay (India-first payment gateway)
- **Notifications**: React Hot Toast

### User Roles & Auth
```
ROLES:
  super_admin    → Full platform access, all operators, analytics
  operator_admin → Their own operator dashboard + partner management
  operator_staff → Limited operator view (bookings, QR)
  business_owner → Local business dashboard (ads, analytics)
  traveler       → Consumer app view (entertainment, journey)
```

---

## 🗄️ DATABASE SCHEMA (Supabase / PostgreSQL)

```sql
-- USERS (extends Supabase auth.users)
profiles (
  id uuid PRIMARY KEY references auth.users,
  full_name text,
  phone text,
  role text CHECK (role IN ('super_admin','operator_admin','operator_staff','business_owner','traveler')),
  avatar_url text,
  operator_id uuid references operators(id),
  business_id uuid references businesses(id),
  created_at timestamptz DEFAULT now()
)

-- OPERATORS (travel companies)
operators (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  type text CHECK (type IN ('bus','train','airline','tourism','agency','hotel')),
  logo_url text,
  contact_email text,
  contact_phone text,
  address text,
  city text,
  state text,
  gstin text,
  plan text CHECK (plan IN ('starter','growth','enterprise')) DEFAULT 'starter',
  plan_expires_at timestamptz,
  is_active boolean DEFAULT true,
  total_routes int DEFAULT 0,
  total_journeys int DEFAULT 0,
  created_at timestamptz DEFAULT now()
)

-- ROUTES
routes (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  operator_id uuid references operators(id) ON DELETE CASCADE,
  name text NOT NULL,               -- e.g. "Bhopal → Mumbai Express"
  origin_city text NOT NULL,
  destination_city text NOT NULL,
  origin_lat float, origin_lng float,
  destination_lat float, destination_lng float,
  distance_km int,
  duration_minutes int,
  vehicle_type text,
  is_active boolean DEFAULT true,
  created_at timestamptz DEFAULT now()
)

-- JOURNEYS (individual trip instances)
journeys (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  route_id uuid references routes(id),
  operator_id uuid references operators(id),
  journey_date date NOT NULL,
  departure_time time NOT NULL,
  arrival_time time NOT NULL,
  vehicle_number text,
  seat_capacity int,
  booked_seats int DEFAULT 0,
  status text CHECK (status IN ('scheduled','active','completed','cancelled')) DEFAULT 'scheduled',
  created_at timestamptz DEFAULT now()
)

-- TICKETS (issued to travelers)
tickets (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  journey_id uuid references journeys(id),
  operator_id uuid references operators(id),
  traveler_id uuid references profiles(id),
  seat_number text,
  passenger_name text NOT NULL,
  passenger_phone text,
  boarding_point text,
  dropping_point text,
  fare decimal(10,2),
  qr_token text UNIQUE NOT NULL,      -- JWT-based journey token
  qr_expires_at timestamptz,          -- journey end time
  status text CHECK (status IN ('active','used','expired','cancelled')) DEFAULT 'active',
  journey_play_activated boolean DEFAULT false,
  activated_at timestamptz,
  created_at timestamptz DEFAULT now()
)

-- CONTENT PACKAGES (OTT + regional)
content_packages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,               -- e.g. "Hindi Movies Pack"
  description text,
  language text,
  category text CHECK (category IN ('movies','series','music','news','regional','kids')),
  thumbnail_url text,
  duration_minutes int,             -- how much content
  is_free boolean DEFAULT false,
  price_per_journey decimal(8,2) DEFAULT 0,
  ott_partner text,                 -- e.g. "ZEE5", "SonyLiv"
  is_active boolean DEFAULT true,
  created_at timestamptz DEFAULT now()
)

-- JOURNEY SESSIONS (traveler content consumption)
journey_sessions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  ticket_id uuid references tickets(id),
  traveler_id uuid references profiles(id),
  operator_id uuid references operators(id),
  journey_id uuid references journeys(id),
  free_minutes_used int DEFAULT 0,
  paid_minutes_purchased int DEFAULT 0,
  total_minutes_watched int DEFAULT 0,
  packages_accessed uuid[],         -- array of content_package ids
  device_type text,
  bandwidth_mode text CHECK (bandwidth_mode IN ('high','medium','low','offline')),
  started_at timestamptz DEFAULT now(),
  ended_at timestamptz,
  session_data jsonb                -- detailed view events
)

-- PAYMENTS
payments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  type text CHECK (type IN ('operator_subscription','traveler_topup','ad_booking','commission')),
  payer_id uuid references profiles(id),
  operator_id uuid references operators(id),
  amount decimal(10,2) NOT NULL,
  currency text DEFAULT 'INR',
  razorpay_order_id text,
  razorpay_payment_id text,
  status text CHECK (status IN ('pending','success','failed','refunded')) DEFAULT 'pending',
  metadata jsonb,
  created_at timestamptz DEFAULT now()
)

-- BUSINESSES (local advertisers)
businesses (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  owner_id uuid references profiles(id),
  name text NOT NULL,
  category text CHECK (category IN ('restaurant','hotel','shop','tourism','fuel','pharmacy','atm','other')),
  description text,
  logo_url text,
  phone text,
  website text,
  address text,
  city text,
  state text,
  lat float,
  lng float,
  is_verified boolean DEFAULT false,
  is_active boolean DEFAULT true,
  created_at timestamptz DEFAULT now()
)

-- ADS / PROMOTIONS
ads (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  business_id uuid references businesses(id),
  title text NOT NULL,
  body text,
  image_url text,
  cta_text text,
  cta_url text,
  ad_type text CHECK (ad_type IN ('banner','interstitial','sponsored_card','push_notification')),
  target_routes uuid[],             -- which routes to show on
  target_cities text[],
  radius_km int DEFAULT 50,         -- show when within radius of business
  budget decimal(10,2),
  spent decimal(10,2) DEFAULT 0,
  impressions int DEFAULT 0,
  clicks int DEFAULT 0,
  status text CHECK (status IN ('draft','pending','active','paused','completed')) DEFAULT 'draft',
  starts_at timestamptz,
  ends_at timestamptz,
  created_at timestamptz DEFAULT now()
)

-- RECOMMENDATIONS (AI output log)
recommendations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  session_id uuid references journey_sessions(id),
  traveler_id uuid references profiles(id),
  type text CHECK (type IN ('food','hotel','attraction','content','ad')),
  entity_id uuid,                   -- business_id or content_package_id
  entity_name text,
  score float,                      -- relevance score 0-1
  reason text,                      -- why recommended
  was_clicked boolean DEFAULT false,
  created_at timestamptz DEFAULT now()
)

-- ANALYTICS EVENTS
analytics_events (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  operator_id uuid references operators(id),
  journey_id uuid references journeys(id),
  session_id uuid references journey_sessions(id),
  event_type text,                  -- 'qr_scan','content_play','ad_click','recommendation_click', etc.
  event_data jsonb,
  created_at timestamptz DEFAULT now()
)

-- OPERATOR_PLANS (subscription tiers)
operator_plans (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text CHECK (name IN ('starter','growth','enterprise')),
  price_monthly decimal(10,2),
  max_routes int,
  max_journeys_per_month int,
  analytics_access boolean,
  custom_branding boolean,
  priority_support boolean,
  api_access boolean
)
```

---

## 📱 APPLICATION PORTALS & PAGES

Build **four separate portal experiences** within a single React app, each with its own layout, sidebar, and route namespace.

---

## PORTAL 1: OPERATOR DASHBOARD (`/operator/*`)

### Layout
- Left sidebar (260px, collapsible on mobile) with operator logo, nav items, plan badge
- Top header: search bar, notifications bell, profile avatar dropdown
- Main content area with breadcrumbs

### Pages

#### `/operator/dashboard` — Overview
**KPI Cards Row (4 cards):**
- Total Active Journeys (today) with sparkline chart
- Total Travelers (this month) with % growth badge
- Revenue Earned (₹) with bar mini-chart
- QR Scans Today with trend arrow

**Main Content (2-col layout):**

*Left (60%):*
- "Recent Journeys" table: route name, date, seats, status badge, QR count, action buttons
- Status badges: `scheduled`=blue, `active`=green pulsing, `completed`=gray, `cancelled`=red

*Right (40%):*
- Donut chart: Content Category Breakdown (Movies 40%, Music 25%, News 20%, Regional 15%)
- "Top Routes by Engagement" — ranked list with color bars

**Bottom Row:**
- Line chart: "Daily Traveler Sessions" (last 30 days, dual lines: sessions vs paid upgrades)
- "Recent Payments" feed (last 5 transactions)

---

#### `/operator/routes` — Route Management
- Page header with "Add New Route" button (opens slide-over panel)
- Filterable, sortable table: Route Name | Origin → Destination | Distance | Duration | Vehicle | Status | Actions
- Each row has: Edit, Toggle Active/Inactive, View Journeys, Delete
- **Add/Edit Route Slide-Over Panel:**
  - Fields: Route Name, Origin City (autocomplete India cities), Destination City, Distance (km), Duration (minutes), Vehicle Type (select: bus/train/airline/other), Description
  - India map preview showing route line between selected cities (React Simple Maps)
  - Save / Cancel buttons

---

#### `/operator/journeys` — Journey Management
- Filter bar: Date range, Route, Status
- Journey cards grid (not table): each card shows route, date, time, seats filled/total (progress bar), QR count, status
- "Create Journey" button → modal with: Route (select from operator's routes), Journey Date, Departure Time, Arrival Time, Vehicle Number, Seat Capacity
- Journey detail drawer: all tickets issued, session stats, revenue from that journey

---

#### `/operator/tickets` — Ticket & QR Management
- Header stats: Total Tickets | Active | Used | Expired
- Table: Ticket ID | Passenger Name | Phone | Route | Seat | QR Status | Journey Play Status | Actions
- "Issue Ticket" button → form: Passenger Name, Phone, Journey (select), Seat, Boarding/Dropping Point, Fare
- On creation, **QR code auto-generated** and shown in a modal with:
  - Large QR code (qrcode.react)
  - Token expiry countdown
  - Download QR PNG button
  - Share via WhatsApp button (deep link)
- Bulk ticket upload via CSV
- Search/filter tickets by name, phone, journey, status

---

#### `/operator/analytics` — Operator Analytics
Full-page analytics dashboard with tabbed sections:

**Tab 1: Engagement**
- Area chart: Daily active sessions (30 days)
- Bar chart: Sessions by route
- Pie chart: Device type breakdown (mobile/tablet/desktop)
- Heatmap-style table: hour-of-day vs day-of-week engagement

**Tab 2: Content**
- Bar chart: Most watched content categories
- Table: Top content packages with watch time and completion rate
- Language breakdown (pie chart)

**Tab 3: Revenue**
- Line chart: Monthly revenue trend (3 sources: subscriptions, traveler upgrades, ad commissions)
- Revenue breakdown cards
- Payout history table

**Tab 4: Traveler Insights**
- Average session duration
- Free vs Paid conversion funnel (visual funnel diagram)
- Repeat traveler rate
- Geographic distribution (India map with state-level dots)

---

#### `/operator/partners` — Partner & Ad Management
- List of local businesses advertising on this operator's routes
- Each partner card: logo, business name, category badge, active ads count, spent/budget progress bar, status
- "Invite Business" button (generates invite link)
- Click business → view their active ads on your routes

---

#### `/operator/settings` — Operator Settings
Tabbed settings:
- **Profile**: Company name, logo upload, contact info, GSTIN, address
- **Branding**: Custom primary color, logo, watermark for QR codes (Enterprise plan only — show lock icon for others)
- **Plan & Billing**: Current plan badge, usage meters (routes used / max, journeys this month / max), upgrade CTA, invoice history
- **Team**: Add/remove staff members, set roles (operator_admin / operator_staff)
- **Integrations**: API key management, webhook URLs, API docs link
- **Notifications**: Toggle email/SMS notifications for journey events

---

## PORTAL 2: TRAVELER EXPERIENCE (`/journey/*`)

This is the QR-activated consumer experience. Travelers land here by scanning a QR code from their ticket.

### Entry Flow
`/journey/activate?token=<qr_token>` → Token verification → Redirect to journey player

#### `/journey/activate` — QR Landing & Verification
- Full-screen dark page
- JourneyPlay logo with glow animation
- "Verifying your journey..." loading spinner
- On success: brief celebratory animation, then redirect to `/journey/home`
- On failure: error state with "Invalid or Expired QR" message + contact operator CTA
- Also shows a manual QR scanner (camera) for scanning physical QR codes

#### `/journey/home` — Journey Home Screen
Mobile-first layout (max-width 480px centered, full-width on desktop):
- Top: Journey context pill — `🚌 Bhopal → Mumbai · Seat 12A · Departs 21:30`
- Welcome card: Passenger name, free minutes remaining (progress bar), upgrade CTA
- **Content Carousel** (horizontal scroll): featured OTT content packages with thumbnail
- **Quick Access Grid** (2×2):
  - 🎬 Watch (goes to content browser)
  - 🗺️ Nearby (shows recommendations)
  - 🛒 Offers (local business deals)
  - ℹ️ Journey Info
- **"Trending on This Route"** section: content other travelers on this route are watching
- **Nearby Recommendations strip**: AI-generated cards for food/hotel/attractions near current route

#### `/journey/content` — Content Browser
- Filter tabs: All | Movies | Series | Music | News | Regional | Kids
- Language filter pills: Hindi | English | Marathi | Tamil | Telugu | Bengali
- Content grid: thumbnail cards with title, duration, language badge, FREE or ₹X badge
- Clicking a free item → plays immediately (embedded player UI)
- Clicking paid → "Unlock for ₹X" modal → Razorpay payment → unlock

#### `/journey/player` — Content Player
- Full-screen video player UI (simulated — shows content metadata since actual video streaming is backend-dependent)
- Controls: play/pause, seek bar, volume, fullscreen, bandwidth selector (Auto/HD/SD/Low)
- Bottom panel: "You might also like" content suggestions
- Session timer showing remaining free minutes

#### `/journey/nearby` — Nearby Places (AI Recommendations)
- Map view (React Simple Maps) showing route with pins for nearby businesses
- List toggle below map: cards for each recommendation
- Category filter: 🍽️ Food | 🏨 Hotels | 🏛️ Attractions | ⛽ Fuel | 💊 Medical
- Each card: business name, category, distance from route, rating stars, "Get Directions" button, any active offer
- Sponsored cards clearly labeled with `Sponsored` pill

#### `/journey/offers` — Local Deals
- Coupon-style cards for active business promotions
- Each: business logo, offer headline, terms, "Reveal Code" button (shows discount code)
- Categorized: Food | Stay | Shopping | Tourism

#### `/journey/upgrade` — Purchase Extra Time
- Shows current free minutes remaining
- 3 upgrade packages:
  - **30 min** — ₹19
  - **2 hours** — ₹49
  - **Full Journey** — ₹99
- Razorpay payment integration
- On success: animated celebration, minutes added to session

---

## PORTAL 3: BUSINESS DASHBOARD (`/business/*`)

For local businesses (restaurants, hotels, attractions) who advertise on JourneyPlay.

### Layout
Same sidebar pattern as Operator but with business-focused nav items.

#### `/business/dashboard`
- KPI row: Total Impressions | Total Clicks | CTR % | Budget Spent / Remaining
- Active Ads summary cards
- Performance chart: daily impressions + clicks (dual line, 30 days)
- "Best Performing Route" for their ads

#### `/business/ads` — Ad Manager
- Ad cards with status (Draft/Pending/Active/Paused) and performance metrics
- "Create New Ad" → Multi-step form:
  - **Step 1 – Creative**: Ad title, body text (max 100 chars), upload image, CTA text, CTA URL
  - **Step 2 – Targeting**: Select operator routes to target (multi-select with route names + cities), radius from business (km slider), city targets
  - **Step 3 – Budget**: Daily budget (₹), total budget, start date, end date
  - **Step 4 – Review**: Preview of ad as it will appear to traveler + submit for approval
- Ad detail modal: full metrics — impressions by day, clicks by hour, conversion estimate

#### `/business/profile` — Business Profile
- Business name, logo upload, category, description
- Location (address + lat/lng from map pin picker)
- Phone, website
- Verification status badge
- "Offers" section: create redeemable discount codes for travelers

#### `/business/analytics` — Business Analytics
- Funnel: Impressions → Clicks → Offer Reveals → Estimated Visits
- Heatmap: which routes/times perform best
- Audience insights: top origin cities of travelers who saw their ads

---

## PORTAL 4: SUPER ADMIN PANEL (`/admin/*`)

Full platform control for JourneyPlay team.

#### `/admin/dashboard`
**Platform KPIs (large number cards with sparklines):**
- Total Operators (active)
- Total Journeys (this month)
- Total Travelers (this month)
- Total QR Scans (today)
- Platform Revenue (₹, this month)
- Content Sessions (hours streamed)

**Global India Map:**
Full-width India map (React Simple Maps) with:
- State-level heatmap coloring by operator density
- Animated route lines between major cities with operators
- Legend: operators by type (bus=cyan, train=purple, airline=amber)
- Tooltip on hover: city name, operator count, traveler count

**Charts Row:**
- Operator growth (line chart, 12 months)
- Revenue by stream (stacked bar: subscriptions, traveler upgrades, ad commissions)
- Platform usage by state (horizontal bar chart, top 10 states)

#### `/admin/operators` — Operator Management
- Table: Operator name, type, plan, routes, journeys this month, status, actions
- Filter by type, plan, state
- Click operator → detail page with full stats, ability to edit plan, activate/deactivate, impersonate
- "Add Operator" → full onboarding form (same as operator's profile settings)
- Bulk export operators as CSV

#### `/admin/content` — Content Library Management
- Table: Package name, category, language, OTT partner, free/paid, duration, status
- Add/Edit content packages
- Toggle active/inactive
- View which journeys accessed each package

#### `/admin/businesses` — Business Registry
- Table: business name, category, city, verified status, active ads, total spend
- Verify/reject businesses
- View all ads by business

#### `/admin/analytics` — Platform Analytics
Complete platform-wide analytics:
- Realtime feed (Supabase Realtime): live QR scans, session starts, payments (auto-updating list)
- Revenue breakdown: monthly, by operator, by revenue type
- Content performance: top packages, hours consumed, language breakdown
- Geographic analytics: India map by activity intensity

#### `/admin/plans` — Subscription Plan Manager
- Table of current plan configurations
- Edit plan limits (max routes, max journeys, features)
- View all operators by plan + expiry calendar

#### `/admin/settings` — Global Settings
- Platform commission rates (% of traveler upgrade revenue)
- Ad approval queue
- Email template management
- Feature flags (enable/disable features per plan)
- System health indicators

---

## 🧩 SHARED COMPONENTS LIBRARY

Build these as reusable components used across portals:

```
components/
├── ui/
│   ├── GlassCard.tsx           # glassmorphism card wrapper
│   ├── StatCard.tsx            # KPI card with number, label, trend, sparkline
│   ├── StatusBadge.tsx         # colored pill badge for statuses
│   ├── GlowButton.tsx          # primary/secondary button variants
│   ├── DarkInput.tsx           # styled dark input with label + error
│   ├── DarkSelect.tsx          # dark styled select dropdown
│   ├── DataTable.tsx           # TanStack Table with dark styling + pagination
│   ├── LoadingSpinner.tsx      # centered cyan spinner
│   ├── SkeletonLoader.tsx      # animated skeleton placeholders
│   ├── EmptyState.tsx          # icon + message + optional CTA
│   ├── ConfirmModal.tsx        # delete/action confirmation dialog
│   ├── SlideOver.tsx           # right-side drawer panel
│   ├── StepProgress.tsx        # multi-step form progress bar
│   └── TooltipWrapper.tsx      # hover tooltip
├── charts/
│   ├── DarkLineChart.tsx       # Recharts line chart, dark themed
│   ├── DarkBarChart.tsx        # Recharts bar chart
│   ├── DarkPieChart.tsx        # Recharts donut/pie
│   ├── DarkAreaChart.tsx       # Recharts area chart
│   └── SparklineChart.tsx      # tiny inline sparkline
├── layout/
│   ├── OperatorSidebar.tsx
│   ├── AdminSidebar.tsx
│   ├── BusinessSidebar.tsx
│   ├── TopHeader.tsx
│   └── MobileNavBar.tsx        # bottom nav for traveler portal
├── maps/
│   ├── IndiaRoutemap.tsx       # India SVG map with route overlays
│   └── NearbyMap.tsx           # route path map with business pins
└── qr/
    ├── QRGenerator.tsx         # generates + displays QR with download button
    └── QRScanner.tsx           # camera-based QR scanner
```

---

## 🔐 AUTHENTICATION SYSTEM

### Login/Register Pages (`/auth/*`)

#### `/auth/login`
- Dark full-screen page with animated background (floating particles or subtle grid)
- JourneyPlay logo centered
- Email + Password fields
- "Remember me" checkbox
- "Forgot Password" link
- Login button
- Divider: "or"
- Google OAuth button (Supabase OAuth)
- "Don't have an account? Register"
- Role is determined from profile after login → redirect to correct portal

#### `/auth/register`
- 2-step form:
  - **Step 1**: Full name, email, phone, password, confirm password
  - **Step 2**: Account type selection (illustrated cards):
    - 🚌 Travel Operator (I run buses/tours/travel services)
    - 🏪 Local Business (I want to advertise to travelers)
    - 👤 Traveler (I'm a passenger — optional, most travelers use QR entry)
- On submit → Supabase auth.signUp → profile row created → redirect to onboarding

#### `/auth/onboarding`
- Post-register onboarding based on role:
  - **Operator**: company name, type, address, GSTIN, upload logo → plan selection
  - **Business**: business name, category, address, lat/lng on map → done
- Progress bar steps

#### `/auth/forgot-password` and `/auth/reset-password`
Standard Supabase password reset flow, styled consistently.

---

## 🌐 PUBLIC PAGES (`/`)

#### `/` — Landing Page
Full marketing landing page with:

**Hero Section:**
- Animated dark background with India map and glowing city routes
- Headline: "Turn Every Journey Into an Experience"
- Subheadline: "Pay-per-journey OTT access, AI travel recommendations, and local discovery — activated by a single QR scan."
- Two CTA buttons: "For Operators →" and "For Businesses →"

**Problem → Solution Section:**
- 3-panel animated reveal: Problem (boring journeys) → Solution (QR scan) → Result (engaged travelers)

**How It Works Section:**
- 5-step illustrated flow with icons and connecting arrows

**Features Grid:**
- 6-card grid of key features with icons

**Stats Section:**
- Large animated numbers: 50Cr+ rail passengers, ₹1.5T travel market, etc.

**Pricing Section (`/pricing`):**
- 3-column plan cards: Starter (₹4,999/mo), Growth (₹12,999/mo), Enterprise (Custom)
- Feature comparison table below

**Footer:**
- Logo, tagline, nav links, social icons, copyright

#### `/demo` — Live Demo Page
- Interactive mockup of the traveler experience
- "Scan a Demo QR" button (generates a demo session)
- Embedded traveler portal in an iPhone frame mockup

---

## ⚙️ CORE LOGIC & BUSINESS RULES

### QR Token System
```typescript
// QR token = JWT containing:
interface QRTokenPayload {
  ticket_id: string;
  journey_id: string;
  operator_id: string;
  passenger_name: string;
  seat: string;
  route: string;
  valid_from: string;   // ISO datetime
  valid_until: string;  // journey end datetime
  free_minutes: number; // default 30
}
// Token signed with operator's secret, verified server-side via Supabase Edge Function
```

### Session Management
- When QR is scanned: check token validity → create journey_session row → start free timer
- Free tier: 30 minutes of content access
- Timer stored in session, synced to Supabase every 60 seconds
- When free minutes exhausted: blur overlay on content + upgrade prompt
- Paid minutes added immediately after successful Razorpay payment

### AI Recommendations Engine (Simulated)
Since full ML infrastructure is beyond scope, implement a **rule-based recommendation engine**:
```typescript
function getRecommendations(session: JourneySession): Recommendation[] {
  // 1. Get businesses within 50km of route waypoints
  // 2. Score by: category match (traveler history) + proximity + ad budget
  // 3. Filter by category preferences (derived from content watched)
  // 4. Return top 6 recommendations
}
```

### Operator Plan Enforcement
```typescript
// On each operator action, check plan limits:
const PLAN_LIMITS = {
  starter:    { max_routes: 5,   max_journeys: 100,  analytics: false, branding: false },
  growth:     { max_routes: 25,  max_journeys: 1000, analytics: true,  branding: false },
  enterprise: { max_routes: -1,  max_journeys: -1,   analytics: true,  branding: true  }
}
```

---

## 📡 SUPABASE EDGE FUNCTIONS

Create these serverless functions:

1. **`verify-qr-token`** — Validates JWT QR token, creates/returns journey session
2. **`generate-ticket-qr`** — Creates ticket + generates signed QR JWT
3. **`process-payment`** — Handles Razorpay webhook, updates payments table
4. **`get-recommendations`** — Rule-based recommendation engine
5. **`analytics-aggregate`** — Aggregates analytics_events for dashboard charts
6. **`send-notification`** — Email/SMS via Resend/Twilio

---

## 📊 REALTIME FEATURES (Supabase Realtime)

Enable realtime subscriptions on:
- `analytics_events` → Admin live feed updates
- `journey_sessions` → Operator dashboard "Active Now" count
- `tickets` → Ticket status updates in operator view
- `payments` → Payment confirmation in traveler upgrade flow

---

## 🚦 ROUTING STRUCTURE

```
/                           → Landing page
/pricing                    → Pricing page
/demo                       → Demo page
/auth/login                 → Login
/auth/register              → Register
/auth/onboarding            → Post-register setup
/auth/forgot-password
/auth/reset-password

/operator/                  → Redirect to /operator/dashboard
/operator/dashboard
/operator/routes
/operator/journeys
/operator/tickets
/operator/analytics
/operator/partners
/operator/settings

/business/                  → Redirect to /business/dashboard
/business/dashboard
/business/ads
/business/ads/create
/business/profile
/business/analytics

/admin/                     → Redirect to /admin/dashboard
/admin/dashboard
/admin/operators
/admin/operators/:id
/admin/content
/admin/businesses
/admin/analytics
/admin/plans
/admin/settings

/journey/activate           → QR entry point (?token=xxx)
/journey/home               → Traveler home
/journey/content            → Content browser
/journey/player             → Content player
/journey/nearby             → AI recommendations map
/journey/offers             → Local deals
/journey/upgrade            → Purchase extra time
```

---

## 🔒 ROUTE PROTECTION

```typescript
// Role-based route guards
<ProtectedRoute allowedRoles={['operator_admin', 'operator_staff']}>
  <OperatorLayout />
</ProtectedRoute>

<ProtectedRoute allowedRoles={['super_admin']}>
  <AdminLayout />
</ProtectedRoute>

<ProtectedRoute allowedRoles={['business_owner']}>
  <BusinessLayout />
</ProtectedRoute>

// Journey routes: token-based (no Supabase auth required)
<TokenProtectedRoute>
  <TravelerLayout />
</TokenProtectedRoute>
```

---

## 📦 INITIAL SEED DATA

Pre-populate the app with realistic Indian travel data:

**Operators (5):**
- Bharat Bus Lines (bus, Bhopal)
- MP Tourism Board (tourism, Bhopal)
- IndiGo Express (airline, Delhi)
- Central Railway Operator (train, Mumbai)
- RajTrips Agency (agency, Jaipur)

**Routes (8):**
- Bhopal → Mumbai (bus, 750km, 14hrs)
- Delhi → Jaipur (bus, 280km, 5hrs)
- Mumbai → Pune (bus, 150km, 3hrs)
- Bhopal → Delhi (train, 700km, 10hrs)
- Jaipur → Agra (bus, 240km, 4hrs)
- Mumbai → Goa (bus, 600km, 11hrs)
- Delhi → Shimla (bus, 350km, 7hrs)
- Chennai → Bangalore (train, 360km, 5hrs)

**Content Packages (10):**
- Bollywood Hits Pack (Hindi, Movies, Free)
- Netflix Originals Mini (English, Series, ₹29)
- Marathi Cinema (Marathi, Movies, ₹19)
- South Beats Music (Tamil/Telugu, Music, Free)
- ZEE5 Regional Pack (Multi, Regional, ₹39)
- Kids Cartoon Pack (Hindi/English, Kids, ₹15)
- Cricket Highlights (Hindi, News/Sports, Free)
- Tamil Movies (Tamil, Movies, ₹29)
- Travel Documentaries (English, Regional, ₹19)
- Bengali Classics (Bengali, Movies, ₹19)

**Businesses (6):**
- Sharma Dhaba, Restaurant, Bhopal
- Hotel Sunrise, Hotel, Mumbai
- Taj Mahal Tourism, Tourism, Agra
- Gupta Medical Store, Pharmacy, Jaipur
- Punjab da Swad, Restaurant, Delhi
- Rajwada Hotel, Hotel, Indore

---

## 🎯 SPECIAL UX REQUIREMENTS

1. **India-first language**: Use INR (₹) for all currency, Indian city names in dropdowns, Indian phone number format (+91)

2. **Mobile-first traveler portal**: Max-width 480px, touch-friendly, large tap targets, no hover-dependent interactions

3. **Low-bandwidth awareness**: Show bandwidth indicator in traveler portal, offer `Low/Medium/High/Offline` mode selector

4. **Onboarding tooltips**: First-time operator login → show guided tooltip tour using a simple sequential highlight system

5. **Offline graceful degradation**: If network detected as slow, show cached content list and disable live features gracefully

6. **WhatsApp integration**: "Share QR via WhatsApp" button uses `https://wa.me/?text=` deep link with QR image and journey details

7. **Dark mode only**: This app is dark-mode-only by design. Do not implement light mode toggle.

8. **Responsive sidebar**: On mobile, sidebar collapses to icon-only strip (48px). On desktop it's full 260px. Toggle button in header.

9. **Print QR**: QR ticket page should have a "Print Ticket" function that opens a clean print layout (white bg, QR prominent)

10. **Plan upgrade CTA**: When an operator hits a plan limit (e.g., tries to add a 6th route on Starter plan), show an elegant upgrade modal — don't just show an error.

---

## 🚀 BUILD ORDER PRIORITY

Build in this order for best results:

1. Design system setup (Tailwind config, CSS variables, base components)
2. Authentication flow (login, register, role routing)
3. Operator Dashboard (most complex, most important)
4. Operator Routes + Journeys + Tickets + QR generation
5. Traveler Portal (QR activation → home → content → nearby)
6. Admin Dashboard + India map
7. Business Dashboard
8. Landing page + pricing
9. Analytics pages
10. Seed data + demo mode

---

*Built for Hacknova 1.0 · Team: The Sapiens · JourneyPlay © 2025*

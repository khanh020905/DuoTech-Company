# EzGroup Platform — Product Requirements Document

**Company:** DuoTech / EzGroup  
**Version:** 1.0  
**Date:** 2026-05-15  
**Stack (current):** Next.js 16, React 19, TypeScript, Tailwind CSS 4, MongoDB Atlas, Framer Motion

---

## 1. Overview

Transform the current DuoTech landing page into a multi-module SaaS platform serving three audiences:

| Audience | Module |
|---|---|
| Potential customers | Public landing page + landing page marketplace |
| Existing clients | Warranty portal (after-sales support) |
| Internal team | Project management dashboard |

---

## 2. Module 1 — Public Landing Page (existing, extend)

### 2.1 Current State
- Hero, services, 3D project carousel, pricing, testimonials, AI chatbot, lead capture

### 2.2 New Requirements
- Add a **"Sản phẩm / Marketplace"** navigation item linking to Module 4
- Add a **"Khách hàng / Client Portal"** navigation item linking to Module 3 (warranty login)
- Maintain existing chatbot and lead capture flows unchanged
- SEO: Open Graph tags, sitemap.xml, robots.txt, structured data (Organization schema)

---

## 3. Module 2 — Authentication System

### 3.1 Overview
Shared auth layer used by both the Warranty Portal (Module 3) and the Admin / Project Management dashboard (Module 4). **No third-party OAuth required** — credential-based only.

### 3.2 User Roles

| Role | Description |
|---|---|
| `super_admin` | Full access to all modules (internal team owners) |
| `admin` | Internal team member — full project management access, read-only warranty logs |
| `client` | Warranty portal access only, scoped to their own domain |

### 3.3 Client Account Model

```
ClientAccount {
  id
  domain          // e.g. "myshop.vn"  — used as username
  passwordHash    // bcrypt
  companyName
  email
  phone
  plan            // "basic" | "standard" | "premium"
  warrantyExpiry  // ISO date
  projectRef      // FK → Project (Module 4)
  createdAt
  updatedAt
}
```

### 3.4 Flows

**Client login (warranty portal)**
1. Client navigates to `/client/login`
2. Enters domain (e.g. `myshop.vn`) + password issued by DuoTech
3. JWT issued, scoped to that client's data only
4. Redirect → `/client/dashboard`

**Admin login**
1. Navigate to `/admin/login`
2. Email + password
3. JWT with role `admin` or `super_admin`
4. Redirect → `/admin/dashboard`

### 3.5 Security Requirements
- Passwords hashed with bcrypt (min 10 rounds)
- JWT with 24-hour expiry (access token) + 7-day refresh token stored in HttpOnly cookie
- Rate-limiting on login endpoints (max 5 attempts / 15 min per IP)
- All client routes protected by middleware; 401 → redirect to login

---

## 4. Module 3 — Tem Bảo Hành / Warranty Portal

### 4.1 Concept
Every website DuoTech delivers includes a warranty badge (tem bảo hành) embedded in the client's footer. Clicking the badge redirects to this portal where the client authenticates and views their warranty status and support options.

### 4.2 Warranty Badge (Embeddable Widget)

- A small, self-contained `<script>` snippet (hosted on EzGroup CDN / Next.js static route)
- Renders a branded badge: "Bảo hành bởi DuoTech ✓"
- On click → opens `https://ezgroup.vn/client/login?domain=<client-domain>` in new tab
- Badge is non-removable tracking: each badge includes the client's domain as a query param so DuoTech can verify which client is accessing
- Configurable badge style: light / dark / minimal (passed as `data-theme` attribute)

**Embed snippet example:**
```html
<script
  src="https://ezgroup.vn/warranty-badge.js"
  data-domain="myshop.vn"
  data-theme="dark"
  async
></script>
```

### 4.3 Client Dashboard (post-login)

Page: `/client/dashboard`

Sections:

#### 4.3.1 Warranty Card
- Website name & domain
- Plan tier (Basic / Standard / Premium)
- Warranty start date & expiry date
- Days remaining (progress bar)
- Status badge: Active / Expiring Soon / Expired

#### 4.3.2 Support Ticket System
- Client can submit a support request with:
  - Title
  - Description (rich text)
  - Severity: Low / Medium / High / Critical
  - Attachments (images, up to 5 files, max 10MB each)
- View ticket history with status: Open / In Progress / Resolved / Closed
- Internal notes visible to admin only (hidden from client)

**Ticket Model:**
```
Ticket {
  id
  clientId        // FK → ClientAccount
  title
  description
  severity        // "low" | "medium" | "high" | "critical"
  status          // "open" | "in_progress" | "resolved" | "closed"
  attachments[]   // URLs
  adminNotes      // admin-only
  createdAt
  updatedAt
  resolvedAt
}
```

#### 4.3.3 Project Deliverables
- Read-only list of delivered files/links (source code repo link, design files, handover docs)
- These are populated by the admin from the Project Management module

#### 4.3.4 Renewal CTA
- If warranty expiry < 30 days: show a prominent renewal banner
- "Gia hạn bảo hành" button → pre-fills a lead form sent to DuoTech

### 4.4 Admin Side (Warranty Management)
Located inside the Admin Dashboard at `/admin/warranty`

- List all client accounts with warranty status
- Create / edit / delete client accounts
- Generate & copy the embed snippet for each client
- View and respond to support tickets
- Add internal notes to tickets
- Change ticket status
- Upload/add deliverables to a client account

---

## 5. Module 4 — Internal Project Management

### 5.1 Overview
Internal tool for the DuoTech team to track website development projects from sale to delivery.

### 5.2 Project Model

```
Project {
  id
  name
  clientName
  clientContact { email, phone }
  domain              // target domain
  status              // "proposal" | "in_progress" | "review" | "delivered" | "on_hold" | "cancelled"
  type                // "landing_page" | "ecommerce" | "web_app" | "custom"
  assignedTo[]        // array of admin user IDs
  deadline            // ISO date
  agreedPrice         // number (VND)
  depositPaid         // boolean
  finalPaymentPaid    // boolean
  techStack[]         // ["Next.js", "MongoDB", ...]
  repoUrl
  stagingUrl
  productionUrl
  notes               // rich text
  deliverables[]      // file URLs / links
  milestones[]        // see below
  warrantyLinked      // FK → ClientAccount (created on delivery)
  createdAt
  updatedAt
}

Milestone {
  id
  projectId
  title
  dueDate
  completedAt
  status   // "pending" | "done"
}
```

### 5.3 Views

#### 5.3.1 Kanban Board (`/admin/projects`)
- Columns: Proposal → In Progress → Review → Delivered → On Hold
- Drag-and-drop cards between columns (updates `status`)
- Card shows: project name, client, deadline countdown, assigned member avatars, payment status badges

#### 5.3.2 Project Detail Page (`/admin/projects/[id]`)
- All project fields editable inline
- Milestone checklist with due dates
- Activity log (who changed what, when)
- "Tạo tài khoản bảo hành" button → auto-creates a ClientAccount and generates the embed snippet (links this project to warranty module)

#### 5.3.3 Finance Summary (`/admin/projects?view=finance`)
- Table: project, agreed price, deposit status, final payment status, outstanding amount
- Total revenue summary card

### 5.4 Team Members
- Super admin can invite team members via email
- Assign projects to team members
- Each member sees only projects assigned to them (admin sees all)

---

## 6. Module 5 — Landing Page Marketplace

### 6.1 Overview
A public-facing store where DuoTech showcases and sells pre-built landing page templates. DuoTech admin uploads designs; customers browse, preview, and purchase.

### 6.2 Product Model

```
LandingPageProduct {
  id
  title
  slug              // URL-friendly
  description       // rich text
  category          // "restaurant" | "spa" | "real_estate" | "portfolio" | "saas" | "event" | "other"
  previewUrl        // live demo URL
  thumbnailUrl      // main cover image
  screenshots[]     // additional images
  tags[]
  techStack[]       // ["Next.js", "Tailwind", ...]
  price             // number (VND), 0 = free / on_request
  priceType         // "fixed" | "on_request" | "free"
  isPublished       // boolean
  isFeatured        // boolean
  purchaseCount     // analytics
  createdAt
  updatedAt
}
```

### 6.3 Public Store (`/store`)

#### 6.3.1 Listing Page
- Grid of product cards (thumbnail, title, category, price)
- Filter by: category, price range, tags
- Sort by: newest, price low-high, most purchased
- Search by title / tag
- "Featured" section at top for pinned products

#### 6.3.2 Product Detail Page (`/store/[slug]`)
- Full description
- Screenshot gallery / image carousel
- "Xem Demo" button → opens `previewUrl` in new tab
- Price display
- "Mua ngay" / "Liên hệ tư vấn" CTA
  - Fixed price → opens a purchase form (name, email, phone, payment method)
  - On request → opens contact form pre-filled with product name → creates a Lead in the existing lead system

#### 6.3.3 Purchase Flow (Fixed Price)
1. Customer fills purchase form
2. Order record created in DB
3. Admin receives notification (email or in-app)
4. Admin manually fulfills (sends files/access) and marks order "Delivered"
5. Customer receives email confirmation (via Resend or Nodemailer)

**Order Model:**
```
Order {
  id
  productId     // FK → LandingPageProduct
  customerName
  customerEmail
  customerPhone
  paymentMethod // "bank_transfer" | "momo" | "zalo_pay"
  status        // "pending" | "paid" | "delivered" | "refunded"
  totalAmount
  notes
  createdAt
}
```

### 6.4 Admin Side (`/admin/store`)
- Create / edit / delete products
- Upload thumbnails and screenshots (drag-and-drop)
- Set preview URL, price, category
- Toggle published / featured
- View and manage orders

---

## 7. Navigation & URL Structure

```
/                          Public landing page
/store                     Marketplace listing
/store/[slug]              Product detail
/client/login              Client login (warranty portal)
/client/dashboard          Client dashboard (protected)
/client/tickets            Support tickets (protected)
/admin/login               Admin login
/admin/dashboard           Admin overview
/admin/leads               Existing lead management
/admin/warranty            Warranty accounts & tickets
/admin/projects            Project Kanban board
/admin/projects/[id]       Project detail
/admin/store               Marketplace management
/admin/orders              Order management
/api/...                   All API routes
```

---

## 8. Non-Functional Requirements

### 8.1 Performance
- Lighthouse score ≥ 85 on all public pages
- Image optimization via `next/image` throughout
- MongoDB indexes on: `domain`, `status`, `createdAt` for all collections

### 8.2 Security
- All admin and client routes behind auth middleware
- File uploads validated for type and size
- No sensitive keys exposed to client bundle
- CORS restricted to own domain

### 8.3 Responsive Design
- All public pages: mobile-first, breakpoints sm/md/lg/xl
- Admin panels: tablet (768px) minimum, desktop-optimized
- Client portal: fully mobile-friendly

### 8.4 Internationalisation
- Vietnamese as primary language
- English toggle for public landing page (existing i18n system)
- Client portal and admin: Vietnamese only

---

## 9. Phased Delivery Plan

| Phase | Modules | Priority |
|---|---|---|
| **Phase 1** | Auth system (Module 2) + Warranty Portal (Module 3) | High — revenue protection |
| **Phase 2** | Internal Project Management (Module 4) | High — operational efficiency |
| **Phase 3** | Landing Page Marketplace (Module 5) | Medium — new revenue stream |
| **Phase 4** | Landing Page enhancements + SEO (Module 1 extensions) | Low — polish |

---

## 10. Open Questions

1. **Payment gateway**: Integrate MoMo / ZaloPay / VNPay directly, or manual bank transfer only for now?
2. **Email provider**: Resend (recommended for Next.js) or existing SMTP?
3. **File storage**: Cloudinary, Vercel Blob, or S3-compatible (Backblaze) for uploads?
4. **Warranty badge hosting**: Serve `warranty-badge.js` from the same Next.js app or a separate CDN?
5. **Team size**: How many admin/team accounts need to exist at launch?
6. **Pricing display**: Show VND prices publicly or hide and show "Liên hệ" by default?

# Spec: EzGroup Phase 1 - Authentication & Warranty Portal

## 1. Overview
This specification covers the implementation of the core authentication system and the Warranty Portal (Module 3) for the EzGroup platform. This phase is critical for revenue protection and client management.

## 2. Technical Stack
- **Framework**: Next.js 15+ (App Router)
- **Database**: MongoDB Atlas (via Mongoose)
- **Authentication**: JWT stored in HttpOnly cookies, Password hashing with bcryptjs
- **Storage**: Vercel Blob (for ticket attachments and deliverables)
- **Email**: Resend (optional, pending confirmation)
- **Styling**: Tailwind CSS 4, Framer Motion

## 3. Data Models

### 3.1 User (Admin)
```typescript
{
  email: string;
  passwordHash: string;
  role: 'admin' | 'super_admin';
  name: string;
  createdAt: Date;
}
```

### 3.2 ClientAccount
```typescript
{
  domain: string; // Used as username (unique, e.g., "myshop.vn")
  passwordHash: string;
  companyName: string;
  email: string;
  phone: string;
  plan: 'basic' | 'standard' | 'premium';
  warrantyExpiry: Date;
  projectRef: ObjectId; // Link to Project in Module 4
  status: 'active' | 'expired' | 'suspended';
  createdAt: Date;
}
```

### 3.3 Ticket
```typescript
{
  clientId: ObjectId;
  title: string;
  description: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
  status: 'open' | 'in_progress' | 'resolved' | 'closed';
  attachments: string[]; // Vercel Blob URLs
  adminNotes: string;
  createdAt: Date;
  updatedAt: Date;
  resolvedAt?: Date;
}
```

## 4. Authentication Flow

### 4.1 Client Login
- Route: `/client/login`
- Input: `domain` + `password`
- Logic: Verify domain and bcrypt hash. Issue JWT with `role: 'client'`.
- Storage: HttpOnly cookie `ez_auth_token`.

### 4.2 Admin Login
- Route: `/admin/login`
- Input: `email` + `password`
- Logic: Verify email and bcrypt hash. Issue JWT with `role: 'admin'` or `'super_admin'`.
- Storage: HttpOnly cookie `ez_auth_token`.

### 4.3 Route Protection
- **Middleware**: Intercepts requests to `/admin/*` and `/client/*`.
- Validates JWT and checks if the role matches the path.
- Redirects unauthorized users to their respective login pages.

## 5. Warranty Portal Features

### 5.1 Warranty Badge (`/public/warranty-badge.js`)
- A self-contained script that:
  - Detects `data-domain` and `data-theme` from its own script tag.
  - Injects a floating or inline "Bảo hành bởi DuoTech" badge.
  - Links to `ezgroup.vn/client/login?domain=...`.

### 5.2 Client Dashboard (`/client/dashboard`)
- **Warranty Status**: Progress bar showing remaining days.
- **Support Tickets**: List of active/past tickets. Form to create new tickets with file uploads (Vercel Blob).
- **Deliverables**: Links to repository, design files, etc.

## 6. Admin Management (`/admin/warranty`)
- CRUD for `ClientAccount`.
- Ticket queue: View, respond, change status, add internal notes.
- Snippet Generator: Copy-paste tool for the warranty badge script.

## 7. Success Criteria
- [ ] Admins can log in and see the warranty management panel.
- [ ] Clients can log in using their domain and see their warranty status.
- [ ] Support tickets can be submitted with attachments.
- [ ] Unauthorized access to dashboards is blocked by middleware.

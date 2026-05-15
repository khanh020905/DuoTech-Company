# Phase 1: Authentication & Warranty Portal Implementation Plan

> **For agentic workers:** REQUIRED: Use superpowers:subagent-driven-development (if subagents available) or superpowers:executing-plans to implement this plan. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Implement a secure, role-based authentication system and the first version of the Warranty Portal for EzGroup.

**Architecture:** 
- MongoDB Models (User, ClientAccount, Ticket)
- JWT-based auth with HttpOnly cookies
- Role-based middleware protection
- Admin & Client Dashboards

**Tech Stack:** Next.js 16 (App Router), Mongoose, JWT, bcryptjs, Framer Motion, Tailwind CSS 4.

---

## Chunk 1: Infrastructure & Database Models

### Task 1: Install Dependencies
**Files:**
- Modify: `package.json`

- [ ] **Step 1: Install auth-related packages**
Run: `npm install jsonwebtoken bcryptjs`
Run: `npm install -D @types/jsonwebtoken @types/bcryptjs`

### Task 2: Define MongoDB Models
**Files:**
- Create: `src/models/User.ts`
- Create: `src/models/ClientAccount.ts`
- Create: `src/models/Ticket.ts`

- [ ] **Step 1: Create User model (Admin)**
```typescript
import mongoose, { Schema, Document } from 'mongoose';

export interface IUser extends Document {
  email: string;
  passwordHash: string;
  role: 'admin' | 'super_admin';
  name: string;
  createdAt: Date;
}

const UserSchema = new Schema<IUser>({
  email: { type: String, required: true, unique: true },
  passwordHash: { type: String, required: true },
  role: { type: String, enum: ['admin', 'super_admin'], default: 'admin' },
  name: { type: String, required: true },
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.models.User || mongoose.model<IUser>('User', UserSchema);
```

- [ ] **Step 2: Create ClientAccount model**
```typescript
import mongoose, { Schema, Document } from 'mongoose';

export interface IClientAccount extends Document {
  domain: string;
  passwordHash: string;
  companyName: string;
  email: string;
  phone: string;
  plan: 'basic' | 'standard' | 'premium';
  warrantyExpiry: Date;
  status: 'active' | 'expired' | 'suspended';
  createdAt: Date;
}

const ClientAccountSchema = new Schema<IClientAccount>({
  domain: { type: String, required: true, unique: true },
  passwordHash: { type: String, required: true },
  companyName: { type: String, required: true },
  email: { type: String, required: true },
  phone: { type: String },
  plan: { type: String, enum: ['basic', 'standard', 'premium'], default: 'basic' },
  warrantyExpiry: { type: Date, required: true },
  status: { type: String, enum: ['active', 'expired', 'suspended'], default: 'active' },
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.models.ClientAccount || mongoose.model<IClientAccount>('ClientAccount', ClientAccountSchema);
```

- [ ] **Step 3: Create Ticket model**
```typescript
import mongoose, { Schema, Document } from 'mongoose';

export interface ITicket extends Document {
  clientId: mongoose.Types.ObjectId;
  title: string;
  description: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
  status: 'open' | 'in_progress' | 'resolved' | 'closed';
  attachments: string[];
  adminNotes: string;
  createdAt: Date;
  updatedAt: Date;
}

const TicketSchema = new Schema<ITicket>({
  clientId: { type: Schema.Types.ObjectId, ref: 'ClientAccount', required: true },
  title: { type: String, required: true },
  description: { type: String, required: true },
  severity: { type: String, enum: ['low', 'medium', 'high', 'critical'], default: 'medium' },
  status: { type: String, enum: ['open', 'in_progress', 'resolved', 'closed'], default: 'open' },
  attachments: [{ type: String }],
  adminNotes: { type: String },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now },
});

export default mongoose.models.Ticket || mongoose.model<ITicket>('Ticket', TicketSchema);
```

- [ ] **Step 4: Commit Infrastructure**
```bash
git add src/models package.json package-lock.json
git commit -m "feat: add database models and install auth dependencies"
```

---

## Chunk 2: Authentication Core

### Task 3: Auth Utilities
**Files:**
- Create: `src/lib/auth.ts`

- [ ] **Step 1: Implement JWT and Password helpers**
```typescript
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';

const JWT_SECRET = process.env.JWT_SECRET || 'fallback_secret_change_me';

export async function hashPassword(password: string) {
  return await bcrypt.hash(password, 10);
}

export async function comparePassword(password: string, hash: string) {
  return await bcrypt.compare(password, hash);
}

export function signToken(payload: any) {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: '24h' });
}

export function verifyToken(token: string) {
  try {
    return jwt.verify(token, JWT_SECRET);
  } catch (err) {
    return null;
  }
}
```

### Task 4: API Routes for Login/Logout
**Files:**
- Create: `src/app/api/auth/login/route.ts`
- Create: `src/app/api/auth/client-login/route.ts`
- Create: `src/app/api/auth/logout/route.ts`

- [ ] **Step 1: Implement Admin Login Route**
- [ ] **Step 2: Implement Client Login Route (domain based)**
- [ ] **Step 3: Implement Logout Route (clear cookie)**

### Task 5: Middleware Route Protection
**Files:**
- Create: `src/middleware.ts`

- [ ] **Step 1: Implement role-based redirection**

---

## Chunk 3: Frontend - Authentication Pages

### Task 6: Admin & Client Login UI
**Files:**
- Create: `src/app/admin/login/page.tsx`
- Create: `src/app/client/login/page.tsx`

- [ ] **Step 1: Build Admin Login Page with premium dark UI**
- [ ] **Step 2: Build Client Login Page (auto-fill domain from query param)**

---

## Chunk 4: Warranty Portal (Client Side)

### Task 7: Client Dashboard
**Files:**
- Create: `src/app/client/dashboard/page.tsx`
- Create: `src/components/warranty/WarrantyCard.tsx`
- Create: `src/components/warranty/TicketForm.tsx`

- [ ] **Step 1: Build Warranty Status Card with progress bar**
- [ ] **Step 2: Build Ticket Submission Form**

---

## Chunk 5: Admin Warranty Management

### Task 8: Admin Warranty Panel
**Files:**
- Create: `src/app/admin/warranty/page.tsx`
- Create: `src/components/admin/ClientAccountManager.tsx`
- Create: `src/components/admin/TicketQueue.tsx`

- [ ] **Step 1: List and manage client accounts**
- [ ] **Step 2: View and respond to support tickets**

---

## Chunk 6: Warranty Badge & File Storage

### Task 9: Vercel Blob Setup
**Files:**
- Create: `src/lib/blob.ts`
- Modify: `.env`

- [ ] **Step 1: Create Blob upload helper**
- [ ] **Step 2: Run verification**

### Task 10: Warranty Badge Script
**Files:**
- Create: `src/app/api/warranty-badge/route.ts`

- [ ] **Step 1: Implement script generator that returns JS code**

---

## Chunk 7: Final Polish & SEO

### Task 11: Main Navigation Update
**Files:**
- Modify: `src/app/page.tsx` (Update navigation)

- [ ] **Step 1: Add "Marketplace" and "Client Portal" links**

### Task 12: SEO Tags
**Files:**
- Modify: `src/app/layout.tsx`

- [ ] **Step 1: Add Meta tags and Open Graph data**

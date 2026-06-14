# AEMS Student Portal — Complete Deployment Guide

## Anishaw Edu Mark Sales & Services
**Portal:** Learn, Practice, Grow & Get Certified

---

## Table of Contents
1. [Project Overview](#1-project-overview)
2. [Prerequisites](#2-prerequisites)
3. [Local Setup](#3-local-setup)
4. [Google Sheets Database Setup](#4-google-sheets-database-setup)
5. [Google Apps Script Deployment](#5-google-apps-script-deployment)
6. [Environment Variables](#6-environment-variables)
7. [Vercel Deployment](#7-vercel-deployment)
8. [Google Sites Embed](#8-google-sites-embed)
9. [Post-Deployment Checklist](#9-post-deployment-checklist)
10. [Admin Usage Guide](#10-admin-usage-guide)
11. [Student Usage Guide](#11-student-usage-guide)
12. [Troubleshooting](#12-troubleshooting)

---

## 1. Project Overview

### Tech Stack
| Layer | Technology |
|-------|-----------|
| Frontend | Next.js 15 (App Router), TypeScript, Tailwind CSS |
| UI Components | ShadCN UI, Framer Motion |
| Charts | Recharts |
| Database | Google Sheets (via Google Apps Script) |
| File Storage | Google Drive |
| Authentication | JWT (jose) |
| Deployment | Vercel |
| Embed Support | Google Sites (iframe) |

### Folder Structure
```
aems-portal/
├── app/
│   ├── (public)/           # Public website pages
│   │   ├── page.tsx        # Home
│   │   ├── about/
│   │   ├── courses/
│   │   │   └── [id]/       # Dynamic course pages
│   │   ├── admissions/
│   │   ├── gallery/
│   │   ├── placement/
│   │   ├── certificates/
│   │   ├── contact/
│   │   ├── privacy-policy/
│   │   ├── terms-conditions/
│   │   ├── refund-policy/
│   │   └── sitemap/
│   ├── auth/login/         # Login page
│   ├── dashboard/
│   │   ├── student/        # Student dashboard
│   │   │   ├── page.tsx    # Dashboard home
│   │   │   ├── profile/
│   │   │   ├── materials/
│   │   │   ├── videos/
│   │   │   ├── attendance/
│   │   │   ├── tests/
│   │   │   ├── certificate/
│   │   │   ├── notifications/
│   │   │   └── downloads/
│   │   └── admin/          # Admin dashboard
│   ├── robots.ts           # SEO robots
│   └── sitemap.ts          # SEO sitemap
├── components/
│   ├── dashboard/
│   │   ├── Sidebar.tsx
│   │   └── TopNav.tsx
│   └── public/
│       ├── Navbar.tsx
│       └── Footer.tsx
├── lib/
│   ├── auth.ts             # JWT authentication
│   └── utils.ts            # Utilities & constants
├── services/
│   └── api.ts              # Google Apps Script API calls
├── types/
│   └── index.ts            # TypeScript types
├── google-apps-script/
│   └── Code.gs             # Backend (deploy to GAS)
├── styles/
│   └── globals.css
├── middleware.ts            # Route protection
├── next.config.js
├── tailwind.config.js
├── tsconfig.json
└── package.json
```

---

## 2. Prerequisites

- Node.js 18+ installed
- Google Account (for Sheets + Drive + GAS)
- Vercel account (free tier works)
- Git installed

---

## 3. Local Setup

### Step 1: Install Dependencies
```bash
cd aems-portal
npm install
```

### Step 2: Create `.env.local`
Copy `.env.example` to `.env.local`:
```bash
cp .env.example .env.local
```

Fill in values (see Section 6 below).

### Step 3: Run Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000)

### Step 4: Build for Production
```bash
npm run build
npm start
```

---

## 4. Google Sheets Database Setup

### Step 1: Create Google Sheet
1. Go to [sheets.google.com](https://sheets.google.com)
2. Create a new spreadsheet named: **AEMS Student Database**
3. Note the Sheet ID from the URL: `https://docs.google.com/spreadsheets/d/**SHEET_ID**/edit`

### Step 2: Create Required Sheets
Create these sheet tabs (right-click tab → Insert Sheet):

#### Sheet: `Students`
| Column | Example |
|--------|---------|
| Username | student01 |
| Password | 123456 |
| Name | Rahul Kumar |
| EnrollmentNo | AEMS001 |
| Mobile | 9876543210 |
| Email | rahul@gmail.com |
| Course | CCC |
| AdmissionDate | 01-06-2026 |
| Attendance | 90% |
| Progress | 75% |
| CertificateLink | (Google Drive link or blank) |
| PhotoURL | (Google Drive photo link or blank) |
| Status | Active |

#### Sheet: `Attendance`
| AttendanceDate | Username | Status | Course |
|---|---|---|---|
| 01-06-2026 | student01 | Present | CCC |

#### Sheet: `Notifications`
| Title | Message | Type | TargetCourse | Date | SentBy |
|---|---|---|---|---|---|
| Welcome! | Welcome to AEMS... | announcement | All | 01-06-2026 | admin |

#### Sheet: `Materials`
| Title | Description | FileType | FileURL | Course | UploadDate |
|---|---|---|---|---|---|
| CCC Module 1 | Computer Basics Notes | pdf | https://drive... | CCC | 01-06-2026 |

#### Sheet: `Tests`
| TestID | Title | Course | Duration | Questions | Status |
|---|---|---|---|---|---|
| TEST001 | CCC Mock Test 1 | CCC | 30 | (JSON) | Active |

#### Sheet: `TestResults`
| Username | TestID | Score | Total | Percentage | Status | Date |
|---|---|---|---|---|---|---|

### Step 3: Add Sample Student
In the `Students` sheet, add a row:
```
student01 | 123456 | Test Student | AEMS001 | 9876543210 | test@email.com | CCC | 01-06-2026 | 90% | 75% | | | Active
```

---

## 5. Google Apps Script Deployment

### Step 1: Open Apps Script Editor
1. In your Google Sheet, go to **Extensions → Apps Script**
2. Delete any existing code

### Step 2: Paste Code
Open `google-apps-script/Code.gs` from this project and paste the entire content.

### Step 3: Update SPREADSHEET_ID
In `Code.gs`, find and update:
```javascript
const SPREADSHEET_ID = 'YOUR_ACTUAL_SHEET_ID_HERE';
```

### Step 4: Run Setup
1. In the editor, select function `setupSheets` from the dropdown
2. Click **Run**
3. Authorize the permissions when prompted
4. This creates all sheet tabs with headers and sample data

### Step 5: Deploy as Web App
1. Click **Deploy → New Deployment**
2. Click gear icon → **Web App**
3. Settings:
   - Description: `AEMS Student Portal API`
   - Execute as: **Me**
   - Who has access: **Anyone**
4. Click **Deploy**
5. **Copy the Web App URL** — you'll need this!

### Step 6: Update Environment Variable
Set the copied URL as `NEXT_PUBLIC_GAS_URL` in your `.env.local`.

---

## 6. Environment Variables

Create `.env.local` with these values:

```env
# Google Apps Script Web App URL (from Step 5 above)
NEXT_PUBLIC_GAS_URL=https://script.google.com/macros/s/YOUR_DEPLOYMENT_ID/exec

# JWT Secret Key (use a strong random string in production)
JWT_SECRET=aems-super-secret-jwt-key-change-this-in-production-2026

# Admin Credentials (for admin panel login)
ADMIN_USERNAME=admin
ADMIN_PASSWORD=Admin@AEMS2026

# Your deployed URL (update after Vercel deployment)
NEXT_PUBLIC_SITE_URL=https://your-project.vercel.app

# Google Drive Folder ID (optional - for file uploads)
DRIVE_FOLDER_ID=your_google_drive_folder_id

# Google Analytics ID (optional)
GA_ID=G-XXXXXXXXXX
```

### ⚠️ Security Notes
- Never commit `.env.local` to Git
- Use a strong JWT_SECRET in production (minimum 32 characters)
- Change the default admin password immediately after deployment

---

## 7. Vercel Deployment

### Step 1: Prepare Repository
```bash
# Initialize git (if not done)
git init
git add .
git commit -m "Initial AEMS Portal build"

# Push to GitHub
git remote add origin https://github.com/yourusername/aems-portal.git
git push -u origin main
```

### Step 2: Deploy to Vercel
**Option A: Vercel CLI**
```bash
npm install -g vercel
vercel login
vercel --prod
```

**Option B: Vercel Dashboard**
1. Go to [vercel.com](https://vercel.com)
2. Click **Add New Project**
3. Import your GitHub repository
4. Framework: **Next.js** (auto-detected)
5. Click **Deploy**

### Step 3: Add Environment Variables in Vercel
1. Go to your project → **Settings → Environment Variables**
2. Add all variables from Section 6
3. Set for **Production**, **Preview**, and **Development**
4. Re-deploy: **Deployments → Redeploy**

### Step 4: Custom Domain (Optional)
1. Go to **Settings → Domains**
2. Add your domain (e.g., `portal.anishawedumark.com`)
3. Follow DNS configuration instructions

---

## 8. Google Sites Embed

To embed the portal inside Google Sites:

### Step 1: Get Your Portal URL
After Vercel deployment, copy your URL:
`https://your-project.vercel.app`

### Step 2: Configure CORS (Important!)
The portal is already configured for iframe embedding. Ensure your Vercel deployment has the correct `NEXT_PUBLIC_SITE_URL` set.

### Step 3: Embed in Google Sites
1. Open Google Sites
2. Click **Insert → Embed**
3. Select **By URL** tab
4. Enter: `https://your-project.vercel.app`
5. Click **Insert**
6. Resize the embed widget to full page

### Step 4: Embed Specific Pages
You can embed specific pages:
- Login page: `https://your-project.vercel.app/auth/login`
- Home: `https://your-project.vercel.app`
- Courses: `https://your-project.vercel.app/courses`

### Embed Code (HTML Embed option)
```html
<iframe 
  src="https://your-project.vercel.app" 
  width="100%" 
  height="800px" 
  frameborder="0"
  allow="fullscreen"
  style="border: none; border-radius: 12px;">
</iframe>
```

---

## 9. Post-Deployment Checklist

After deploying, verify these:

### ✅ Authentication
- [ ] Student login works with sample credentials (`student01` / `123456`)
- [ ] Admin login works (`admin` / your admin password)
- [ ] Logout redirects to home page
- [ ] Protected routes redirect to login when not authenticated

### ✅ Student Dashboard
- [ ] Dashboard loads with student data
- [ ] Attendance page shows charts
- [ ] Study materials list loads
- [ ] Video player works
- [ ] Mock test can be taken
- [ ] Certificate page shows status
- [ ] Notifications display correctly
- [ ] Downloads page lists files
- [ ] Profile update works

### ✅ Admin Panel
- [ ] Student list loads
- [ ] Add/Edit/Delete student works
- [ ] Send notification works
- [ ] Reports & CSV export work

### ✅ Public Pages
- [ ] Home page loads
- [ ] All courses listed with correct info
- [ ] Contact form accessible
- [ ] Certificate verification works
- [ ] All legal pages accessible

### ✅ SEO
- [ ] Visit `/robots.txt` — should return robot rules
- [ ] Visit `/sitemap.xml` — should return XML sitemap
- [ ] Open Graph tags in page source

---

## 10. Admin Usage Guide

### Default Login
- URL: `https://your-domain.vercel.app/auth/login` → Admin tab
- Username: `admin`
- Password: As set in `ADMIN_PASSWORD` env var

### Adding Students
1. Go to Admin Dashboard → Students tab
2. Click "Add Student" button
3. Fill in: Name, Username, Password, Mobile, Email, Course, Admission Date
4. Click Save — student can now login

### Updating Attendance
Option 1: Admin Dashboard → directly edit student records
Option 2: Update the Google Sheet `Students` column `Attendance` directly

### Sending Notifications
1. Go to Admin Dashboard → Notifications tab
2. Fill: Title, Message, Type (announcement/exam/holiday), Target Course
3. Click Send — notification appears in student dashboard

### Generating Certificates
1. Go to Students table
2. Find the student → Edit
3. Add Google Drive certificate link in `CertificateLink` field
4. Student will see Download button in their Certificate page

### Exporting Data
- Go to Admin → Reports tab
- Click "Export as CSV"
- Opens data in spreadsheet-compatible format

---

## 11. Student Usage Guide

### First Login
1. Go to the portal URL
2. Click "Student Login" in navbar
3. Enter username and password provided by institute
4. You'll be taken to your personal dashboard

### Dashboard Features
| Feature | What it shows |
|---------|--------------|
| Dashboard | Overview cards, attendance chart, quick links |
| Profile | Personal info, change password |
| Materials | Download PDF notes, assignments |
| Videos | Watch course videos, track progress |
| Attendance | Monthly table, graphs, attendance % |
| Tests | Take MCQ mock tests, see scores |
| Certificate | Check eligibility, download certificate |
| Notifications | Institute announcements |
| Downloads | All downloadable files |

### Changing Password
1. Go to Profile page
2. Scroll to "Change Password" section
3. Enter current and new password
4. Click Save

---

## 12. Troubleshooting

### Login Not Working
- Check Google Apps Script is deployed as Web App
- Verify `NEXT_PUBLIC_GAS_URL` is correct in env vars
- Check Google Sheet has correct column headers
- Ensure student `Status` is `Active`

### "Failed to fetch" Error
- GAS Web App may need re-deployment
- Check browser console for CORS errors
- Verify the GAS URL is correct

### Dashboard Shows No Data
- Check localStorage in browser DevTools (`aems-student` key)
- Try logging out and logging in again
- Verify GAS `getStudent` action returns correct data

### Vercel Build Failing
```bash
# Test build locally first
npm run build
```
Common fixes:
- Ensure all imports are correct
- Check for TypeScript errors: `npm run lint`
- Verify all env vars are set in Vercel dashboard

### Certificate Download Not Working
- Ensure the `CertificateLink` in Google Sheets is a public Google Drive link
- Change Drive file sharing to "Anyone with the link can view"

### GAS Quota Exceeded
Google Apps Script has daily quotas. For high traffic:
- Consider caching responses in localStorage
- Add rate limiting on client side
- Consider migrating to a proper database (Supabase, Firebase)

---

## Support

- **Email:** support@anishawedumark.com
- **WhatsApp:** 8796305235
- **Portal:** Anishaw Edu Mark Sales & Services

---

*AEMS Student Portal — Built with Next.js 15, Google Apps Script, and Tailwind CSS*
*Version: 1.0.0 | June 2026*

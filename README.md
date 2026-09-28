# Biosentials Global Services Ltd — Website

**biosentials.com.ng** | Solutions in Science & Technology

A production-ready corporate website and CMS for Biosentials Global Services Ltd, built with React + Vite + Firebase.

---

## Technology Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 19, Vite 8, JavaScript |
| Routing | React Router DOM v7 |
| Styling | Tailwind CSS v4 |
| Animations | Framer Motion |
| Icons | Lucide React |
| Auth | Firebase Authentication |
| Database | Cloud Firestore |
| Storage | Firebase Storage |
| Hosting | Firebase Hosting |

---

## Project Structure

```
src/
├── admin/
│   ├── layouts/       AdminLayout (sidebar + topbar)
│   └── pages/         Dashboard, Articles, Editor, Contacts,
│                      Media, Solutions, Projects, Settings
├── components/        Navbar, Footer, PageHero, CTASection, SectionWrapper
├── context/           AuthContext (Firebase auth state)
├── firebase/          config, auth, firestore, storage helpers
├── layouts/           PublicLayout (Navbar + Footer wrapper)
└── pages/             Home, About, Solutions, Biofactory, Technology,
                       Projects, Partners, Insights, Article, Contact, 404
```

---

## Quick Start

### 1. Clone and install

```bash
npm install
```

### 2. Configure Firebase

Copy the example environment file:

```bash
cp .env.example .env
```

Fill in your Firebase project values in `.env`:

```env
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
VITE_FIREBASE_MEASUREMENT_ID=G-XXXXXXXXXX
```

### 3. Run development server

```bash
npm run dev
```

---

## Firebase Setup (Step by Step)

### Step 1 — Create Firebase Project

1. Go to [console.firebase.google.com](https://console.firebase.google.com)
2. Click **Add project** → name it `biosentials-ng`
3. Enable Google Analytics (optional)

### Step 2 — Enable Authentication

1. Firebase Console → **Authentication** → **Get started**
2. **Sign-in method** → Enable **Email/Password**

### Step 3 — Create Admin User

1. Authentication → **Users** → **Add user**
2. Enter your admin email and a strong password
3. Copy the **User UID** shown after creation

### Step 4 — Set Up Firestore

1. Firebase Console → **Firestore Database** → **Create database**
2. Start in **production mode**
3. Create the `admins` collection manually:
   - Collection: `admins`
   - Document ID: **paste your admin UID**
   - Field: `role` = `"admin"` (string)

### Step 5 — Set Up Storage

1. Firebase Console → **Storage** → **Get started**
2. Start in production mode

### Step 6 — Deploy Security Rules

```bash
# Install Firebase CLI if not already installed
npm install -g firebase-tools

# Login
firebase login

# Deploy rules only
firebase deploy --only firestore:rules,firestore:indexes,storage
```

### Step 7 — Deploy Full Site

```bash
npm run build
firebase deploy
```

---

## Admin Dashboard

**URL:** `/admin`

The admin dashboard is fully protected — only users whose UID exists in the Firestore `admins` collection can access it.

### Admin Features

| Section | Capabilities |
|---------|-------------|
| Dashboard | Stats overview, recent activity |
| Articles | Create, edit, publish/unpublish, delete with SEO fields |
| Solutions | Add, edit, reorder, publish/unpublish |
| Projects | Add, edit, image upload, publish/unpublish |
| Enquiries | View, mark read/replied/archived, delete, reply by email |
| Media | Upload images, copy URLs, delete from Firebase Storage |
| Settings | Company info, SEO defaults, footer text, social links |

---

## Firestore Collections

| Collection | Description |
|-----------|-------------|
| `admins` | Admin UIDs — managed via Firebase Console |
| `siteSettings` | Global site config (doc ID: `main`) |
| `articles` | Blog/insights articles |
| `solutions` | Solution cards |
| `projects` | Projects and initiatives |
| `contacts` | Contact form submissions |
| `media` | Media metadata references |

---

## Public Pages

| Route | Page |
|-------|------|
| `/` | Homepage |
| `/about` | About Biosentials |
| `/solutions` | All Solutions |
| `/biofactory` | Biofactory Platform |
| `/technology` | Technology & Innovation |
| `/projects` | Projects & Initiatives |
| `/partners` | Partnership page |
| `/insights` | Insights / Blog listing |
| `/insights/:slug` | Individual article |
| `/contact` | Contact & enquiry form |

---

## Environment Variables

Never commit `.env` to version control. Use `.env.example` as a template only.

---

## Deployment

```bash
# Build
npm run build

# Deploy to Firebase Hosting
firebase deploy

# Deploy only hosting
firebase deploy --only hosting
```

---

## Company Details

**Biosentials Global Services Ltd**  
CAC Registration No.: 1303133  
Email: biosentials@biosentials.com.ng<br>
Address: No. 254 Danhassan Street, Off Zaria Road, Kano, Kano State, Nigeria  
Website: biosentials.com.ng

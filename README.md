# Najwa Handaria Suparna — Personal Portfolio & CMS

Personal portfolio website of **Najwa Handaria Suparna**, built with **Next.js (App Router)**, **TypeScript**, and **Tailwind CSS**, integrated with **Supabase** as a real-time backend and a custom-built **Admin CMS** (`/admin`) for dynamic content management.

---

## ✨ Key Features

### 🌐 Public Portfolio Showcase
- **Hero & About Section:** Personal introduction, dynamic profile photo, and direct Curriculum Vitae (`CV`) download.
- **Projects Showcase:** Highlighted works and technical systems with category tags and external links.
- **Experience Timeline:** Chronological career, academic, and organizational journey.
- **Interactive Certifications Viewer:** Filterable credentials (*Course & Bootcamp*, *Workshop & Seminar*, *Organization & Committee*) supporting both image previews and embedded PDF document previews with credential verification links.
- **Tech Stack & Skills:** Overview of core technical tools, programming languages, and data technologies.
- **Event Gallery:** Visual documentation of organizational activities, workshops, and academic events.
- **Responsive Navigation:** Smooth section scrolling and clean 60-25-15 color harmony (Neutral, Soft Blue, and Soft Pink).

### 🔐 Integrated Admin CMS (`/admin`)
- **Authentication:** Protected admin dashboard powered by **Supabase Auth** (`/admin/login`).
- **Full CRUD Management:** Create, read, update, and delete entries across **Certifications**, **Projects**, **Experiences**, **Gallery**, and **Profile & CV** without touching the codebase.
- **Direct Cloud Storage Upload:** Seamless PDF and image (`JPG`/`PNG`) uploads directly to **Supabase Storage** with automatic file-type detection.
- **Live Sidebar Counters:** Real-time item counts for every content module.

---

## 🛠️ Tech Stack

- **Framework:** [Next.js](https://nextjs.org/) (App Router & Turbopack)
- **Language:** [TypeScript](https://www.typescriptlang.org/)
- **Styling:** [Tailwind CSS](https://tailwindcss.com/)
- **Backend & Database:** [Supabase](https://supabase.com/) (PostgreSQL + Row-Level Security)
- **Authentication & Storage:** Supabase Auth & Supabase Storage
- **Icons:** [Lucide React](https://lucide.dev/)
- **Deployment:** [Vercel](https://vercel.com/)

---

## 📂 Project Structure

```text
portfolio-najwa/
├── app/
│   ├── admin/
│   │   ├── login/
│   │   │   └── page.tsx        # Admin authentication page
│   │   └── page.tsx            # Admin CMS dashboard (CRUD & file uploads)
│   ├── globals.css             # Global styles & Tailwind configuration
│   ├── icon.tsx                # Dynamic favicon
│   ├── layout.tsx              # Root layout & metadata
│   └── page.tsx                # Main public portfolio page
├── components/
│   ├── AboutSection.tsx        # About & bio section
│   ├── CertificationsSection.tsx # Filterable certificates & PDF preview modal
│   ├── ExperienceSection.tsx   # Work & organizational experience
│   ├── Footer.tsx              # Footer & social links
│   ├── GallerySection.tsx      # Photo documentation gallery
│   ├── HeroSection.tsx         # Landing hero & CV download button
│   ├── Navbar.tsx              # Sticky navigation bar
│   ├── ProjectsSection.tsx     # Portfolio projects grid
│   └── TechStackSection.tsx    # Skills & tools showcase
├── lib/
│   └── supabase.ts             # Supabase client initialization
└── public/
    ├── CV_NajwaHandariaSuparna.pdf
    └── profile.jpg
```

---

## 🗄️ Supabase Architecture

The application connects to five main PostgreSQL tables protected by **Row-Level Security (RLS)** policies (public read access, authenticated admin write access):

| Table Name | Purpose |
| :--- | :--- |
| `profile_settings` | Stores dynamic profile avatar URL and downloadable CV URL |
| `projects` | Stores project titles, categories, descriptions, tags, and links |
| `experiences` | Stores roles, organizations, periods, and descriptions |
| `certifications` | Stores certificates, issuers, issue dates, credential IDs, and PDF/image URLs |
| `galleries` | Stores event titles, dates, captions, and documentation photos |

All uploaded media (profile photos, CVs, PDF certificates, and gallery images) are stored in a public Supabase Storage bucket (`portfolio-assets`).

---

## 🚀 Getting Started

### 1. Clone the Repository
```bash
git clone [https://github.com/najwasuparna/portofolioNajwa.git](https://github.com/najwasuparna/portofolioNajwa.git)
cd portofolioNajwa
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Configure Environment Variables
Create a `.env.local` file in the root directory and add your Supabase project credentials:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### 4. Run the Development Server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the portfolio, or navigate to [http://localhost:3000/admin](http://localhost:3000/admin) to access the CMS dashboard.

---

## ☁️ Deployment

This project is optimized for deployment on **Vercel**:
1. Import the `portofolioNajwa` repository into Vercel.
2. Add `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` in the **Environment Variables** settings.
3. Click **Deploy**.

---

## 👩‍💻 Author

**Najwa Handaria Suparna**  
- GitHub: [@najwasuparna](https://github.com/najwasuparna)

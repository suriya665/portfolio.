# P. Suriya Priya — Personal Developer Portfolio

A modern, responsive, multi-page personal portfolio website built for **P. Suriya Priya** (B.Tech – Information Technology, Tagore Engineering College).

## Features
- **8 dedicated pages** with smooth fade transitions and sticky glassmorphism navigation:
  1. `index.html` — Home (Hero, animated typing role, photo frame, Download Resume & Contact buttons)
  2. `about.html` — About Me (Story, personal photo frame, career vision)
  3. `skills.html` — Skills (`C++`, `Python`, `Java` + 6 technical interests; zero invented percentages!)
  4. `education.html` — Education (B.Tech IT vertical timeline; no 12th standard entries)
  5. `projects.html` — Projects Showcase (Editable placeholder templates, category filters, screenshot uploads, GitHub links)
  6. `certifications.html` — Certifications, Workshops, Achievements & Technical Events (Image upload + zoom lightbox)
  7. `interests.html` — My Interests (5 core interest cards)
  8. `contact.html` — Contact (Editable Email/LinkedIn/GitHub placeholders, social icons, validated contact form)
- **Plus `resume.html`** — Clean, ATS-friendly printable resume template synced with your live portfolio data.
- **Dark / Light Mode Toggle** saved across all pages.
- **Animated Canvas Background** with glowing purple & electric blue orbs and subtle constellation lines.
- **In-Browser Customization**: Upload your photos, resume PDF, project screenshots, and certificate images directly — saved automatically in `localStorage`. Use the Settings (gear) icon in the header to upload a PDF resume or export/import JSON backups.
- **Original Photo Preservation**: Uploaded photos render with zero CSS filters or warping (`object-fit: cover; object-position: center top;`).
- **Zero Build Tools Required**: Open `index.html` directly in any browser!

## How to Add Your Real Photos & Data Permanently (For Deployment)
1. Copy your photos into `assets/` (e.g., `assets/profile-hero.jpg`, `assets/profile-about.jpg`) and your resume PDF (`assets/resume.pdf`).
2. Edit [`js/data.js`](js/data.js) to update:
   - `profile.heroPhoto`, `profile.aboutPhoto`, `profile.resumeFile`
   - `profile.college` (currently set to `Tagore Engineering College`; edit if you prefer a different spelling)
   - `contact` (real Email, LinkedIn, GitHub URLs)
   - `education`, `projects`, `credentials`, and optional skill labels

## Free Deployment Options
- **GitHub Pages**: Push this folder to a GitHub repository -> Settings -> Pages -> Deploy from `main`.
- **Netlify Drop**: Drag the entire `suriya-priya-portfolio` folder onto [app.netlify.com/drop](https://app.netlify.com/drop).
- **Vercel**: Import your GitHub repository with Framework Preset set to "Other".

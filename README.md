# Precious Amarachi — Social Media & Creative Portfolio

A complete, responsive, production-ready editorial single-page portfolio website for **Precious Amarachi**, Social Media Manager, Content Creator, and Brand Designer.

Built with semantic HTML5, modern vanilla CSS, and vanilla JavaScript—no frameworks or build step required.

---

## 🎨 Brand Design System

- **Palette**:
  - **Primary**: Deep Plum (`#4A1D4E`, with shades `#3B163E`, `#5B2560`, `#735B74`)
  - **Secondary / Canvas**: Creamy Ivory (`#FFFAE7`, with warm tones `#F7F1DC`, `#FFFDF5`)
- **Typography**:
  - Headlines & Titles: **Cormorant Garamond** (Google Fonts, serif)
  - Body & Micro-labels: **Open Sans** (Google Fonts, sans-serif)
- **Aesthetic**: Minimalist editorial luxury, sculpted cards, pill-shaped buttons, generous whitespace, and subtle ambient diffusion.

---

## 📁 Project Structure

```
Precia/
├── index.html              # Main HTML document with full semantic markup
├── css/
│   └── styles.css          # CSS variables, responsive design, components & interactive lightbox
├── js/
│   └── main.js             # Work gallery, multi-slide case study lightbox, filters, Formspree
├── assets/
│   └── images/
│       ├── hero.jpg                        # Precious Amarachi portrait & SMM profile avatar
│       ├── content_calendar/               # PRECIA 7-day Notion strategy workspace
│       │   └── calendar_overview.jpg
│       ├── c1a_editorial/                  # Skin Virtue 7-slide routine guide carousel
│       │   ├── c1a_slide_01.png ... 07.png
│       └── noble_precious/                 # Noble & Precious jewellery campaigns
│           ├── 1_Gift_Guide/               # Ivory & Midnight Gold 6-slide sets
│           ├── 2_Will_It_Tarnish/          # Ivory & Midnight Gold 6-slide sets
│           ├── Overview_Gift_Guide.jpg
│           ├── Overview_Will_It_Tarnish.jpg
│           └── Captions_and_Notes.md
└── README.md               # Documentation & setup guide
```

---

## 🔍 Portfolio Case Studies & Customisation Guide

The portfolio is now fully populated with 4 authentic client and operations projects:

| Project | Client | Format | Highlights |
| :--- | :--- | :--- | :--- |
| **Will It Tarnish?** | Noble & Precious | 6-Slide Carousel (4:5) | Dual themes (*Ivory Editorial* vs *Midnight Gold*), material comparison matrix, conversion CTA. |
| **Skin Virtue Routine Guide** | Skin Virtue | 7-Slide Editorial Guide | Interactive midday diagnostic quiz, 2 targeted routine paths, booster cross-sell, 60s routine finder CTA. |
| **Christmas Gift Guide** | Noble & Precious | 6-Slide Gift Guide (4:5) | Dual themes (*Ivory Editorial* vs *Midnight Gold*), budget tiering ($100, $200), demographic segmentation. |
| **Content Operations Engine** | PRECIA Operations | Notion Strategy Workspace | 7-day compounding narrative cadence, color-coded production stages, editorial approval pipeline. |

### Interactive Lightbox & Case Study Engine
- **Multi-Slide Carousel**: Step through every individual high-res slide with keyboard (Arrow keys) or on-screen controls.
- **Dual-Theme Live Switcher**: For Noble & Precious campaigns, switch instantly between *Ivory Editorial* and *Midnight Gold*.
- **Strategy & Caption Drawer**: Expandable drawer containing campaign objectives, verbatim captions, and hashtags.
- **Filter Bar**: Prospective clients can filter by *All Projects*, *Carousels & Guides*, *Campaign Strategy*, and *Content Operations*.

---

## 📬 Formspree Setup Guide

The contact form is configured to send submissions directly to `starex942@gmail.com` via Formspree:

1. Go to [https://formspree.io](https://formspree.io) and create a free account using **starex942@gmail.com**.
2. Check your inbox to confirm your email address.
3. In the Formspree dashboard, click **"New Form"**, name it (e.g. *Precious Portfolio Inquiries*), and copy the form endpoint or ID (e.g. `xpzgkora`).
4. Open [js/main.js](file:///c:/Users/HP/Documents/Precia/js/main.js) and locate the top line:
   ```javascript
   const FORM_ENDPOINT = "https://formspree.io/f/YOUR_FORM_ID";
   ```
5. Replace `YOUR_FORM_ID` with your actual form ID:
   ```javascript
   const FORM_ENDPOINT = "https://formspree.io/f/xpzgkora";
   ```
6. **Fallback Behavior**: If the form endpoint is unchanged or if an error occurs, the form gracefully displays a direct `mailto:starex942@gmail.com` fallback link so you never miss an inquiry.

---

## 🚀 Deployment Instructions

### Deploy on Netlify (Recommended - Free & Instant)

#### Option A: Drag & Drop (Fastest)
1. Log in to [Netlify](https://app.netlify.com).
2. Go to the **Sites** tab and drag the entire `Precia` folder into the upload zone.
3. Your site is live immediately with an SSL certificate!
4. (Optional) Go to **Site settings > Domain management** to connect a custom domain (e.g., `preciousamarachi.com`).

#### Option B: GitHub Repository
1. Push this folder to a GitHub repository:
   ```bash
   git init
   git add .
   git commit -m "Initial commit of Precious Amarachi portfolio"
   git remote add origin https://github.com/<your-username>/precious-amarachi-portfolio.git
   git push -u origin main
   ```
2. In Netlify, click **"Add new site" > "Import an existing project"** and select your GitHub repo.
3. Build command: leave empty. Publish directory: `.` (root). Click **Deploy**.

---

### Deploy on Vercel

1. Log in to [Vercel](https://vercel.com).
2. Click **"Add New Project"** and import your GitHub repository.
3. Framework Preset: **Other**.
4. Root Directory: `./`.
5. Click **Deploy**.

---

## ♿ Accessibility & Quality Standards

- **Semantic Landmark Elements**: `<header>`, `<main>`, `<section>`, `<footer>`, `<nav>`, `<dialog>` role.
- **Heading Hierarchy**: Exactly one `<h1>`, logical `<h2>` to `<h4>` progression.
- **Keyboard Navigation**: Full tab index flow, visible plum/ivory focus outlines, escape key to close menus/lightbox, arrow keys for lightbox navigation, focus trap in modal.
- **Screen Reader Support**: ARIA attributes (`aria-expanded`, `aria-hidden`, `aria-describedby`, `role="alert"`, `aria-modal="true"`).
- **Reduced Motion**: Automatically disables smooth scrolling and animations when `prefers-reduced-motion: reduce` is detected.
- **Responsive Viewports**: Tested across 375px (mobile), 768px (tablet), and 1280px+ (desktop).

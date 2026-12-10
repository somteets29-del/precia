/**
 * PRECIOUS AMARACHI — EDITORIAL PORTFOLIO JAVASCRIPT
 * Plain vanilla JavaScript. No build step, no external dependencies.
 */

/* ==========================================================================
   SITE CONFIGURATIONS
   ========================================================================== */

// Formspree endpoint configuration
const FORM_ENDPOINT = "https://formspree.io/f/YOUR_FORM_ID";

/**
 * 4. WORK PROJECTS CONFIG
 * Curated Client Work: Noble & Precious jewellery campaigns, Skin Virtue routine guide,
 * and PRECIA 7-day Notion content operations system.
 */
const WORK_PROJECTS = [
  {
    id: "will-it-tarnish",
    client: "Noble & Precious",
    category: "carousel",
    categoryLabel: "Educational Carousel",
    title: "Will It Tarnish? — The Science of 18K PVD Gold",
    chips: { client: "Noble & Precious", count: "6 Slides · 2 Looks" },
    coverImage: "assets/images/noble_precious/Overview_Will_It_Tarnish.jpg",
    alt: "Noble & Precious Will It Tarnish Campaign Carousel Overview",
    summary: "A high-conversion educational carousel debunking gold jewellery misconceptions, breaking down Plating vs Vermeil vs PVD bonding, and driving product sales.",
    objective: "Address the #1 barrier to purchase in everyday jewellery ('Will it tarnish?'). Position Noble & Precious's vacuum PVD bonding as superior to standard plating and silver vermeil, building immediate buyer confidence for waterproof 18K gold wear.",
    caption: `"Will it tarnish?" is the question we hear most, so here is the honest answer.\n\nNot all "18K gold" jewellery is made the same way. Plated pieces have a very thin layer of gold over brass or copper. Vermeil uses a thicker layer over sterling silver. Ours is genuine 18K gold bonded to stainless steel with PVD, a vacuum coating process, which is why you can wear it in the shower, the pool and the ocean.\n\nSwipe through to see the difference, then meet the Dearest Fob Necklace. 💛\n\nSave this for the next time someone asks if your jewellery is waterproof.\n\n#nobleandprecious #waterproofjewellery #tarnishfree #pvdgold #18kgold #everydayjewellery #australianjewellery`,
    variants: {
      ivory: {
        label: "Ivory Editorial",
        slides: [
          {
            src: "assets/images/noble_precious/2_Will_It_Tarnish/A_Ivory_Editorial/tarnish_ivory_01.png",
            title: "01 / 06 — Hook & Curiosity Gap",
            description: "Will it tarnish? Plated, vermeil or PVD: what '18K gold' really means and what happens when it meets water."
          },
          {
            src: "assets/images/noble_precious/2_Will_It_Tarnish/A_Ivory_Editorial/tarnish_ivory_02.png",
            title: "02 / 06 — Material Breakdown: Regular Plating",
            description: "Explains standard flash plating over brass/copper and why moisture, sweat, and perfumes cause premature base metal exposure."
          },
          {
            src: "assets/images/noble_precious/2_Will_It_Tarnish/A_Ivory_Editorial/tarnish_ivory_03.png",
            title: "03 / 06 — Material Breakdown: Gold Vermeil",
            description: "Demystifies vermeil over sterling silver: thicker plating, but silver underneath inevitably tarnishes when exposed to air and humidity."
          },
          {
            src: "assets/images/noble_precious/2_Will_It_Tarnish/A_Ivory_Editorial/tarnish_ivory_04.png",
            title: "04 / 06 — The Differentiator: PVD 18K Gold Bonding",
            description: "Highlights physical vapour deposition inside a vacuum chamber onto hypoallergenic stainless steel. Shower, pool, ocean, gym safe."
          },
          {
            src: "assets/images/noble_precious/2_Will_It_Tarnish/A_Ivory_Editorial/tarnish_ivory_05.png",
            title: "05 / 06 — Side-by-Side Comparison Matrix",
            description: "Clear decision matrix grading shower, pool & ocean, sweat, perfumes, and nickel-free ratings across all 3 methods."
          },
          {
            src: "assets/images/noble_precious/2_Will_It_Tarnish/A_Ivory_Editorial/tarnish_ivory_06.png",
            title: "06 / 06 — Product Feature & Conversion CTA",
            description: "Spotlights the iconic Dearest Fob Necklace ($120). Seamless transition from educational value to direct shop in bio action."
          }
        ]
      },
      noir: {
        label: "Midnight Gold",
        slides: [
          {
            src: "assets/images/noble_precious/2_Will_It_Tarnish/B_Midnight_Gold/tarnish_noir_01.png",
            title: "01 / 06 — Hook & Curiosity Gap (Midnight)",
            description: "Will it tarnish? Modern high-contrast dark aesthetic echoing the brand's e-commerce digital experience."
          },
          {
            src: "assets/images/noble_precious/2_Will_It_Tarnish/B_Midnight_Gold/tarnish_noir_02.png",
            title: "02 / 06 — Material Breakdown: Gold Plated",
            description: "Visual cross-section showing microscopic thin gold layer and base metal vulnerability."
          },
          {
            src: "assets/images/noble_precious/2_Will_It_Tarnish/B_Midnight_Gold/tarnish_noir_03.png",
            title: "03 / 06 — Material Breakdown: Gold Vermeil",
            description: "Explaining gold wearing away and sterling silver oxidization in warm environments."
          },
          {
            src: "assets/images/noble_precious/2_Will_It_Tarnish/B_Midnight_Gold/tarnish_noir_04.png",
            title: "04 / 06 — The Noble & Precious Way: PVD 18K Gold",
            description: "Vacuum chamber bonding that allows continuous active wear without tarnishing."
          },
          {
            src: "assets/images/noble_precious/2_Will_It_Tarnish/B_Midnight_Gold/tarnish_noir_05.png",
            title: "05 / 06 — Can You Wear It In... Matrix",
            description: "High-contrast matrix verifying swim, shower, and workout durability."
          },
          {
            src: "assets/images/noble_precious/2_Will_It_Tarnish/B_Midnight_Gold/tarnish_noir_06.png",
            title: "06 / 06 — Shop CTA: Dearest Fob Necklace",
            description: "'Wear it everywhere. It stays gold.' Clean product showcase with link in bio callout."
          }
        ]
      }
    }
  },
  {
    id: "skin-virtue",
    client: "Skin Virtue",
    category: "carousel",
    categoryLabel: "Editorial Routine Guide",
    title: "Skin Virtue — Which System Is Yours? Routine Guide",
    chips: { client: "Skin Virtue", count: "7 Slides Editorial" },
    coverImage: "assets/images/c1a_editorial/c1a_slide_01.png",
    alt: "Skin Virtue Skincare System Routine Guide Carousel",
    summary: "A 7-part luxury dermatological skincare routine guide designed to eliminate customer hesitation through an interactive diagnostic path and personalized regimens.",
    objective: "Help customers self-identify their skin type and concern within 60 seconds. Drive qualified discovery from social feed directly to the online Routine Finder and high-AOV regimen bundles.",
    caption: `Skincare shouldn't feel like guesswork. Which system is yours? 🤍\n\nFinding the right skincare starts with your skin type, then refines by your primary concern. Whether your skin is oily & combination needing rebalancing, or normal & dry needing deep barrier recovery, we've broken your ideal routine down to a simple 60-second formula.\n\nSwipe through to find your match, or take our quick Routine Finder via the link in bio.\n\n#skinvirtue #skincareroutine #sensitiveskin #barrierrepair #dermatologicalskincare #clearskin #glowingskin`,
    slides: [
      {
        src: "assets/images/c1a_editorial/c1a_slide_01.png",
        title: "01 / 07 — Cover: Which System Is Yours?",
        description: "Elegant visual hook establishing the diagnostic framework: Start with skin type, refine by concern, swipe to begin."
      },
      {
        src: "assets/images/c1a_editorial/c1a_slide_02.png",
        title: "02 / 07 — Step 1: Midday Skin Diagnostic",
        description: "Interactive self-test question: Shiny across T-zone (Path A) vs. Tight, dry, uncomfortable (Path B), with clarifying combination skin tip."
      },
      {
        src: "assets/images/c1a_editorial/c1a_slide_03.png",
        title: "03 / 07 — The Clarity System: Super Clear Collection",
        description: "Custom path for oily & combination skin: Clarifies and rebalances while safeguarding essential barrier hydration (Cleanse & Purifying Crème Gel)."
      },
      {
        src: "assets/images/c1a_editorial/c1a_slide_04.png",
        title: "04 / 07 — The Barrier Recovery System: Pure Nourish",
        description: "Custom path for normal & dry skin: Restores essential moisture and strengthens barrier resilience (Hydrating Solution & Moisturising Cream)."
      },
      {
        src: "assets/images/c1a_editorial/c1a_slide_05.png",
        title: "05 / 07 — Step 2: Refine by Concern (Future Advanced)",
        description: "Firming & Radiance cross-sell booster: Layering targeted treatments (Firming Mask, Serumist®, Radiance Serum) over core systems."
      },
      {
        src: "assets/images/c1a_editorial/c1a_slide_06.png",
        title: "06 / 07 — How It Fits Together: Routine Formula",
        description: "Visual formula simplifying purchase logic: Core System (chosen by skin type) + Targeted Treatment (chosen by concern) = Custom Routine."
      },
      {
        src: "assets/images/c1a_editorial/c1a_slide_07.png",
        title: "07 / 07 — Conversion CTA & Brand Guarantees",
        description: "Low-friction call to action: 'Take the Routine Finder in 60 seconds'. Reinforced by 35-day guarantee, sensitive skin engineering, and free shipping."
      }
    ]
  },
  {
    id: "christmas-gift-guide",
    client: "Noble & Precious",
    category: "campaign",
    categoryLabel: "Holiday E-Commerce Campaign",
    title: "Christmas 2026 Gift Guide — Multi-Tier Conversion Campaign",
    chips: { client: "Noble & Precious", count: "6 Slides · 2 Looks" },
    coverImage: "assets/images/noble_precious/Overview_Gift_Guide.jpg",
    alt: "Noble & Precious Christmas Gift Guide Campaign Overview",
    summary: "Strategic holiday gift guide categorised by price tier ($100, $200) and recipient demographics (Her, Him, Most Loved) designed to capture Q4 gifting demand.",
    objective: "Eliminate holiday decision fatigue by organizing gifts by clear price brackets and recipient types, emphasizing waterproof durability and Australian free shipping incentives.",
    caption: `Christmas shopping, sorted. 🎁\n\nEvery piece in this guide is waterproof 18K gold they can wear in the shower, at the beach and to the gym, so your gift still shines long after Christmas morning.\n\nUnder $100 for the stocking. $200 and under for the people who matter most. Our most loved pieces. And a few for him.\n\nSave this for later, or send it to the person who always asks what you want. 😉\n\nShop the full guide via the link in bio. Free AU shipping on orders over $150.\n\n#nobleandprecious #waterproofjewellery #christmasgiftguide #giftsforher #giftsforhim #goldjewellery #australianjewellery #luxuryforless`,
    variants: {
      ivory: {
        label: "Ivory Editorial",
        slides: [
          {
            src: "assets/images/noble_precious/1_Gift_Guide/A_Ivory_Editorial/giftguide_ivory_01.png",
            title: "01 / 06 — Cover: The Christmas Gift Guide",
            description: "'Waterproof 18K gold they can wear every single day. Sorted by price, so you can shop in minutes.' Editorial serif typography."
          },
          {
            src: "assets/images/noble_precious/1_Gift_Guide/A_Ivory_Editorial/giftguide_ivory_02.png",
            title: "02 / 06 — Under $100 Stocking Fillers",
            description: "High-volume price bracket: Dearest Fob Bracelet ($80), Gold Ball Earrings ($80), Ocean Sapphire Ring ($90), Hearts on Fire Ring ($80)."
          },
          {
            src: "assets/images/noble_precious/1_Gift_Guide/A_Ivory_Editorial/giftguide_ivory_03.png",
            title: "03 / 06 — $200 & Under Statement Pieces",
            description: "Mid-tier luxury gifts: Dearest Fob Necklace ($120), Treasured Charm Bracelet ($150), Delilah Fob Necklace ($160), Royal Necklace ($200)."
          },
          {
            src: "assets/images/noble_precious/1_Gift_Guide/A_Ivory_Editorial/giftguide_ivory_04.png",
            title: "04 / 06 — The Most Loved (Social Proof)",
            description: "Bestseller showcase leveraging social proof: Titanic Locket ($150), Venice Padlock Bracelet ($150), Catherine Necklace ($150), Tia Huggies ($130)."
          },
          {
            src: "assets/images/noble_precious/1_Gift_Guide/A_Ivory_Editorial/giftguide_ivory_05.png",
            title: "05 / 06 — Gifts For Him (Demographic Expansion)",
            description: "Expanding gifting market to men's jewellery: Captain Braided Leather Bracelet ($150), Grande Band ($100), Men's Celtic Ring ($75)."
          },
          {
            src: "assets/images/noble_precious/1_Gift_Guide/A_Ivory_Editorial/giftguide_ivory_06.png",
            title: "06 / 06 — Final Brand Story & Shop CTA",
            description: "'A gift that lasts: Made for the shower, the pool and the ocean.' Bio link shop prompt with free AU shipping over $150 badge."
          }
        ]
      },
      noir: {
        label: "Midnight Gold",
        slides: [
          {
            src: "assets/images/noble_precious/1_Gift_Guide/B_Midnight_Gold/giftguide_noir_01.png",
            title: "01 / 06 — The Gift Guide Cover (Midnight)",
            description: "Luxurious deep black palette with gold accents highlighting premium waterproof Christmas jewellery."
          },
          {
            src: "assets/images/noble_precious/1_Gift_Guide/B_Midnight_Gold/giftguide_noir_02.png",
            title: "02 / 06 — Gifts Under $100",
            description: "Curated stocking fillers that look and feel like genuine heirloom gold."
          },
          {
            src: "assets/images/noble_precious/1_Gift_Guide/B_Midnight_Gold/giftguide_noir_03.png",
            title: "03 / 06 — Gifts $200 & Under",
            description: "Statement necklaces and charm bracelets for significant holiday gifting."
          },
          {
            src: "assets/images/noble_precious/1_Gift_Guide/B_Midnight_Gold/giftguide_noir_04.png",
            title: "04 / 06 — Most Loved Collections",
            description: "Highlighting top customer-rated pieces with high conversion rates."
          },
          {
            src: "assets/images/noble_precious/1_Gift_Guide/B_Midnight_Gold/giftguide_noir_05.png",
            title: "05 / 06 — Gifts For Him",
            description: "Bold rings and waterproof leather bracelets tailored for men."
          },
          {
            src: "assets/images/noble_precious/1_Gift_Guide/B_Midnight_Gold/giftguide_noir_06.png",
            title: "06 / 06 — Shop Full Guide CTA",
            description: "Strong closing prompt with link in bio and shipping threshold."
          }
        ]
      }
    }
  },
  {
    id: "content-calendar-notion",
    client: "PRECIA Operations",
    category: "operations",
    categoryLabel: "Content Operations & Strategy",
    title: "PRECIA — 7-Day Editorial Content Calendar & Strategy System",
    chips: { client: "PRECIA Operations", count: "Notion System" },
    coverImage: "assets/images/content_calendar/calendar_overview.jpg",
    alt: "PRECIA 7 Days Content Calendar and Strategy System in Notion",
    summary: "An operational Notion workflow tracking content from ideation to graphic production and client sign-off, structured around a 7-day compounding narrative cadence.",
    objective: "Establish a transparent, dependable 7-day content production cycle for brands. Every piece moves through rigorous stages ('Idea' → 'Needs graphics' → 'Needs approval' → 'Ready to schedule') eliminating last-minute panic.",
    caption: `Behind every consistent brand is an intentional content system.\n\nA great social media presence isn't built on sporadic inspiration—it's built on strategic workflows, clear pillar mapping, and seamless approval pipelines. Here is an inside look at my 7-Day Content Engine in Notion for PRECIA:\n\n📅 Day 1: Brand Consistency & Tools for Management\n🎥 Day 2: Behind The Scenes & Video Editing Process\n💡 Day 3: Demystifying Complexity & Customer Objections\n🎯 Day 4: Strategic Intent Beyond 'Just Posting'\n💎 Day 5: What PRECIA Does Differently (Value Focus)\n🤝 Day 6: Overcoming Hesitation & Delegating Stress\n📊 Day 7: Ad Breakdown & Conversion Campaign Analysis\n\nWith deliverables delivered for approval within 7 days, my clients always know exactly what is coming next.\n\n#socialmediastrategy #contentcalendar #notionforbusiness #socialmediamanager #preciacreative #brandconsistency #contentoperations`,
    slides: [
      {
        src: "assets/images/content_calendar/calendar_overview.jpg",
        title: "Full 7-Day Notion Content Strategy Workspace",
        description: "The complete operations system showing the November 2026 calendar view, content ideas repository, platform views, and color-coded progress status tags."
      }
    ]
  },
  {
    id: "nura-skin-audit",
    client: "NŪRA SKIN",
    category: "campaign",
    categoryLabel: "Brand Audit & Strategy",
    title: "NŪRA SKIN — Social Media Audit & Content Strategy",
    chips: { client: "NŪRA SKIN", count: "5-Page Strategy PDF" },
    coverType: "pdf",
    pdfUrl: "assets/docs/nura_skin_audit_strategy.pdf",
    alt: "NŪRA SKIN Social Media Audit and Content Strategy 5-Page PDF",
    summary: "A 5-page Instagram audit and content strategy for a skincare & beauty brand, establishing five content pillars, visual direction, and a weekly content calendar.",
    objective: "Transform NŪRA SKIN's Instagram presence from sporadic posting into a structured content system built on five pillars (Skincare Education, Product Spotlight, Trust & Social Proof, Lifestyle & Community, Sales & Conversion) that educates, builds trust, and supports sales.",
    caption: `NŪRA SKIN does not simply need more Instagram posts. It needs a consistent content system that educates its audience, builds relationships and supports sales.\n\nThis 5-page audit covers 6 key findings, visual brand recommendations, a 5-pillar content strategy, and a structured 7-day weekly content calendar.`
  },
  {
    id: "precia-hq-calendar",
    client: "PRECIA HQ",
    category: "operations",
    categoryLabel: "Content Operations",
    title: "PRECIA HQ — Monthly Content Calendar & Pillar Engine",
    chips: { client: "PRECIA HQ", count: "Notion Calendar" },
    coverImage: "assets/images/content_calendar/precia_hq_content_plan.png",
    alt: "PRECIA HQ Monthly Content Calendar in Notion showing December 2026 posts and pillars",
    summary: "A full-month Notion calendar database mapping every post from concept to scheduled status, colour-coded by strategic pillar (Get noticed, Build trust, Get the yes, Behind the scenes).",
    objective: "Give founders and creative teams a single visual calendar view where every post's status, publish date, and strategic pillar is immediately clear.",
    caption: `Every post from idea to posted — mapped across a full month so your brand never scrambles for what to publish next.\n\n#contentcalendar #notionforbusiness #socialmediamanager #contentstrategy #brandconsistency`,
    slides: [
      {
        src: "assets/images/content_calendar/precia_hq_content_plan.png",
        title: "PRECIA HQ — Monthly Calendar View",
        description: "December 2026 Notion calendar view organising posts across Get noticed, Build trust, Get the yes, and Behind the scenes pillars."
      }
    ]
  },
  {
    id: "instagram-30-day-plan",
    client: "PRECIA Strategy",
    category: "operations",
    categoryLabel: "30-Day Growth System",
    title: "30-Day Instagram Growth Plan — Content Database",
    chips: { client: "PRECIA Strategy", count: "30-Day System" },
    coverImage: "assets/images/content_calendar/instagram_30_day_growth_plan.jpg",
    alt: "30-Day Instagram Growth Plan Notion database with hooks, formats, CTAs, and pillars",
    summary: "A value-first 30-day Instagram content database tracking post ideas, hooks, formats (Reel, Carousel, Stories, Static, Live), captions, CTAs, and growth pillars.",
    objective: "Systematize daily Instagram growth by pairing every content idea with a scroll-stopping hook, clear format, intentional CTA, and measurable pillar (Educate, Connect, Entertain, Inspire, Convert).",
    caption: `A 30-day Instagram growth system built around hooks, formats, and clear CTAs — turning consistent posting into measurable audience growth.\n\n#instagramgrowth #contentplan #socialmediastrategy #notiondatabase #contentcreation`,
    slides: [
      {
        src: "assets/images/content_calendar/instagram_30_day_growth_plan.jpg",
        title: "30-Day Instagram Growth Plan Database",
        description: "Structured Notion table mapping 30 days of content across Hook, Format, Caption/Key Points, CTA, and Strategic Pillar."
      }
    ]
  }
];

/**
 * 5. BRANDS CONFIG
 * Verified client brands and internal operations.
 */
const BRANDS = [
  { name: "Noble & Precious", category: "Waterproof Jewellery (Australia)" },
  { name: "Skin Virtue", category: "Dermatological Skincare Systems" },
  { name: "NŪRA SKIN", category: "Skincare Audit & Content Strategy" },
  { name: "PRECIA", category: "Social Strategy & Operations" }
];

/**
 * 6. PACKAGES & PRICING CONFIG
 * Easily adjust pricing, descriptions, and features from this single object.
 */
const PRICING_CONFIG = [
  {
    tier: "Starter",
    title: "Essential Content",
    description: "For brands that want a consistent, professional Instagram presence.",
    price: "$350",
    period: "/ month",
    isHighlighted: false,
    badge: null,
    features: [
      "12 custom-designed feed graphics",
      "Captions and 5 relevant hashtags",
      "Monthly content calendar",
      "One-page monthly report"
    ],
    buttonText: "Get Started",
    buttonLink: "#contact"
  },
  {
    tier: "Growth",
    title: "Brand Growth",
    description: "For brands that want a stronger content strategy and more engaging visuals.",
    price: "$500",
    period: "/ month",
    isHighlighted: true,
    badge: "Recommended Choice",
    features: [
      "12 posts a month, including carousels and reels",
      "Captions and 5 relevant hashtags",
      "Monthly content calendar",
      "Community and DM replies",
      "Bi-weekly one-page analytics snapshot"
    ],
    buttonText: "Book a free call",
    buttonLink: "https://calendly.com/precia096/30min",
    external: true
  },
  {
    tier: "Premium",
    title: "Complete Support",
    description: "For brands that want full content creation, planning and design.",
    price: "$850",
    period: "/ month",
    isHighlighted: false,
    badge: null,
    features: [
      "Everything in Brand Growth",
      "Up to 20 posts a month (carousels and reels)",
      "Weekly Story ideas",
      "Reel editing",
      "Priority replies in your Notion board"
    ],
    buttonText: "Get Started",
    buttonLink: "#contact"
  }
];

/**
 * 7. TESTIMONIALS CONFIG
 * Add client testimonial objects here. Section hides automatically when empty.
 * Format: { rating: 5, quote: "...", author: "...", business: "..." }
 */
const TESTIMONIALS = [
  // Uncomment and populate with real client testimonials:
  // {
  //   rating: 5,
  //   quote: "Precious brought intentionality and elevated beauty to our social channels.",
  //   author: "Client Name",
  //   business: "Founder, Studio Name"
  // }
];

/* ==========================================================================
   INITIALIZATION ON DOM READY
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  // 1. Render all dynamic cards into the DOM first
  renderWorkGallery();
  renderBrandsSection();
  renderPricingCards();
  renderTestimonialsSection();

  // 2. Initialize navigation, filters, form, and lightbox
  initMobileNavigation();
  initStickyHeaderScroll();
  initWorkFilters();
  initContactForm();
  initLightbox();

  // 3. Initialize motion and 3D systems across all rendered DOM elements
  initAmbientCanvas();
  init3DTilt();
  initScrollReveals();
  initMagneticButtons();
});

/* ==========================================================================
   MOBILE NAVIGATION
   ========================================================================== */

function initMobileNavigation() {
  const menuToggle = document.getElementById("menu-toggle");
  const mobileNav = document.getElementById("mobile-nav");
  const mobileLinks = document.querySelectorAll(".mobile-nav-link, .mobile-nav-action a");

  if (!menuToggle || !mobileNav) return;

  function toggleMenu(open) {
    const shouldOpen = typeof open === "boolean" ? open : !mobileNav.classList.contains("is-open");
    menuToggle.setAttribute("aria-expanded", shouldOpen ? "true" : "false");
    mobileNav.setAttribute("aria-hidden", shouldOpen ? "false" : "true");

    if (shouldOpen) {
      mobileNav.classList.add("is-open");
    } else {
      mobileNav.classList.remove("is-open");
    }
  }

  menuToggle.addEventListener("click", () => toggleMenu());

  // Close on mobile link tap
  mobileLinks.forEach(link => {
    link.addEventListener("click", () => {
      toggleMenu(false);
    });
  });

  // Close on Esc key
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && mobileNav.classList.contains("is-open")) {
      toggleMenu(false);
      menuToggle.focus();
    }
  });

  // Close when clicking outside header
  document.addEventListener("click", (e) => {
    if (!mobileNav.contains(e.target) && !menuToggle.contains(e.target) && mobileNav.classList.contains("is-open")) {
      toggleMenu(false);
    }
  });
}

/* ==========================================================================
   STICKY HEADER SCROLL SHADOW
   ========================================================================== */

function initStickyHeaderScroll() {
  const header = document.getElementById("site-header");
  if (!header) return;

  const onScroll = () => {
    if (window.scrollY > 20) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}

/* ==========================================================================
   4. WORK GALLERY, FILTERS & MULTI-SLIDE CASE STUDY LIGHTBOX
   ========================================================================== */

let currentFilter = "all";
let currentProjectIndex = 0;
let currentSlideIndex = 0;
let currentVariant = "ivory";
let lastFocusedElement = null;

function initWorkFilters() {
  const filterBtns = document.querySelectorAll(".work-filter-btn");
  if (!filterBtns.length) return;

  filterBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      filterBtns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      currentFilter = btn.dataset.filter || "all";
      renderWorkGallery();
    });
  });
}

function renderWorkGallery() {
  const workGrid = document.getElementById("work-grid");
  if (!workGrid) return;

  workGrid.innerHTML = "";

  const filteredProjects = currentFilter === "all"
    ? WORK_PROJECTS
    : WORK_PROJECTS.filter(p => p.category === currentFilter);

  filteredProjects.forEach((project, idx) => {
    const origIndex = WORK_PROJECTS.findIndex(p => p.id === project.id);
    const card = document.createElement("div");
    const isFeatured = filteredProjects.length % 2 === 1 && idx === 0;
    card.className = `work-card${isFeatured ? " work-card-featured" : ""}`;
    card.dataset.tilt = "";
    card.dataset.reveal = "zoom-3d";
    card.setAttribute("role", "button");
    card.setAttribute("tabindex", "0");
    card.setAttribute("aria-label", `View case study for ${project.title}`);
    card.dataset.index = origIndex;

    const clientChip = project.chips ? `<span class="work-card-client-tag">${project.chips.client}</span>` : "";
    const countChip = project.chips ? `<span class="work-card-count-tag">${project.chips.count}</span>` : "";
    const mediaHtml = project.coverType === "pdf"
      ? `
        <div class="work-screenshot-frame work-pdf-sheet">
          <div class="work-pdf-sheet-head">
            <span class="work-pdf-sheet-title">NŪRA SKIN: Social Media Audit &amp; Content Strategy</span>
            <span class="work-pdf-sheet-meta">Industry: Skincare &amp; Beauty | Platform: Instagram | 5 Pages</span>
          </div>
          <div class="work-pdf-sheet-body">
            <p class="work-pdf-sheet-sec">1. Executive Summary</p>
            <p class="work-pdf-sheet-text">NŪRA SKIN has an attractive product offering, but its Instagram presence lacks the structure needed to turn attention into trust and sales. This audit proposes a 5-pillar content system and weekly calendar.</p>
            <p class="work-pdf-sheet-sec">2. Introduction &amp; Target Audience</p>
            <p class="work-pdf-sheet-text">Designed for gentle skincare routines across cleansers, moisturisers, serums, and sunscreen — tailored for skincare beginners and beauty enthusiasts aged 20–40.</p>
          </div>
        </div>
      `
      : `
        <div class="work-screenshot-frame">
          <img src="${project.coverImage}" alt="${project.alt}" class="work-img" loading="lazy">
        </div>
      `;
    const ctaText = project.pdfUrl ? "View Strategy PDF &rarr;" : "Explore Case Study &amp; Slides &rarr;";

    card.innerHTML = `
      <div class="work-img-container">
        ${mediaHtml}
      </div>
      <div class="work-card-info">
        <div class="work-card-meta">
          <span class="work-card-category">${project.categoryLabel || project.category}</span>
          ${clientChip}
        </div>
        <h3 class="work-card-title">${project.title}</h3>
        <p class="work-card-summary">${project.summary}</p>
        <div class="work-card-footer">
          ${countChip}
          <span class="work-card-cta">
            ${ctaText}
          </span>
        </div>
      </div>
    `;

    // Click & Keyboard Enter/Space to open lightbox
    card.addEventListener("click", () => openLightbox(origIndex, card));
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openLightbox(origIndex, card);
      }
    });

    workGrid.appendChild(card);
    if (typeof attachCardTilt === "function") {
      attachCardTilt(card);
    }
    if (typeof observeReveal === "function") {
      observeReveal(card);
    } else {
      card.classList.add("is-revealed");
    }
  });
}

function getActiveProjectSlides(project) {
  if (!project) return [];
  if (project.variants) {
    const variantData = project.variants[currentVariant] || project.variants.ivory || Object.values(project.variants)[0];
    return variantData.slides || [];
  }
  return project.slides || [];
}

function initLightbox() {
  const modal = document.getElementById("work-lightbox");
  const overlay = document.getElementById("lightbox-overlay");
  const closeBtn = document.getElementById("lightbox-close");
  const prevBtn = document.getElementById("lightbox-prev");
  const nextBtn = document.getElementById("lightbox-next");
  const projectNavPrev = document.getElementById("project-nav-prev");
  const projectNavNext = document.getElementById("project-nav-next");
  const variantBtnIvory = document.getElementById("variant-btn-ivory");
  const variantBtnNoir = document.getElementById("variant-btn-noir");
  const strategyToggleBtn = document.getElementById("lightbox-toggle-strategy");
  const strategyContent = document.getElementById("lightbox-strategy-content");

  if (!modal) return;

  if (overlay) overlay.addEventListener("click", closeLightbox);
  if (closeBtn) closeBtn.addEventListener("click", closeLightbox);

  if (prevBtn) prevBtn.addEventListener("click", showPrevSlide);
  if (nextBtn) nextBtn.addEventListener("click", showNextSlide);

  if (projectNavPrev) projectNavPrev.addEventListener("click", showPrevProject);
  if (projectNavNext) projectNavNext.addEventListener("click", showNextProject);

  if (variantBtnIvory) {
    variantBtnIvory.addEventListener("click", () => switchVariant("ivory"));
  }
  if (variantBtnNoir) {
    variantBtnNoir.addEventListener("click", () => switchVariant("noir"));
  }

  if (strategyToggleBtn && strategyContent) {
    strategyToggleBtn.addEventListener("click", () => {
      const isExpanded = strategyToggleBtn.getAttribute("aria-expanded") === "true";
      strategyToggleBtn.setAttribute("aria-expanded", !isExpanded ? "true" : "false");
      strategyContent.hidden = isExpanded;
    });
  }

  document.addEventListener("keydown", (e) => {
    if (!modal.classList.contains("is-open")) return;

    if (e.key === "Escape") {
      closeLightbox();
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      showPrevSlide();
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      showNextSlide();
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      showPrevProject();
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      showNextProject();
    } else if (e.key === "Tab") {
      trapFocus(e, modal);
    }
  });
}

function openLightbox(index, triggerElement) {
  const modal = document.getElementById("work-lightbox");
  if (!modal || !WORK_PROJECTS[index]) return;

  lastFocusedElement = triggerElement || document.activeElement;
  currentProjectIndex = index;
  currentSlideIndex = 0;
  currentVariant = "ivory";

  // Reset strategy drawer collapsed
  const strategyToggleBtn = document.getElementById("lightbox-toggle-strategy");
  const strategyContent = document.getElementById("lightbox-strategy-content");
  if (strategyToggleBtn) strategyToggleBtn.setAttribute("aria-expanded", "false");
  if (strategyContent) strategyContent.hidden = true;

  updateLightboxContent();

  modal.classList.add("is-open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";

  setTimeout(() => {
    const closeBtn = document.getElementById("lightbox-close");
    if (closeBtn) closeBtn.focus();
  }, 100);
}

function closeLightbox() {
  const modal = document.getElementById("work-lightbox");
  if (!modal) return;

  modal.classList.remove("is-open");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";

  if (lastFocusedElement) {
    lastFocusedElement.focus();
  }
}

function updateLightboxContent() {
  const project = WORK_PROJECTS[currentProjectIndex];
  if (!project) return;

  const slides = getActiveProjectSlides(project);
  if (currentSlideIndex >= slides.length) currentSlideIndex = 0;
  if (currentSlideIndex < 0) currentSlideIndex = Math.max(0, slides.length - 1);
  const currentSlide = slides[currentSlideIndex] || {};

  // Header meta
  const clientEl = document.getElementById("lightbox-client");
  const categoryEl = document.getElementById("lightbox-category");
  if (clientEl) clientEl.textContent = project.client;
  if (categoryEl) categoryEl.textContent = project.categoryLabel || project.category;

  // Variant selector
  const variantSelector = document.getElementById("lightbox-variant-selector");
  const variantBtnIvory = document.getElementById("variant-btn-ivory");
  const variantBtnNoir = document.getElementById("variant-btn-noir");
  if (variantSelector) {
    if (project.variants) {
      variantSelector.style.display = "flex";
      if (variantBtnIvory) {
        variantBtnIvory.classList.toggle("active", currentVariant === "ivory");
      }
      if (variantBtnNoir) {
        variantBtnNoir.classList.toggle("active", currentVariant === "noir");
      }
    } else {
      variantSelector.style.display = "none";
    }
  }

  // Image or PDF display
  const imgContainer = document.querySelector(".lightbox-image-container");
  const imgEl = document.getElementById("lightbox-img");
  const prevBtn = document.getElementById("lightbox-prev");
  const nextBtn = document.getElementById("lightbox-next");
  const counterEl = document.getElementById("lightbox-counter");
  const dotsEl = document.getElementById("lightbox-dots");

  // Clean up any previous PDF frame
  const existingPdfWrap = document.getElementById("lightbox-pdf-wrap");
  if (existingPdfWrap) existingPdfWrap.remove();

  if (project.pdfUrl && imgContainer) {
    if (imgEl) imgEl.style.display = "none";
    if (prevBtn) prevBtn.style.display = "none";
    if (nextBtn) nextBtn.style.display = "none";
    if (counterEl) counterEl.textContent = "5-Page Strategy Document (PDF)";
    if (dotsEl) {
      dotsEl.innerHTML = `<a href="${project.pdfUrl}" target="_blank" rel="noopener" class="lightbox-pdf-open-link">Open Full PDF &#8599;</a>`;
    }

    const pdfWrap = document.createElement("div");
    pdfWrap.id = "lightbox-pdf-wrap";
    pdfWrap.className = "lightbox-pdf-wrap";
    pdfWrap.innerHTML = `<iframe src="${project.pdfUrl}#view=FitH" title="${project.title}" class="lightbox-pdf-frame"></iframe>`;
    imgContainer.appendChild(pdfWrap);
  } else {
    if (imgEl) imgEl.style.display = "block";
    if (prevBtn) prevBtn.style.display = slides.length > 1 ? "flex" : "none";
    if (nextBtn) nextBtn.style.display = slides.length > 1 ? "flex" : "none";

    if (imgEl && currentSlide.src) {
      imgEl.style.opacity = "0.5";
      imgEl.src = currentSlide.src;
      imgEl.alt = currentSlide.title || project.title;
      imgEl.onload = () => { imgEl.style.opacity = "1"; };
    }

    if (counterEl) {
      counterEl.textContent = `Slide ${currentSlideIndex + 1} of ${slides.length}`;
    }

    if (dotsEl) {
      dotsEl.innerHTML = "";
      slides.forEach((_, sIdx) => {
        const dot = document.createElement("button");
        dot.type = "button";
        dot.className = `lightbox-dot ${sIdx === currentSlideIndex ? "active" : ""}`;
        dot.setAttribute("aria-label", `Go to slide ${sIdx + 1}`);
        dot.addEventListener("click", () => {
          currentSlideIndex = sIdx;
          updateLightboxContent();
        });
        dotsEl.appendChild(dot);
      });
    }
  }

  // Drawer Title and Slide Description
  const titleEl = document.getElementById("lightbox-title");
  const descEl = document.getElementById("lightbox-slide-desc");
  if (titleEl) {
    titleEl.textContent = currentSlide.title ? `${currentSlide.title}` : project.title;
  }
  if (descEl) {
    descEl.textContent = currentSlide.description || project.summary;
  }

  // Strategy & Objective Drawer Content
  const strategyTextEl = document.getElementById("lightbox-strategy-text");
  const strategyCaptionEl = document.getElementById("lightbox-strategy-caption");
  if (strategyTextEl) {
    strategyTextEl.textContent = project.objective || project.summary;
  }
  if (strategyCaptionEl) {
    strategyCaptionEl.textContent = project.caption || "No additional caption notes.";
  }

  // Project navigation labels
  const prevProjIdx = (currentProjectIndex - 1 + WORK_PROJECTS.length) % WORK_PROJECTS.length;
  const nextProjIdx = (currentProjectIndex + 1) % WORK_PROJECTS.length;
  const prevProjTitle = document.getElementById("project-nav-prev-title");
  const nextProjTitle = document.getElementById("project-nav-next-title");
  if (prevProjTitle) prevProjTitle.textContent = WORK_PROJECTS[prevProjIdx].title.split("—")[0].trim();
  if (nextProjTitle) nextProjTitle.textContent = WORK_PROJECTS[nextProjIdx].title.split("—")[0].trim();
}

function showPrevSlide() {
  const project = WORK_PROJECTS[currentProjectIndex];
  const slides = getActiveProjectSlides(project);
  if (!slides.length) return;
  currentSlideIndex = (currentSlideIndex - 1 + slides.length) % slides.length;
  updateLightboxContent();
}

function showNextSlide() {
  const project = WORK_PROJECTS[currentProjectIndex];
  const slides = getActiveProjectSlides(project);
  if (!slides.length) return;
  currentSlideIndex = (currentSlideIndex + 1) % slides.length;
  updateLightboxContent();
}

function switchVariant(variantKey) {
  if (currentVariant === variantKey) return;
  currentVariant = variantKey;
  currentSlideIndex = 0;
  updateLightboxContent();
}

function showPrevProject() {
  currentProjectIndex = (currentProjectIndex - 1 + WORK_PROJECTS.length) % WORK_PROJECTS.length;
  currentSlideIndex = 0;
  updateLightboxContent();
}

function showNextProject() {
  currentProjectIndex = (currentProjectIndex + 1) % WORK_PROJECTS.length;
  currentSlideIndex = 0;
  updateLightboxContent();
}

function trapFocus(e, modalElement) {
  const focusables = modalElement.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])');
  if (focusables.length === 0) return;

  const first = focusables[0];
  const last = focusables[focusables.length - 1];

  if (e.shiftKey && document.activeElement === first) {
    e.preventDefault();
    last.focus();
  } else if (!e.shiftKey && document.activeElement === last) {
    e.preventDefault();
    first.focus();
  }
}

/* ==========================================================================
   5. BRANDS SECTION
   If array is empty, hide the brands section automatically.
   ========================================================================== */

function renderBrandsSection() {
  const brandsSection = document.getElementById("brands");
  const brandsGrid = document.getElementById("brands-grid");

  if (!brandsSection) return;

  if (!Array.isArray(BRANDS) || BRANDS.length === 0) {
    brandsSection.style.display = "none";
    return;
  }

  brandsSection.style.display = "block";
  if (!brandsGrid) return;

  brandsGrid.innerHTML = "";
  BRANDS.forEach(brand => {
    const badge = document.createElement("div");
    badge.className = "brand-badge";
    badge.innerHTML = `
      <span class="brand-badge-name">${brand.name}</span>
      ${brand.category ? `<span class="brand-badge-type">${brand.category}</span>` : ""}
    `;
    brandsGrid.appendChild(badge);
  });
}

/* ==========================================================================
   6. PACKAGES & PRICING CARDS
   ========================================================================== */

function renderPricingCards() {
  const pricingGrid = document.getElementById("pricing-grid");
  if (!pricingGrid) return;

  pricingGrid.innerHTML = "";

  PRICING_CONFIG.forEach(pkg => {
    const card = document.createElement("div");
    const isPlum = pkg.isHighlighted;
    card.className = `pricing-card ${isPlum ? "pricing-card-plum" : "pricing-card-ivory"}`;
    card.dataset.tilt = "";
    card.dataset.reveal = "zoom-3d";

    const badgeHtml = pkg.badge ? `<div class="pricing-badge">${pkg.badge}</div>` : "";

    const featuresHtml = pkg.features.map(feat => `
      <li class="pricing-feature-item">
        <span class="feature-check">&#10003;</span>
        <span>${feat}</span>
      </li>
    `).join("");

    const buttonClass = isPlum ? "btn btn-primary-light btn-full" : "btn btn-outline-plum btn-full";
    const externalAttrs = pkg.external ? ' target="_blank" rel="noopener"' : "";

    card.innerHTML = `
      ${badgeHtml}
      <div class="pricing-card-top">
        <span class="pricing-tier-tag">${pkg.tier}</span>
        <h3 class="pricing-card-title">${pkg.title}</h3>
        <p class="pricing-card-description">${pkg.description}</p>
        <div class="pricing-slot">
          <span class="pricing-amount">${pkg.price}</span>
          <span class="pricing-period">${pkg.period}</span>
        </div>
        <ul class="pricing-features-list">
          ${featuresHtml}
        </ul>
      </div>
      <div class="pricing-card-action">
        <a href="${pkg.buttonLink}"${externalAttrs} class="${buttonClass}">
          ${pkg.buttonText}
        </a>
      </div>
    `;

    pricingGrid.appendChild(card);
    if (typeof attachCardTilt === "function") {
      attachCardTilt(card);
    }
    if (typeof observeReveal === "function") {
      observeReveal(card);
    } else {
      card.classList.add("is-revealed");
    }
  });
}

/* ==========================================================================
   7. TESTIMONIALS SECTION
   If array is empty, hide the testimonials section automatically.
   ========================================================================== */

function renderTestimonialsSection() {
  const section = document.getElementById("testimonials");
  const grid = document.getElementById("testimonials-grid");

  if (!section) return;

  if (!Array.isArray(TESTIMONIALS) || TESTIMONIALS.length === 0) {
    section.style.display = "none";
    return;
  }

  section.style.display = "block";
  if (!grid) return;

  grid.innerHTML = "";
  TESTIMONIALS.forEach(t => {
    const card = document.createElement("div");
    card.className = "testimonial-card";
    const starCount = t.rating || 5;
    const stars = "★".repeat(starCount);

    card.innerHTML = `
      <div>
        <div class="testimonial-stars" aria-label="${starCount} out of 5 stars">${stars}</div>
        <p class="testimonial-quote">"${t.quote}"</p>
      </div>
      <div class="testimonial-author">
        <p class="author-name">${t.author}</p>
        <p class="author-business">${t.business}</p>
      </div>
    `;
    grid.appendChild(card);
  });
}

/* ==========================================================================
   9. CONTACT FORM VALIDATION & SUBMISSION
   ========================================================================== */

function initContactForm() {
  const form = document.getElementById("contact-form");
  if (!form) return;

  const submitBtn = document.getElementById("form-submit-btn");
  const statusDiv = document.getElementById("form-status");

  // Input references
  const nameInput = document.getElementById("form-name");
  const emailInput = document.getElementById("form-email");
  const projectInput = document.getElementById("form-project");

  // Inline error containers
  const nameError = document.getElementById("name-error");
  const emailError = document.getElementById("email-error");
  const projectError = document.getElementById("project-error");

  // Validate on input
  nameInput.addEventListener("input", () => validateField(nameInput, nameError, "Please enter your name."));
  emailInput.addEventListener("input", () => validateEmail(emailInput, emailError));
  projectInput.addEventListener("input", () => validateField(projectInput, projectError, "Please describe your project."));

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    clearStatus(statusDiv);

    // Run full client validation
    const isNameValid = validateField(nameInput, nameError, "What's your name? (Required)");
    const isEmailValid = validateEmail(emailInput, emailError);
    const isProjectValid = validateField(projectInput, projectError, "Tell me a little about your project. (Required)");

    if (!isNameValid || !isEmailValid || !isProjectValid) {
      if (!isNameValid) nameInput.focus();
      else if (!isEmailValid) emailInput.focus();
      else projectInput.focus();
      return;
    }

    // Check honeypot field (_gotcha)
    const honeypot = document.getElementById("contact-hp") || form.querySelector('input[name="_gotcha"]');
    if (honeypot && honeypot.value.trim() !== "") {
      // Silently discard spam bot submission
      showSuccess(statusDiv, form);
      return;
    }

    // Check if Formspree endpoint is configured
    if (!FORM_ENDPOINT || FORM_ENDPOINT.includes("YOUR_FORM_ID")) {
      showConfigError(statusDiv);
      return;
    }

    // Submit with fetch to Formspree
    setLoading(submitBtn, true);

    try {
      const formData = new FormData(form);
      const response = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: {
          "Accept": "application/json"
        },
        body: formData
      });

      if (response.ok) {
        showSuccess(statusDiv, form);
      } else {
        const errorData = await response.json().catch(() => null);
        showSubmissionError(statusDiv, errorData ? errorData.error : null);
      }
    } catch (err) {
      showSubmissionError(statusDiv, err.message);
    } finally {
      setLoading(submitBtn, false);
    }
  });
}

function validateField(input, errorElement, message) {
  if (!input.value.trim()) {
    input.classList.add("is-invalid");
    errorElement.textContent = message;
    errorElement.classList.add("is-visible");
    return false;
  }
  input.classList.remove("is-invalid");
  errorElement.textContent = "";
  errorElement.classList.remove("is-visible");
  return true;
}

function validateEmail(input, errorElement) {
  const val = input.value.trim();
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!val) {
    input.classList.add("is-invalid");
    errorElement.textContent = "What's your email address? (Required)";
    errorElement.classList.add("is-visible");
    return false;
  }
  if (!emailRegex.test(val)) {
    input.classList.add("is-invalid");
    errorElement.textContent = "Please enter a valid email address.";
    errorElement.classList.add("is-visible");
    return false;
  }
  input.classList.remove("is-invalid");
  errorElement.textContent = "";
  errorElement.classList.remove("is-visible");
  return true;
}

function setLoading(btn, isLoading) {
  if (!btn) return;
  btn.disabled = isLoading;
  if (isLoading) {
    btn.classList.add("is-loading");
  } else {
    btn.classList.remove("is-loading");
  }
}

function clearStatus(statusDiv) {
  if (!statusDiv) return;
  statusDiv.className = "form-status";
  statusDiv.innerHTML = "";
}

function showSuccess(statusDiv, form) {
  if (!statusDiv) return;
  statusDiv.className = "form-status is-visible is-success";
  statusDiv.innerHTML = "<p>Thank you. Your message has been sent. I'll get back to you soon.</p>";
  form.reset();
}

function showConfigError(statusDiv) {
  if (!statusDiv) return;
  statusDiv.className = "form-status is-visible is-error";
  statusDiv.innerHTML = `
    <p>Form submission is currently being set up. Please contact Precious directly at <a href="mailto:starex942@gmail.com">starex942@gmail.com</a>.</p>
  `;
}

function showSubmissionError(statusDiv, customMessage) {
  if (!statusDiv) return;
  statusDiv.className = "form-status is-visible is-error";
  statusDiv.innerHTML = `
    <p>Unable to send your message right now. Please reach out directly to <a href="mailto:starex942@gmail.com">starex942@gmail.com</a>.</p>
  `;
}

/* ==========================================================================
   3D MOTION UI ENGINES (Ambient Canvas, 3D Tilt & Parallax, Scroll Reveals)
   ========================================================================== */

/**
 * 1. 3D AMBIENT MOTION CANVAS
 * Floating particle constellation with 3D depth and mouse responsiveness.
 */
function initAmbientCanvas() {
  const canvas = document.getElementById("ambient-canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    canvas.style.display = "none";
    return;
  }

  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);

  window.addEventListener("resize", () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });

  const particles = [];
  const particleCount = Math.min(38, Math.floor((width * height) / 30000));

  // Brand palette ambient particles: Cloud, Oat, Camel, and Burnt Coral
  const colors = [
    { r: 198, g: 111, b: 85 },  // Burnt Coral
    { r: 184, g: 149, b: 112 }, // Camel
    { r: 232, g: 221, b: 204 }, // Oat
    { r: 247, g: 245, b: 240 }  // Cloud
  ];

  for (let i = 0; i < particleCount; i++) {
    particles.push({
      x: Math.random() * width,
      y: Math.random() * height,
      z: Math.random() * 0.85 + 0.15,
      radius: Math.random() * 2.6 + 1.2,
      vx: (Math.random() - 0.5) * 0.32,
      vy: (Math.random() - 0.5) * 0.32,
      color: colors[Math.floor(Math.random() * colors.length)],
      baseAlpha: Math.random() * 0.4 + 0.18,
      pulseSpeed: Math.random() * 0.02 + 0.01,
      pulseVal: Math.random() * Math.PI
    });
  }

  let mouseX = width / 2;
  let mouseY = height / 2;
  let targetMouseX = mouseX;
  let targetMouseY = mouseY;

  window.addEventListener("mousemove", (e) => {
    targetMouseX = e.clientX;
    targetMouseY = e.clientY;
  }, { passive: true });

  let isTabVisible = true;
  document.addEventListener("visibilitychange", () => {
    isTabVisible = !document.hidden;
  });

  function render() {
    if (!isTabVisible) {
      requestAnimationFrame(render);
      return;
    }

    ctx.clearRect(0, 0, width, height);

    // Smooth lerp mouse coordinates
    mouseX += (targetMouseX - mouseX) * 0.04;
    mouseY += (targetMouseY - mouseY) * 0.04;
    const normX = (mouseX / width - 0.5) * 2;
    const normY = (mouseY / height - 0.5) * 2;

    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      p.x += p.vx * p.z;
      p.y += p.vy * p.z;
      p.pulseVal += p.pulseSpeed;

      // Wrap around edges
      if (p.x < -20) p.x = width + 20;
      if (p.x > width + 20) p.x = -20;
      if (p.y < -20) p.y = height + 20;
      if (p.y > height + 20) p.y = -20;

      // Parallax 3D shift relative to cursor
      const drawX = p.x + normX * p.z * 36;
      const drawY = p.y + normY * p.z * 36;
      const alpha = p.baseAlpha + Math.sin(p.pulseVal) * 0.12;

      ctx.beginPath();
      const r = p.radius * p.z;
      ctx.arc(drawX, drawY, Math.max(0.8, r), 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${p.color.r}, ${p.color.g}, ${p.color.b}, ${Math.max(0, alpha)})`;
      ctx.shadowBlur = p.radius * 3.5;
      ctx.shadowColor = `rgba(${p.color.r}, ${p.color.g}, ${p.color.b}, 0.5)`;
      ctx.fill();
    }

    requestAnimationFrame(render);
  }

  requestAnimationFrame(render);
}

/**
 * 2. 3D TILT WITH SPECULAR GLARE & MULTI-PLANE PARALLAX
 */
function init3DTilt() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  if (window.matchMedia("(pointer: coarse)").matches) return;

  const tiltElements = document.querySelectorAll("[data-tilt]");
  tiltElements.forEach(attachCardTilt);
}

function attachCardTilt(el) {
  if (!el || el._hasTilt) return;
  if (window.matchMedia("(pointer: coarse)").matches) return;
  el._hasTilt = true;

  // Insert specular glare sheen if not present
  let glare = el.querySelector(".tilt-glare");
  if (!glare) {
    glare = document.createElement("div");
    glare.className = "tilt-glare";
    glare.setAttribute("aria-hidden", "true");
    el.appendChild(glare);
  }

  let rect = el.getBoundingClientRect();
  let rafId = null;
  let targetRotX = 0;
  let targetRotY = 0;
  let currentRotX = 0;
  let currentRotY = 0;

  const depthElements = el.querySelectorAll("[data-depth]");

  const updateCard = () => {
    currentRotX += (targetRotX - currentRotX) * 0.12;
    currentRotY += (targetRotY - currentRotY) * 0.12;

    el.style.transform = `perspective(1100px) rotateX(${currentRotX.toFixed(2)}deg) rotateY(${currentRotY.toFixed(2)}deg) translateZ(8px)`;

    depthElements.forEach(child => {
      const depth = parseFloat(child.dataset.depth) || 0.3;
      const tx = -(currentRotY / 12) * depth * 32;
      const ty = (currentRotX / 12) * depth * 32;
      const tz = depth * 40;
      child.style.transform = `translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, ${tz.toFixed(1)}px)`;
    });

    if (Math.abs(targetRotX - currentRotX) > 0.05 || Math.abs(targetRotY - currentRotY) > 0.05) {
      rafId = requestAnimationFrame(updateCard);
    } else {
      rafId = null;
    }
  };

  el.addEventListener("mouseenter", () => {
    rect = el.getBoundingClientRect();
  });

  el.addEventListener("mousemove", (e) => {
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const normX = (x / rect.width - 0.5) * 2;
    const normY = (y / rect.height - 0.5) * 2;

    const maxTilt = 8.5;
    targetRotY = normX * maxTilt;
    targetRotX = -normY * maxTilt;

    // Specular glare coords
    const pctX = (x / rect.width) * 100;
    const pctY = (y / rect.height) * 100;
    el.style.setProperty("--glare-x", `${pctX}%`);
    el.style.setProperty("--glare-y", `${pctY}%`);

    if (!rafId) {
      rafId = requestAnimationFrame(updateCard);
    }
  });

  el.addEventListener("mouseleave", () => {
    targetRotX = 0;
    targetRotY = 0;
    if (!rafId) {
      rafId = requestAnimationFrame(updateCard);
    }
    depthElements.forEach(child => {
      child.style.transform = "";
    });
  });
}

/**
 * 3. SCROLL-DRIVEN 3D TEXT & SECTION FLOAT-INS
 */
let revealObserver = null;

function observeReveal(el) {
  if (!el) return;
  if (!revealObserver || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    el.classList.add("is-revealed");
    return;
  }
  revealObserver.observe(el);

  // Safety fallback: if element enters viewport or observer triggers late, ensure it reveals
  setTimeout(() => {
    if (el && !el.classList.contains("is-revealed")) {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight + 150) {
        el.classList.add("is-revealed");
      }
    }
  }, 350);
}

function initScrollReveals() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    document.querySelectorAll("[data-reveal]").forEach(el => el.classList.add("is-revealed"));
    return;
  }

  revealObserver = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-revealed");
        obs.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.05,
    rootMargin: "0px 0px 80px 0px"
  });

  const revealElements = document.querySelectorAll("[data-reveal]");
  revealElements.forEach(el => revealObserver.observe(el));

  // Check any elements already visible on initial screen
  const checkVisible = () => {
    document.querySelectorAll("[data-reveal]:not(.is-revealed)").forEach(el => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight + 100) {
        el.classList.add("is-revealed");
      }
    });
  };
  checkVisible();
  setTimeout(checkVisible, 200);
}

/**
 * 4. INTERACTIVE MAGNETIC BUTTONS
 */
function initMagneticButtons() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const btns = document.querySelectorAll(".btn, .social-icon-link");

  btns.forEach(btn => {
    let rect = btn.getBoundingClientRect();
    btn.addEventListener("mouseenter", () => {
      rect = btn.getBoundingClientRect();
    });

    btn.addEventListener("mousemove", (e) => {
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      btn.style.transform = `translate(${x * 0.22}px, ${y * 0.22}px) translateZ(6px)`;
    });

    btn.addEventListener("mouseleave", () => {
      btn.style.transform = "translate(0, 0) translateZ(0px)";
    });
  });
}

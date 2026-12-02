/**
 * ============================================================================
 * CLIPI HUB — CENTRALIZED PORTFOLIO CONFIGURATION
 * ============================================================================
 * Edit this single file in VS Code to update:
 * - Site branding, hero intro, and "About What I Do" copy
 * - Category names, slugs/URLs, descriptions, icons, and layouts
 * - Portfolio projects, video file paths, aspect ratios, and descriptions
 * - Contact details, EmailJS keys, and social media links
 *
 * All pages (Home + the 4 individual Category Pages) read dynamically from
 * this configuration. No HTML restructuring required!
 * ============================================================================
 */

window.PORTFOLIO_CONFIG = {
  // 1. BRAND & GLOBAL SETTINGS
  brand: {
    namePrefix: "Clipi",
    nameHighlight: "Hub",
    tagline: "Editing · Motion Design · Graphic Design",
    studioBadge: "creative studio",
    motto: "where creativity meets reality",
    avatarImage: "IMG_0811.PNG", // Existing avatar asset
    drivePortfolioUrl: "https://drive.google.com/drive/folders/1GzezXKxDaRaPYU04GTtnrhAfWD8Z3qLT?usp=share_link",
    copyrightYear: "2025",
    footerNote: "All rights reserved. Built with ❤️ for creators."
  },

  // 2. NAVIGATION LABELS
  navigation: {
    homeLabel: "Home",
    workDropdownLabel: "Styles",
    aboutLabel: "What I Do?",
    contactLabel: "Contact",
    driveButtonLabel: "Full Archive"
  },

  // 3. SECTION 1 — HERO / INTRODUCTION
  hero: {
    badge: "✦ premium creative studio",
    greeting: "Hi, It's",
    brandName: "Clipi Hub",
    rolePrefix: "I'm a",
    typedRoles: [
      "Video Editor",
      "Motion Designer",
      "SaaS Animator",
      "Visual Storyteller"
    ],
    summary:
      "Crafting high-retention edits, fluid SaaS product animations, and dynamic motion graphics that turn raw footage and ideas into unforgettable visual experiences.",
    primaryCta: {
      label: "Explore",
      target: "#explore-work"
    },
    secondaryCta: {
      label: "Let's Talk!",
      target: "#contact"
    }
  },

  // 4. SECTION 2 — ABOUT WHAT I DO
  about: {
    eyebrow: "What I Create",
    title: "Different Styles.",
    titleHighlight: "One Creative Vision.",
    description:
      "Every story demands its own visual rhythm. Whether you're launching a SaaS product, scaling a personal brand, or building a flagship YouTube documentary, I tailor the pacing, sound design, and motion language to match your exact goal.",
    pillars: [
      {
        icon: "fas fa-wand-magic-sparkles",
        title: "Precision Pacing",
        text: "Frame-accurate cuts, seamless masking transitions, and intentional sound design."
      },
      {
        icon: "fas fa-layer-group",
        title: "Apple-Grade Motion",
        text: "Clean UI reveals, 3D depth, and tactile typography engineered for modern brands."
      },
      {
        icon: "fas fa-bullseye",
        title: "Retention-Focused",
        text: "Visual storytelling structured to hook viewers in the first 3 seconds and hold attention."
      }
    ]
  },

  // 5. SECTION 3 — EXPLORE MY WORK (THE 4 DEDICATED CATEGORIES)
  // Rename any category title, slug, description, or add/remove projects right here.
  exploreSection: {
    title: "Explore",
    titleHighlight: "My Work",
    subtitle: "Choose an editing style below to open its dedicated showcase page."
  },

  categories: [
    {
      id: "motion-graphics",
      slug: "motion-graphics", // Used in URL: ?style=motion-graphics & #/motion-graphics
      navLabel: "Motion Graphics",
      title: "Motion Graphics",
      shortTag: "3D · Motion Graphics",
      icon: "fas fa-cube",
      cardPreviewImage: "thumbnail-motion-graphics.png",
      cardDescription:
        "3D icon animation, Motion Graphics, high-energy visuals built to stop the scroll.",
      pageHeroDescription:
        "Bespoke 3D elements, tactile UI physics, and seamless masking transitions designed to elevate brand storytelling and commercial spots.",
      layoutStyle: "dynamic-grid", // Tailored layout for mixed 16:9 and 1:1 motion pieces
      ctaHeading: "Need custom motion graphics for your brand?",
      ctaSubtext: "Let's design bespoke 3D visuals, sequence edits tailored to your vision.",
      projects: [
        {
          id: "mg-1",
          title: "3D Icon Choreography",
          description: "Custom 3D spatial animation, depth compositing, and rhythmic motion flow.",
          videoSrc: "BLINKIT3D.mp4",
          aspect: "9:16",
          featured: true,
          tags: ["3D Motion", "Compositing", "Sound Design"]
        },
        {
          id: "mg-2",
          title: "Seamless Masking Reveal",
          description: "Frame-matched rotoscoping and kinetic scene transitions.",
          videoSrc: "MaskingReveal2.mp4",
          aspect: "16:9",
          featured: true,
          tags: ["Masking", "Transitions", "Visual FX"]
        },
        {
          id: "mg-3",
          title: "Sleek Motion Design",
          description: "Studio lighting simulation and fluid camera movement in 3D space.",
          videoSrc: "CosmosFinal.mp4",
          aspect: "1:1",
          featured: false,
          tags: ["3D Render", "Lighting", "Loop"]
        },
        {
          id: "mg-4",
          title: "Kinetic Typography",
          description: "Bold typographic pacing paired with custom color grading.",
          videoSrc: "Supreme.mp4",
          aspect: "1:1",
          featured: false,
          tags: ["Typography", "Color Grade", "Short-Form"]
        }
      ]
    },
    {
      id: "saas-animations",
      slug: "saas-animations", // Used in URL: ?style=saas-animations & #/saas-animations
      navLabel: "SaaS Animations",
      title: "SaaS Animations",
      shortTag: "Apple-Style UI · Product Demos",
      icon: "fas fa-laptop-code",
      cardPreviewImage: "thumbnail-saas-animations.png",
      cardDescription:
        "Apple-inspired UI animations, crisp product walkthroughs, and launch videos that make software feel effortless.",
      pageHeroDescription:
        "Clean, tactile interface animations inspired by Apple keynotes—turning complex software workflows into intuitive, high-converting launch videos.",
      layoutStyle: "showcase-feature", // Highlights widescreen UI demos first, followed by UI micro-interactions
      ctaHeading: "Launching a new SaaS product or feature?",
      ctaSubtext: "Turn your interface into a sleek, investor- and customer-ready launch film.",
      projects: [
        {
          id: "saas-1",
          title: "SaaS UI Launch Film",
          description: "Smooth 3D camera tilts, cursor choreography, and clean interface highlights.",
          videoSrc: "BeenOn.mp4",
          aspect: "16:9",
          featured: true,
          tags: ["SaaS Launch", "Apple UI Style", "60fps"]
        },
        {
          id: "saas-2",
          title: "Apple-Style UI Showreel",
          description: "Minimalist visual storytelling with glassmorphic layers and crisp typography.",
          videoSrc: "EditorIntroduction.mp4",
          aspect: "16:9",
          featured: true,
          tags: ["UI Animation", "Motion System", "Brand Intro"]
        },
        {
          id: "saas-3",
          title: "Chat GPT Animation",
          description: "Interactive micro-animations demonstrating seamless file workflows.",
          videoSrc: "Chatgptfinalrender2.mp4",
          aspect: "16:9",
          featured: false,
          tags: ["Product Demo", "Micro-UI", "Loop"]
        },
        {
          id: "saas-4",
          title: "Apple Music",
          description: "Fast-paced mobile UI breakdown with tactile spring physics.",
          videoSrc: "Unlocked 2.MP4",
          aspect: "1:1",
          featured: false,
          tags: ["Mobile UI", "Spring Physics", "Promo"]
        }
      ]
    },
    {
      id: "talking-head",
      slug: "talking-head", // Used in URL: ?style=talking-head & #/talking-head
      navLabel: "Talking Head",
      title: "Talking Head",
      shortTag: "High-Retention · Creators · Reels",
      icon: "fas fa-microphone-lines",
      cardPreviewImage: "thumbnail-talking-head.png",
      cardDescription:
        "Sharp jump cuts, dynamic B-roll overlays, kinetic captions, and crisp audio built for founders and creators.",
      pageHeroDescription:
        "High-retention personal brand edits engineered to maximize watch time—combining tight pacing, custom B-roll graphics, and animated subtitles.",
      layoutStyle: "vertical-focus", // Optimized portrait & social storytelling layout
      ctaHeading: "Want talking-head videos that actually hold attention?",
      ctaSubtext: "Send over your raw camera footage and let's transform it into scroll-stopping content.",
      projects: [
        {
          id: "th-1",
          title: "Founder & Creator Retention Edit",
          description: "Tight jump cuts, bespoke visual callouts, dynamic captions, and layered SFX.",
          videoSrc: "Manthan1irl.mp4",
          aspect: "9:16",
          featured: true,
          tags: ["Jump Cuts", "Dynamic Captions", "B-Roll Overlay"]
        },
        {
          id: "th-2",
          title: "Story Pacing",
          description: "Pattern-interrupt motion graphics designed for the crucial opening seconds.",
          videoSrc: "IMG_3540.mp4",
          aspect: "9:16",
          featured: false,
          tags: ["Hook Design", "Pacing", "Visual Storytelling"]
        }
      ]
    },
    {
      id: "long-form-cinematic",
      slug: "long-form-cinematic", // Used in URL: ?style=long-form-cinematic & #/long-form-cinematic
      navLabel: "Long Form / Cinematic",
      title: "Long Form / Cinematic",
      shortTag: "Commercials · Documentaries · Brand Films",
      icon: "fas fa-film",
      cardPreviewImage: "thumbnail-long-form.png",
      cardDescription:
        "Narrative-driven long-form edits, commercial brand films, multi-cam storytelling, and rich cinema color grading.",
      pageHeroDescription:
        "Widescreen storytelling with emotional pacing, multi-cam synchronization, atmospheric sound design, and theatrical color grading.",
      layoutStyle: "cinema-widescreen", // Large theater-style 16:9 cards for flagship films
      ctaHeading: "Have a flagship video or brand commercial in mind?",
      ctaSubtext: "Let's craft a cinematic piece with narrative depth, rich color, and studio sound.",
      projects: [
        {
          id: "lf-1",
          title: "Cinematic with Mograph",
          description: "High-impact widescreen commercial combining narrative pacing, VFX, and cinema color.",
          videoSrc: "finalwithsfx.mp4",
          aspect: "16:9",
          featured: true,
          tags: ["Commercial", "Cinema Color", "Sound Design"]
        },
        {
          id: "lf-2",
          title: "SaaS in Long Duration",
          description: "Synchronized multi-angle storytelling, audio cleanup, and cohesive visual flow.",
          videoSrc: "Plexibly5Saas 2.MP4",
          aspect: "16:9",
          featured: false,
          tags: ["Multi-Cam", "Audio Mastering", "Story Arc"]
        },
        {
          id: "lf-3",
          title: "Motion Graphics",
          description: "End-to-end visual direction blending editorial rhythm with custom motion.",
          videoSrc: "SfxFInalDraft1 2.MP4",
          aspect: "16:9",
          featured: false,
          tags: ["Editorial", "Color Grading", "Direction"]
        }
      ]
    }
  ],

  // 6. CONTACT & SOCIALS
  contact: {
    title: "Let's",
    titleHighlight: "Talk",
    subtitle: "Have a project in mind? Pick your style or drop a message below.",
    infoHeading: "Get In Touch",
    email: "gurmatsingh@gmail.com",
    phoneDisplay: "+91 79736 83168",
    phoneHref: "+917973683168",
    location: "Chandigarh, India",
    emailJs: {
      publicKey: "NRGnCyrIbZXVTWDwq",
      serviceId: "service_yxpowh2",
      templateId: "template_8t4f7kg"
    },
    socials: [
      {
        name: "Instagram",
        icon: "fab fa-instagram",
        url: "https://www.instagram.com/clipihub?igsh=ZG5vNTRrN2Fkb3pq&utm_source=qr"
      },
      {
        name: "X (Twitter)",
        icon: "fab fa-twitter",
        url: "https://x.com/clipihub"
      },
      {
        name: "LinkedIn",
        icon: "fab fa-linkedin-in",
        url: "https://www.linkedin.com/in/clipi-hub-23b498397/"
      },
      {
        name: "GitHub",
        icon: "fab fa-github",
        url: "https://github.com/clipihub"
      }
    ]
  }
};

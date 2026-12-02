/**
 * ============================================================================
 * CLIPI HUB — MODULAR APPLICATION ENGINE & ROUTER
 * ============================================================================
 * Renders the Homepage and all 4 dedicated Category Pages dynamically from
 * `js/config.js`. Supports clean URL routing (?style=<slug> and #/<slug>)
 * so every category has its own dedicated shareable URL and view.
 * ============================================================================
 */

(function () {
  const CFG = window.PORTFOLIO_CONFIG;
  if (!CFG) {
    console.error("PORTFOLIO_CONFIG missing. Ensure js/config.js is loaded first.");
    return;
  }

  let typedInstance = null;

  /* --------------------------------------------------------------------------
   * 1. ROUTE HELPERS (Supports both ?style=<slug> and #/<slug>)
   * -------------------------------------------------------------------------- */
  function getCategoryUrl(slug) {
    return `#/${slug}`;
  }

  function getCurrentRoute() {
    const params = new URLSearchParams(window.location.search);
    const queryStyle = params.get("style");
    if (queryStyle) {
      const match = CFG.categories.find((c) => c.slug === queryStyle);
      if (match) return { page: "category", category: match };
    }

    const hash = window.location.hash || "";
    if (hash.startsWith("#/")) {
      const slug = hash.replace("#/", "").split("?")[0].trim();
      const match = CFG.categories.find((c) => c.slug === slug);
      if (match) return { page: "category", category: match };
    }

    return { page: "home", category: null };
  }

  function navigateToHome(sectionAnchor = null) {
    if (window.location.search) {
      window.history.pushState({}, "", window.location.pathname);
    }
    window.location.hash = sectionAnchor ? sectionAnchor : "#home";
    renderApp(sectionAnchor);
  }

  function navigateToCategory(slug) {
    window.location.hash = `#/${slug}`;
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  /* --------------------------------------------------------------------------
   * 2. SHARED COMPONENTS (Header, Contact, Footer)
   * -------------------------------------------------------------------------- */
  function renderHeader(route) {
    const header = document.getElementById("siteHeader");
    const isHome = route.page === "home";
    const activeSlug = route.category ? route.category.slug : "";

    header.innerHTML = `
      <a href="#home" class="logo" data-nav-home="home">${CFG.brand.namePrefix}<span>${CFG.brand.nameHighlight}</span></a>

      <button class="hamburger" id="hamburger" aria-label="Toggle Menu">
        <span></span><span></span><span></span>
      </button>

      <nav class="main-nav" id="mainNav">
        <a href="#home" class="nav-link ${isHome ? "active" : ""}" data-nav-home="home">${CFG.navigation.homeLabel}</a>
        <a href="#what-i-do" class="nav-link" data-nav-home="what-i-do">${CFG.navigation.aboutLabel}</a>

        <div class="nav-dropdown" id="stylesDropdown">
          <button type="button" class="nav-dropdown-trigger ${!isHome ? "active" : ""}">
            ${CFG.navigation.workDropdownLabel} <i class="fas fa-chevron-down"></i>
          </button>
          <div class="nav-dropdown-menu">
            ${CFG.categories
              .map(
                (cat) => `
              <a href="${getCategoryUrl(cat.slug)}"
                 class="dropdown-item ${activeSlug === cat.slug ? "active" : ""}"
                 data-category-slug="${cat.slug}">
                <i class="${cat.icon}"></i>
                <span>${cat.navLabel}</span>
              </a>
            `
              )
              .join("")}
          </div>
        </div>

        <a href="${CFG.brand.drivePortfolioUrl}" target="_blank" rel="noopener noreferrer" class="nav-link">
          ${CFG.navigation.driveButtonLabel} <i class="fas fa-arrow-up-right-from-square" style="font-size:11px;margin-left:3px;"></i>
        </a>

        <a href="#contact" class="nav-cta" data-nav-contact="true">${CFG.navigation.contactLabel}</a>
      </nav>
    `;

    bindHeaderEvents();
  }

  function renderSocialLinks() {
    return CFG.contact.socials
      .map(
        (s) => `
      <a href="${s.url}" target="_blank" rel="noopener noreferrer" class="social-icon" aria-label="${s.name}">
        <i class="${s.icon}"></i>
      </a>
    `
      )
      .join("");
  }

  function renderContactSection(preselectedStyle = "") {
    return `
      <section id="contact">
        <div class="container">
          <div class="section-header">
            <h2 class="section-title">${CFG.contact.title} <span class="gradient-text">${CFG.contact.titleHighlight}</span></h2>
            <p class="section-sub">${CFG.contact.subtitle}</p>
          </div>

          <div class="contact-grid">
            <div class="contact-info">
              <h3>${CFG.contact.infoHeading}</h3>
              <div class="contact-item">
                <i class="fas fa-envelope"></i>
                <div>
                  <strong>Email</strong>
                  <a href="mailto:${CFG.contact.email}">${CFG.contact.email}</a>
                </div>
              </div>
              <div class="contact-item">
                <i class="fas fa-phone"></i>
                <div>
                  <strong>Phone</strong>
                  <a href="tel:${CFG.contact.phoneHref}">${CFG.contact.phoneDisplay}</a>
                </div>
              </div>
              <div class="contact-item">
                <i class="fas fa-map-marker-alt"></i>
                <div>
                  <strong>Location</strong>
                  <span>${CFG.contact.location}</span>
                </div>
              </div>
            </div>

            <form id="contact-form" class="contact-form">
              <div class="form-group">
                <input type="text" id="user_name" placeholder="Your Name" required />
              </div>
              <div class="form-group">
                <input type="email" id="user_email" placeholder="Your Email" required />
              </div>
              <div class="form-group">
                <select id="project_type" required>
                  <option value="" disabled ${!preselectedStyle ? "selected" : ""}>Select Editing Style / Project Type</option>
                  ${CFG.categories
                    .map(
                      (cat) => `
                    <option value="${cat.title}" ${preselectedStyle === cat.title ? "selected" : ""}>
                      ${cat.title}
                    </option>
                  `
                    )
                    .join("")}
                  <option value="Custom / Multi-Style Package">Custom / Multi-Style Package</option>
                </select>
              </div>
              <div class="form-group">
                <textarea id="message" rows="4" placeholder="Tell me about your project, timeline, or goals..."></textarea>
              </div>
              <button type="submit">Send Message <i class="fas fa-arrow-right"></i></button>
            </form>
          </div>
        </div>
      </section>
    `;
  }

  function renderFooter() {
    const footer = document.getElementById("siteFooter");
    footer.innerHTML = `
      <div class="footer-social">${renderSocialLinks()}</div>
      <p>© ${CFG.brand.copyrightYear} <span class="highlight">${CFG.brand.namePrefix}${CFG.brand.nameHighlight} Studio</span>. ${CFG.brand.footerNote}</p>
    `;
  }

  /* --------------------------------------------------------------------------
   * 3. HOMEPAGE VIEW (Intro -> What I Do -> 4 Explorable Style Cards -> Contact)
   * -------------------------------------------------------------------------- */
  function renderHomeView() {
    return `
      <div class="page-view">
        <!-- SECTION 1: INTRODUCTION / HERO -->
        <section class="hero-section" id="home">
          <div class="container">
            <div class="hero-grid">
              <div class="hero-content">
                <span class="eyebrow">${CFG.hero.badge}</span>
                <h1>${CFG.hero.greeting} <span class="gradient-text">${CFG.hero.brandName}</span></h1>
                <div class="hero-role">${CFG.hero.rolePrefix} <span class="typed-text gradient-text" id="typedElement"></span></div>
                <p class="hero-summary">${CFG.hero.summary}</p>

                <div class="hero-actions">
                  <a href="${CFG.hero.primaryCta.target}" class="btn-primary">
                    ${CFG.hero.primaryCta.label} <i class="fas fa-arrow-down"></i>
                  </a>
                  <a href="${CFG.hero.secondaryCta.target}" class="btn-outline">
                    ${CFG.hero.secondaryCta.label}
                  </a>
                </div>

                <div class="social-row">${renderSocialLinks()}</div>
              </div>

              <div class="hero-visual">
                <div class="hero-frame">
                  <img src="${CFG.brand.avatarImage}" class="avatar-img" alt="${CFG.brand.namePrefix}${CFG.brand.nameHighlight} Avatar" />
                  <div class="brand-core">
                    <i class="fas fa-video brand-icon"></i>
                    <h2>${CFG.brand.namePrefix}<span>${CFG.brand.nameHighlight}</span></h2>
                    <div class="tagline">${CFG.brand.tagline}</div>
                    <div class="tag">${CFG.brand.studioBadge}</div>
                    <p>${CFG.brand.motto}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <!-- SECTION 2: ABOUT WHAT I DO -->
        <section id="what-i-do">
          <div class="container">
            <div class="about-panel">
              <div class="about-top">
                <span class="eyebrow">${CFG.about.eyebrow}</span>
                <h2>${CFG.about.title} <span class="gradient-text">${CFG.about.titleHighlight}</span></h2>
                <p>${CFG.about.description}</p>
              </div>

              <div class="pillars-grid">
                ${CFG.about.pillars
                  .map(
                    (pillar) => `
                  <div class="pillar-item">
                    <div class="pillar-icon"><i class="${pillar.icon}"></i></div>
                    <h3>${pillar.title}</h3>
                    <p>${pillar.text}</p>
                  </div>
                `
                  )
                  .join("")}
              </div>
            </div>
          </div>
        </section>

        <!-- SECTION 3: EXPLORE MY WORK (4 SEPARATE STYLE PAGES) -->
        <section id="explore-work">
          <div class="container">
            <div class="section-header">
              <h2 class="section-title">${CFG.exploreSection.title} <span class="gradient-text">${CFG.exploreSection.titleHighlight}</span></h2>
              <p class="section-sub">${CFG.exploreSection.subtitle}</p>
            </div>

            <div class="categories-grid">
              ${CFG.categories
                .map(
                  (cat) => `
                <article class="category-card" data-category-slug="${cat.slug}" role="button" tabindex="0" aria-label="Open ${cat.title} page">
                  <div class="category-preview">
                    <img src="${cat.cardPreviewImage}" alt="${cat.title} portfolio thumbnail" loading="lazy" />
                    <div class="category-preview-overlay">
                      <span class="category-tag-pill">${cat.shortTag}</span>
                      <span class="category-count-pill">${cat.projects.length} Projects</span>
                    </div>
                  </div>
                  <div class="category-body">
                    <div class="category-title-row">
                      <div class="category-title-group">
                        <div class="category-icon-badge"><i class="${cat.icon}"></i></div>
                        <h3>${cat.title}</h3>
                      </div>
                      <div class="category-arrow"><i class="fas fa-arrow-right"></i></div>
                    </div>
                    <p>${cat.cardDescription}</p>
                    <span class="category-explore-link">
                      View ${cat.title} Showcase <i class="fas fa-chevron-right" style="font-size:11px;"></i>
                    </span>
                  </div>
                </article>
              `
                )
                .join("")}
            </div>
          </div>
        </section>

        ${renderContactSection()}
      </div>
    `;
  }

  /* --------------------------------------------------------------------------
   * 4. DEDICATED CATEGORY PAGE VIEW (Individual Page per Editing Style)
   * -------------------------------------------------------------------------- */
  function getAspectClass(aspect) {
    if (aspect === "9:16") return "aspect-9-16";
    if (aspect === "1:1") return "aspect-1-1";
    return "aspect-16-9";
  }

  function renderCategoryView(category) {
    const layoutClass = `layout-${category.layoutStyle || "dynamic-grid"}`;

    return `
      <div class="page-view category-page">
        <div class="container">
          <!-- Back & Breadcrumb Navigation -->
          <div class="breadcrumb-bar">
            <a href="#home" class="back-btn" data-nav-home="explore-work">
              <i class="fas fa-arrow-left"></i> Back to All Styles
            </a>
            <div class="breadcrumb-trail">
              <a href="#home" data-nav-home="home">${CFG.navigation.homeLabel}</a>
              <span>/</span>
              <span class="current">${category.title}</span>
            </div>
          </div>

          <!-- Quick Switcher Between All 4 Style Pages -->
          <div class="style-switcher-bar" aria-label="Switch Editing Style">
            ${CFG.categories
              .map(
                (cat) => `
              <a href="${getCategoryUrl(cat.slug)}"
                 class="style-pill ${cat.slug === category.slug ? "active" : ""}"
                 data-category-slug="${cat.slug}">
                <i class="${cat.icon}" style="margin-right:6px;"></i>${cat.navLabel}
              </a>
            `
              )
              .join("")}
          </div>

          <!-- Category Header -->
          <div class="category-hero-header">
            <span class="eyebrow"><i class="${category.icon}"></i> ${category.shortTag}</span>
            <h1><span class="gradient-text">${category.title}</span></h1>
            <p>${category.pageHeroDescription}</p>
          </div>

          <!-- Tailored Project Gallery -->
          <div class="projects-gallery ${layoutClass}">
            ${category.projects
              .map(
                (proj) => `
              <article class="project-card ${proj.featured ? "is-featured" : ""}">
                <div class="project-media-wrap ${getAspectClass(proj.aspect)}">
                  <video controls preload="metadata" playsinline>
                    <source src="${proj.videoSrc}" type="video/mp4" />
                  </video>
                </div>
                <div class="project-info">
                  ${
                    proj.tags && proj.tags.length
                      ? `<div class="project-tags">${proj.tags
                          .map((t) => `<span class="project-tag">${t}</span>`)
                          .join("")}</div>`
                      : ""
                  }
                  <h3>${proj.title}</h3>
                  ${proj.description ? `<p>${proj.description}</p>` : ""}
                </div>
              </article>
            `
              )
              .join("")}
          </div>

          <!-- Style-Specific Bottom CTA -->
          <div class="category-cta-card">
            <div class="category-cta-copy">
              <h2>${category.ctaHeading}</h2>
              <p>${category.ctaSubtext}</p>
            </div>
            <div class="category-cta-actions">
              <a href="#contact" class="btn-primary" data-scroll-contact="true">
                Book ${category.title} <i class="fas fa-arrow-right"></i>
              </a>
              <a href="#home" class="btn-outline" data-nav-home="explore-work">
                Explore Other Styles
              </a>
            </div>
          </div>
        </div>

        ${renderContactSection(category.title)}
      </div>
    `;
  }

  /* --------------------------------------------------------------------------
   * 5. INTERACTIVITY & EVENT BINDING
   * -------------------------------------------------------------------------- */
  function initTypedEffect() {
    if (typedInstance) {
      typedInstance.destroy();
      typedInstance = null;
    }
    const el = document.getElementById("typedElement");
    if (!el) return;

    if (typeof Typed !== "undefined") {
      typedInstance = new Typed("#typedElement", {
        strings: CFG.hero.typedRoles,
        typeSpeed: 48,
        backSpeed: 28,
        backDelay: 1500,
        startDelay: 250,
        loop: true,
        showCursor: true,
        cursorChar: "|"
      });
    } else {
      el.textContent = CFG.hero.typedRoles[0] || "Video Editor";
    }
  }

  function bindHeaderEvents() {
    const hamburger = document.getElementById("hamburger");
    const mainNav = document.getElementById("mainNav");

    if (hamburger && mainNav) {
      hamburger.addEventListener("click", (e) => {
        e.stopPropagation();
        hamburger.classList.toggle("active");
        mainNav.classList.toggle("open");
      });
    }
  }

  function bindViewEvents() {
    // Home navigation links
    document.querySelectorAll("[data-nav-home]").forEach((el) => {
      el.addEventListener("click", (e) => {
        e.preventDefault();
        const targetSection = el.getAttribute("data-nav-home");
        navigateToHome(targetSection);
      });
    });

    // Category page links & cards
    document.querySelectorAll("[data-category-slug]").forEach((el) => {
      const slug = el.getAttribute("data-category-slug");

      el.addEventListener("click", (e) => {
        e.preventDefault();
        navigateToCategory(slug);
      });

      el.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          navigateToCategory(slug);
        }
      });

    });

    // Contact scroll triggers
    document.querySelectorAll("[data-nav-contact], [data-scroll-contact]").forEach((el) => {
      el.addEventListener("click", (e) => {
        e.preventDefault();
        const contactEl = document.getElementById("contact");
        if (contactEl) {
          contactEl.scrollIntoView({ behavior: "smooth" });
        }
        const mainNav = document.getElementById("mainNav");
        const hamburger = document.getElementById("hamburger");
        if (mainNav) mainNav.classList.remove("open");
        if (hamburger) hamburger.classList.remove("active");
      });
    });

    // EmailJS Contact Form
    const contactForm = document.getElementById("contact-form");
    if (contactForm) {
      contactForm.addEventListener("submit", function (e) {
        e.preventDefault();
        const submitBtn = contactForm.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;
        submitBtn.innerHTML = 'Sending... <i class="fas fa-spinner fa-spin"></i>';
        submitBtn.disabled = true;

        const name = document.getElementById("user_name").value;
        const templateParams = {
          from_name: name,
          from_email: document.getElementById("user_email").value,
          project_type: document.getElementById("project_type").value,
          message: document.getElementById("message").value
        };

        if (typeof emailjs !== "undefined") {
          emailjs
            .send(CFG.contact.emailJs.serviceId, CFG.contact.emailJs.templateId, templateParams)
            .then(() => {
              alert(`Thanks ${name}! Your message has been sent successfully.`);
              contactForm.reset();
            })
            .catch((err) => {
              console.error("EmailJS Error:", err);
              alert("Something went wrong sending your message. Please try emailing directly.");
            })
            .finally(() => {
              submitBtn.innerHTML = originalText;
              submitBtn.disabled = false;
            });
        } else {
          submitBtn.innerHTML = originalText;
          submitBtn.disabled = false;
        }
      });
    }
  }

  /* --------------------------------------------------------------------------
   * 6. MAIN RENDER LOOP
   * -------------------------------------------------------------------------- */
  function renderApp(scrollTargetId = null) {
    const route = getCurrentRoute();
    const appRoot = document.getElementById("appRoot");

    renderHeader(route);

    if (route.page === "category" && route.category) {
      document.title = `${route.category.title} · ${CFG.brand.namePrefix}${CFG.brand.nameHighlight}`;
      appRoot.innerHTML = renderCategoryView(route.category);
    } else {
      document.title = `${CFG.brand.namePrefix}${CFG.brand.nameHighlight} · Premium Creative Studio`;
      appRoot.innerHTML = renderHomeView();
      initTypedEffect();
    }

    renderFooter();
    bindViewEvents();

    if (scrollTargetId) {
      requestAnimationFrame(() => {
        const target = document.getElementById(scrollTargetId);
        if (target) {
          target.scrollIntoView({ behavior: "smooth" });
        }
      });
    }
  }

  // Initialize EmailJS & Parallax once on load
  document.addEventListener("DOMContentLoaded", () => {
    if (typeof emailjs !== "undefined" && CFG.contact.emailJs.publicKey) {
      emailjs.init(CFG.contact.emailJs.publicKey);
    }

    renderApp();

    // Subtle scroll parallax for ambient blobs
    const parallaxBg = document.getElementById("parallaxBg");
    if (parallaxBg) {
      const layers = parallaxBg.querySelectorAll(".layer");
      let ticking = false;
      window.addEventListener(
        "scroll",
        () => {
          if (!ticking) {
            window.requestAnimationFrame(() => {
              const scrollY = window.scrollY;
              const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
              const progress = maxScroll > 0 ? Math.min(scrollY / maxScroll, 1) : 0;
              parallaxBg.style.transform = `translateY(${progress * -28}px)`;
              layers.forEach((layer, idx) => {
                const speed = 0.2 + idx * 0.12;
                const moveY = progress * (38 + idx * 14) * speed;
                layer.style.transform = `translateY(${moveY}px)`;
              });
              ticking = false;
            });
            ticking = true;
          }
        },
        { passive: true }
      );
    }
  });

  // Listen to browser back/forward navigation between Home & Category pages
  window.addEventListener("hashchange", () => {
    const hash = window.location.hash;
    if (hash === "#what-i-do" || hash === "#explore-work" || hash === "#contact" || hash === "#home") {
      const route = getCurrentRoute();
      if (route.page === "home") {
        const target = document.getElementById(hash.replace("#", ""));
        if (target) {
          target.scrollIntoView({ behavior: "smooth" });
          return;
        }
      }
    }
    renderApp();
  });

  window.addEventListener("popstate", () => renderApp());
})();

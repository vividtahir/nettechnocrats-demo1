/* Shared UI Chrome: Header, Mobile Drawer, Editorial Footer, and Crisp UI Icons */
(function () {
  const ICONS = {
    arrowUpRight: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7"/><path d="M7 7h10v10"/></svg>`,
    chevronDown: `<svg class="site-nav__chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>`,
    menu: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><line x1="3" y1="7" x2="21" y2="7"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="17" x2="21" y2="17"/></svg>`,
    close: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>`,
    arrowLeft: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 18-6-6 6-6"/></svg>`,
    arrowRight: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg>`,
    compass: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>`,
    layers: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 12 12 17 22 12"/><polyline points="2 17 12 22 22 17"/></svg>`,
    globe: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3a14 14 0 0 1 0 18 14 14 0 0 1 0-18Z"/></svg>`,
    trending: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/></svg>`,
    cpu: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 1v3M15 1v3M9 20v3M15 20v3M1 9h3M1 15h3M20 9h3M20 15h3"/></svg>`,
    sparkles: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m12 3 1.8 4.8L18.5 9.5l-4.7 1.7L12 16l-1.8-4.8L5.5 9.5l4.7-1.7L12 3Z"/><path d="M5 17l.8 2L8 19.8 5.8 20.6 5 22.5 4.2 20.6 2 19.8 4.2 19 5 17Z"/></svg>`,
    bot: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="8" width="16" height="12" rx="3"/><path d="M12 4v4"/><circle cx="9" cy="14" r="1"/><circle cx="15" cy="14" r="1"/></svg>`,
    megaphone: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m3 11 18-6v14L3 13v-2Z"/><path d="M11.6 16.8a3 3 0 1 1-5.8-1.6"/></svg>`,
    palette: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><circle cx="8.5" cy="10" r="1.2"/><circle cx="12" cy="7.5" r="1.2"/><circle cx="15.5" cy="10" r="1.2"/></svg>`,
    search: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/></svg>`,
    zap: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>`,
    code: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>`,
    smartphone: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="6" y="2" width="12" height="20" rx="2"/><line x1="12" y1="18" x2="12.01" y2="18"/></svg>`,
    briefcase: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/></svg>`,
    award: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="6"/><path d="M15.5 13.5 17 22l-5-3-5 3 1.5-8.5"/></svg>`,
    rocket: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09Z"/><path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2Z"/></svg>`,
    building: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="2" width="16" height="20" rx="1"/><path d="M9 22v-4h6v4"/><path d="M8 6h.01M16 6h.01M12 6h.01M12 10h.01M8 10h.01M16 10h.01M8 14h.01M16 14h.01"/></svg>`,
    target: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5"/></svg>`,
    barChart: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="6" y1="20" x2="6" y2="12"/><line x1="12" y1="20" x2="12" y2="6"/><line x1="18" y1="20" x2="18" y2="10"/></svg>`,
    laurel: `<svg viewBox="0 0 88 64" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M26 52c-10-4-16-14-16-26 0-8 3-14 7-19"/><path d="M62 52c10-4 16-14 16-26 0-8-3-14-7-19"/><path d="M12 34c-3 0-6-2-7-5 3-1 6 1 7 5Z"/><path d="M11 23c-3-1-5-3-5-6 3 0 5 2 5 6Z"/><path d="M16 14c-3-1-4-4-3-7 3 1 4 4 3 7Z"/><path d="M76 34c3 0 6-2 7-5-3-1-6 1-7 5Z"/><path d="M77 23c3-1 5-3 5-6-3 0-5 2-5 6Z"/><path d="M72 14c3-1 4-4 3-7-3 1-4 4-3 7Z"/><path d="M22 46c-3 2-5 5-4 8 3-1 5-4 4-8Z"/><path d="M66 46c3 2 5 5 4 8-3-1-5-4-4-8Z"/></svg>`
  };

  window.NETTECH_ICONS = ICONS;

  function renderLogo(isLightText) {
    const bgFill = isLightText ? "#FFFFFF" : "#142330";
    const nFill = isLightText ? "#0785DC" : "#FFFFFF";
    const textColor = isLightText ? "#FFFFFF" : "#142330";
    return `
      <a href="index.html" class="brand-logo" aria-label="Nettechnocrats Home" style="color:${textColor}">
        <svg class="brand-logo__mark" viewBox="0 0 36 42" fill="none" aria-hidden="true">
          <polygon points="2,6 34,0 34,36 2,42" fill="${bgFill}" />
          <path d="M10 31V14h5v3.1c1.2-2.2 3.1-3.6 5.8-3.6 3.9 0 6.2 2.6 6.2 7.2V31h-5v-9.2c0-2.5-.9-3.9-2.8-3.9-2 0-3.2 1.5-3.2 4.1V31h-6Z" fill="${nFill}"/>
        </svg>
        <span class="brand-logo__text">
          <span class="brand-logo__name">Nettechnocrats</span>
          <span class="brand-logo__tag">Creating Deep Impact</span>
        </span>
      </a>
    `;
  }

  function renderHeader() {
    const mount = document.getElementById("site-header-mount");
    if (!mount) return;

    const theme = mount.dataset.headerTheme || "blue";
    const isCream = theme === "cream";
    const headerClass = isCream ? "site-header site-header--cream" : "site-header";
    const btnClass = isCream ? "btn btn--blue site-header__cta" : "btn btn--white site-header__cta";
    const current = window.location.pathname.split("/").pop() || "index.html";

    mount.innerHTML = `
      <header class="${headerClass}" id="site-header" style="${isCream ? "" : "color:#FFFFFF"}">
        <div class="container site-header__inner">
          ${renderLogo(!isCream)}
          <nav class="site-nav" aria-label="Main navigation">
            <div class="site-nav__item">
              <a href="ai-seo-agency.html" class="site-nav__link" ${current === "ai-seo-agency.html" || current === "generative-engine-optimization-geo-services.html" ? 'aria-current="page"' : ""}>
                AI Services ${ICONS.chevronDown}
              </a>
              <div class="nav-dropdown nav-dropdown--compact">
                <div>
                  <div class="nav-dropdown__title">AI Search & Visibility</div>
                  <div class="nav-dropdown__list">
                    <a href="ai-seo-agency.html" class="nav-dropdown__link">AI SEO Services</a>
                    <a href="generative-engine-optimization-geo-services.html" class="nav-dropdown__link">Generative Engine Optimization (GEO & AEO)</a>
                  </div>
                </div>
              </div>
            </div>

            <div class="site-nav__item">
              <a href="digital-marketing.html" class="site-nav__link" ${current === "digital-marketing.html" || current === "seo-services.html" || current === "ppc-services.html" || current === "smo-services.html" ? 'aria-current="page"' : ""}>
                Digital Marketing ${ICONS.chevronDown}
              </a>
              <div class="nav-dropdown">
                <div>
                  <div class="nav-dropdown__title">Growth Channels</div>
                  <div class="nav-dropdown__list">
                    <a href="digital-marketing.html" class="nav-dropdown__link">Digital Marketing Overview</a>
                    <a href="seo-services.html" class="nav-dropdown__link">SEO Services</a>
                    <a href="ppc-services.html" class="nav-dropdown__link">PPC & Paid Media</a>
                    <a href="smo-services.html" class="nav-dropdown__link">Content & Social (SMO)</a>
                  </div>
                </div>
                <div>
                  <div class="nav-dropdown__title">Key Industries</div>
                  <div class="nav-dropdown__list">
                    <a href="industries.html#ecommerce" class="nav-dropdown__link">eCommerce & Retail</a>
                    <a href="industries.html#law" class="nav-dropdown__link">Law Firms & Legal</a>
                    <a href="industries.html#skincare" class="nav-dropdown__link">Skincare & Healthcare</a>
                    <a href="industries.html" class="nav-dropdown__link">View All Industries &rarr;</a>
                  </div>
                </div>
              </div>
            </div>

            <div class="site-nav__item">
              <a href="web-development-company.html" class="site-nav__link" ${current === "web-development-company.html" || current === "mobile-app-development.html" ? 'aria-current="page"' : ""}>
                Tech ${ICONS.chevronDown}
              </a>
              <div class="nav-dropdown nav-dropdown--compact">
                <div>
                  <div class="nav-dropdown__title">Digital Engineering</div>
                  <div class="nav-dropdown__list">
                    <a href="web-development-company.html" class="nav-dropdown__link">Web & SaaS Development</a>
                    <a href="mobile-app-development.html" class="nav-dropdown__link">Mobile App Development (iOS & Android)</a>
                    <a href="industries.html#tech" class="nav-dropdown__link">Fintech, EdTech & Multi-Vendor</a>
                  </div>
                </div>
              </div>
            </div>

            <div class="site-nav__item">
              <a href="portfolio.html" class="site-nav__link" ${current === "portfolio.html" || current === "case-study.html" ? 'aria-current="page"' : ""}>
                Portfolio ${ICONS.chevronDown}
              </a>
              <div class="nav-dropdown nav-dropdown--compact">
                <div>
                  <div class="nav-dropdown__title">Proven Case Studies</div>
                  <div class="nav-dropdown__list">
                    <a href="portfolio.html" class="nav-dropdown__link">All Portfolio Works</a>
                    <a href="case-study.html" class="nav-dropdown__link">Case Studies</a>
                    <a href="case-sarinskin.html" class="nav-dropdown__link">Sarinskin — 5X ROAS</a>
                    <a href="case-mensusa.html" class="nav-dropdown__link">MensUSA — 400% Leads</a>
                    <a href="case-ctm.html" class="nav-dropdown__link">CTM — #1 Keyword Ranks</a>
                    <a href="case-bexcell-crm.html" class="nav-dropdown__link">Bexcell CRM & Mobile App</a>
                    <a href="case-asbuilt-sketch-app.html" class="nav-dropdown__link">AsBuilt Sketch iPad App</a>
                  </div>
                </div>
              </div>
            </div>

            <div class="site-nav__item">
              <a href="about-company.html" class="site-nav__link" ${current === "about-company.html" || current === "awards.html" || current === "careers.html" || current === "blog.html" || current === "faq.html" ? 'aria-current="page"' : ""}>
                About Us ${ICONS.chevronDown}
              </a>
              <div class="nav-dropdown nav-dropdown--compact">
                <div>
                  <div class="nav-dropdown__title">Company & Resources</div>
                  <div class="nav-dropdown__list">
                    <a href="about-company.html" class="nav-dropdown__link">About Company</a>
                    <a href="awards.html" class="nav-dropdown__link">Awards & Recognition</a>
                    <a href="careers.html" class="nav-dropdown__link">Careers (Join Our Team)</a>
                    <a href="blog.html" class="nav-dropdown__link">Blog & Insights</a>
                    <a href="faq.html" class="nav-dropdown__link">FAQ</a>
                  </div>
                </div>
              </div>
            </div>

            <div class="site-nav__item">
              <a href="contact.html" class="site-nav__link" ${current === "contact.html" ? 'aria-current="page"' : ""}>Contact</a>
            </div>
          </nav>

          <div class="site-header__actions">
            <a href="free-seo-audit.html" class="${btnClass}" data-magnetic>
              <span>Free SEO Audit</span>
              ${ICONS.arrowUpRight}
            </a>
            <button type="button" class="nav-toggle" id="nav-open-btn" aria-label="Open menu" aria-expanded="false" aria-controls="mobile-drawer">
              ${ICONS.menu}
            </button>
          </div>
        </div>
      </header>

      <aside class="mobile-drawer" id="mobile-drawer" aria-hidden="true" aria-label="Mobile menu">
        <div class="mobile-drawer__top">
          ${renderLogo(true)}
          <button type="button" class="mobile-drawer__close" id="nav-close-btn" aria-label="Close menu">
            ${ICONS.close}
          </button>
        </div>

        <div class="mobile-drawer__group">
          <div class="mobile-drawer__heading">Services</div>
          <div class="mobile-drawer__links">
            <a href="ai-seo-agency.html">AI SEO Services</a>
            <a href="generative-engine-optimization-geo-services.html">GEO & AEO</a>
            <a href="digital-marketing.html">Digital Marketing</a>
            <a href="seo-services.html">SEO Services</a>
            <a href="ppc-services.html">PPC Services</a>
            <a href="smo-services.html">Content & SMO</a>
            <a href="web-development-company.html">Web Development</a>
            <a href="mobile-app-development.html">Mobile App Dev</a>
          </div>
        </div>

        <div class="mobile-drawer__group">
          <div class="mobile-drawer__heading">Work & Sectors</div>
          <div class="mobile-drawer__links">
            <a href="portfolio.html">Portfolio</a>
            <a href="case-study.html">Case Studies</a>
            <a href="industries.html">Industries</a>
            <a href="awards.html">Awards</a>
          </div>
        </div>

        <div class="mobile-drawer__group">
          <div class="mobile-drawer__heading">Company</div>
          <div class="mobile-drawer__links">
            <a href="about-company.html">About Us</a>
            <a href="careers.html">Careers</a>
            <a href="blog.html">Blog</a>
            <a href="faq.html">FAQ</a>
            <a href="contact.html">Contact</a>
            <a href="privacy-policy.html">Privacy Policy</a>
          </div>
        </div>

        <div style="margin-top:auto; display:flex; flex-direction:column; gap:0.75rem;">
          <a href="free-seo-audit.html" class="btn btn--white" style="width:100%;">Free SEO Audit ${ICONS.arrowUpRight}</a>
          <a href="contact.html" class="btn btn--outline-light" style="width:100%;">Talk to Sales (+91-9711411002)</a>
        </div>
      </aside>
    `;

    const header = document.getElementById("site-header");
    if (!isCream) {
      const onScroll = () => {
        if (window.scrollY > 36) header.classList.add("is-scrolled");
        else header.classList.remove("is-scrolled");
      };
      onScroll();
      window.addEventListener("scroll", onScroll, { passive: true });
    }

    const drawer = document.getElementById("mobile-drawer");
    const openBtn = document.getElementById("nav-open-btn");
    const closeBtn = document.getElementById("nav-close-btn");

    function toggleDrawer(open) {
      drawer.classList.toggle("is-open", open);
      drawer.setAttribute("aria-hidden", String(!open));
      openBtn.setAttribute("aria-expanded", String(open));
      document.body.style.overflow = open ? "hidden" : "";
      if (open) closeBtn.focus();
      else openBtn.focus();
    }

    openBtn.addEventListener("click", () => toggleDrawer(true));
    closeBtn.addEventListener("click", () => toggleDrawer(false));
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && drawer.classList.contains("is-open")) toggleDrawer(false);
    });
  }

  function renderFooter() {
    const mount = document.getElementById("site-footer-mount");
    if (!mount) return;
    const d = window.NETTECH_DATA;

    mount.innerHTML = `
      <footer class="site-footer">
        <div class="container">
          <div class="footer-top">
            <h2 class="footer-statement">BETTER DIGITAL GROWTH STARTS WITH A CLEARER DIRECTION.</h2>
            <div class="sticker-cluster" aria-label="Core service areas">
              <div class="sticker-slot"><a href="ai-seo-agency.html" class="sticker-badge sticker-badge--circle sticker-badge--green">AI SEO</a></div>
              <div class="sticker-slot"><a href="generative-engine-optimization-geo-services.html" class="sticker-badge sticker-badge--pill sticker-badge--pink">GEO & AEO</a></div>
              <div class="sticker-slot"><a href="ppc-services.html" class="sticker-badge sticker-badge--circle sticker-badge--yellow">PPC Ads</a></div>
              <div class="sticker-slot"><a href="digital-marketing.html" class="sticker-badge sticker-badge--star sticker-badge--lavender">Growth Strategy</a></div>
              <div class="sticker-slot"><a href="web-development-company.html" class="sticker-badge sticker-badge--pill sticker-badge--cyan">Web Apps</a></div>
              <div class="sticker-slot"><a href="mobile-app-development.html" class="sticker-badge sticker-badge--circle sticker-badge--orange">iOS & Android</a></div>
              <div class="sticker-slot"><a href="seo-services.html" class="sticker-badge sticker-badge--pill sticker-badge--green">Organic SEO</a></div>
              <div class="sticker-slot"><a href="smo-services.html" class="sticker-badge sticker-badge--circle sticker-badge--cyan">Social Media</a></div>
            </div>
          </div>

          <div class="footer-grid">
            <div class="footer-brand">
              ${renderLogo(false)}
              <p>Nettechnocrats is a leading digital transformation company specializing in AI SEO, GEO & AEO, digital marketing, web engineering, and mobile app development since 2012.</p>
              <div class="footer-contact">
                <span>H-207, Sector 63, Noida, UP 201301, India</span>
                <a href="mailto:${d.brand.email}">${d.brand.email}</a>
                <a href="tel:${d.brand.salesPhone}">Sales: ${d.brand.salesPhone}</a>
                <span>HR/IT: ${d.brand.hrPhone} | USA: ${d.brand.usaPhone}</span>
              </div>
              <div class="footer-socials" aria-label="Social Media">
                <a href="${d.brand.socials.facebook}" target="_blank" rel="noopener noreferrer" aria-label="Facebook">FB</a>
                <a href="${d.brand.socials.twitter}" target="_blank" rel="noopener noreferrer" aria-label="X Twitter">X</a>
                <a href="${d.brand.socials.linkedin}" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">IN</a>
                <a href="${d.brand.socials.instagram}" target="_blank" rel="noopener noreferrer" aria-label="Instagram">IG</a>
              </div>
            </div>

            <div>
              <div class="footer-col__title">Company</div>
              <div class="footer-col__links">
                <a href="about-company.html">About Us</a>
                <a href="contact.html">Contact Us</a>
                <a href="awards.html">Awards</a>
                <a href="careers.html">Careers</a>
                <a href="faq.html">FAQ</a>
                <a href="industries.html">Industries</a>
              </div>
            </div>

            <div>
              <div class="footer-col__title">Digital Marketing</div>
              <div class="footer-col__links">
                <a href="ai-seo-agency.html">AI SEO Services</a>
                <a href="generative-engine-optimization-geo-services.html">GEO & AEO Services</a>
                <a href="seo-services.html">SEO Services</a>
                <a href="ppc-services.html">PPC Management</a>
                <a href="digital-marketing.html">Digital Marketing</a>
                <a href="smo-services.html">SMO Services</a>
                <a href="free-seo-audit.html">Free SEO Audit</a>
              </div>
            </div>

            <div>
              <div class="footer-col__title">Technology</div>
              <div class="footer-col__links">
                <a href="web-development-company.html">Web Development</a>
                <a href="mobile-app-development.html">Mobile App Dev</a>
                <a href="industries.html#tech">FinTech & eWallet</a>
                <a href="industries.html#tech">EdTech Portals</a>
                <a href="industries.html#ecommerce">eCommerce Builds</a>
                <a href="case-bexcell-crm.html">CRM & SaaS Systems</a>
              </div>
            </div>

            <div>
              <div class="footer-col__title">Resources</div>
              <div class="footer-col__links">
                <a href="portfolio.html">Portfolio</a>
                <a href="case-study.html">Case Studies</a>
                <a href="blog.html">Blog & Guides</a>
                <a href="${d.brand.semrushUrl}" target="_blank" rel="noopener noreferrer">SEMRUSH Partner</a>
                <a href="${d.brand.clutchUrl}" target="_blank" rel="noopener noreferrer">Clutch Verified</a>
                <a href="privacy-policy.html">Privacy Policy</a>
              </div>
            </div>
          </div>

          <div class="footer-bottom">
            <span>&copy; Copyright 2026 Nettechnocrats IT Services Pvt. Ltd. | All Rights Reserved.</span>
            <div class="footer-legal">
              <a href="privacy-policy.html">Privacy Policy</a>
              <a href="free-seo-audit.html">Free SEO Audit</a>
              <a href="contact.html">Get a Quote</a>
            </div>
          </div>
        </div>
      </footer>
    `;
  }

  document.addEventListener("DOMContentLoaded", () => {
    renderHeader();
    renderFooter();
  });
})();

/* ==========================================================================
   Sudan National Results Portal — shared header / footer components
   Injected via JS into <div id="site-header"> / <div id="site-footer">
   placeholders so every page stays in sync with a single source of truth.
   ========================================================================== */

const SNRP_NAV_LINKS = [
  { key: "nav.home", href: "index.html", page: "home" },
  { key: "nav.search", href: "search.html", page: "search" },
  { key: "nav.top", href: "top-students.html", page: "top" },
  { key: "nav.stats", href: "statistics.html", page: "stats" },
  { key: "nav.news", href: "news.html", page: "news" },
  { key: "nav.inquiries", href: "inquiries.html", page: "inquiries" }
];

function snrpRenderHeader(activePage) {
  const navHtml = SNRP_NAV_LINKS.map((link) => {
    const isActive = link.page === activePage;
    const cls = isActive
      ? "text-primary dark:text-primary-fixed-dim font-bold border-b-2 border-primary dark:border-primary-fixed-dim pb-1"
      : "text-on-surface-variant dark:text-dark-on-surface-variant hover:text-primary dark:hover:text-primary-fixed-dim transition-colors";
    return `<a class="font-label-md text-label-md ${cls}" href="${link.href}" data-i18n="${link.key}" ${isActive ? 'aria-current="page"' : ""}></a>`;
  }).join("\n");

  const mobileNavHtml = SNRP_NAV_LINKS.map((link) => {
    const isActive = link.page === activePage;
    const cls = isActive
      ? "bg-primary/10 text-primary dark:text-primary-fixed-dim font-bold"
      : "text-on-surface-variant dark:text-dark-on-surface-variant hover:bg-surface-container dark:hover:bg-dark-surface-container-high";
    return `<a class="block w-full rounded-md px-4 py-3 font-label-md text-label-md ${cls}" href="${link.href}" data-i18n="${link.key}"></a>`;
  }).join("\n");

  return `
  <a href="#main-content" class="skip-link font-label-md text-label-md" data-i18n="skip.content"></a>

  <div id="announcement-banner" class="bg-tertiary-container text-on-tertiary-container py-2 px-4 text-center relative z-50">
    <div class="max-w-container-max mx-auto flex items-center justify-center gap-2 font-label-md text-label-md">
      <span class="material-symbols-outlined text-[20px]" aria-hidden="true">campaign</span>
      <p data-i18n="home.banner"></p>
      <button id="banner-close" class="absolute end-4 top-1/2 -translate-y-1/2 p-1 rounded-full hover:bg-black/10 transition-colors" aria-label="close">
        <span class="material-symbols-outlined text-[18px]" aria-hidden="true">close</span>
      </button>
    </div>
  </div>

  <header class="bg-surface dark:bg-dark-surface border-b border-outline-variant dark:border-dark-border shadow-sm sticky top-0 z-40">
    <div class="flex justify-between items-center w-full px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto h-20">
      <a href="index.html" class="flex items-center gap-3 md:gap-4 shrink-0">
        <img alt="Sudan Ministry of Education" class="h-11 md:h-14 w-auto object-contain" src="assets/images/ministry-logo.png">
        <div class="hidden sm:flex flex-col items-start border-e border-outline-variant dark:border-dark-border pe-4 me-1">
          <h1 class="font-headline-sm text-headline-sm font-bold text-on-surface dark:text-inverse-on-surface leading-tight" data-i18n="brand.country"></h1>
          <span class="font-label-sm text-label-sm text-on-surface-variant dark:text-dark-on-surface-variant" data-i18n="brand.ministry"></span>
        </div>
      </a>

      <nav class="hidden lg:flex gap-6 xl:gap-8 items-center h-full" aria-label="Primary">
        ${navHtml}
      </nav>

      <div class="flex items-center gap-1 md:gap-2">
        <button id="lang-toggle" class="lang-toggle flex items-center gap-1 px-3 py-2 rounded-full hover:bg-surface-container dark:hover:bg-dark-surface-container transition-colors font-label-sm text-label-sm text-on-surface dark:text-inverse-on-surface" title="Language / اللغة">
          <span class="material-symbols-outlined text-[20px]" aria-hidden="true">language</span>
          <span id="lang-toggle-label"></span>
        </button>
        <button id="theme-toggle" class="p-2 rounded-full hover:bg-surface-container dark:hover:bg-dark-surface-container transition-colors text-on-surface dark:text-inverse-on-surface" aria-label="theme">
          <span class="material-symbols-outlined" id="theme-icon" aria-hidden="true">dark_mode</span>
        </button>
        <img alt="Republic of Sudan Emblem" class="hidden md:block h-11 w-auto object-contain ms-1" src="assets/images/republic-emblem.png">
        <button id="mobile-menu-toggle" class="lg:hidden p-2 rounded-full hover:bg-surface-container dark:hover:bg-dark-surface-container transition-colors text-on-surface dark:text-inverse-on-surface" aria-label="menu" aria-expanded="false">
          <span class="material-symbols-outlined" aria-hidden="true">menu</span>
        </button>
      </div>
    </div>

    <nav id="mobile-menu" class="lg:hidden hidden border-t border-outline-variant dark:border-dark-border bg-surface dark:bg-dark-surface px-margin-mobile py-3 flex flex-col gap-1" aria-label="Mobile">
      ${mobileNavHtml}
    </nav>
  </header>`;
}

function snrpRenderFooter() {
  return `
  <div class="w-full px-margin-mobile md:px-margin-desktop py-stack-lg flex flex-col max-w-container-max mx-auto">
    <div class="grid grid-cols-1 md:grid-cols-4 gap-8 mb-stack-lg text-start">
      <div class="md:col-span-1">
        <div class="flex items-center gap-3 mb-6">
          <img alt="Ministry of Education" class="h-10 w-auto object-contain" src="assets/images/ministry-logo.png">
          <span class="font-headline-sm text-headline-sm text-primary dark:text-primary-fixed-dim font-bold" data-i18n="brand.ministry"></span>
        </div>
        <p class="font-body-md text-body-md text-on-surface-variant dark:text-dark-on-surface-variant" data-i18n="footer.about"></p>
      </div>
      <div>
        <h5 class="font-label-md text-label-md font-bold mb-6" data-i18n="footer.quicklinks"></h5>
        <ul class="space-y-3 font-body-md text-body-md">
          <li><a class="text-on-surface-variant dark:text-dark-on-surface-variant hover:text-primary dark:hover:text-primary-fixed-dim transition-colors" href="search.html" data-i18n="nav.search"></a></li>
          <li><a class="text-on-surface-variant dark:text-dark-on-surface-variant hover:text-primary dark:hover:text-primary-fixed-dim transition-colors" href="top-students.html" data-i18n="nav.top"></a></li>
          <li><a class="text-on-surface-variant dark:text-dark-on-surface-variant hover:text-primary dark:hover:text-primary-fixed-dim transition-colors" href="statistics.html" data-i18n="nav.stats"></a></li>
          <li><a class="text-on-surface-variant dark:text-dark-on-surface-variant hover:text-primary dark:hover:text-primary-fixed-dim transition-colors" href="news.html" data-i18n="nav.news"></a></li>
        </ul>
      </div>
      <div>
        <h5 class="font-label-md text-label-md font-bold mb-6" data-i18n="footer.support"></h5>
        <ul class="space-y-3 font-body-md text-body-md">
          <li><a class="text-on-surface-variant dark:text-dark-on-surface-variant hover:text-primary dark:hover:text-primary-fixed-dim transition-colors" href="inquiries.html" data-i18n="footer.faq"></a></li>
          <li><a class="text-on-surface-variant dark:text-dark-on-surface-variant hover:text-primary dark:hover:text-primary-fixed-dim transition-colors" href="#" data-i18n="footer.terms"></a></li>
          <li><a class="text-on-surface-variant dark:text-dark-on-surface-variant hover:text-primary dark:hover:text-primary-fixed-dim transition-colors" href="#" data-i18n="footer.privacy"></a></li>
        </ul>
      </div>
      <div>
        <h5 class="font-label-md text-label-md font-bold mb-6" data-i18n="footer.contactTitle"></h5>
        <ul class="space-y-3 font-body-md text-body-md">
          <li class="flex items-center gap-2">
            <span class="material-symbols-outlined text-[18px] text-primary dark:text-primary-fixed-dim" aria-hidden="true">mail</span>
            <span>info@moe.gov.sd</span>
          </li>
          <li class="flex items-center gap-2">
            <span class="material-symbols-outlined text-[18px] text-primary dark:text-primary-fixed-dim" aria-hidden="true">location_on</span>
            <span data-i18n="footer.address"></span>
          </li>
        </ul>
      </div>
    </div>
    <div class="border-t border-outline-variant dark:border-dark-border pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
      <p class="font-label-sm text-label-sm text-on-surface-variant dark:text-dark-on-surface-variant text-center md:text-start">
        &copy; <span id="footer-year"></span> <span data-i18n="footer.rights"></span>
      </p>
      <div class="flex gap-6 grayscale opacity-70">
        <img alt="Republic Emblem" class="h-10 w-auto" src="assets/images/republic-emblem.png">
        <img alt="Ministry Logo" class="h-10 w-auto" src="assets/images/ministry-logo.png">
      </div>
    </div>
    <div class="border-t border-outline-variant dark:border-dark-border mt-6 pt-6 flex flex-col sm:flex-row items-center justify-center gap-3 text-center sm:text-start">
      <img alt="Abobkr Tagalden Saliman Audalla" class="h-9 w-9 rounded-full object-cover ring-2 ring-primary/30 shrink-0" src="assets/images/developer.png">
      <p class="font-label-sm text-label-sm text-on-surface-variant dark:text-dark-on-surface-variant">
        <span data-i18n="footer.devCredit"></span>
        <span class="font-bold text-on-surface dark:text-inverse-on-surface">Abobkr Tagalden Saliman Audalla</span>
        &middot; <span data-i18n="footer.devRole"></span>
      </p>
      <div class="flex items-center gap-3">
        <a href="https://www.linkedin.com/in/abobkr-tagalden-11091438a" target="_blank" rel="noopener" aria-label="LinkedIn" class="text-on-surface-variant dark:text-dark-on-surface-variant hover:text-primary dark:hover:text-primary-fixed-dim transition-colors">
          <svg class="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"></path></svg>
        </a>
        <a href="https://github.com/Bbobkr" target="_blank" rel="noopener" aria-label="GitHub" class="text-on-surface-variant dark:text-dark-on-surface-variant hover:text-primary dark:hover:text-primary-fixed-dim transition-colors">
          <svg class="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.041-1.416-4.041-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"></path></svg>
        </a>
        <a href="mailto:abwbkrtajaldyn@gmail.com" aria-label="Email" class="text-on-surface-variant dark:text-dark-on-surface-variant hover:text-primary dark:hover:text-primary-fixed-dim transition-colors">
          <span class="material-symbols-outlined text-[16px]" aria-hidden="true">mail</span>
        </a>
      </div>
    </div>
  </div>`;
}

function snrpMountLayout(activePage) {
  const headerEl = document.getElementById("site-header");
  const footerEl = document.getElementById("site-footer");
  if (headerEl) headerEl.innerHTML = snrpRenderHeader(activePage);
  if (footerEl) {
    footerEl.innerHTML = snrpRenderFooter();
    const yearEl = document.getElementById("footer-year");
    if (yearEl) yearEl.textContent = new Date().getFullYear();
  }

  snrpApplyTranslations(document);
  snrpUpdateThemeIcon();
  snrpUpdateLangLabel();

  const mobileToggle = document.getElementById("mobile-menu-toggle");
  const mobileMenu = document.getElementById("mobile-menu");
  if (mobileToggle && mobileMenu) {
    mobileToggle.addEventListener("click", () => {
      const isHidden = mobileMenu.classList.toggle("hidden");
      mobileToggle.setAttribute("aria-expanded", String(!isHidden));
    });
  }

  const langToggle = document.getElementById("lang-toggle");
  if (langToggle) {
    langToggle.addEventListener("click", () => {
      snrpToggleLanguage();
      snrpUpdateLangLabel();
    });
  }

  const themeToggle = document.getElementById("theme-toggle");
  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      snrpToggleTheme();
      snrpUpdateThemeIcon();
    });
  }

  const banner = document.getElementById("announcement-banner");
  const bannerClose = document.getElementById("banner-close");
  if (banner && bannerClose) {
    if (sessionStorage.getItem("snrp-banner-dismissed") === "1") {
      banner.style.display = "none";
    }
    bannerClose.addEventListener("click", () => {
      banner.style.display = "none";
      sessionStorage.setItem("snrp-banner-dismissed", "1");
    });
  }

  document.addEventListener("snrp:langchange", () => {
    snrpUpdateLangLabel();
  });
}

function snrpUpdateThemeIcon() {
  const icon = document.getElementById("theme-icon");
  if (!icon) return;
  icon.textContent = document.documentElement.classList.contains("dark") ? "light_mode" : "dark_mode";
}

function snrpUpdateLangLabel() {
  const label = document.getElementById("lang-toggle-label");
  if (label) label.textContent = snrpT("meta.switchTo");
}

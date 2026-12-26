(() => {
  const data = window.SIGMA_DATA || { categories: [], offers: [], temu: {}, shein: {}, brand: {}, faqs: [] };
  data.categories = Array.isArray(data.categories) ? data.categories : [];
  data.offers = Array.isArray(data.offers) ? data.offers : [];
  data.temu = data.temu || {};
  data.shein = data.shein || {};
  data.brand = data.brand || {};
  data.faqs = Array.isArray(data.faqs) ? data.faqs : [];
  const byId = (id) => document.getElementById(id);
  const setText = (id, value) => { const el = byId(id); if (el && value != null) el.textContent = value; };
  let lang = "ar";
  let activeCategory = "all";

  const ICONS = {
    fashion: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20.38 3.46 16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23Z"/></svg>`,
    sports: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 17h16v2a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1v-2Z"/><path d="m4 17 2.5-7.5A2 2 0 0 1 8.4 8H11l2 4h5a2 2 0 0 1 2 2v3"/></svg>`,
    beauty: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="8" width="12" height="13" rx="3"/><path d="M9 8V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v3"/><path d="M12 12v5"/></svg>`,
    electronics: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3"/></svg>`,
    home: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m3 10 9-7 9 7"/><path d="M5 10v10a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V10"/><path d="M9 21v-6h6v6"/></svg>`,
    kids: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/></svg>`,
    gifts: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="8" width="18" height="4" rx="1"/><path d="M12 8v13"/><path d="M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7"/><path d="M7.5 8a2.5 2.5 0 1 1 0-5C11 3 12 8 12 8s1-5 4.5-5a2.5 2.5 0 0 1 0 5"/></svg>`,
    shoe: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M3 16h18v2.5a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 18.5V16Z"/><path d="m3 16 2.8-8a2 2 0 0 1 1.9-1.3h3.2L13 11.5h5.2a2.8 2.8 0 0 1 2.8 2.8V16"/><path d="M9.5 10.5h3"/></svg>`,
    audio: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M6 12a3 3 0 1 1 6 0v5a2 2 0 0 1-2 2H9v-5"/><path d="M18 12a3 3 0 1 0-6 0"/><path d="M18 12v5a2 2 0 0 1-2 2h-1v-5"/></svg>`,
    perfume: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="9" width="12" height="12" rx="2.5"/><path d="M9 9V6h6v3"/><path d="M10 3h4"/><circle cx="12" cy="15" r="2.2"/></svg>`,
    book: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/><path d="M9 7h7"/><path d="M9 11h5"/></svg>`,
    hoodie: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M8 5a4 4 0 0 1 8 0l4 3-2 4-2-1v9H8v-9l-2 1-2-4 4-3Z"/><path d="M12 7v5"/></svg>`,
    fitness: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M6.5 6.5 17.5 17.5"/><path d="m3 10 4-4"/><path d="m17 18 4-4"/><path d="m4.5 11.5 7-7"/><path d="m12.5 19.5 7-7"/></svg>`,
    watch: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="6" width="12" height="12" rx="3.5"/><path d="M9 6V3h6v3"/><path d="M9 18v3h6v-3"/><path d="M12 10v2.5l1.8 1.2"/></svg>`,
  };

  const COPY = {
    ar: {
      announcement: "عروض مختارة للكويت · الشراء والدفع والشحن لدى الشريك",
      navCategories: "الأقسام",
      navOffers: "العروض",
      navHow: "كيف يعمل؟",
      region: "الكويت",
      kicker: "عروض مختارة للكويت",
      heroTitle: "أفضل صفقات AliExpress و Temu و SHEIN في مكان واحد",
      heroSub: "تصفح العروض المختارة هنا، وانتقل لإتمام الشراء والدفع والشحن مباشرة على موقع المتجر الشريك.",
      heroCta: "تصفح العروض",
      heroSecondary: "كيف يعمل؟",
      trustOffers: "15 عرضًا مختارًا",
      trustPartners: "3 شركاء",
      trustCheckout: "بدون سلة أو دفع هنا",
      emblemMeta: "تسوق مباشر لدى الشريك",
      categoriesTitle: "الأقسام",
      categoriesSub: "7 أقسام واضحة بدون تكرار — اضغط أي قسم لعرض صفقاته.",
      offersTitle: "مختارات Sigma",
      viewAll: "عرض الكل",
      offersSub: "أسعار تقريبية بالدولار والدينار، والسعر النهائي يظهر عند الشريك قبل الدفع.",
      allFilter: "الكل",
      fromLabel: "ابتداءً من",
      shopNow: "اشترِ عند الشريك ↗",
      copyCode: "نسخ الكود",
      copied: "تم النسخ ✓",
      temuCta: "تسوق في Temu ↗",
      howTitle: "كيف يعمل سيجما؟",
      steps: [
        { title: "اختر العرض", desc: "تصفح الأقسام السبعة واختر المنتج المناسب لك." },
        { title: "انتقل للشريك", desc: "يفتح لك المنتج مباشرة على AliExpress أو Temu أو SHEIN." },
        { title: "ادفع واستلم منه", desc: "الطلب والشحن والاسترجاع تتم لدى الشركة الشريكة." },
      ],
      disclosureLine: "إفصاح الشراكة: روابط Sigma وأكوادها (بما فيها كود SHEIN) بالعمولة دون أي تكلفة إضافية عليك، والأسعار تقريبية بالدولار والسعر النهائي عند الشريك قبل الدفع.",
      footerFaq: "الأسئلة الشائعة",
      footerTerms: "الخصوصية والشروط",
      footerContact: "تواصل معنا",
      footerCopy: "Sigma — متجر عروض مختارة لجمهور الكويت",
      privacyTitle: "الخصوصية والشروط",
      privacyHtml: `
        <p><strong>سياسة الخصوصية:</strong> لا يتطلب تصفح Sigma تسجيل دخول أو إنشاء حساب، ولا نقوم بجمع بيانات الدفع أو العناوين.</p>
        <p><strong>الشروط:</strong> Sigma منصة تسويق بالعمولة تعرض روابط لشركاء معتمدين (AliExpress و Temu و SHEIN). الأسعار تقريبية وقابلة للتغيير، والمسؤولية الكاملة عن الطلب والشحن والاسترجاع لدى المتجر الشريك.</p>
      `,
      contactTitle: "تواصل معنا",
      contactNote: "يمكنك تحديث البريد وحساب التواصل بسهولة من ملف data.js:",
      emptyOffers: "لا توجد عروض في هذا القسم حالياً.",
      emailLabel: "البريد الإلكتروني",
      socialLabel: "الحساب الرسمي",
    },
    en: {
      announcement: "Curated deals for Kuwait · Checkout, payment & shipping at the partner",
      navCategories: "Categories",
      navOffers: "Offers",
      navHow: "How it works",
      region: "Kuwait",
      kicker: "Curated deals for Kuwait",
      heroTitle: "Top AliExpress, Temu & SHEIN finds in one calm place",
      heroSub: "Discover handpicked partner deals here, then complete checkout, shipping, and returns directly on the partner store.",
      heroCta: "Browse Offers",
      heroSecondary: "How it works",
      trustOffers: "15 curated offers",
      trustPartners: "3 partners",
      trustCheckout: "No cart or payment here",
      emblemMeta: "Direct checkout on partner sites",
      categoriesTitle: "Categories",
      categoriesSub: "7 clear, non-overlapping categories — tap any to filter offers.",
      offersTitle: "Sigma Picks",
      viewAll: "View all",
      offersSub: "Approximate USD and KWD prices; the final price appears at partner checkout.",
      allFilter: "All",
      fromLabel: "From",
      shopNow: "Buy at partner ↗",
      copyCode: "Copy code",
      copied: "Copied ✓",
      temuCta: "Shop Temu ↗",
      howTitle: "How Sigma works",
      steps: [
        { title: "Pick a deal", desc: "Browse the 7 clean categories and pick what you like." },
        { title: "Visit partner", desc: "Open the deal directly on AliExpress, Temu or SHEIN." },
        { title: "Buy from them", desc: "Payment, shipping, and returns happen at the partner." },
      ],
      disclosureLine: "Affiliate disclosure: Sigma links and codes (including the SHEIN code) may earn commission at no extra cost to you; prices are approximate in USD and the final price is shown by the partner before payment.",
      footerFaq: "FAQ",
      footerTerms: "Privacy & Terms",
      footerContact: "Contact",
      footerCopy: "Sigma — Curated deals storefront for Kuwait",
      privacyTitle: "Privacy & Terms",
      privacyHtml: `
        <p><strong>Privacy:</strong> Browsing Sigma requires no account or login. We do not collect payment details or shipping addresses.</p>
        <p><strong>Terms:</strong> Sigma is an affiliate storefront linking to AliExpress, Temu and SHEIN. Prices are approximate and subject to change; checkout, delivery, and returns are handled by the partner store.</p>
      `,
      contactTitle: "Contact",
      contactNote: "Update your official email and handle anytime inside data.js:",
      emptyOffers: "No offers in this category yet.",
      emailLabel: "Email",
      socialLabel: "Social",
    },
  };

  const t = () => COPY[lang];
  const catById = (id) => data.categories.find((c) => c.id === id);

  function renderText() {
    const c = t();
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    document.title = lang === "ar" ? "Sigma | سيجما — عروض مختارة للكويت" : "Sigma — Curated Deals for Kuwait";

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (c[key]) el.textContent = c[key];
    });

    byId("lang-ar")?.classList.toggle("active", lang === "ar");
    byId("lang-en")?.classList.toggle("active", lang === "en");

    setText("temu-title", lang === "ar" ? data.temu.titleAr : data.temu.titleEn);
    setText("temu-desc", lang === "ar" ? data.temu.descAr : data.temu.descEn);
    setText("temu-code", data.temu.code);
    if (byId("temu-link") && data.temu.url) byId("temu-link").href = data.temu.url;
    setText("copy-btn", c.copyCode);
    byId("copy-btn")?.classList.remove("copied");
    setText("shein-title", lang === "ar" ? data.shein.titleAr : data.shein.titleEn);
    setText("shein-desc", lang === "ar" ? data.shein.descAr : data.shein.descEn);
    setText("shein-code", data.shein.code);
    setText("copy-shein-btn", c.copyCode);
    byId("copy-shein-btn")?.classList.remove("copied");

    const stepsEl = byId("steps-grid");
    if (!stepsEl) return;
    stepsEl.innerHTML = c.steps
      .map(
        (s, i) => `
      <div class="step-card">
        <div class="step-num">0${i + 1}</div>
        <h3>${s.title}</h3>
        <p>${s.desc}</p>
      </div>`
      )
      .join("");
  }

  function renderCategories() {
    const grid = byId("categories-grid");
    if (!grid) return;
    grid.innerHTML = data.categories
      .map((cat) => {
        const catOffers = data.offers.filter((o) => o.category === cat.id);
        const photoOffer =
          catOffers.find((o) => o.image && o.partner === "SHEIN") ||
          catOffers.find((o) => o.image);
        return `
      <button type="button" class="cat-card" data-cat-jump="${cat.id}">
        <span class="cat-photo">
          <span class="cat-icon">${ICONS[cat.id] || ICONS.gifts}</span>
          ${photoOffer ? `<img class="cat-img" src="${photoOffer.image}" alt="${lang === "ar" ? cat.labelAr : cat.labelEn}" loading="lazy" onerror="this.remove()">` : ""}
        </span>
        <span class="cat-card-body">
          <span class="cat-card-title">${lang === "ar" ? cat.labelAr : cat.labelEn}</span>
          <span class="cat-card-hint">${lang === "ar" ? cat.hintAr : cat.hintEn}</span>
          <span class="cat-count">${catOffers.length} ${lang === "ar" ? "عروض" : "offers"}</span>
        </span>
      </button>`;
      })
      .join("");

    grid.querySelectorAll("[data-cat-jump]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeCategory = btn.getAttribute("data-cat-jump");
        renderFilters();
        renderOffers();
        byId("offers")?.scrollIntoView({ behavior: "smooth" });
      });
    });
  }

  function renderFilters() {
    const bar = byId("filter-bar");
    if (!bar) return;
    const items = [
      { id: "all", label: t().allFilter },
      ...data.categories.map((cat) => ({
        id: cat.id,
        label: lang === "ar" ? cat.labelAr : cat.labelEn,
      })),
    ];

    bar.innerHTML = items
      .map(
        (item) => `
      <button type="button" class="filter-pill ${activeCategory === item.id ? "active" : ""}" data-filter="${item.id}">
        ${item.label}
      </button>`
      )
      .join("");

    bar.querySelectorAll("[data-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeCategory = btn.getAttribute("data-filter");
        renderFilters();
        renderOffers();
      });
    });
  }

  function renderOffers() {
    const grid = byId("offers-grid");
    if (!grid) return;
    const filtered =
      activeCategory === "all"
        ? data.offers
        : data.offers.filter((o) => o.category === activeCategory);

    if (!filtered.length) {
      grid.innerHTML = `<div class="offers-empty">${t().emptyOffers}</div>`;
      return;
    }

    grid.innerHTML = filtered
      .map((o) => {
        const cat = catById(o.category);
        const catLabel = cat ? (lang === "ar" ? cat.labelAr : cat.labelEn) : "";
        return `
      <article class="offer-card">
        <div class="offer-visual">
          ${ICONS[o.icon] || ICONS.gifts}
          ${o.image ? `<img class="offer-img" src="${o.image}" alt="${lang === "ar" ? o.titleAr : o.titleEn}" loading="lazy" onerror="this.remove()">` : ""}
          <span class="offer-partner-tag">${o.partner}</span>
        </div>
        <div>
          <div class="offer-cat">${catLabel}</div>
          <h3 class="offer-title">${lang === "ar" ? o.titleAr : o.titleEn}</h3>
        </div>
        <div class="offer-footer">
          <div class="offer-price">
            <span class="offer-price-label">${t().fromLabel}</span>
            <span class="offer-price-val">$${o.priceUsd}</span>
            <span class="offer-price-kwd">≈ ${(Number(o.priceUsd) * 0.31).toFixed(3)} ${lang === "ar" ? "د.ك" : "KWD"}</span>
          </div>
          <a class="offer-btn" href="${o.url}" target="_blank" rel="noopener noreferrer sponsored">${t().shopNow}</a>
        </div>
      </article>`;
      })
      .join("");
  }

  function openModal(type) {
    const modal = byId("info-modal");
    const titleEl = byId("modal-title");
    const bodyEl = byId("modal-body");
    if (!modal || !titleEl || !bodyEl) return;
    const c = t();

    if (type === "faq") {
      titleEl.textContent = c.footerFaq;
      bodyEl.innerHTML = data.faqs
        .map(
          (f, i) => `
        <details class="faq-item" ${i === 0 ? "open" : ""}>
          <summary>${lang === "ar" ? f.qAr : f.qEn}</summary>
          <p>${lang === "ar" ? f.aAr : f.aEn}</p>
        </details>`
        )
        .join("");
    } else if (type === "privacy") {
      titleEl.textContent = c.privacyTitle;
      bodyEl.innerHTML = c.privacyHtml;
    } else if (type === "contact") {
      titleEl.textContent = c.footerContact;
      bodyEl.innerHTML = `
        <p>${c.contactNote}</p>
        <p><strong>${c.emailLabel}:</strong> <span dir="ltr">${data.brand.contactEmail}</span></p>
        <p><strong>${c.socialLabel}:</strong> <span dir="ltr">${data.brand.contactInstagram}</span></p>
      `;
    }

    modal.classList.add("open");
  }

  function closeModal() {
    byId("info-modal")?.classList.remove("open");
  }

  function renderAll() {
    // Render offers first so a missing optional element can never hide them.
    [renderCategories, renderFilters, renderOffers, renderText].forEach((fn) => {
      try { fn(); } catch (err) { console.error(err); }
    });
  }

  // Events
  byId("lang-ar")?.addEventListener("click", () => {
    lang = "ar";
    renderAll();
  });

  byId("lang-en")?.addEventListener("click", () => {
    lang = "en";
    renderAll();
  });

  byId("copy-btn")?.addEventListener("click", async () => {
    const btn = document.getElementById("copy-btn");
    try {
      await navigator.clipboard.writeText(data.temu.code);
    } catch {
      const temp = document.createElement("textarea");
      temp.value = data.temu.code;
      document.body.appendChild(temp);
      temp.select();
      document.execCommand("copy");
      temp.remove();
    }
    btn.textContent = t().copied;
    btn.classList.add("copied");
    setTimeout(() => {
      btn.textContent = t().copyCode;
      btn.classList.remove("copied");
    }, 2200);
  });

  byId("copy-shein-btn")?.addEventListener("click", async () => {
    const btn = document.getElementById("copy-shein-btn");
    try {
      await navigator.clipboard.writeText(data.shein.code);
    } catch {
      const temp = document.createElement("textarea");
      temp.value = data.shein.code;
      document.body.appendChild(temp);
      temp.select();
      document.execCommand("copy");
      temp.remove();
    }
    btn.textContent = t().copied;
    btn.classList.add("copied");
    setTimeout(() => {
      btn.textContent = t().copyCode;
      btn.classList.remove("copied");
    }, 2200);
  });

  byId("view-all")?.addEventListener("click", () => {
    activeCategory = "all";
    renderFilters();
    renderOffers();
    byId("offers")?.scrollIntoView({ behavior: "smooth" });
  });

  const menuBtn = byId("menu-btn");
  const drawer = byId("mobile-drawer");
  menuBtn?.addEventListener("click", () => {
    if (!drawer) return;
    const open = drawer.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", String(open));
  });
  drawer?.querySelectorAll("a").forEach((a) => {
    a.addEventListener("click", () => {
      drawer.classList.remove("open");
      menuBtn?.setAttribute("aria-expanded", "false");
    });
  });

  document.querySelectorAll("[data-modal]").forEach((btn) => {
    btn.addEventListener("click", () => openModal(btn.getAttribute("data-modal")));
  });
  byId("modal-close")?.addEventListener("click", closeModal);
  byId("info-modal")?.addEventListener("click", (e) => {
    if (e.target.id === "info-modal") closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeModal();
  });

  renderAll();
})();

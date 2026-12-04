/* ==========================================================================
   ERRAND GLOBAL REAL ESTATE | INTERACTIVE MOTION & PORTFOLIO ENGINE
   ========================================================================== */

(function () {
  'use strict';

  /* ------------------------------------------------------------------------
     1. ACTIVE ARCHITECTURAL MOTION HERO (2.4s Cross-Dissolve + Ken Burns)
     ------------------------------------------------------------------------ */
  const HERO_SLIDES = [
    {
      estate: "01 · Ara's Court, Ajibode",
      district: 'Ajibode, Ibadan',
      title: 'Certificate of Occupancy (C of O)',
      price: '₦800,000 · 500 sqm'
    },
    {
      estate: '02 · Bodija Executive Villas',
      district: 'Old & New Bodija, Ibadan',
      title: "C of O & Governor's Consent",
      price: '₦48,000,000 · Residence'
    },
    {
      estate: '03 · Akobo Signature Plots',
      district: 'Akobo GRA Axis, Ibadan',
      title: 'Registered Survey & C of O',
      price: '₦1,500,000 · 600 sqm'
    }
  ];

  const SLIDE_INTERVAL_MS = 2400;
  const EXIT_CLEANUP_MS = 1000;

  const slideNodes = Array.from(document.querySelectorAll('.hero-slide'));
  const indexButtons = Array.from(document.querySelectorAll('.slide-index'));
  const progressFill = document.getElementById('hero-progress');
  const ledgerFields = {
    estate: document.getElementById('ledger-estate'),
    district: document.getElementById('ledger-district'),
    title: document.getElementById('ledger-title'),
    price: document.getElementById('ledger-price')
  };

  let currentSlide = 0;
  let slideTimer = null;
  let ledgerTimeout = null;
  let exitTimeout = null;

  function restartProgressBar() {
    if (!progressFill) return;
    progressFill.classList.remove('is-running');
    // Force layout flush so the CSS animation restarts cleanly on every cycle
    void progressFill.offsetWidth;
    progressFill.classList.add('is-running');
  }

  function updateLedgerText(index, animate) {
    const spec = HERO_SLIDES[index];
    if (!spec) return;

    if (ledgerTimeout) {
      window.clearTimeout(ledgerTimeout);
      ledgerTimeout = null;
    }

    const nodes = Object.values(ledgerFields).filter(Boolean);
    if (!animate) {
      nodes.forEach((el) => el.classList.remove('is-updating'));
      if (ledgerFields.estate) ledgerFields.estate.textContent = spec.estate;
      if (ledgerFields.district) ledgerFields.district.textContent = spec.district;
      if (ledgerFields.title) ledgerFields.title.textContent = spec.title;
      if (ledgerFields.price) ledgerFields.price.textContent = spec.price;
      return;
    }

    nodes.forEach((el) => el.classList.add('is-updating'));
    ledgerTimeout = window.setTimeout(() => {
      if (ledgerFields.estate) ledgerFields.estate.textContent = spec.estate;
      if (ledgerFields.district) ledgerFields.district.textContent = spec.district;
      if (ledgerFields.title) ledgerFields.title.textContent = spec.title;
      if (ledgerFields.price) ledgerFields.price.textContent = spec.price;
      nodes.forEach((el) => el.classList.remove('is-updating'));
      ledgerTimeout = null;
    }, 120);
  }

  function transitionToSlide(nextIndex) {
    if (nextIndex === currentSlide || slideNodes.length === 0) return;

    if (exitTimeout) {
      window.clearTimeout(exitTimeout);
      exitTimeout = null;
    }

    const prevSlide = slideNodes[currentSlide];
    const nextSlide = slideNodes[nextIndex];

    // Clear all non-participating slides
    slideNodes.forEach((node) => {
      if (node !== prevSlide && node !== nextSlide) {
        node.classList.remove('is-active', 'is-exiting');
      }
    });

    // Keep previous slide fully opaque underneath (z-index: 2) while incoming fades 0->1 (z-index: 3)
    if (prevSlide) {
      prevSlide.classList.remove('is-active');
      prevSlide.classList.add('is-exiting');
      exitTimeout = window.setTimeout(() => {
        prevSlide.classList.remove('is-exiting');
        exitTimeout = null;
      }, EXIT_CLEANUP_MS);
    }

    // Reset incoming image Ken Burns animation cleanly before revealing
    const nextImg = nextSlide.querySelector('img');
    if (nextImg) {
      nextImg.style.animation = 'none';
      void nextImg.offsetWidth;
      nextImg.style.animation = '';
    }

    nextSlide.classList.remove('is-exiting');
    nextSlide.classList.add('is-active');

    indexButtons.forEach((btn, idx) => {
      const active = idx === nextIndex;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', String(active));
    });

    currentSlide = nextIndex;
    updateLedgerText(nextIndex, true);
    restartProgressBar();
  }

  function startHeroAutoplay() {
    if (slideTimer) window.clearInterval(slideTimer);
    slideTimer = window.setInterval(() => {
      const next = (currentSlide + 1) % HERO_SLIDES.length;
      transitionToSlide(next);
    }, SLIDE_INTERVAL_MS);
  }

  indexButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = Number(btn.dataset.target);
      if (Number.isNaN(target)) return;
      transitionToSlide(target);
      startHeroAutoplay();
    });
  });

  // Start hero progress bar & autoplay immediately on load
  updateLedgerText(0, false);
  restartProgressBar();
  startHeroAutoplay();

  /* ------------------------------------------------------------------------
     2. HEADER SCROLL ELEVATION
     ------------------------------------------------------------------------ */
  const siteHeader = document.getElementById('site-header');
  function syncHeaderState() {
    if (!siteHeader) return;
    siteHeader.classList.toggle('is-scrolled', window.scrollY > 36);
  }
  window.addEventListener('scroll', syncHeaderState, { passive: true });
  syncHeaderState();

  /* ------------------------------------------------------------------------
     3. AUTHENTIC IBADAN PROPERTY PORTFOLIO & INTERACTIVE FILTERS
     ------------------------------------------------------------------------ */
  const IBADAN_ESTATES = [
    {
      id: 'aras-court',
      name: "Ara's Court Estate",
      district: 'Ajibode',
      type: 'Land',
      footprint: '500 sqm',
      titleDoc: 'C of O',
      price: '₦800,000',
      summary: 'Dry, beaconed residential plots in Ajibode with graded access roads, power infrastructure, and serene estate security.',
      highlights: 'Good Road Network · Electricity · Secure Estate',
      image: 'assets/prop-aras-court.jpg',
      selectValue: "Ara's Court Estate, Ajibode"
    },
    {
      id: 'bodija-villas',
      name: 'Bodija Executive Villas',
      district: 'Bodija',
      type: 'Residence',
      footprint: '4-Bed Villa',
      titleDoc: "C of O & Gov. Consent",
      price: '₦48,000,000',
      summary: 'Architectural contemporary residences situated inside Bodija’s established residential enclave with private courtyard finishes.',
      highlights: 'Prime Bodija Enclave · Contemporary Finish · Private Compound',
      image: 'assets/prop-bodija-villas.jpg',
      selectValue: 'Bodija Executive Villas, Bodija'
    },
    {
      id: 'akobo-victory',
      name: 'Akobo Signature Plots, Victory Garden',
      district: 'Akobo',
      type: 'Land',
      footprint: '600 sqm',
      titleDoc: 'Survey & C of O',
      price: '₦1,500,000',
      summary: 'Perimeter-fenced gated community along the Akobo GRA corridor offering instant physical allocation upon settlement.',
      highlights: 'Dry Land · Perimeter Fencing · Instant Allocation',
      image: 'assets/prop-akobo-victory.jpg',
      selectValue: 'Akobo Signature Plots (Victory Garden), Akobo'
    },
    {
      id: 'sapphire-heights',
      name: 'Sapphire Heights Duplex',
      district: 'Iyaganku G.R.A',
      type: 'Residence',
      footprint: '4-Bed Duplex',
      titleDoc: 'C of O',
      price: '₦35,000,000',
      summary: 'Detached executive residence in Iyaganku G.R.A featuring landscaped pool terrace, 24-hour power architecture, and perimeter security.',
      highlights: 'Swimming Pool · 24h Power · G.R.A Security',
      image: 'assets/prop-iyaganku-sapphire.jpg',
      selectValue: 'Sapphire Heights Duplex, Iyaganku G.R.A'
    },
    {
      id: 'royal-palm-moniya',
      name: 'Royal Palm Estate',
      district: 'Moniya',
      type: 'Land',
      footprint: '450 sqm',
      titleDoc: 'Registered Survey',
      price: '₦600,000',
      summary: 'High-appreciation investment plots positioned near the Moniya Railway Terminal and Ibadan Dry Port growth corridor.',
      highlights: 'Near Train Station · Rapid Growth Axis · Verified Survey',
      image: 'assets/prop-moniya-royal.jpg',
      selectValue: 'Royal Palm Estate, Moniya'
    },
    {
      id: 'green-valley-commercial',
      name: 'Green Valley Commercial',
      district: 'Ring Road',
      type: 'Commercial',
      footprint: '1,000 sqm',
      titleDoc: 'Commercial C of O',
      price: '₦20,000,000',
      summary: 'Main-road facing commercial allocation on Ring Road tailored for corporate offices, retail plazas, or mixed-use development.',
      highlights: 'Main Road Frontage · High-Traffic Corridor · Plaza Ready',
      image: 'assets/prop-ringroad-commercial.jpg',
      selectValue: 'Green Valley Commercial, Ring Road'
    }
  ];

  const portfolioGrid = document.getElementById('portfolio-grid');
  const portfolioCount = document.getElementById('portfolio-count');
  const districtButtons = Array.from(document.querySelectorAll('#district-filters .filter-pill'));
  const typeButtons = Array.from(document.querySelectorAll('#type-filters .filter-pill'));
  const estateSelect = document.getElementById('client-estate');

  let activeDistrict = 'all';
  let activeType = 'all';

  function renderPortfolio() {
    if (!portfolioGrid) return;

    const filtered = IBADAN_ESTATES.filter((item) => {
      const matchDistrict = activeDistrict === 'all' || item.district === activeDistrict;
      const matchType = activeType === 'all' || item.type === activeType;
      return matchDistrict && matchType;
    });

    if (portfolioCount) {
      const label = filtered.length === 1 ? 'listing' : 'listings';
      portfolioCount.textContent = `Showing ${filtered.length} of ${IBADAN_ESTATES.length} verified ${label}`;
    }

    if (filtered.length === 0) {
      portfolioGrid.innerHTML = `
        <div class="portfolio-empty">
          <p>No active listings match both <strong>${activeDistrict}</strong> and <strong>${activeType}</strong>. Reset filters to view all documented Ibadan estates.</p>
          <button type="button" class="btn btn-bronze" id="reset-filters-btn">Show All Estates</button>
        </div>
      `;
      const resetBtn = document.getElementById('reset-filters-btn');
      if (resetBtn) {
        resetBtn.addEventListener('click', () => {
          setDistrictFilter('all');
          setTypeFilter('all');
        });
      }
      return;
    }

    portfolioGrid.innerHTML = filtered
      .map(
        (item) => `
      <article class="estate-card" data-estate-id="${item.id}">
        <div class="estate-media">
          <img src="${item.image}" alt="${item.name} in ${item.district}, Ibadan" loading="lazy">
        </div>
        <div class="estate-body">
          <div class="estate-meta-top">
            <span>${item.district}, Ibadan</span>
            <span>${item.type}</span>
          </div>
          <h3 class="estate-title">${item.name}</h3>
          <p class="estate-summary">${item.summary}</p>
          <dl class="estate-specs">
            <div class="spec-col">
              <dt>Footprint</dt>
              <dd>${item.footprint}</dd>
            </div>
            <div class="spec-col">
              <dt>Title</dt>
              <dd>${item.titleDoc}</dd>
            </div>
            <div class="spec-col">
              <dt>Allocation</dt>
              <dd>${item.price}</dd>
            </div>
          </dl>
          <div class="estate-footer">
            <span class="estate-features-inline">${item.highlights}</span>
            <div style="display:flex;align-items:center;gap:14px;flex-wrap:wrap;">
              <button type="button" class="estate-action estate-inspect-btn" data-inspect-id="${item.id}" style="opacity:0.8;">
                Inspect Details
              </button>
              <button type="button" class="estate-action" data-inquire="${item.selectValue}">
                Request Dossier &rarr;
              </button>
            </div>
          </div>
        </div>
      </article>
    `
      )
      .join('');

    portfolioGrid.querySelectorAll('.estate-inspect-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const estate = IBADAN_ESTATES.find((e) => e.id === btn.dataset.inspectId);
        if (estate) openEstateModal(estate);
      });
    });

    portfolioGrid.querySelectorAll('.estate-action[data-inquire]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const chosen = btn.dataset.inquire;
        if (estateSelect && chosen) {
          estateSelect.value = chosen;
        }
        const advisory = document.getElementById('advisory');
        if (advisory) {
          advisory.scrollIntoView({ behavior: 'smooth' });
        }
        const nameInput = document.getElementById('client-name');
        if (nameInput) {
          window.setTimeout(() => nameInput.focus(), 450);
        }
      });
    });
  }

  function openEstateModal(estate) {
    let overlay = document.getElementById('estate-detail-modal');
    if (!overlay) {
      overlay = document.createElement('div');
      overlay.id = 'estate-detail-modal';
      overlay.setAttribute('role', 'dialog');
      overlay.setAttribute('aria-modal', 'true');
      overlay.style.cssText =
        'position:fixed;inset:0;z-index:1000;background:rgba(15,13,11,0.72);backdrop-filter:blur(6px);display:flex;align-items:center;justify-content:center;padding:20px;';
      overlay.addEventListener('click', (e) => {
        if (e.target === overlay) closeEstateModal();
      });
      document.body.appendChild(overlay);
    }

    const waMsg = encodeURIComponent(
      `Hello Errand Global Advisory, I would like to request the verified dossier and schedule an inspection for ${estate.name} (${estate.district}, ${estate.price}).`
    );

    overlay.innerHTML = `
      <div style="background:#FAF8F5;color:#171513;max-width:620px;width:100%;border-radius:16px;overflow:hidden;box-shadow:0 24px 64px rgba(0,0,0,0.35);max-height:90vh;overflow-y:auto;">
        <div style="position:relative;height:220px;overflow:hidden;background:#171513;">
          <img src="${estate.image}" alt="${estate.name}" style="width:100%;height:100%;object-fit:cover;display:block;">
          <button type="button" id="estate-modal-close" aria-label="Close estate details" style="position:absolute;top:14px;right:14px;width:36px;height:36px;border-radius:999px;border:none;background:rgba(23,21,19,0.8);color:#FAF8F5;font-size:18px;cursor:pointer;">&times;</button>
        </div>
        <div style="padding:28px;">
          <p style="font-size:11px;letter-spacing:0.14em;text-transform:uppercase;color:#8A6D46;margin:0 0 8px;">${estate.district}, Ibadan · ${estate.type}</p>
          <h3 style="font-size:26px;margin:0 0 10px;line-height:1.2;">${estate.name}</h3>
          <p style="font-size:14px;line-height:1.65;color:#453E38;margin:0 0 20px;">${estate.summary}</p>
          <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:12px;padding:16px;background:#F1ECE4;border-radius:10px;margin-bottom:18px;">
            <div><span style="display:block;font-size:10px;text-transform:uppercase;letter-spacing:0.1em;color:#6E655D;">Footprint</span><strong style="font-size:14px;">${estate.footprint}</strong></div>
            <div><span style="display:block;font-size:10px;text-transform:uppercase;letter-spacing:0.1em;color:#6E655D;">Title Document</span><strong style="font-size:14px;">${estate.titleDoc}</strong></div>
            <div><span style="display:block;font-size:10px;text-transform:uppercase;letter-spacing:0.1em;color:#6E655D;">Allocation</span><strong style="font-size:14px;">${estate.price}</strong></div>
          </div>
          <p style="font-size:13px;color:#453E38;margin:0 0 22px;"><strong>Verified Highlights:</strong> ${estate.highlights}</p>
          <div style="display:flex;flex-wrap:wrap;gap:10px;">
            <button type="button" id="estate-modal-book" class="btn btn-bronze" style="cursor:pointer;">Book Site Inspection</button>
            <a href="https://wa.me/2349032879632?text=${waMsg}" target="_blank" rel="noopener noreferrer" class="btn btn-outline-dark" style="text-decoration:none;border:1px solid #171513;color:#171513;padding:12px 20px;border-radius:4px;font-size:13px;font-weight:600;">WhatsApp Advisory</a>
          </div>
        </div>
      </div>
    `;

    overlay.hidden = false;
    document.body.style.overflow = 'hidden';

    const closeBtn = document.getElementById('estate-modal-close');
    const bookBtn = document.getElementById('estate-modal-book');
    if (closeBtn) closeBtn.addEventListener('click', closeEstateModal);
    if (bookBtn) {
      bookBtn.addEventListener('click', () => {
        closeEstateModal();
        if (estateSelect) estateSelect.value = estate.selectValue;
        const advisory = document.getElementById('advisory');
        if (advisory) advisory.scrollIntoView({ behavior: 'smooth' });
        const nameInput = document.getElementById('client-name');
        if (nameInput) window.setTimeout(() => nameInput.focus(), 420);
      });
    }
  }

  function closeEstateModal() {
    const overlay = document.getElementById('estate-detail-modal');
    if (overlay) {
      overlay.hidden = true;
      overlay.remove();
    }
    document.body.style.overflow = '';
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeEstateModal();
  });

  function setDistrictFilter(district) {
    activeDistrict = district;
    districtButtons.forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.district === district);
    });
    renderPortfolio();
  }

  function setTypeFilter(type) {
    activeType = type;
    typeButtons.forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.type === type);
    });
    renderPortfolio();
  }

  districtButtons.forEach((btn) => {
    btn.addEventListener('click', () => setDistrictFilter(btn.dataset.district || 'all'));
  });

  typeButtons.forEach((btn) => {
    btn.addEventListener('click', () => setTypeFilter(btn.dataset.type || 'all'));
  });

  // Footer district jump links
  document.querySelectorAll('[data-jump-district]').forEach((link) => {
    link.addEventListener('click', () => {
      const targetDistrict = link.dataset.jumpDistrict;
      if (targetDistrict) {
        setTypeFilter('all');
        setDistrictFilter(targetDistrict);
      }
    });
  });

  renderPortfolio();

  /* ------------------------------------------------------------------------
     4. DIRECT ADVISORY FORM VALIDATION & CONFIRMATION
     ------------------------------------------------------------------------ */
  const advisoryForm = document.getElementById('advisory-form');
  const formFeedback = document.getElementById('form-feedback');

  if (advisoryForm && formFeedback) {
    advisoryForm.addEventListener('submit', (event) => {
      event.preventDefault();

      const name = (document.getElementById('client-name')?.value || '').trim();
      const phone = (document.getElementById('client-phone')?.value || '').trim();
      const estate = document.getElementById('client-estate')?.value || "Ara's Court Estate, Ajibode";
      const mode = advisoryForm.querySelector('input[name="mode"]:checked')?.value || 'In-Person Site Tour';

      formFeedback.className = 'form-feedback';

      if (name.length < 2) {
        formFeedback.classList.add('is-error');
        formFeedback.textContent = 'Please provide your full name to register your inspection request.';
        document.getElementById('client-name')?.focus();
        return;
      }

      if (phone.replace(/\D/g, '').length < 8) {
        formFeedback.classList.add('is-error');
        formFeedback.textContent = 'Please enter a valid telephone number so our Ajibode desk can confirm your appointment.';
        document.getElementById('client-phone')?.focus();
        return;
      }

      formFeedback.classList.add('is-success');
      const waSummary = encodeURIComponent(
        `Hello Errand Global, I just logged an inspection request:\nName: ${name}\nPhone: ${phone}\nEstate: ${estate}\nMode: ${mode}`
      );
      formFeedback.innerHTML = `Inspection dossier logged for <strong>${name}</strong> (${mode}, ${estate}). Our Ajibode desk will reach you on ${phone}, or <a href="https://wa.me/2349032879632?text=${waSummary}" target="_blank" rel="noopener noreferrer" style="text-decoration:underline;font-weight:600;color:inherit;">send immediately on WhatsApp</a>.`;
      try {
        window.localStorage.setItem(
          'errand_last_inspection_v1',
          JSON.stringify({ name, phone, estate, mode })
        );
      } catch {
        // Ignore storage errors
      }
      advisoryForm.reset();
    });
  }
})();

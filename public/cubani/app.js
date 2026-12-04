/* ==========================================================================
   CUBANI | Culinary, Baking & Nutrition Institute
   Active Motion Controller, Flour-Dust Cinema Canvas & Atelier Interactions
   ========================================================================== */

(function () {
  'use strict';

  /* ------------------------------------------------------------------------
     1. CANONICAL INSTITUTE DATA (Authentic CUBANI Streams & Syllabi)
     ------------------------------------------------------------------------ */
  const DISCIPLINES = [
    {
      key: 'culinary',
      index: '01',
      streamCode: 'STREAM A',
      streamTag: 'Stream A · Thermal Synthesis',
      title: 'Culinary Arts',
      diploma: 'Master Chef Diploma',
      hours: '1,500 Hours',
      cert: 'Master Chef',
      metricLabel: 'Thermal Envelope',
      metricValue: 'Up to 400°C',
      intensity: 'High Intensity',
      subtitle: 'Precision, Knife, Fire',
      heroCaption:
        'Thermal kinetics, sub-millimeter forged steel geometry, and architectural plating composition.',
      outcome:
        'Graduates command executive-caliber savory production, thermal control, and original tasting-menu architecture.',
      modules: [
        {
          num: '01',
          title: 'Knife Mechanics & Geometry',
          desc: 'Calibrating wrist mechanics to execute julienne, brunoise, and tourné profiles within sub-millimeter tolerances.'
        },
        {
          num: '02',
          title: 'Thermal Protein Architecture',
          desc: 'Controlling molecular collagen denaturation, Maillard reactions, and lipid-water balance under direct flame.'
        },
        {
          num: '03',
          title: 'Bespoke Plating Configurations',
          desc: 'Designing visual compositions leveraging negative space, architectural symmetry, and chromatic tension.'
        }
      ]
    },
    {
      key: 'baking',
      index: '02',
      streamCode: 'STREAM B',
      streamTag: 'Stream B · Dough Architecture',
      title: 'Artisanal Baking',
      diploma: 'Master Baker Diploma',
      hours: '1,200 Hours',
      cert: 'Master Baker',
      metricLabel: 'Geometry Standard',
      metricValue: '90° Cut-Lines',
      intensity: 'Advanced',
      subtitle: 'The Architecture of Dough',
      heroCaption:
        'Viscoelastic gluten calibration, micro-lamination geometry, wild fermentation, and structural patisserie.',
      outcome:
        'Graduates master wild sourdough microbiology, precision laminated viennoiserie, and load-bearing architectural pastry.',
      modules: [
        {
          num: '01',
          title: 'Sourdough Fermentation',
          desc: 'Studying enzymatic kinetics, wild micro-flora colonization, lactic-to-acetic ratios, and ambient moisture calculation.'
        },
        {
          num: '02',
          title: 'Lamination Geometry',
          desc: 'Engineering multi-layered lipid matrices and puff pastries with exact geometric fold patterns and thermal restraint.'
        },
        {
          num: '03',
          title: 'Structural Patisserie',
          desc: 'Designing load-bearing vertical desserts utilizing sugar glass tension, tempered couverture, and micro-weight balance.'
        }
      ]
    },
    {
      key: 'nutrition',
      index: '03',
      streamCode: 'STREAM C',
      streamTag: 'Stream C · Clinical Metabolic',
      title: 'Master Nutrition',
      diploma: 'Master Nutritionist Diploma',
      hours: '1,000 Hours',
      cert: 'Master Nutritionist',
      metricLabel: 'Alignment',
      metricValue: 'Bio-Organic',
      intensity: 'Scientific',
      subtitle: 'Chemical Synergy & Satiety',
      heroCaption:
        'Molecular bioavailability mapping, lacto-fermentation bio-preservation, and restorative flavor synthesis.',
      outcome:
        'Graduates formulate clinical performance menus that unite metabolic precision with Michelin-caliber sensory restraint.',
      modules: [
        {
          num: '01',
          title: 'Metabolic Pathway Mapping',
          desc: 'Mapping compound bioavailability and hormonal response curves to formulate optimized clinical performance diets.'
        },
        {
          num: '02',
          title: 'Bio-Preservation Sciences',
          desc: 'Controlling enzyme degradation and microbial pathways via lacto-fermentation, osmotic curing, and smoke suspension.'
        },
        {
          num: '03',
          title: 'Functional Flavor Architecture',
          desc: 'Synthesizing high-density bio-organic nutrients into refined, clean sensory profiles without synthetic compromise.'
        }
      ]
    }
  ];

  const STREAM_NAME_MAP = {
    culinary: 'Culinary Arts',
    baking: 'Artisanal Baking',
    nutrition: 'Master Nutrition'
  };

  let reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ------------------------------------------------------------------------
     2. HERO SYNCHRONIZED AUTO-CYCLING DISCIPLINE INDEX (2.4s INTERVAL)
     ------------------------------------------------------------------------ */
  const CYCLE_MS = 2400;
  let activeHeroIndex = 0;
  let cyclePlaying = true;
  let cycleStartTime = performance.now();
  let cycleElapsedBeforePause = 0;
  let heroInView = true;

  const heroTabs = Array.from(document.querySelectorAll('[data-hero-slide]'));
  const heroProgressFills = Array.from(document.querySelectorAll('[data-progress-fill]'));
  const heroPlateImgs = Array.from(document.querySelectorAll('[data-plate-img]'));
  const heroCaptionSlides = Array.from(document.querySelectorAll('[data-caption-slide]'));
  const heroCounterEl = document.getElementById('hero-plate-counter');
  const heroPlateNumEl = document.getElementById('hero-plate-num');
  const heroPlateStreamEl = document.getElementById('hero-plate-stream');
  const heroPlateHoursEl = document.getElementById('hero-plate-hours');
  const heroCycleToggle = document.getElementById('hero-cycle-toggle');
  const heroCycleLabel = document.getElementById('hero-cycle-label');

  let prevHeroIndex = -1;
  let prevClearTimer = null;

  function applyHeroSlide(index, resetTimer) {
    const nextIndex = (index + DISCIPLINES.length) % DISCIPLINES.length;
    const oldIndex = activeHeroIndex;
    activeHeroIndex = nextIndex;
    const item = DISCIPLINES[activeHeroIndex];

    heroTabs.forEach(function (tab, i) {
      const isCurrent = i === activeHeroIndex;
      tab.classList.toggle('is-active', isCurrent);
      tab.setAttribute('aria-selected', isCurrent ? 'true' : 'false');
    });

    heroProgressFills.forEach(function (fill, i) {
      if (i < activeHeroIndex) {
        fill.style.transform = 'scaleX(1)';
      } else {
        fill.style.transform = 'scaleX(0)';
      }
    });

    // Zero-dip optical cross-dissolve: keep outgoing image visible underneath while incoming fades in
    clearTimeout(prevClearTimer);
    if (prevHeroIndex !== -1 && oldIndex !== nextIndex) {
      heroPlateImgs.forEach(function (img, i) {
        img.classList.toggle('is-prev', i === oldIndex);
        img.classList.toggle('is-active', i === nextIndex);
      });
      prevClearTimer = setTimeout(function () {
        heroPlateImgs.forEach(function (img) {
          img.classList.remove('is-prev');
        });
      }, 760);
    } else {
      heroPlateImgs.forEach(function (img, i) {
        img.classList.remove('is-prev');
        img.classList.toggle('is-active', i === nextIndex);
      });
    }
    prevHeroIndex = nextIndex;

    heroCaptionSlides.forEach(function (slide, i) {
      slide.classList.toggle('is-active', i === activeHeroIndex);
    });

    if (heroCounterEl) heroCounterEl.textContent = item.index + ' / 03';
    if (heroPlateNumEl) heroPlateNumEl.textContent = item.index;
    if (heroPlateStreamEl) heroPlateStreamEl.textContent = item.streamTag;
    if (heroPlateHoursEl) heroPlateHoursEl.textContent = item.hours;

    if (resetTimer) {
      cycleStartTime = performance.now();
      cycleElapsedBeforePause = 0;
    }
  }

  heroTabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      const idx = Number(tab.getAttribute('data-hero-slide')) || 0;
      applyHeroSlide(idx, true);
    });
  });

  if (heroCycleToggle) {
    heroCycleToggle.addEventListener('click', function () {
      cyclePlaying = !cyclePlaying;
      if (cyclePlaying) {
        cycleStartTime = performance.now() - cycleElapsedBeforePause;
        heroCycleToggle.setAttribute('aria-pressed', 'false');
        heroCycleToggle.setAttribute('aria-label', 'Pause discipline exhibition cycle');
        if (heroCycleLabel) heroCycleLabel.textContent = 'Cycle Active';
      } else {
        cycleElapsedBeforePause = Math.min(performance.now() - cycleStartTime, CYCLE_MS);
        heroCycleToggle.setAttribute('aria-pressed', 'true');
        heroCycleToggle.setAttribute('aria-label', 'Resume discipline exhibition cycle');
        if (heroCycleLabel) heroCycleLabel.textContent = 'Cycle Paused';
      }
    });
  }

  function tickHeroCycle(now) {
    if (cyclePlaying && heroInView && !reducedMotion) {
      const elapsed = now - cycleStartTime;
      const ratio = Math.min(elapsed / CYCLE_MS, 1);
      const activeFill = heroProgressFills[activeHeroIndex];
      if (activeFill) {
        activeFill.style.transform = 'scaleX(' + ratio.toFixed(4) + ')';
      }
      if (elapsed >= CYCLE_MS) {
        applyHeroSlide(activeHeroIndex + 1, true);
      }
    } else if (reducedMotion) {
      const activeFill = heroProgressFills[activeHeroIndex];
      if (activeFill) activeFill.style.transform = 'scaleX(1)';
    }
    requestAnimationFrame(tickHeroCycle);
  }

  applyHeroSlide(0, true);
  requestAnimationFrame(tickHeroCycle);

  /* ------------------------------------------------------------------------
     3. ULTRA-SUBTLE 60FPS HTML5 CANVAS BACKLIT FLOUR-DUST DRIFT OVERLAY
        Delicate gallery cinema feel matching hero_cooking.png light shaft
     ------------------------------------------------------------------------ */
  const flourCanvas = document.getElementById('flour-canvas');
  const heroSection = document.getElementById('hero');

  if (flourCanvas && heroSection) {
    const ctx = flourCanvas.getContext('2d', { alpha: true });
    let cw = 0;
    let ch = 0;
    let dpr = 1;
    let motes = [];

    function createMote(seedRandomPos) {
      const isBokeh = Math.random() < 0.14;
      // Concentrate gentle density slightly toward center-right where the warm shaft falls
      const x = seedRandomPos
        ? Math.pow(Math.random(), 0.72) * cw
        : Math.random() < 0.65
          ? (0.18 + Math.random() * 0.85) * cw
          : Math.random() * cw;
      const y = seedRandomPos ? Math.random() * ch : ch + Math.random() * 48;

      return {
        x: x,
        y: y,
        r: isBokeh ? 2.4 + Math.random() * 2.8 : 0.48 + Math.random() * 1.35,
        vx: 0.08 + Math.random() * 0.22,
        vy: -(0.12 + Math.random() * 0.30),
        driftAmp: 0.12 + Math.random() * 0.28,
        driftFreq: 0.00045 + Math.random() * 0.00085,
        phase: Math.random() * Math.PI * 2,
        baseAlpha: isBokeh ? 0.055 + Math.random() * 0.065 : 0.14 + Math.random() * 0.28,
        warmTint: Math.random() > 0.35,
        bokeh: isBokeh
      };
    }

    function resizeCanvas() {
      const rect = heroSection.getBoundingClientRect();
      cw = Math.max(1, Math.floor(rect.width));
      ch = Math.max(1, Math.floor(rect.height));
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      flourCanvas.width = Math.floor(cw * dpr);
      flourCanvas.height = Math.floor(ch * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const targetCount = cw < 768 ? 36 : 74;
      if (motes.length === 0) {
        for (let i = 0; i < targetCount; i++) {
          motes.push(createMote(true));
        }
      } else if (motes.length < targetCount) {
        while (motes.length < targetCount) motes.push(createMote(true));
      } else if (motes.length > targetCount) {
        motes.length = targetCount;
      }
    }

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas, { passive: true });

    if ('IntersectionObserver' in window) {
      const heroObserver = new IntersectionObserver(
        function (entries) {
          heroInView = entries[0].isIntersecting;
          if (heroInView && cyclePlaying) {
            cycleStartTime = performance.now() - cycleElapsedBeforePause;
          } else if (!heroInView && cyclePlaying) {
            cycleElapsedBeforePause = Math.min(performance.now() - cycleStartTime, CYCLE_MS);
          }
        },
        { threshold: 0.05 }
      );
      heroObserver.observe(heroSection);
    }

    function renderFlourDust(time) {
      if (heroInView && !reducedMotion) {
        ctx.clearRect(0, 0, cw, ch);

        // Subtle warm backlit shaft bloom in upper-right matching hero_cooking.png
        const shaft = ctx.createRadialGradient(cw * 0.88, ch * 0.24, 10, cw * 0.84, ch * 0.32, cw * 0.56);
        shaft.addColorStop(0, 'rgba(218, 190, 142, 0.065)');
        shaft.addColorStop(0.55, 'rgba(196, 165, 110, 0.02)');
        shaft.addColorStop(1, 'rgba(9, 9, 11, 0)');
        ctx.fillStyle = shaft;
        ctx.fillRect(0, 0, cw, ch);

        for (let i = 0; i < motes.length; i++) {
          const m = motes[i];
          const sway = Math.sin(time * m.driftFreq + m.phase) * m.driftAmp;
          m.x += m.vx + sway * 0.35;
          m.y += m.vy;

          // Wrap gently back into lower/left drift corridor
          if (m.y < -14 || m.x > cw + 18) {
            const fresh = createMote(false);
            if (Math.random() < 0.35) {
              fresh.x = (0.1 + Math.random() * 0.45) * cw;
              fresh.y = (0.35 + Math.random() * 0.65) * ch;
            }
            motes[i] = fresh;
            continue;
          }

          // Directional illumination: stronger catchlight on center-right shaft, quiet over left H1
          const xNorm = m.x / cw;
          const yNorm = m.y / ch;
          const lightCatch = 0.26 + 0.92 * Math.max(0, Math.min(1, (xNorm - 0.14) / 0.78));
          const edgeFade = Math.min(1, yNorm * 4.5, (1 - yNorm) * 4.5);
          const twinkle = 0.82 + 0.18 * Math.sin(time * 0.0014 + m.phase * 1.7);
          const alpha = Math.max(0, Math.min(0.42, m.baseAlpha * lightCatch * edgeFade * twinkle));

          if (alpha < 0.008) continue;

          const rgb = m.warmTint ? '234, 218, 190' : '243, 239, 231';

          if (m.bokeh) {
            const grad = ctx.createRadialGradient(m.x, m.y, 0, m.x, m.y, m.r * 2.2);
            grad.addColorStop(0, 'rgba(' + rgb + ', ' + alpha.toFixed(3) + ')');
            grad.addColorStop(1, 'rgba(' + rgb + ', 0)');
            ctx.fillStyle = grad;
            ctx.beginPath();
            ctx.arc(m.x, m.y, m.r * 2.2, 0, Math.PI * 2);
            ctx.fill();
          } else {
            ctx.fillStyle = 'rgba(' + rgb + ', ' + alpha.toFixed(3) + ')';
            ctx.beginPath();
            ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      } else if (reducedMotion) {
        ctx.clearRect(0, 0, cw, ch);
      }

      requestAnimationFrame(renderFlourDust);
    }

    requestAnimationFrame(renderFlourDust);
  }

  /* ------------------------------------------------------------------------
     4. SECTION 2 SUBTLE SCROLL PARALLAX (canvas_of_silence.png)
     ------------------------------------------------------------------------ */
  const parallaxSilence = document.getElementById('parallax-silence');
  let scrollTicking = false;

  function updateParallax() {
    scrollTicking = false;
    if (!parallaxSilence || reducedMotion) {
      if (parallaxSilence) parallaxSilence.style.transform = 'translate3d(0, 0, 0)';
      return;
    }
    const rect = parallaxSilence.parentElement.getBoundingClientRect();
    const vh = window.innerHeight || 900;
    if (rect.bottom > 0 && rect.top < vh) {
      const progress = (vh - rect.top) / (vh + rect.height);
      const offset = (progress - 0.5) * 34;
      parallaxSilence.style.transform = 'translate3d(0, ' + offset.toFixed(2) + 'px, 0) scale(1.06)';
    }
  }

  window.addEventListener(
    'scroll',
    function () {
      if (!scrollTicking) {
        scrollTicking = true;
        requestAnimationFrame(updateParallax);
      }
    },
    { passive: true }
  );
  updateParallax();

  /* ------------------------------------------------------------------------
     5. SECTION 3: THREE STREAMS INTERACTIVE ATELIER
     ------------------------------------------------------------------------ */
  const atelierItems = Array.from(document.querySelectorAll('[data-atelier-stream]'));
  const atelierImgs = Array.from(document.querySelectorAll('[data-atelier-img]'));
  const atelierTagCode = document.getElementById('atelier-tag-code');
  const atelierTagSub = document.getElementById('atelier-tag-sub');
  const atelierHours = document.getElementById('atelier-hours');
  const atelierCert = document.getElementById('atelier-cert');
  const atelierMetricLabel = document.getElementById('atelier-metric-label');
  const atelierMetricValue = document.getElementById('atelier-metric-value');
  const atelierIntensity = document.getElementById('atelier-intensity');
  const atelierSubtitle = document.getElementById('atelier-subtitle');
  const atelierModules = document.getElementById('atelier-modules');
  const atelierOutcome = document.getElementById('atelier-outcome');
  const atelierApplyBtn = document.getElementById('atelier-apply-btn');
  const atelierApplyLabel = document.getElementById('atelier-apply-label');
  const atelierSyllabusEl = document.querySelector('.atelier-syllabus');

  let atelierSwitchTimer = null;

  function selectAtelierStream(streamKey) {
    const data = DISCIPLINES.find(function (d) {
      return d.key === streamKey;
    });
    if (!data) return;

    atelierItems.forEach(function (btn) {
      const active = btn.getAttribute('data-atelier-stream') === streamKey;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', active ? 'true' : 'false');
    });

    atelierImgs.forEach(function (img) {
      img.classList.toggle('is-active', img.getAttribute('data-atelier-img') === streamKey);
    });

    if (atelierTagCode) atelierTagCode.textContent = data.streamCode;
    if (atelierTagSub) atelierTagSub.textContent = data.subtitle;
    if (atelierHours) atelierHours.textContent = data.hours;
    if (atelierCert) atelierCert.textContent = data.cert;
    if (atelierMetricLabel) atelierMetricLabel.textContent = data.metricLabel;
    if (atelierMetricValue) atelierMetricValue.textContent = data.metricValue;
    if (atelierIntensity) atelierIntensity.textContent = data.intensity;
    if (atelierOutcome) atelierOutcome.textContent = data.outcome;
    if (atelierApplyBtn) atelierApplyBtn.setAttribute('data-open-drawer', data.key);
    if (atelierApplyLabel) atelierApplyLabel.textContent = 'Apply for ' + data.title;

    if (atelierSyllabusEl && atelierModules) {
      clearTimeout(atelierSwitchTimer);
      atelierSyllabusEl.classList.add('is-switching');
      atelierSwitchTimer = setTimeout(function () {
        if (atelierSubtitle) atelierSubtitle.textContent = data.subtitle;
        atelierModules.innerHTML = data.modules
          .map(function (mod) {
            return (
              '<li class="syllabus-row">' +
              '<span class="idx">' + mod.num + '</span>' +
              '<div><h4>' + mod.title + '</h4><p>' + mod.desc + '</p></div>' +
              '</li>'
            );
          })
          .join('');
        atelierSyllabusEl.classList.remove('is-switching');
      }, reducedMotion ? 0 : 120);
    }
  }

  atelierItems.forEach(function (btn) {
    btn.addEventListener('click', function () {
      selectAtelierStream(btn.getAttribute('data-atelier-stream'));
    });
  });

  /* ------------------------------------------------------------------------
     6. SCROLL REVEAL OBSERVER
     ------------------------------------------------------------------------ */
  const revealNodes = Array.from(document.querySelectorAll('.reveal'));
  if ('IntersectionObserver' in window && !reducedMotion) {
    const revObs = new IntersectionObserver(
      function (entries, observer) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -30px 0px' }
    );
    revealNodes.forEach(function (node) {
      revObs.observe(node);
    });
  } else {
    revealNodes.forEach(function (node) {
      node.classList.add('is-visible');
    });
  }

  /* ------------------------------------------------------------------------
     7. SECTION 5: 3-STEP ADMISSIONS DOSSIER FORM
     ------------------------------------------------------------------------ */
  const form = document.getElementById('admissions-form');
  const stepFieldsets = Array.from(document.querySelectorAll('.dossier-step'));
  const stepPills = Array.from(document.querySelectorAll('[data-step-jump]'));
  const stepCountEl = document.getElementById('dossier-step-count');
  const progressFillEl = document.getElementById('dossier-progress-fill');
  const prevBtn = document.getElementById('btn-prev-step');
  const nextBtn = document.getElementById('btn-next-step');
  const submitBtn = document.getElementById('btn-submit-dossier');
  const formError = document.getElementById('form-error');
  const confirmedPanel = document.getElementById('dossier-confirmed');
  const resetBtn = document.getElementById('btn-reset-dossier');

  let currentStep = 1;

  function generateRefCode() {
    const num = Math.floor(1000 + Math.random() * 8999);
    return 'CBN-2026-' + num;
  }

  function updateReviewSummary() {
    const nameInput = document.getElementById('candidate-name');
    const cohortSelect = document.getElementById('candidate-cohort');
    const checkedStream = form ? form.querySelector('input[name="stream"]:checked') : null;

    const revName = document.getElementById('review-name');
    const revStream = document.getElementById('review-stream');
    const revCohort = document.getElementById('review-cohort');

    if (revName) revName.textContent = (nameInput && nameInput.value.trim()) || 'Candidate';
    if (revStream) revStream.textContent = checkedStream ? checkedStream.value : 'Culinary Arts';
    if (revCohort) revCohort.textContent = cohortSelect ? cohortSelect.value : 'Fall 2026 (Oct)';
  }

  function validateStep(step) {
    if (!formError) return true;
    formError.textContent = '';

    if (step === 1) {
      const nameVal = (document.getElementById('candidate-name').value || '').trim();
      const emailVal = (document.getElementById('candidate-email').value || '').trim();
      if (nameVal.length < 2) {
        formError.textContent = 'Please enter your full name to open a candidate dossier.';
        return false;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal)) {
        formError.textContent = 'Please enter a valid email address for faculty correspondence.';
        return false;
      }
    }

    if (step === 3) {
      const stmtVal = (document.getElementById('candidate-statement').value || '').trim();
      if (stmtVal.length < 12) {
        formError.textContent = 'Please include a brief Statement of Craft (at least 12 characters).';
        return false;
      }
    }

    return true;
  }

  function setDossierStep(step) {
    currentStep = Math.max(1, Math.min(3, step));
    if (formError) formError.textContent = '';

    stepFieldsets.forEach(function (fs) {
      fs.classList.toggle('is-active', Number(fs.getAttribute('data-step')) === currentStep);
    });

    stepPills.forEach(function (pill) {
      pill.classList.toggle('is-active', Number(pill.getAttribute('data-step-jump')) === currentStep);
    });

    if (stepCountEl) stepCountEl.textContent = 'Step 0' + currentStep + ' / 03';
    if (progressFillEl) progressFillEl.style.width = (currentStep / 3) * 100 + '%';

    if (prevBtn) prevBtn.hidden = currentStep === 1;
    if (nextBtn) nextBtn.hidden = currentStep === 3;
    if (submitBtn) submitBtn.hidden = currentStep !== 3;

    if (currentStep === 3) updateReviewSummary();
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', function () {
      if (validateStep(currentStep)) {
        setDossierStep(currentStep + 1);
      }
    });
  }

  if (prevBtn) {
    prevBtn.addEventListener('click', function () {
      setDossierStep(currentStep - 1);
    });
  }

  stepPills.forEach(function (pill) {
    pill.addEventListener('click', function () {
      const target = Number(pill.getAttribute('data-step-jump'));
      if (target < currentStep || validateStep(currentStep)) {
        setDossierStep(target);
      }
    });
  });

  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!validateStep(3)) return;

      const nameVal = (document.getElementById('candidate-name').value || '').trim();
      const checkedStream = form.querySelector('input[name="stream"]:checked');
      const streamVal = checkedStream ? checkedStream.value : 'Culinary Arts';
      const cohortVal = document.getElementById('candidate-cohort').value;
      const refCode = generateRefCode();

      const sumEl = document.getElementById('confirmed-summary');
      const codeEl = document.getElementById('confirmed-code');
      const stEl = document.getElementById('confirmed-stream');
      const cohEl = document.getElementById('confirmed-cohort');

      if (sumEl) {
        sumEl.textContent =
          'Thank you, ' +
          nameVal +
          '. Your dossier for ' +
          streamVal +
          ' has been inscribed. Faculty Admissions will contact you within 48 hours to schedule your private dialogue.';
      }
      if (codeEl) codeEl.textContent = refCode;
      if (stEl) stEl.textContent = streamVal;
      if (cohEl) cohEl.textContent = cohortVal;

      try {
        window.localStorage.setItem(
          'cubani_last_dossier_v1',
          JSON.stringify({ nameVal: nameVal, streamVal: streamVal, cohortVal: cohortVal, refCode: refCode })
        );
      } catch (_err) {
        // Ignore storage errors
      }

      form.hidden = true;
      if (confirmedPanel) confirmedPanel.hidden = false;
    });
  }

  const copyRefBtn = document.getElementById('btn-copy-ref');
  if (copyRefBtn) {
    copyRefBtn.addEventListener('click', function () {
      const codeEl = document.getElementById('confirmed-code');
      const code = codeEl ? codeEl.textContent.trim() : '';
      if (code && navigator.clipboard) {
        navigator.clipboard.writeText(code).catch(function () {});
      }
      copyRefBtn.textContent = 'Reference Copied';
      setTimeout(function () {
        copyRefBtn.textContent = 'Copy Reference Code';
      }, 2200);
    });
  }

  if (resetBtn && form && confirmedPanel) {
    resetBtn.addEventListener('click', function () {
      try {
        window.localStorage.removeItem('cubani_last_dossier_v1');
      } catch (_err) {
        // Ignore storage errors
      }
      form.reset();
      confirmedPanel.hidden = true;
      form.hidden = false;
      setDossierStep(1);
    });
  }

  /* ------------------------------------------------------------------------
     8. SLIDE-OVER ADMISSIONS DRAWER
     ------------------------------------------------------------------------ */
  const drawer = document.getElementById('admissions-drawer');
  const drawerBackdrop = document.getElementById('drawer-backdrop');
  const drawerClose = document.getElementById('drawer-close');
  const drawerForm = document.getElementById('drawer-form');
  const drawerError = document.getElementById('drawer-error');
  const drawerSuccess = document.getElementById('drawer-success');
  const drawerDoneBtn = document.getElementById('drawer-done-btn');
  const drawerStreamSelect = document.getElementById('drawer-stream');
  const drawerTriggers = Array.from(document.querySelectorAll('[data-open-drawer]'));

  function openDrawer(streamKey) {
    if (!drawer || !drawerBackdrop) return;
    if (drawerStreamSelect && streamKey && STREAM_NAME_MAP[streamKey]) {
      drawerStreamSelect.value = STREAM_NAME_MAP[streamKey];
    }
    if (drawerForm && drawerSuccess) {
      drawerForm.hidden = false;
      drawerSuccess.hidden = true;
    }
    if (drawerError) drawerError.textContent = '';

    drawer.classList.add('is-open');
    drawerBackdrop.classList.add('is-open');
    drawer.setAttribute('aria-hidden', 'false');
    drawerBackdrop.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';

    // Close mobile menu if open
    closeMobileMenu();

    setTimeout(function () {
      const firstInput = document.getElementById('drawer-name');
      if (firstInput) firstInput.focus();
    }, 220);
  }

  function closeDrawer() {
    if (!drawer || !drawerBackdrop) return;
    drawer.classList.remove('is-open');
    drawerBackdrop.classList.remove('is-open');
    drawer.setAttribute('aria-hidden', 'true');
    drawerBackdrop.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  drawerTriggers.forEach(function (trigger) {
    trigger.addEventListener('click', function () {
      openDrawer(trigger.getAttribute('data-open-drawer'));
    });
  });

  if (drawerClose) drawerClose.addEventListener('click', closeDrawer);
  if (drawerBackdrop) drawerBackdrop.addEventListener('click', closeDrawer);
  if (drawerDoneBtn) drawerDoneBtn.addEventListener('click', closeDrawer);

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && drawer && drawer.classList.contains('is-open')) {
      closeDrawer();
    }
  });

  if (drawerForm) {
    drawerForm.addEventListener('submit', function (e) {
      e.preventDefault();
      if (drawerError) drawerError.textContent = '';

      const nameVal = (document.getElementById('drawer-name').value || '').trim();
      const emailVal = (document.getElementById('drawer-email').value || '').trim();
      const noteVal = (document.getElementById('drawer-note').value || '').trim();
      const streamVal = drawerStreamSelect ? drawerStreamSelect.value : 'Culinary Arts';

      if (nameVal.length < 2) {
        if (drawerError) drawerError.textContent = 'Please provide your full name.';
        return;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal)) {
        if (drawerError) drawerError.textContent = 'Please provide a valid email address.';
        return;
      }
      if (noteVal.length < 8) {
        if (drawerError) drawerError.textContent = 'Please share a brief note on your craft objectives.';
        return;
      }

      const ref = generateRefCode();
      const copyEl = document.getElementById('drawer-success-copy');
      const refEl = document.getElementById('drawer-ref-code');

      if (copyEl) {
        copyEl.textContent =
          'Thank you, ' +
          nameVal +
          '. Your inquiry for ' +
          streamVal +
          ' has been recorded by the CUBANI Faculty Office.';
      }
      if (refEl) refEl.textContent = ref;

      drawerForm.hidden = true;
      if (drawerSuccess) drawerSuccess.hidden = false;
      drawerForm.reset();
    });
  }

  /* ------------------------------------------------------------------------
     9. MOBILE MENU & REDUCED MOTION TOGGLE
     ------------------------------------------------------------------------ */
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileNav = document.getElementById('mobile-nav');

  function closeMobileMenu() {
    if (!mobileNav || !mobileMenuBtn) return;
    mobileNav.classList.remove('is-open');
    mobileNav.setAttribute('aria-hidden', 'true');
    mobileMenuBtn.setAttribute('aria-expanded', 'false');
  }

  if (mobileMenuBtn && mobileNav) {
    mobileMenuBtn.addEventListener('click', function () {
      const opening = !mobileNav.classList.contains('is-open');
      mobileNav.classList.toggle('is-open', opening);
      mobileNav.setAttribute('aria-hidden', opening ? 'false' : 'true');
      mobileMenuBtn.setAttribute('aria-expanded', opening ? 'true' : 'false');
    });

    mobileNav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', closeMobileMenu);
    });
  }

  const motionToggle = document.getElementById('motion-toggle');
  function syncMotionUI() {
    document.body.classList.toggle('reduced-motion', reducedMotion);
    if (motionToggle) {
      motionToggle.textContent = reducedMotion ? 'Motion: Reduced' : 'Motion: Active';
      motionToggle.setAttribute('aria-pressed', reducedMotion ? 'true' : 'false');
    }
  }

  if (motionToggle) {
    motionToggle.addEventListener('click', function () {
      reducedMotion = !reducedMotion;
      syncMotionUI();
      if (!reducedMotion) {
        cycleStartTime = performance.now();
      }
    });
  }
  syncMotionUI();
})();

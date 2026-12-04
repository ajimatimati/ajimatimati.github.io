/* ==========================================================================
   STEMulus Kids Tech | MotionSite Interactive Controller
   ========================================================================== */

(function () {
  'use strict';

  /* ------------------------------------------------------------------------
     1. ACTIVE MOTION HERO VIDEO & CYCLING CAPTION BAR (2.2s cycle)
     ------------------------------------------------------------------------ */
  const HERO_TRACKS = [
    {
      index: '01',
      title: '01 · Scratch & Creative Logic (Ages 5 to 8)',
      detail: 'Story-driven games, animation loops, and visual problem solving.'
    },
    {
      index: '02',
      title: '02 · Python & Web Engineering (Ages 9 to 13)',
      detail: 'Text-based Python apps, Arduino hardware builds, and live websites.'
    },
    {
      index: '03',
      title: '03 · Robotics & Applied AI (Ages 14 to 17)',
      detail: 'Full-stack engineering, autonomous sensors, and applied machine learning.'
    }
  ];

  const CYCLE_MS = 2200;

  function initHeroVideo() {
    const frame = document.getElementById('hero-media-frame');
    const video = document.getElementById('hero-video');
    if (!frame || !video) return;

    video.muted = true;
    video.playsInline = true;

    const attemptPlay = () => {
      const playPromise = video.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {
          // If autoplay is blocked in any restricted environment, fallback image remains active
        });
      }
    };

    video.addEventListener('error', () => {
      frame.classList.add('video-failed');
    });

    if (video.readyState >= 2) {
      attemptPlay();
    } else {
      video.addEventListener('canplay', attemptPlay, { once: true });
      attemptPlay();
    }
  }

  function initHeroCaptionCycle() {
    const titleEl = document.getElementById('caption-title');
    const detailEl = document.getElementById('caption-detail');
    const counterEl = document.getElementById('caption-step-counter');
    const progressEl = document.getElementById('caption-progress-fill');
    const buttons = Array.from(document.querySelectorAll('.caption-index-btn'));

    if (!titleEl || !detailEl || !progressEl || buttons.length === 0) return;

    let activeIndex = 0;
    let cycleTimer = null;
    let swapTimer = null;

    function restartProgressBar() {
      progressEl.classList.remove('is-running');
      // Force reflow so the 2.2s linear progress rule restarts cleanly from 0
      void progressEl.offsetWidth;
      progressEl.classList.add('is-running');
    }

    function renderSlide(idx, animate) {
      const track = HERO_TRACKS[idx];
      if (!track) return;

      buttons.forEach((btn, i) => {
        const active = i === idx;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-selected', active ? 'true' : 'false');
      });

      if (counterEl) {
        counterEl.textContent = `Track ${track.index} of 03`;
      }

      if (!animate) {
        titleEl.textContent = track.title;
        detailEl.textContent = track.detail;
        restartProgressBar();
        return;
      }

      clearTimeout(swapTimer);
      titleEl.classList.add('is-exiting');
      detailEl.classList.add('is-exiting');

      swapTimer = setTimeout(() => {
        titleEl.textContent = track.title;
        detailEl.textContent = track.detail;
        titleEl.classList.remove('is-exiting');
        detailEl.classList.remove('is-exiting');
      }, 190);

      restartProgressBar();
    }

    function scheduleNext() {
      clearTimeout(cycleTimer);
      cycleTimer = setTimeout(() => {
        activeIndex = (activeIndex + 1) % HERO_TRACKS.length;
        renderSlide(activeIndex, true);
        scheduleNext();
      }, CYCLE_MS);
    }

    buttons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const nextIdx = Number(btn.dataset.slide);
        if (Number.isNaN(nextIdx)) return;
        activeIndex = nextIdx;
        renderSlide(activeIndex, true);
        scheduleNext();
      });
    });

    // Initialize immediately on load so the progress bar sweeps during initial hero capture
    renderSlide(0, false);
    scheduleNext();
  }

  /* ------------------------------------------------------------------------
     2. INTERACTIVE AGE-BAND ATELIER
     ------------------------------------------------------------------------ */
  const ATELIER_DATA = {
    '5-8': {
      tabId: 'tab-5-8',
      ageLabel: 'Ages 5 to 8',
      trackValue: 'Scratch & Creative Logic',
      photo: 'assets/curriculum_ages_5_8.jpg',
      photoAlt: 'Young STEMulus student ages 5 to 8 smiling while building on a laptop',
      photoPos: '62% 25%',
      artifactImg: 'assets/anansi_story_scratch.webp',
      artifactAlt: 'Anansi interactive story project built with Scratch creative coding',
      artifactKicker: 'Signature Studio Project',
      artifactTitle: 'Anansi’s Webs of Wisdom & Original Scratch Platformers',
      artifactNote: 'Students storyboard characters on paper, program collision rules, and publish playable games by session eight.',
      eyebrow: 'Ages 5 to 8 · Early Explorers',
      title: 'Scratch & Creative Logic',
      summary: 'First contact with computational thinking through interactive stories, character animation, and visual game mechanics, turning natural play into structured reasoning.',
      tools: 'Scratch, Creative Coding, Digital Art, Junior Robotics',
      rhythm: '60-minute private 1-on-1 live session · Standard (1×/wk) or Accelerated (2×/wk)',
      milestones: 'Loops, events, sprites, game state, and live parent demo showcases',
      next: 'Seamless bridge into Python scripting and Arduino robotics at age 9',
      ctaText: 'Book Free Discovery for Ages 5 to 8'
    },
    '9-13': {
      tabId: 'tab-9-13',
      ageLabel: 'Ages 9 to 13',
      trackValue: 'Python & Web Engineering',
      photo: 'assets/curriculum_ages_9_13.jpg',
      photoAlt: 'STEMulus student ages 9 to 13 assembling and wiring an Arduino rover in the lab',
      photoPos: '50% 25%',
      artifactImg: 'assets/arduino_robotics_lab.webp',
      artifactAlt: 'Arduino microcontroller breadboard circuit and robotic arm workstation',
      artifactKicker: 'Hardware & Code Build',
      artifactTitle: 'Autonomous Arduino Rovers & Interactive Python Apps',
      artifactNote: 'Learners graduate from blocks to real Python syntax, responsive HTML/CSS/JS pages, and ultrasonic sensor robots.',
      eyebrow: 'Ages 9 to 13 · Junior Builders',
      title: 'Python, Web & Robotics',
      summary: 'The decisive transition into real-world text programming and physical engineering. Students build multi-file Python games, live web portfolios, and sensor-driven hardware.',
      tools: 'Python, Pygame, HTML / CSS / JavaScript, Arduino C++ Robotics',
      rhythm: '60-minute private 1-on-1 live session · Project milestone review every 4 weeks',
      milestones: 'Functions, data structures, live hosted web URLs, and working circuit builds',
      next: 'Advances into full-stack web architecture and applied AI systems at age 14',
      ctaText: 'Book Free Discovery for Ages 9 to 13'
    },
    '14-17': {
      tabId: 'tab-14-17',
      ageLabel: 'Ages 14 to 17',
      trackValue: 'Applied AI & Machine Learning',
      photo: 'assets/curriculum_ages_14_17.jpg',
      photoAlt: 'Teenage STEMulus student ages 14 to 17 carrying a laptop outside a modern technology campus',
      photoPos: '50% 18%',
      artifactImg: 'assets/ai_machine_learning.webp',
      artifactAlt: 'Student visualizing neural networks and training applied machine learning models',
      artifactKicker: 'Capstone Architecture',
      artifactTitle: 'Full-Stack Web Platforms & Trained Machine Learning Models',
      artifactNote: 'Teenage builders deploy end-to-end data applications, Streamlit dashboards, neural classifiers, and GCSE/IGCSE computer science portfolios.',
      eyebrow: 'Ages 14 to 17 · Future Engineers',
      title: 'Full-Stack & Applied AI',
      summary: 'University-ready engineering mentorship. Students design real databases, ship interactive web applications, and train applied AI models they can showcase to admissions boards.',
      tools: 'Python, JavaScript Full-Stack, Streamlit, Machine Learning, Exam Prep',
      rhythm: '60-minute private 1-on-1 live session · GitHub portfolio & architecture reviews',
      milestones: 'APIs, data pipelines, deployed production web apps, and capstone defenses',
      next: 'Portfolio-ready foundation for university engineering, internships, and founder projects',
      ctaText: 'Book Free Discovery for Ages 14 to 17'
    }
  };

  let selectBookingAgeBand = null;

  function initAtelier() {
    const tabs = Array.from(document.querySelectorAll('.atelier-tab'));
    const stage = document.getElementById('atelier-stage');
    const photo = document.getElementById('atelier-photo');
    const artifactImg = document.getElementById('atelier-artifact-img');
    const artifactKicker = document.getElementById('atelier-artifact-kicker');
    const artifactTitle = document.getElementById('atelier-artifact-title');
    const artifactNote = document.getElementById('atelier-artifact-note');
    const eyebrow = document.getElementById('dossier-eyebrow');
    const title = document.getElementById('dossier-title');
    const summary = document.getElementById('dossier-summary');
    const tools = document.getElementById('dossier-tools');
    const rhythm = document.getElementById('dossier-rhythm');
    const milestones = document.getElementById('dossier-milestones');
    const next = document.getElementById('dossier-next');
    const bookBtn = document.getElementById('dossier-book-btn');

    if (!stage || tabs.length === 0) return;

    // Preload alternate tab imagery for seamless cross-transitions
    Object.values(ATELIER_DATA).forEach((item) => {
      const p = new Image();
      p.src = item.photo;
      const a = new Image();
      a.src = item.artifactImg;
    });

    let currentBand = '5-8';
    let switchTimeout = null;

    function activateBand(bandKey, instant) {
      const data = ATELIER_DATA[bandKey];
      if (!data) return;
      currentBand = bandKey;

      tabs.forEach((tab) => {
        const isCurrent = tab.dataset.band === bandKey;
        tab.classList.toggle('is-active', isCurrent);
        tab.setAttribute('aria-selected', isCurrent ? 'true' : 'false');
      });

      stage.setAttribute('aria-labelledby', data.tabId);

      const applyContent = () => {
        photo.src = data.photo;
        photo.alt = data.photoAlt;
        photo.style.objectPosition = data.photoPos;
        artifactImg.src = data.artifactImg;
        artifactImg.alt = data.artifactAlt;
        artifactKicker.textContent = data.artifactKicker;
        artifactTitle.textContent = data.artifactTitle;
        artifactNote.textContent = data.artifactNote;
        eyebrow.textContent = data.eyebrow;
        title.textContent = data.title;
        summary.textContent = data.summary;
        tools.textContent = data.tools;
        rhythm.textContent = data.rhythm;
        milestones.textContent = data.milestones;
        next.textContent = data.next;
        bookBtn.textContent = data.ctaText;
        bookBtn.dataset.selectBand = data.ageLabel;
        bookBtn.dataset.selectTrack = data.trackValue;
        stage.classList.remove('is-switching');
      };

      if (instant) {
        applyContent();
        return;
      }

      clearTimeout(switchTimeout);
      stage.classList.add('is-switching');
      switchTimeout = setTimeout(applyContent, 160);
    }

    tabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        const band = tab.dataset.band;
        if (band && band !== currentBand) {
          activateBand(band, false);
        }
      });
    });

    // Dossier CTA scrolls cleanly to booking section and pre-populates selected age band + track
    if (bookBtn) {
      bookBtn.addEventListener('click', () => {
        const ageVal = bookBtn.dataset.selectBand || 'Ages 5 to 8';
        const trackVal = bookBtn.dataset.selectTrack || '';
        if (typeof selectBookingAgeBand === 'function') {
          selectBookingAgeBand(ageVal, trackVal);
        }
        const bookSection = document.getElementById('book');
        if (bookSection) {
          bookSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    }

    // Footer age-track links jump cleanly to the right atelier tab
    document.querySelectorAll('[data-jump-band]').forEach((link) => {
      link.addEventListener('click', () => {
        const band = link.getAttribute('data-jump-band');
        if (band && ATELIER_DATA[band]) {
          activateBand(band, true);
        }
      });
    });
  }

  /* ------------------------------------------------------------------------
     3. INTERACTIVE DISCOVERY SESSION BOOKING FORM
     ------------------------------------------------------------------------ */
  function initBookingForm() {
    const form = document.getElementById('discovery-form');
    const confirmation = document.getElementById('booking-confirmation');
    const ageButtons = Array.from(document.querySelectorAll('.age-segment'));
    const hiddenAgeInput = document.getElementById('input-age-band');
    const trackSelect = document.getElementById('interest-track');
    const errorEl = document.getElementById('form-error');
    const summaryEl = document.getElementById('confirmation-summary');
    const ledgerEl = document.getElementById('confirmation-ledger');
    const mailtoLink = document.getElementById('confirmation-mailto');
    const whatsappLink = document.getElementById('confirmation-whatsapp');
    const resetBtn = document.getElementById('book-another-btn');

    if (!form || !confirmation || !hiddenAgeInput) return;

    const DEFAULT_TRACK_BY_AGE = {
      'Ages 5 to 8': 'Scratch & Creative Logic',
      'Ages 9 to 13': 'Python & Web Engineering',
      'Ages 14 to 17': 'Applied AI & Machine Learning'
    };

    let userManuallySelectedTrack = false;

    if (trackSelect) {
      trackSelect.addEventListener('change', () => {
        userManuallySelectedTrack = true;
      });
    }

    function setAgeBand(ageLabel, forcedTrack) {
      hiddenAgeInput.value = ageLabel;
      ageButtons.forEach((btn) => {
        const selected = btn.dataset.ageValue === ageLabel;
        btn.classList.toggle('is-selected', selected);
        btn.setAttribute('aria-checked', selected ? 'true' : 'false');
      });

      if (trackSelect) {
        if (forcedTrack) {
          trackSelect.value = forcedTrack;
          userManuallySelectedTrack = false;
        } else if (!userManuallySelectedTrack && DEFAULT_TRACK_BY_AGE[ageLabel]) {
          trackSelect.value = DEFAULT_TRACK_BY_AGE[ageLabel];
        }
      }
    }

    selectBookingAgeBand = setAgeBand;

    ageButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const val = btn.dataset.ageValue;
        if (val) setAgeBand(val);
      });
    });

    function showError(msg) {
      if (!errorEl) return;
      errorEl.textContent = msg;
      errorEl.hidden = false;
    }

    function clearError() {
      if (!errorEl) return;
      errorEl.textContent = '';
      errorEl.hidden = true;
    }

    form.addEventListener('submit', (event) => {
      event.preventDefault();
      clearError();

      const parentName = (form.elements.parentName?.value || '').trim();
      const parentEmail = (form.elements.parentEmail?.value || '').trim();
      const ageBand = hiddenAgeInput.value;
      const track = form.elements.track?.value || 'Mentor Recommendation';
      const timezone = form.elements.timezone?.value || 'UK (GMT/BST)';
      const note = (form.elements.note?.value || '').trim();

      if (parentName.length < 2) {
        showError('Please enter your name so our mentor knows who to address.');
        form.elements.parentName?.focus();
        return;
      }

      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailPattern.test(parentEmail)) {
        showError('Please enter a valid email address for your session confirmation.');
        form.elements.parentEmail?.focus();
        return;
      }

      summaryEl.textContent = `Thank you, ${parentName}. A STEMulus mentor will reach out to ${parentEmail} within 24 hours with open live 45-minute slots in ${timezone}.`;

      const rows = [
        ['Age Band', ageBand],
        ['Focus Track', track],
        ['Time Zone', timezone],
        ['Contact Email', parentEmail]
      ];
      if (note) {
        rows.push(['Student Notes', note]);
      }

      ledgerEl.innerHTML = '';
      rows.forEach(([label, val]) => {
        const rowDiv = document.createElement('div');
        rowDiv.className = 'confirmation-ledger-row';
        const dt = document.createElement('dt');
        dt.textContent = label;
        const dd = document.createElement('dd');
        dd.textContent = val;
        rowDiv.appendChild(dt);
        rowDiv.appendChild(dd);
        ledgerEl.appendChild(rowDiv);
      });

      const subject = encodeURIComponent(`STEMulus Discovery Session Request | ${ageBand}`);
      const bodyLines = [
        `Parent Name: ${parentName}`,
        `Parent Email: ${parentEmail}`,
        `Age Band: ${ageBand}`,
        `Discipline Interest: ${track}`,
        `Preferred Time Zone: ${timezone}`,
        note ? `Student Notes: ${note}` : ''
      ].filter(Boolean);
      const bodyStr = bodyLines.join('\n');
      mailtoLink.href = `mailto:stemulusclubs@gmail.com?subject=${subject}&body=${encodeURIComponent(bodyStr)}`;
      if (whatsappLink) {
        const waText = `Hi STEMulus Kids Tech, I just requested a Free Discovery Session:\n${bodyStr}`;
        whatsappLink.href = `https://wa.me/2348140432362?text=${encodeURIComponent(waText)}`;
      }
      try {
        window.localStorage.setItem('stemulus_last_booking_v1', JSON.stringify({ parentName, parentEmail, ageBand, track, timezone, note }));
      } catch {
        // Ignore storage errors
      }

      form.hidden = true;
      confirmation.hidden = false;
      confirmation.focus();
    });

    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        try {
          window.localStorage.removeItem('stemulus_last_booking_v1');
        } catch {
          // Ignore storage errors
        }
        form.reset();
        userManuallySelectedTrack = false;
        setAgeBand('Ages 5 to 8');
        clearError();
        confirmation.hidden = true;
        form.hidden = false;
        form.elements.parentName?.focus();
      });
    }
  }

  /* ------------------------------------------------------------------------
     4. SCROLL REVEAL OBSERVER (With guaranteed fail-safe visibility)
     ------------------------------------------------------------------------ */
  function initScrollReveals() {
    const items = Array.from(document.querySelectorAll('[data-reveal]'));
    if (items.length === 0) return;

    if (!('IntersectionObserver' in window)) {
      items.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -32px 0px' }
    );

    items.forEach((el) => observer.observe(el));

    // Fail-safe so scrolled elements or headless snapshots never leave invisible sections
    setTimeout(() => {
      items.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight * 1.15) {
          el.classList.add('is-visible');
        }
      });
    }, 900);
  }

  document.addEventListener('DOMContentLoaded', () => {
    initHeroVideo();
    initHeroCaptionCycle();
    initAtelier();
    initBookingForm();
    initScrollReveals();
  });
})();

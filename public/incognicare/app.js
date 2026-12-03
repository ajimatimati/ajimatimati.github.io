/* ==========================================================================
   IncogniCare — 60fps Architectural Biometric & Zero-Knowledge Canvas Engine
   + 2.2s Care-Stage Cycle + Interactive Care Pathways + Local SHA-256 Preview
   ========================================================================== */

(() => {
  'use strict';

  /* ------------------------------------------------------------------------
     1. HERO CARE-STAGE PROGRESSION (Smooth 2.2s cycle synced to canvas)
     ------------------------------------------------------------------------ */
  const STAGE_DURATION_MS = 2200;

  const HERO_STAGES = [
    {
      code: 'STAGE 01 / 03',
      title: '01 · Anonymous Clinical Triage',
      desc: 'Pseudonymous Ghost ID assigned without legal name or walk-in record.',
      focusYRatio: 0.36, // thoracic / cardiac baseline
      focusRadius: 24,
      ringTiltShift: 0.0,
      bpmBase: 62,
      hashPreview: 'SHA-256 · 8F4C·E91A',
    },
    {
      code: 'STAGE 02 / 03',
      title: '02 · Encrypted Physician Consult',
      desc: 'Verified specialist consultation over stateless JWT channels.',
      focusYRatio: 0.21, // cranial / consultation relay
      focusRadius: 20,
      ringTiltShift: 0.35,
      bpmBase: 60,
      hashPreview: 'SHA-256 · 3B9D·72C4',
    },
    {
      code: 'STAGE 03 / 03',
      title: '03 · Unmarked Discreet Delivery',
      desc: 'Plain matte parcel released strictly via a 4-digit private handover code.',
      focusYRatio: 0.50, // full-body protective boundary
      focusRadius: 30,
      ringTiltShift: -0.28,
      bpmBase: 59,
      hashPreview: 'SHA-256 · A16E·40FB',
    },
  ];

  const stageTitleEl = document.getElementById('stage-active-title');
  const stageDescEl = document.getElementById('stage-active-desc');
  const stageCodeEl = document.getElementById('waveform-stage-code');
  const sessionFingerprintEl = document.getElementById('session-fingerprint');
  const metaBpmEl = document.getElementById('meta-bpm');
  const stageTabs = Array.from(document.querySelectorAll('.stage-tab'));
  const stageFills = stageTabs.map((tab) => tab.querySelector('.stage-progress-fill'));

  let activeStageIndex = 0;
  let stageElapsedMs = 0;
  let smoothFocusY = HERO_STAGES[0].focusYRatio;
  let smoothFocusRadius = HERO_STAGES[0].focusRadius;

  function applyStageUI(index) {
    const stage = HERO_STAGES[index];
    activeStageIndex = index;

    if (stageTitleEl) stageTitleEl.textContent = stage.title;
    if (stageDescEl) stageDescEl.textContent = stage.desc;
    if (stageCodeEl) stageCodeEl.textContent = stage.code;
    if (sessionFingerprintEl) sessionFingerprintEl.textContent = stage.hashPreview;

    stageTabs.forEach((tab, idx) => {
      const isCurrent = idx === index;
      tab.classList.toggle('is-active', isCurrent);
      tab.setAttribute('aria-selected', String(isCurrent));
      const fill = stageFills[idx];
      if (fill && !isCurrent) {
        fill.style.transform = 'scaleX(0)';
      }
    });
  }

  stageTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const idx = Number(tab.dataset.stageIndex || 0);
      stageElapsedMs = 0;
      applyStageUI(idx);
    });
  });

  applyStageUI(0);

  /* ------------------------------------------------------------------------
     2. 60FPS DUAL-LAYER KINETIC CANVAS + ANATOMICAL BREATHING ENGINE
     ------------------------------------------------------------------------ */
  const viewportEl = document.getElementById('kinetic-viewport');
  const backCanvas = document.getElementById('hero-canvas-back');
  const frontCanvas = document.getElementById('hero-canvas-front');
  const wireframeLayer = document.getElementById('wireframe-layer');

  const backCtx = backCanvas ? backCanvas.getContext('2d') : null;
  const frontCtx = frontCanvas ? frontCanvas.getContext('2d') : null;

  let vw = 0;
  let vh = 0;
  let dpr = Math.min(window.devicePixelRatio || 1, 2);

  function resizeCanvases() {
    if (!viewportEl || !backCanvas || !frontCanvas) return;
    const rect = viewportEl.getBoundingClientRect();
    vw = Math.max(1, Math.floor(rect.width));
    vh = Math.max(1, Math.floor(rect.height));
    dpr = Math.min(window.devicePixelRatio || 1, 2);

    [backCanvas, frontCanvas].forEach((c) => {
      c.width = Math.floor(vw * dpr);
      c.height = Math.floor(vh * dpr);
      c.style.width = `${vw}px`;
      c.style.height = `${vh}px`;
    });
  }

  resizeCanvases();
  window.addEventListener('resize', resizeCanvases, { passive: true });

  /* Calm physiological P-QRS-T waveform generator */
  function ecgSample(phase) {
    // phase in [0, 1)
    let y = 0;
    // P wave
    y += 0.14 * Math.exp(-Math.pow((phase - 0.16) / 0.032, 2));
    // Q dip
    y -= 0.12 * Math.exp(-Math.pow((phase - 0.275) / 0.011, 2));
    // R spike (refined amplitude)
    y += 0.92 * Math.exp(-Math.pow((phase - 0.305) / 0.013, 2));
    // S dip
    y -= 0.24 * Math.exp(-Math.pow((phase - 0.335) / 0.013, 2));
    // T recovery wave
    y += 0.24 * Math.exp(-Math.pow((phase - 0.50) / 0.055, 2));
    return y;
  }

  /* 3D Elliptical Meridian Ring Helper (splits into rear & front arcs for depth) */
  function drawMeridianRing(ctx, cx, cy, rx, ry, tiltRad, spinRad, side, isAccent, timeSec) {
    const steps = 110;
    const cosTilt = Math.cos(tiltRad);
    const sinTilt = Math.sin(tiltRad);

    ctx.beginPath();
    let drawing = false;

    for (let i = 0; i <= steps; i++) {
      const a = (i / steps) * Math.PI * 2;
      const depth = Math.sin(a + spinRad);
      const belongs = side === 'back' ? depth <= 0.04 : depth >= -0.04;

      const lx = Math.cos(a + spinRad) * rx;
      const ly = Math.sin(a + spinRad) * ry;

      const px = cx + lx * cosTilt - ly * sinTilt;
      const py = cy + lx * sinTilt + ly * cosTilt;

      if (belongs) {
        if (!drawing) {
          ctx.moveTo(px, py);
          drawing = true;
        } else {
          ctx.lineTo(px, py);
        }
      } else {
        drawing = false;
      }
    }

    ctx.lineWidth = side === 'front' ? 1.05 : 0.8;
    if (isAccent) {
      ctx.strokeStyle =
        side === 'front' ? 'rgba(110, 158, 139, 0.42)' : 'rgba(110, 158, 139, 0.16)';
    } else {
      ctx.strokeStyle =
        side === 'front' ? 'rgba(241, 239, 234, 0.22)' : 'rgba(241, 239, 234, 0.08)';
    }
    ctx.stroke();

    // Precision orbital telemetry node riding smoothly on the ring
    const nodeAngle = (timeSec * (isAccent ? 0.42 : -0.28)) % (Math.PI * 2);
    const nodeDepth = Math.sin(nodeAngle + spinRad);
    if ((side === 'back' && nodeDepth < 0) || (side === 'front' && nodeDepth >= 0)) {
      const nlx = Math.cos(nodeAngle + spinRad) * rx;
      const nly = Math.sin(nodeAngle + spinRad) * ry;
      const npx = cx + nlx * cosTilt - nly * sinTilt;
      const npy = cy + nlx * sinTilt + nly * cosTilt;

      ctx.beginPath();
      ctx.arc(npx, npy, side === 'front' ? 2.6 : 1.9, 0, Math.PI * 2);
      ctx.fillStyle = isAccent ? '#6E9E8B' : 'rgba(241, 239, 234, 0.72)';
      ctx.fill();
    }
  }

  /* Architectural Perimeter Calibration Ticks */
  function drawCalibrationFrame(ctx, w, h, cx, cy, minDim) {
    const pad = 24;
    const waveBandY = h - 72;

    // Quiet horizontal baseline separating figure stage from live pulse waveform
    ctx.beginPath();
    ctx.moveTo(0, waveBandY);
    ctx.lineTo(w, waveBandY);
    ctx.lineWidth = 1;
    ctx.strokeStyle = 'rgba(241, 239, 234, 0.09)';
    ctx.stroke();

    // Vertical faint central anatomical axis
    ctx.beginPath();
    ctx.moveTo(cx, 18);
    ctx.lineTo(cx, waveBandY - 12);
    ctx.lineWidth = 0.75;
    ctx.setLineDash([2, 6]);
    ctx.strokeStyle = 'rgba(241, 239, 234, 0.08)';
    ctx.stroke();
    ctx.setLineDash([]);

    // Left & right draughtsman elevation graduation ticks
    ctx.strokeStyle = 'rgba(241, 239, 234, 0.12)';
    ctx.lineWidth = 1;
    const tickCount = 12;
    for (let i = 1; i < tickCount; i++) {
      const ty = 58 + ((waveBandY - 102) * i) / tickCount;
      const len = i % 3 === 0 ? 10 : 5;

      ctx.beginPath();
      ctx.moveTo(pad, ty);
      ctx.lineTo(pad + len, ty);
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(w - pad, ty);
      ctx.lineTo(w - pad - len, ty);
      ctx.stroke();
    }

    // Fine compass ring ticks around shield perimeter
    const compassR = minDim * 0.415;
    ctx.save();
    ctx.translate(cx, cy);
    for (let deg = 0; deg < 360; deg += 6) {
      const rad = (deg * Math.PI) / 180;
      const major = deg % 30 === 0;
      const r0 = compassR;
      const r1 = compassR + (major ? 7 : 3);
      ctx.beginPath();
      ctx.moveTo(Math.cos(rad) * r0, Math.sin(rad) * r0);
      ctx.lineTo(Math.cos(rad) * r1, Math.sin(rad) * r1);
      ctx.lineWidth = major ? 0.9 : 0.6;
      ctx.strokeStyle = major
        ? 'rgba(241, 239, 234, 0.18)'
        : 'rgba(241, 239, 234, 0.07)';
      ctx.stroke();
    }
    ctx.restore();
  }

  /* Smoothly Breathing Precision Telemetry Contour Lines */
  function drawTelemetryContours(ctx, cx, cy, minDim, timeSec, breath) {
    const contourCount = 6;
    for (let c = 0; c < contourCount; c++) {
      const ratio = c / (contourCount - 1);
      const baseRx = minDim * (0.19 + ratio * 0.215) * (1 + breath * 0.042);
      const baseRy = minDim * (0.28 + ratio * 0.155) * (1 + breath * 0.032);
      const phaseOffset = c * 0.65;

      ctx.beginPath();
      const segs = 96;
      for (let i = 0; i <= segs; i++) {
        const theta = (i / segs) * Math.PI * 2;
        const harmonic =
          1 +
          0.034 * Math.sin(theta * 3 + timeSec * 0.85 + phaseOffset) +
          0.022 * Math.cos(theta * 5 - timeSec * 0.62 + phaseOffset * 0.7);

        const x = cx + Math.cos(theta) * baseRx * harmonic;
        const y = cy + Math.sin(theta) * baseRy * harmonic;

        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.closePath();

      const alpha = 0.085 + (1 - ratio) * 0.105 + Math.max(0, breath) * 0.03;
      ctx.lineWidth = c === 2 ? 1.15 : 0.85;
      ctx.strokeStyle =
        c === 2
          ? `rgba(110, 158, 139, ${(alpha * 1.55).toFixed(3)})`
          : `rgba(241, 239, 234, ${alpha.toFixed(3)})`;
      ctx.stroke();
    }

    // Counter-rotating architectural octagonal privacy shield perimeter
    const shieldR = minDim * (0.375 + breath * 0.008);
    const sides = 8;
    const rot = -timeSec * 0.065;
    ctx.beginPath();
    for (let s = 0; s <= sides; s++) {
      const a = rot + (s / sides) * Math.PI * 2;
      const sx = cx + Math.cos(a) * shieldR;
      const sy = cy + Math.sin(a) * shieldR;
      if (s === 0) ctx.moveTo(sx, sy);
      else ctx.lineTo(sx, sy);
    }
    ctx.closePath();
    ctx.lineWidth = 0.85;
    ctx.setLineDash([6, 8]);
    ctx.strokeStyle = 'rgba(241, 239, 234, 0.13)';
    ctx.stroke();
    ctx.setLineDash([]);
  }

  /* Front Caliper Scan Line + Stage Focus Marker + Calm Live Clinical Pulse Waveform */
  function drawFrontOverlay(ctx, w, h, cx, cy, minDim, timeSec, stageObj) {
    const waveBandTop = h - 72;

    // Gentle vertical draughtsman scan caliper (very subtle, zero neon)
    const scanNorm = 0.5 + 0.42 * Math.sin(timeSec * 0.52);
    const scanY = 54 + scanNorm * (waveBandTop - 108);
    const scanGrad = ctx.createLinearGradient(cx - minDim * 0.34, scanY, cx + minDim * 0.34, scanY);
    scanGrad.addColorStop(0, 'rgba(241, 239, 234, 0)');
    scanGrad.addColorStop(0.5, 'rgba(241, 239, 234, 0.16)');
    scanGrad.addColorStop(1, 'rgba(241, 239, 234, 0)');

    ctx.beginPath();
    ctx.moveTo(cx - minDim * 0.34, scanY);
    ctx.lineTo(cx + minDim * 0.34, scanY);
    ctx.lineWidth = 1;
    ctx.strokeStyle = scanGrad;
    ctx.stroke();

    // Stage-synchronized anatomical focus marker (smoothly interpolates per stage)
    smoothFocusY += (stageObj.focusYRatio - smoothFocusY) * 0.075;
    smoothFocusRadius += (stageObj.focusRadius - smoothFocusRadius) * 0.075;

    const focusY = (waveBandTop - 20) * smoothFocusY + 24;
    const pulseExpand = 1 + 0.09 * Math.sin(timeSec * 2.6);

    ctx.beginPath();
    ctx.arc(cx, focusY, smoothFocusRadius * pulseExpand, 0, Math.PI * 2);
    ctx.lineWidth = 1;
    ctx.strokeStyle = 'rgba(110, 158, 139, 0.55)';
    ctx.stroke();

    // Fine crosshair brackets around focus point
    const bLen = 7;
    const bOff = smoothFocusRadius * pulseExpand + 6;
    ctx.strokeStyle = 'rgba(241, 239, 234, 0.32)';
    ctx.lineWidth = 0.9;
    ctx.beginPath();
    ctx.moveTo(cx - bOff - bLen, focusY);
    ctx.lineTo(cx - bOff, focusY);
    ctx.moveTo(cx + bOff, focusY);
    ctx.lineTo(cx + bOff + bLen, focusY);
    ctx.stroke();

    // Tiny solid clinical sage center point
    ctx.beginPath();
    ctx.arc(cx, focusY, 2.5, 0, Math.PI * 2);
    ctx.fillStyle = '#6E9E8B';
    ctx.fill();

    // Live Calm Clinical Pulse Waveform Strip (bottom 72px of kinetic viewport)
    const padX = 24;
    const waveW = w - padX * 2;
    const baseY = waveBandTop + 44;
    const amp = 17;

    // Subtle baseline guide
    ctx.beginPath();
    ctx.moveTo(padX, baseY);
    ctx.lineTo(w - padX, baseY);
    ctx.lineWidth = 0.75;
    ctx.strokeStyle = 'rgba(241, 239, 234, 0.07)';
    ctx.stroke();

    // Continuous left-to-right scrolling physiological pulse trace
    const samples = 220;
    const cyclesVisible = 3.2;
    const scrollPhase = timeSec * 0.58; // calm resting cadence

    ctx.beginPath();
    for (let i = 0; i <= samples; i++) {
      const t = i / samples;
      const x = padX + t * waveW;
      const p = ((t * cyclesVisible - scrollPhase) % 1 + 1) % 1;
      const y = baseY - ecgSample(p) * amp;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }

    const waveGrad = ctx.createLinearGradient(padX, 0, w - padX, 0);
    waveGrad.addColorStop(0, 'rgba(241, 239, 234, 0.12)');
    waveGrad.addColorStop(0.75, 'rgba(241, 239, 234, 0.68)');
    waveGrad.addColorStop(0.95, 'rgba(110, 158, 139, 0.92)');
    waveGrad.addColorStop(1, 'rgba(110, 158, 139, 1)');

    ctx.lineWidth = 1.35;
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';
    ctx.strokeStyle = waveGrad;
    ctx.stroke();

    // Crisp leading pulse bead at right end of waveform
    const leadP = ((cyclesVisible - scrollPhase) % 1 + 1) % 1;
    const leadY = baseY - ecgSample(leadP) * amp;
    ctx.beginPath();
    ctx.arc(w - padX, leadY, 2.8, 0, Math.PI * 2);
    ctx.fillStyle = '#6E9E8B';
    ctx.fill();
  }

  let lastFrameTs = performance.now();
  let lastBpmUpdate = 0;

  function animate(now) {
    const dt = Math.min(64, Math.max(0, now - lastFrameTs));
    lastFrameTs = now;
    const timeSec = now * 0.001;

    // 1) Advance smooth 2.2s care-stage cycle
    stageElapsedMs += dt;
    if (stageElapsedMs >= STAGE_DURATION_MS) {
      stageElapsedMs = stageElapsedMs % STAGE_DURATION_MS;
      const nextIdx = (activeStageIndex + 1) % HERO_STAGES.length;
      applyStageUI(nextIdx);
    }

    const progress = Math.min(1, stageElapsedMs / STAGE_DURATION_MS);
    const activeFill = stageFills[activeStageIndex];
    if (activeFill) {
      activeFill.style.transform = `scaleX(${progress.toFixed(4)})`;
    }

    // 2) Physiological breathing wave (4.4s calm cadence)
    const breath = Math.sin(timeSec * 1.42);
    if (wireframeLayer) {
      const dy = breath * -4.5;
      const sc = 1 + breath * 0.011;
      wireframeLayer.style.transform = `translate3d(0, ${dy.toFixed(2)}px, 0) scale(${sc.toFixed(4)})`;
      wireframeLayer.style.opacity = (0.91 + breath * 0.06).toFixed(3);
    }

    // Gentle BPM readout drift synced to stage
    if (metaBpmEl && now - lastBpmUpdate > 1100) {
      lastBpmUpdate = now;
      const base = HERO_STAGES[activeStageIndex].bpmBase;
      const bpm = base + Math.round(Math.sin(timeSec * 0.7));
      metaBpmEl.textContent = `${bpm} BPM · CALM`;
    }

    // 3) Render dual 60fps canvases
    if (backCtx && frontCtx && vw > 0 && vh > 0) {
      const stageObj = HERO_STAGES[activeStageIndex];
      const waveBandTop = vh - 72;
      const cx = vw * 0.5;
      const cy = waveBandTop * 0.49;
      const minDim = Math.min(vw, waveBandTop);

      // Clear & scale back canvas
      backCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
      backCtx.clearRect(0, 0, vw, vh);

      drawCalibrationFrame(backCtx, vw, vh, cx, cy, minDim);
      drawTelemetryContours(backCtx, cx, cy, minDim, timeSec, breath);

      // Rear halves of 3 rotating 3D meridian rings
      const tiltShift = stageObj.ringTiltShift * 0.12;
      drawMeridianRing(backCtx, cx, cy, minDim * 0.36, minDim * 0.115, 0.34 + tiltShift, timeSec * 0.36, 'back', false, timeSec);
      drawMeridianRing(backCtx, cx, cy, minDim * 0.40, minDim * 0.135, -0.46 + tiltShift, -timeSec * 0.25, 'back', true, timeSec);
      drawMeridianRing(backCtx, cx, cy, minDim * 0.32, minDim * 0.095, 1.12 - tiltShift, timeSec * 0.22, 'back', false, timeSec);

      // Clear & scale front canvas
      frontCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
      frontCtx.clearRect(0, 0, vw, vh);

      // Front halves of the same 3 meridian rings (pass cleanly in front of anatomical silhouette)
      drawMeridianRing(frontCtx, cx, cy, minDim * 0.36, minDim * 0.115, 0.34 + tiltShift, timeSec * 0.36, 'front', false, timeSec);
      drawMeridianRing(frontCtx, cx, cy, minDim * 0.40, minDim * 0.135, -0.46 + tiltShift, -timeSec * 0.25, 'front', true, timeSec);
      drawMeridianRing(frontCtx, cx, cy, minDim * 0.32, minDim * 0.095, 1.12 - tiltShift, timeSec * 0.22, 'front', false, timeSec);

      drawFrontOverlay(frontCtx, vw, vh, cx, cy, minDim, timeSec, stageObj);
    }

    window.requestAnimationFrame(animate);
  }

  window.requestAnimationFrame(animate);

  /* ------------------------------------------------------------------------
     3. INTERACTIVE CARE PATHWAYS STAGE (Section 3)
     ------------------------------------------------------------------------ */
  const PATHWAYS_DATA = {
    'sexual-health': {
      ref: 'PATHWAY 01 · DIAGNOSTIC PRIVACY',
      guarantee: 'RESULT ACCESS · PATIENT & PHYSICIAN ONLY',
      title: 'Sexual & Reproductive Health',
      summary:
        'Order certified at-home STI screening kits or book blinded partner laboratory panels under an anonymous investigation reference. Results transmit directly to your encrypted chart with immediate physician treatment guidance.',
      specs: [
        { label: 'Home Diagnostics', value: 'Discreet certified STI & reproductive kits' },
        { label: 'Partner Lab Reference', value: 'Blinded #INV specimen tracking' },
        { label: 'Clinical Follow-Up', value: 'Immediate anonymous physician review' },
      ],
    },
    'mental-wellness': {
      ref: 'PATHWAY 02 · EMOTIONAL SANCTUARY',
      guarantee: 'JOURNAL STORAGE · ENCRYPTED LOCAL & CLOUD',
      title: 'Mental Wellness',
      summary:
        'Quiet, stigma-free tools built for daily regulation and clinical therapy. Practice guided 4-4-6-2 physiological breathing, 5-4-3-2-1 sensory grounding, encrypted mood journaling, and private specialist counselling.',
      specs: [
        { label: 'Physiological Calm', value: 'Guided 4-4-6-2 breathing & grounding' },
        { label: 'Private Reflection', value: 'Encrypted daily check-in journal' },
        { label: 'Specialist Support', value: 'Confidential audio, text & video care' },
      ],
    },
    'discreet-pharmacy': {
      ref: 'PATHWAY 03 · BLINDED FULFILLMENT',
      guarantee: 'COURIER VISIBILITY · ZERO MEDICAL DISCLOSURE',
      title: 'Discreet Pharmacy',
      summary:
        'Prescriptions issued during consultation route directly to verified partner pharmacies under a blinded #ORD reference. Medications arrive in plain matte packaging released strictly via a 4-digit handover PIN.',
      specs: [
        { label: 'Order Blinding', value: 'Fulfilled by #ORD code, never real name' },
        { label: 'Packaging Standard', value: 'Unmarked tamper-evident matte parcels' },
        { label: 'Handover Security', value: '4-digit recipient code or neutral locker' },
      ],
    },
    safehaven: {
      ref: 'PATHWAY 04 · TRAUMA-INFORMED SUPPORT',
      guarantee: 'DUAL-PIN ENCLAVE · MASTER & DURESS PROTECTION',
      title: 'SafeHaven Support',
      summary:
        'Immediate 24/7 access to Sexual Assault Referral Centres (SARC), trained crisis counsellors, and voluntary forensic evidence preservation protocols — paired with a dual-PIN Private Secure Log featuring plausible-deniability Duress mode.',
      specs: [
        { label: '24/7 SARC Access', value: 'Specialist clinical nurses, no police mandate' },
        { label: 'Evidence Guidance', value: 'Survivor-controlled preservation steps' },
        { label: 'Dual-PIN Vault', value: 'Master PIN & decoy Duress PIN enclave' },
      ],
    },
  };

  const pathwayTriggers = Array.from(document.querySelectorAll('.pathway-trigger'));
  const pathwayPhotos = Array.from(document.querySelectorAll('.pathway-photo'));
  const pathwayRefEl = document.getElementById('pathway-ref');
  const pathwayGuaranteeEl = document.getElementById('pathway-guarantee');
  const pathwayTitleEl = document.getElementById('pathway-title');
  const pathwaySummaryEl = document.getElementById('pathway-summary');
  const pathwaySpecsEl = document.getElementById('pathway-specs');

  function activatePathway(key) {
    const data = PATHWAYS_DATA[key];
    if (!data) return;

    pathwayTriggers.forEach((btn) => {
      const isMatch = btn.dataset.pathway === key;
      btn.classList.toggle('is-active', isMatch);
      btn.setAttribute('aria-selected', String(isMatch));
    });

    pathwayPhotos.forEach((img) => {
      img.classList.toggle('is-active', img.dataset.photoId === key);
    });

    if (pathwayRefEl) pathwayRefEl.textContent = data.ref;
    if (pathwayGuaranteeEl) pathwayGuaranteeEl.textContent = data.guarantee;
    if (pathwayTitleEl) pathwayTitleEl.textContent = data.title;
    if (pathwaySummaryEl) pathwaySummaryEl.textContent = data.summary;

    if (pathwaySpecsEl) {
      pathwaySpecsEl.innerHTML = data.specs
        .map(
          (item) => `
          <div class="spec-cell">
            <dt>${item.label}</dt>
            <dd>${item.value}</dd>
          </div>`
        )
        .join('');
    }
  }

  pathwayTriggers.forEach((btn) => {
    btn.addEventListener('click', () => {
      activatePathway(btn.dataset.pathway);
    });
  });

  const exploreSafeHavenBtn = document.getElementById('explore-safehaven-btn');
  if (exploreSafeHavenBtn) {
    exploreSafeHavenBtn.addEventListener('click', () => {
      activatePathway('safehaven');
      const target = document.getElementById('pathways');
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }

  /* ------------------------------------------------------------------------
     4. CALM ARCHITECTURAL SCROLL REVEALS
     ------------------------------------------------------------------------ */
  const revealEls = Array.from(document.querySelectorAll('.reveal'));
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  /* ------------------------------------------------------------------------
     5. STANDALONE STATELESS SESSION PREVIEW MODAL (Zero Network Calls)
     ------------------------------------------------------------------------ */
  const modalBackdrop = document.getElementById('consult-modal');
  const openModalButtons = Array.from(document.querySelectorAll('[data-open-modal]'));
  const closeModalBtn = document.getElementById('modal-close');
  const dismissModalBtn = document.getElementById('modal-dismiss');
  const sessionForm = document.getElementById('session-form');
  const pinInput = document.getElementById('pin-input');
  const modalResult = document.getElementById('modal-result');
  const generatedGhostIdEl = document.getElementById('generated-ghost-id');
  const generatedHashEl = document.getElementById('generated-hash');

  function openModal() {
    if (!modalBackdrop) return;
    modalBackdrop.hidden = false;
    modalBackdrop.setAttribute('aria-hidden', 'false');
    if (pinInput) pinInput.focus();
  }

  function closeModal() {
    if (!modalBackdrop) return;
    modalBackdrop.hidden = true;
    modalBackdrop.setAttribute('aria-hidden', 'true');
  }

  openModalButtons.forEach((btn) => btn.addEventListener('click', openModal));
  if (closeModalBtn) closeModalBtn.addEventListener('click', closeModal);
  if (dismissModalBtn) dismissModalBtn.addEventListener('click', closeModal);

  if (modalBackdrop) {
    modalBackdrop.addEventListener('click', (e) => {
      if (e.target === modalBackdrop) closeModal();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modalBackdrop && !modalBackdrop.hidden) {
      closeModal();
    }
  });

  async function computeDigestPreview(seed) {
    if (window.crypto && window.crypto.subtle && window.TextEncoder) {
      const data = new TextEncoder().encode(seed);
      const buf = await window.crypto.subtle.digest('SHA-256', data);
      const hex = Array.from(new Uint8Array(buf))
        .map((b) => b.toString(16).padStart(2, '0'))
        .join('')
        .toUpperCase();
      return `${hex.slice(0, 8)}…${hex.slice(-6)}`;
    }
    // Deterministic fallback for non-secure local file contexts
    let h = 2166136261;
    for (let i = 0; i < seed.length; i++) {
      h ^= seed.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    const hex = (h >>> 0).toString(16).padStart(8, '0').toUpperCase();
    return `${hex}…LOCAL`;
  }

  if (sessionForm) {
    sessionForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const rawPin = (pinInput ? pinInput.value : '').replace(/\D/g, '').slice(0, 6) || '482190';
      const domain = (document.getElementById('care-domain') || {}).value || 'Private Consult';
      const numCode = String(1000 + Math.floor(Math.random() * 8999));
      const ghostId = `#GH-${numCode}-LAG`;
      const digest = await computeDigestPreview(`${ghostId}:${domain}:${rawPin}`);

      if (generatedGhostIdEl) generatedGhostIdEl.textContent = ghostId;
      if (generatedHashEl) generatedHashEl.textContent = digest;
      if (modalResult) modalResult.hidden = false;
    });
  }
})();

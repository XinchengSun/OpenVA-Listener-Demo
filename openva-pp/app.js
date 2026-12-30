(() => {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let activePreview = null;

  function loadAndPlay(video, shouldPlay) {
    if (!video) return;
    if (!video.getAttribute('src') && video.dataset.src) {
      video.src = video.dataset.src;
      video.preload = 'metadata';
      video.load();
    }
    const attempt = () => {
      if (shouldPlay()) video.play().catch(() => {});
    };
    if (video.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA) {
      attempt();
    } else {
      video.addEventListener('canplay', attempt, { once: true });
    }
  }

  /* ---------- Hero loop with pause, mute, hover/focus, and off-screen guard ---------- */
  const heroFigure = document.querySelector('[data-loop]');
  const heroVideo = document.getElementById('heroVideo');
  const heroToggle = heroFigure?.querySelector('[data-loop-toggle]');
  const heroMuteToggle = document.getElementById('heroMuteToggle');

  if (heroFigure && heroVideo && heroToggle) {
    const state = {
      seen: true,
      hover: false,
      focus: false,
      held: reducedMotion,
    };

    const syncHero = () => {
      const shouldRun = state.seen && !state.hover && !state.focus && !state.held;
      heroFigure.classList.toggle('is-running', shouldRun);
      if (shouldRun) {
        heroVideo.play().catch(() => {});
      } else {
        heroVideo.pause();
      }
      heroToggle.textContent = state.held ? 'Play' : 'Pause';
    };

    heroToggle.addEventListener('click', () => {
      state.held = !state.held;
      syncHero();
    });

    [
      ['pointerenter', 'hover', true],
      ['pointerleave', 'hover', false],
      ['focusin', 'focus', true],
      ['focusout', 'focus', false],
    ].forEach(([eventName, key, val]) => {
      heroFigure.addEventListener(eventName, () => {
        state[key] = val;
        syncHero();
      });
    });

    if ('IntersectionObserver' in window) {
      new IntersectionObserver(
        ([entry]) => {
          state.seen = entry.isIntersecting;
          syncHero();
        },
        { threshold: 0.15 }
      ).observe(heroFigure);
    }

    syncHero();
  }

  if (heroVideo && heroMuteToggle) {
    heroMuteToggle.addEventListener('click', () => {
      heroVideo.muted = !heroVideo.muted;
      heroMuteToggle.setAttribute('aria-pressed', String(heroVideo.muted));
      heroMuteToggle.textContent = heroVideo.muted ? 'Unmute' : 'Mute';
      if (!heroVideo.muted && heroVideo.paused) {
        heroVideo.play().catch(() => {});
      }
    });
  }

  /* ---------- Cinema Lightbox Modal ---------- */
  const modal = document.getElementById('cinemaModal');
  const modalVideo = document.getElementById('modalVideo');
  const modalTitle = document.getElementById('modalTitle');
  const modalClose = document.getElementById('modalClose');
  let returnFocusEl = null;

  function openModal(src, title, poster, triggerEl) {
    if (!modal || !modalVideo || !src) return;
    if (activePreview) {
      activePreview.pause();
      activePreview = null;
    }
    if (heroVideo && !heroVideo.paused) {
      heroVideo.pause();
    }
    returnFocusEl = triggerEl || document.activeElement;
    modalTitle.textContent = title || 'Preview';
    if (poster) modalVideo.poster = poster;
    modalVideo.src = src;
    modalVideo.preload = 'auto';
    modal.hidden = false;
    modalClose?.focus();
    modalVideo.play().catch(() => {});
  }

  function closeModal() {
    if (!modal || !modalVideo || modal.hidden) return;
    modalVideo.pause();
    modalVideo.removeAttribute('src');
    modalVideo.load();
    modal.hidden = true;
    if (returnFocusEl && typeof returnFocusEl.focus === 'function') {
      returnFocusEl.focus();
    }
  }

  modalClose?.addEventListener('click', closeModal);
  modal?.addEventListener('click', (event) => {
    if (event.target === modal) closeModal();
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && modal && !modal.hidden) closeModal();
  });

  document.querySelectorAll('[data-open-modal]').forEach((el) => {
    const launch = () => openModal(el.dataset.openModal, el.dataset.modalTitle, el.dataset.modalPoster, el);
    el.addEventListener('click', launch);
    el.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        launch();
      }
    });
  });

  /* ---------- Compact Gallery & Highlight Hover Preview ---------- */
  document.querySelectorAll('.case-tile__btn').forEach((trigger) => {
    const video = trigger.querySelector('video');
    trigger.addEventListener('click', () => {
      openModal(trigger.dataset.src, trigger.dataset.title, trigger.dataset.poster, trigger);
    });
    if (!video || reducedMotion) return;
    trigger.addEventListener('mouseenter', () => {
      if (modal && !modal.hidden) return;
      if (activePreview && activePreview !== video) activePreview.pause();
      activePreview = video;
      loadAndPlay(video, () => activePreview === video && modal?.hidden);
    });
    trigger.addEventListener('mouseleave', () => {
      video.pause();
      if (activePreview === video) activePreview = null;
    });
  });

  document.querySelectorAll('.highlight-card__video-box').forEach((box) => {
    const video = box.querySelector('video');
    if (!video || reducedMotion) return;
    box.addEventListener('mouseenter', () => {
      if (modal && !modal.hidden) return;
      if (activePreview && activePreview !== video) activePreview.pause();
      activePreview = video;
      loadAndPlay(video, () => activePreview === video && modal?.hidden);
    });
    box.addEventListener('mouseleave', () => {
      video.pause();
      if (activePreview === video) activePreview = null;
    });
  });

  /* ---------- Drop-in Video Slot Mounting (Hero + 4 Third-Person Demos + Paper Walkthrough) ---------- */
  function mountSlotVideo(slotName, spec) {
    const stage = document.querySelector(`[data-slot="${slotName}"]`);
    if (!stage || !spec) return;
    const src = typeof spec === 'string' ? spec : spec.src;
    if (!src) return;
    stage.querySelectorAll(':scope > video.slot-video').forEach((v) => v.remove());
    const v = document.createElement('video');
    v.className = 'slot-video';
    v.src = src;
    if (typeof spec === 'object' && spec.poster) v.poster = spec.poster;
    v.controls = true;
    v.playsInline = true;
    v.preload = 'metadata';
    stage.appendChild(v);
    if (slotName === 'hero-third-person' && heroToggle) {
      heroToggle.hidden = true;
    }
  }

  /* Drop-in API:
   * window.openVAVideos({
   *   'hero-third-person': './recordings/hero_full_duplex.mp4',
   *   'live-listening':    './recordings/live_listening.mp4',
   *   'live-bargein':      './recordings/live_bargein.mp4',
   *   'live-custom':       './recordings/live_custom.mp4',
   *   'live-endurance':    './recordings/live_efficiency.mp4',
   *   'paper-walkthrough': './recordings/paper_walkthrough.mp4',
   * });
   */
  window.openVAVideos = (map) => {
    for (const [slotName, spec] of Object.entries(map || {})) {
      mountSlotVideo(slotName, spec);
    }
  };

  document.querySelectorAll('[data-slot][data-video]').forEach((stage) => {
    if (stage.dataset.video) {
      mountSlotVideo(stage.dataset.slot, stage.dataset.video);
    }
  });

  /* ---------- Qualitative Comparison Tabs ---------- */
  const tabs = [...document.querySelectorAll('.seg-tab')];
  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      tabs.forEach((t) => {
        const active = t === tab;
        t.setAttribute('aria-selected', String(active));
        t.tabIndex = active ? 0 : -1;
        const panel = document.getElementById(t.getAttribute('aria-controls'));
        if (panel) panel.hidden = !active;
      });
    });
  });

  /* ---------- BibTeX Copy ---------- */
  const copyBtn = document.getElementById('copyBibtex');
  const copyStatus = document.getElementById('copyStatus');
  const bibtexCode = document.getElementById('bibtexCode');
  copyBtn?.addEventListener('click', async () => {
    if (!bibtexCode) return;
    try {
      await navigator.clipboard.writeText(bibtexCode.textContent || '');
      if (copyStatus) copyStatus.textContent = 'Copied';
      window.setTimeout(() => {
        if (copyStatus) copyStatus.textContent = '';
      }, 1800);
    } catch {
      if (copyStatus) copyStatus.textContent = 'Select text to copy';
    }
  });
})();

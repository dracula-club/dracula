/* ========================================================
   DRACULA — Dramatic & Cultural Association (SRMCEM)
   THEATRICAL WEB ENGINE & INTERACTIONS
   Aesthetics: Classical Proscenium Theatre • Pure Photography
   ======================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // ----------------------------------------------------
  // 1. THEATRICAL WEB AUDIO API PERCUSSION SYNTHESIZER
  // ----------------------------------------------------
  let audioCtx = null;
  let isSoundEnabled = true;

  function initAudio() {
    if (!audioCtx) {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (AudioContext) {
        audioCtx = new AudioContext();
      }
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume();
    }
  }

  // 1. Deep Theatrical Drum / Nagada Impact Hit
  function playNagadaHit() {
    if (!audioCtx || !isSoundEnabled) return;
    try {
      const now = audioCtx.currentTime;
      // Membrane low-end oscillator
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      const filter = audioCtx.createBiquadFilter();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(110, now);
      osc.frequency.exponentialRampToValueAtTime(42, now + 0.35);

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(220, now);
      filter.frequency.exponentialRampToValueAtTime(70, now + 0.4);

      gain.gain.setValueAtTime(0.7, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 1.2);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(audioCtx.destination);

      osc.start(now);
      osc.stop(now + 1.25);

      // Transient click / beater strike
      const clickOsc = audioCtx.createOscillator();
      const clickGain = audioCtx.createGain();
      clickOsc.type = 'triangle';
      clickOsc.frequency.setValueAtTime(320, now);
      clickOsc.frequency.exponentialRampToValueAtTime(60, now + 0.05);

      clickGain.gain.setValueAtTime(0.35, now);
      clickGain.gain.exponentialRampToValueAtTime(0.001, now + 0.06);

      clickOsc.connect(clickGain);
      clickGain.connect(audioCtx.destination);
      clickOsc.start(now);
      clickOsc.stop(now + 0.07);
    } catch (e) {}
  }

  // 2. Theatrical Stage Gong / Shimmering Brass Resonance
  function playStageGong() {
    if (!audioCtx || !isSoundEnabled) return;
    try {
      const now = audioCtx.currentTime;
      const partials = [180, 276, 385, 520, 740];
      partials.forEach((f, i) => {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = i % 2 === 0 ? 'sine' : 'triangle';
        osc.frequency.setValueAtTime(f, now);

        const decay = 2.4 - i * 0.3;
        gain.gain.setValueAtTime(0.12 / (i + 1), now);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + decay);

        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(now);
        osc.stop(now + decay);
      });
    } catch (e) {}
  }

  // 3. Heavy Velvet Stage Curtain Reveal Whoosh
  function playCurtainWhoosh() {
    if (!audioCtx || !isSoundEnabled) return;
    try {
      const now = audioCtx.currentTime;
      const bufferSize = audioCtx.sampleRate * 1.4;
      const buffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = Math.random() * 2 - 1;
      }
      const noise = audioCtx.createBufferSource();
      noise.buffer = buffer;

      const filter = audioCtx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(160, now);
      filter.frequency.exponentialRampToValueAtTime(800, now + 0.5);
      filter.frequency.exponentialRampToValueAtTime(120, now + 1.3);

      const gain = audioCtx.createGain();
      gain.gain.setValueAtTime(0.01, now);
      gain.gain.linearRampToValueAtTime(0.28, now + 0.35);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 1.4);

      noise.connect(filter);
      filter.connect(gain);
      gain.connect(audioCtx.destination);

      noise.start(now);
      noise.stop(now + 1.4);
    } catch (e) {}
  }

  // 4. Subtle Theatrical Woodblock / Clapper Click for interactions
  function playTheatricalClick() {
    if (!audioCtx || !isSoundEnabled) return;
    try {
      const now = audioCtx.currentTime;
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(750, now);
      osc.frequency.exponentialRampToValueAtTime(120, now + 0.045);
      gain.gain.setValueAtTime(0.08, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(now);
      osc.stop(now + 0.055);
    } catch (e) {}
  }

  // 5. Authentic Proscenium Stage Ovation / Applause Synthesizer
  function playStageApplause() {
    if (!audioCtx || !isSoundEnabled) return;
    try {
      const now = audioCtx.currentTime;
      const bufferSize = audioCtx.sampleRate * 2.2;
      const buffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        // Burst-clustered noise simulating hundreds of claps
        const burst = Math.sin(i * 0.04) * Math.sin(i * 0.013);
        data[i] = (Math.random() * 2 - 1) * (0.6 + 0.4 * burst);
      }
      const noise = audioCtx.createBufferSource();
      noise.buffer = buffer;

      const filter = audioCtx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(1200, now);
      filter.Q.setValueAtTime(1.2, now);

      const gain = audioCtx.createGain();
      gain.gain.setValueAtTime(0.01, now);
      gain.gain.linearRampToValueAtTime(0.32, now + 0.4);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 2.1);

      noise.connect(filter);
      filter.connect(gain);
      gain.connect(audioCtx.destination);

      noise.start(now);
      noise.stop(now + 2.2);
    } catch (e) {}
  }

  // Auto-prime Web Audio API on ANY first user gesture
  ['click', 'touchstart', 'keydown'].forEach(evt => {
    window.addEventListener(evt, () => initAudio(), { once: true, passive: true });
  });

  // ----------------------------------------------------
  // 2. THEATRICAL GOLDEN EMBERS & STAGE DUST PARTICLE ENGINE
  // (Optimized: Auto-pauses loop when curtain is hidden to save CPU/GPU)
  // ----------------------------------------------------
  const canvas = document.getElementById('trailerEmberCanvas') || document.getElementById('trailerBatsCanvas');
  let embers = [];
  let emberAnimFrame = null;
  let isEmbersRunning = false;
  let emberCtx = null;

  class EmberParticle {
    constructor(w, h) {
      this.reset(w, h, true);
    }

    reset(w, h, randomY = false) {
      this.w = w;
      this.h = h;
      this.x = Math.random() * w;
      this.y = randomY ? Math.random() * h : h + 10;
      this.size = Math.random() * 2.8 + 1.2;
      this.speedY = -(Math.random() * 1.4 + 0.6);
      this.speedX = (Math.random() - 0.5) * 0.8;
      this.opacity = Math.random() * 0.7 + 0.3;
      this.fadeRate = Math.random() * 0.004 + 0.002;
      // Warm gold & theatrical crimson embers
      this.isGold = Math.random() > 0.3;
    }

    update() {
      this.y += this.speedY;
      this.x += this.speedX + Math.sin(this.y * 0.02) * 0.4;
      this.opacity -= this.fadeRate;

      if (this.y < -20 || this.opacity <= 0) {
        this.reset(this.w, this.h);
      }
    }

    draw(ctx) {
      ctx.save();
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fillStyle = this.isGold 
        ? `rgba(229, 185, 105, ${this.opacity})` 
        : `rgba(217, 31, 43, ${this.opacity * 0.8})`;
      ctx.shadowColor = this.isGold ? 'rgba(229, 185, 105, 0.8)' : 'rgba(217, 31, 43, 0.8)';
      ctx.shadowBlur = 8;
      ctx.fill();
      ctx.restore();
    }
  }

  function renderEmbers() {
    if (!isEmbersRunning || !emberCtx || !canvas) return;
    emberCtx.clearRect(0, 0, canvas.width, canvas.height);
    for (let i = 0; i < embers.length; i++) {
      embers[i].update();
      embers[i].draw(emberCtx);
    }
    emberAnimFrame = requestAnimationFrame(renderEmbers);
  }

  function startEmbers() {
    if (isEmbersRunning || !canvas) return;
    isEmbersRunning = true;
    if (emberAnimFrame) cancelAnimationFrame(emberAnimFrame);
    emberAnimFrame = requestAnimationFrame(renderEmbers);
  }

  function stopEmbers() {
    isEmbersRunning = false;
    if (emberAnimFrame) {
      cancelAnimationFrame(emberAnimFrame);
      emberAnimFrame = null;
    }
    if (emberCtx && canvas) {
      emberCtx.clearRect(0, 0, canvas.width, canvas.height);
    }
  }

  function initEmbers() {
    if (!canvas) return;
    emberCtx = canvas.getContext('2d');
    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas, { passive: true });

    embers = [];
    const count = window.innerWidth < 768 ? 24 : 45;
    for (let i = 0; i < count; i++) {
      embers.push(new EmberParticle(canvas.width, canvas.height));
    }
  }

  initEmbers();

  // ----------------------------------------------------
  // 3. CINEMATIC THEATRE TEASER SEQUENCER & MAHABHARAT BGM
  // ----------------------------------------------------
  const introOverlay = document.getElementById('introOverlay');
  const enterBtn = document.getElementById('enterTheatreBtn');
  const skipBtn = document.getElementById('skipIntroBtn');
  const replayBtns = document.querySelectorAll('.replay-intro-btn');
  const soundToggleBtn = document.getElementById('soundToggleBtn');
  const trailerActText = document.getElementById('trailerActText');

  // ========================================================
  // 3. DRACULA SIGNATURE THEATRICAL SOUNDTRACK (CINEMATIC BGM)
  // Single, unified, seamlessly looping Indian theatrical composition
  // Organically blends: Soft Dholak, Djembe, Gentle Claps, 
  // Cinematic Low Drums, Atmospheric Strings & Deep Drone
  // ========================================================
  let draculaBgm = null;
  const BGM_PATH = 'audio/dracula_theatrical_theme.mp3';
  const BGM_TARGET_VOLUME = 0.02; // Exactly 2% volume — pristine, soothing, whisper-soft theatrical bed

  function initTheatricalBgm() {
    if (!draculaBgm) {
      draculaBgm = new Audio(BGM_PATH);
      draculaBgm.loop = true;
      draculaBgm.preload = 'none'; // High-performance: do not block bandwidth on initial page paint
      draculaBgm.volume = BGM_TARGET_VOLUME;
    }
  }

  function playTheatricalBgm() {
    if (!isSoundEnabled) return;
    initTheatricalBgm();
    if (draculaBgm) {
      if (draculaBgm.paused) {
        draculaBgm.volume = 0.003;
        draculaBgm.play().then(() => {
          // Gentle smooth fade-in to exactly 2% volume
          let v = 0.003;
          const fadeTimer = setInterval(() => {
            v = Math.min(BGM_TARGET_VOLUME, v + 0.003);
            if (draculaBgm) draculaBgm.volume = v;
            if (v >= BGM_TARGET_VOLUME) clearInterval(fadeTimer);
          }, 100);
        }).catch(() => {});
      }
    }
  }

  function pauseTheatricalBgm() {
    if (draculaBgm && !draculaBgm.paused) {
      let v = draculaBgm.volume;
      const fadeOut = setInterval(() => {
        v -= 0.004;
        if (v <= 0.002) {
          clearInterval(fadeOut);
          if (draculaBgm) {
            draculaBgm.pause();
            draculaBgm.volume = BGM_TARGET_VOLUME;
          }
        } else if (draculaBgm) {
          draculaBgm.volume = v;
        }
      }, 50);
    }
  }

  const trailerScenes = [
    { text: 'DRACULA — Dramatic & Cultural Association' },
    { text: 'Student theatre at SRMCEM Lucknow since 2003' },
    { text: 'Stage Plays • Nukkad Natak • Monoacts • Cultural Acts' },
    { text: '5x Abhivyakti Champions — SRMCEM Dramatic Society' },
    { text: 'Where Stories Come Alive — DRACULA, SRMCEM' }
  ];

  let sceneIdx = 0;
  let trailerTimer = null;

  function advanceTrailerScene() {
    if (!trailerActText || !introOverlay || introOverlay.classList.contains('hidden')) return;

    sceneIdx = (sceneIdx + 1) % trailerScenes.length;
    const scene = trailerScenes[sceneIdx];

    trailerActText.style.opacity = '0';
    trailerActText.style.transform = 'translateY(6px)';

    setTimeout(() => {
      trailerActText.textContent = scene.text;
      trailerActText.style.opacity = '1';
      trailerActText.style.transform = 'translateY(0)';
    }, 250);
  }

  function startTrailerEngine() {
    sceneIdx = 0;
    if (trailerActText) {
      trailerActText.textContent = trailerScenes[0].text;
    }
    if (trailerTimer) clearInterval(trailerTimer);

    initAudio();
    if (isSoundEnabled) {
      playTheatricalBgm();
    }

    trailerTimer = setInterval(advanceTrailerScene, 2600);
  }

  // Respect browser autoplay policies: start upon user's first gesture
  function handleFirstUserGesture() {
    initAudio();
    // Do not auto-play background BGM if custom teaser (#dt) is currently visible/active on page
    const dtEl = document.getElementById('dt');
    const isDtActive = dtEl && dtEl.style.display !== 'none' && !dtEl.classList.contains('out');
    if (!isDtActive && isSoundEnabled) {
      playTheatricalBgm();
    }
  }
  window.addEventListener('click', handleFirstUserGesture, { once: true });
  window.addEventListener('touchstart', handleFirstUserGesture, { once: true });
  window.addEventListener('keydown', handleFirstUserGesture, { once: true });

  // When custom teaser finishes or user enters theatre, start ambient theatrical score smoothly
  window.addEventListener('dracula:teaser-done', () => {
    if (isSoundEnabled) {
      playTheatricalBgm();
    }
  });

  const navSoundBtn = document.getElementById('navSoundBtn');

  function updateSoundUI() {
    const iconOn = '<svg class="ui-icon" viewBox="0 0 24 24" style="width:14px;height:14px;"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/></svg>';
    const iconOff = '<svg class="ui-icon" viewBox="0 0 24 24" style="width:14px;height:14px;"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/></svg>';
    const barsHTML = '<span class="sound-bars"><i class="bar"></i><i class="bar"></i><i class="bar"></i></span>';
    if (soundToggleBtn) {
      soundToggleBtn.innerHTML = isSoundEnabled ? `${iconOn} <span>Sound: ON</span> ${barsHTML}` : `${iconOff} <span>Sound: OFF</span>`;
      soundToggleBtn.classList.toggle('sound-active', isSoundEnabled);
    }
    if (navSoundBtn) {
      navSoundBtn.innerHTML = isSoundEnabled ? `${iconOn} <span>Sound: ON</span> ${barsHTML}` : `${iconOff} <span>Sound: OFF</span>`;
      navSoundBtn.classList.toggle('sound-active', isSoundEnabled);
    }
  }

  updateSoundUI();

  function toggleSound() {
    initAudio();
    isSoundEnabled = !isSoundEnabled;
    updateSoundUI();
    if (isSoundEnabled) {
      playTheatricalBgm();
    } else {
      pauseTheatricalBgm();
    }
  }

  if (soundToggleBtn) {
    soundToggleBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      toggleSound();
    });
  }

  if (navSoundBtn) {
    navSoundBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      toggleSound();
    });
  }

  function triggerCurtainReveal() {
    if (!introOverlay) return;
    try {
      sessionStorage.setItem('dracula_intro_seen', 'true');
    } catch (e) {}
    initAudio();
    if (isSoundEnabled) {
      playTheatricalBgm();
    }
    introOverlay.classList.add('revealing');
    if (trailerTimer) {
      clearInterval(trailerTimer);
      trailerTimer = null;
    }

    setTimeout(() => {
      introOverlay.classList.add('hidden');
      introOverlay.style.display = 'none';
      stopEmbers(); // Pause golden embers canvas to save CPU/GPU cycles
    }, 1350);
  }

  function replayTrailer() {
    if (!introOverlay) return;
    document.documentElement.classList.remove('dracula-skip-intro');
    introOverlay.style.display = 'flex';
    introOverlay.classList.remove('hidden');
    introOverlay.classList.remove('revealing');
    if (draculaBgm) {
      draculaBgm.volume = BGM_TARGET_VOLUME;
    }
    startEmbers();
    startTrailerEngine();
  }

  if (enterBtn) enterBtn.addEventListener('click', triggerCurtainReveal);
  if (skipBtn) skipBtn.addEventListener('click', triggerCurtainReveal);
    // Universal Global Replay Listener for Teaser Trailer
  document.addEventListener('click', function(e) {
    var replayBtn = e.target.closest('[data-replay-teaser], .replay-intro-btn, a[title="Replay Trailer"], #replayTeaser');
    if (!replayBtn) return;
    e.preventDefault();
    if (typeof pauseTheatricalBgm === 'function') pauseTheatricalBgm();
    if (typeof window.playDraculaTeaser === 'function') {
      window.playDraculaTeaser(true);
    } else {
      window.location.href = 'index.html?replay=1';
    }
  });
  replayBtns.forEach(btn => btn.addEventListener('click', (e) => {
    e.preventDefault();
    pauseTheatricalBgm();
    if (window.playDraculaTeaser) {
      window.playDraculaTeaser(true);
    } else if (typeof replayTrailer === 'function') {
      replayTrailer();
    }
  }));

  // Smart session-based intro: First visit in session gets the grand curtain teaser.
  // Returning visits or reloads open the theatre immediately (0ms delay)!
  const hasSeenIntro = (function() {
    try { return sessionStorage.getItem('dracula_intro_seen'); } catch (e) { return null; }
  })();

  if (hasSeenIntro && introOverlay) {
    introOverlay.classList.add('hidden');
    introOverlay.style.display = 'none';
    stopEmbers();
  } else if (introOverlay && !introOverlay.classList.contains('hidden') && introOverlay.style.display !== 'none') {
    startEmbers();
    startTrailerEngine();
  }

  // Subtle theatrical click sound on interactive elements
  document.querySelectorAll('.btn, .filter-btn, .prod-card, .gallery-theatre-card, .faq-question').forEach(el => {
    el.addEventListener('click', () => {
      playTheatricalClick();
    });
  });

  // ----------------------------------------------------
  // 4. PERFORMANCE VIDEO MODAL
  // ----------------------------------------------------
  const videoModal = document.getElementById('videoModal');
  const videoClose = document.getElementById('videoClose');
  const openVideoBtn = document.getElementById('openVideoBtn');
  const performanceVideo = document.getElementById('performanceVideo');

  if (openVideoBtn && videoModal) {
    openVideoBtn.addEventListener('click', (e) => {
      e.preventDefault();
      videoModal.classList.add('active');
      if (performanceVideo) {
        performanceVideo.play().catch(() => {});
      }
    });
  }

  if (videoClose && videoModal) {
    videoClose.addEventListener('click', () => {
      videoModal.classList.remove('active');
      if (performanceVideo) performanceVideo.pause();
    });
  }

  // ----------------------------------------------------
  // 5. RESPONSIVE MOBILE MENU
  // ----------------------------------------------------
  const menuBtn = document.getElementById('menu');
  const nav = document.getElementById('nav');
  if (menuBtn && nav) {
    menuBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      nav.classList.toggle('open');
    });
    nav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => nav.classList.remove('open'));
    });
    document.addEventListener('click', (e) => {
      if (nav.classList.contains('open') && !nav.contains(e.target) && !menuBtn.contains(e.target)) {
        nav.classList.remove('open');
      }
    });
  }

  // ----------------------------------------------------
  // 6. TOAST NOTIFICATIONS
  // ----------------------------------------------------
  const notice = document.getElementById('notice');
  function showToast(msg) {
    if (!notice) return;
    notice.textContent = msg;
    notice.classList.add('show');
    setTimeout(() => notice.classList.remove('show'), 3200);
  }

  // ----------------------------------------------------
  // 7. PURE THEATRICAL CINEMA LIGHTBOX ENGINE (16 AUTHENTIC PHOTOS • 100% RELIABLE)
  // ----------------------------------------------------
  const lightboxOverlay = document.getElementById('lightboxOverlay');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const lightboxClose = document.getElementById('lightboxClose');
  const lightboxPrev = document.getElementById('lightboxPrev');
  const lightboxNext = document.getElementById('lightboxNext');
  const lightboxSpinner = document.getElementById('lightboxSpinner');
  const lightboxThumbnails = document.getElementById('lightboxThumbnails');

  // Complete archive of the 16 authentic club photographs
  const galleryPhotos = [
    'images/gallery/photo-01.webp?v=20261207j',
    'images/gallery/photo-02.webp?v=20261207j',
    'images/gallery/photo-03.webp?v=20261207j',
    'images/gallery/photo-04.webp?v=20261207j',
    'images/gallery/photo-05.webp?v=20261207j',
    'images/gallery/photo-06.webp?v=20261207j',
    'images/gallery/photo-07.webp?v=20261207j',
    'images/gallery/photo-08.webp?v=20261207j',
    'images/gallery/photo-09.webp?v=20261207j',
    'images/gallery/photo-10.webp?v=20261207j',
    'images/gallery/photo-11.webp?v=20261207j',
    'images/gallery/photo-12.webp?v=20261207j',
    'images/gallery/photo-13.webp?v=20261207j',
    'images/gallery/photo-14.webp?v=20261207j',
    'images/gallery/photo-15.webp?v=20261207j',
    'images/gallery/photo-16.webp?v=20261207j'
  ];

  const galleryThumbs = [
    'images/gallery/thumbs/photo-01.webp?v=20261207j',
    'images/gallery/thumbs/photo-02.webp?v=20261207j',
    'images/gallery/thumbs/photo-03.webp?v=20261207j',
    'images/gallery/thumbs/photo-04.webp?v=20261207j',
    'images/gallery/thumbs/photo-05.webp?v=20261207j',
    'images/gallery/thumbs/photo-06.webp?v=20261207j',
    'images/gallery/thumbs/photo-07.webp?v=20261207j',
    'images/gallery/thumbs/photo-08.webp?v=20261207j',
    'images/gallery/thumbs/photo-09.webp?v=20261207j',
    'images/gallery/thumbs/photo-10.webp?v=20261207j',
    'images/gallery/thumbs/photo-11.webp?v=20261207j',
    'images/gallery/thumbs/photo-12.webp?v=20261207j',
    'images/gallery/thumbs/photo-13.webp?v=20261207j',
    'images/gallery/thumbs/photo-14.webp?v=20261207j',
    'images/gallery/thumbs/photo-15.webp?v=20261207j',
    'images/gallery/thumbs/photo-16.webp?v=20261207j'
  ];

  // Official verified descriptions for all 16 gallery photos
  const GALLERY_STILLS = [
    {
      title: "IIT Roorkee Act",
      desc: "DRACULA Nukkad Natak team performing at IIT Roorkee."
    },
    {
      title: "OJAS",
      desc: "Group stage moment during our participation at OJAS."
    },
    {
      title: "IIT Roorkee — Nukkad Team",
      desc: "Student cast performing street theatre at IIT Roorkee."
    },
    {
      title: "Faculty Appreciation",
      desc: "SRMCEM Director congratulating the DRACULA team after a show."
    },
    {
      title: "Main Toh Girdhar Ki",
      desc: "Stage scene depicting Meera Bai and Krishna."
    },
    {
      title: "Sita Swayamvar",
      desc: "Cast on stage during Sita Swayamvar."
    },
    {
      title: "Fest Win Celebration",
      desc: "Team DRACULA celebrating together after a college fest."
    },
    {
      title: "Krishna Scene",
      desc: "Character performance as Krishna during a stage play."
    },
    {
      title: "Ad-Mad Show",
      desc: "Mayur receiving a certificate during the Ad-Mad Show."
    },
    {
      title: "Sita Swayamvar — Stage Scene",
      desc: "Full costume scene from Sita Swayamvar."
    },
    {
      title: "Beyond the Stage",
      desc: "Travel and downtime with the team between festival rounds."
    },
    {
      title: "DRACULA Alumni — IIT Kanpur",
      desc: "Senior club members representing SRMCEM at IIT Kanpur."
    },
    {
      title: "Yamraj Ki Adalat — Full Cast",
      desc: "Cast and crew behind Yamraj Ki Adalat at Abhivyakti."
    },
    {
      title: "Team DRACULA",
      desc: "Members gathered between college fest rounds."
    },
    {
      title: "IIT Kanpur — Nukkad Team",
      desc: "Nukkad Natak team representing DRACULA at IIT Kanpur."
    },
    {
      title: "Netaji Character Act",
      desc: "Mayur performing as Netaji during a stage production."
    }
  ];

  // Preload only the single adjacent photo when browsing gallery/lightbox
  const preloadedPhotoUrls = new Set();
  const preloadedThumbUrls = new Set();
  function preloadPhotoAt(index) {
    const src = galleryPhotos[(index + galleryPhotos.length) % galleryPhotos.length];
    if (!src || preloadedPhotoUrls.has(src)) return;
    preloadedPhotoUrls.add(src);
    const pImg = new Image();
    pImg.decoding = 'async';
    pImg.src = src;
  }

  // Warm small gallery thumbs after window load so mobile scroll never hits black cards
  function warmGalleryThumbs() {
    if (!document.getElementById('galleryGrid') && !document.getElementById('gallery')) return;
    galleryThumbs.forEach((src) => {
      if (!src || preloadedThumbUrls.has(src)) return;
      preloadedThumbUrls.add(src);
      const tImg = new Image();
      tImg.decoding = 'async';
      tImg.src = src;
    });
  }
  if (document.readyState === 'complete') {
    setTimeout(warmGalleryThumbs, 60);
  } else {
    window.addEventListener('load', () => setTimeout(warmGalleryThumbs, 60), { once: true });
  }

  let currentPhotoIndex = 0;

  // Build Filmstrip Thumbnails inside Lightbox Modal
  function buildLightboxThumbnails() {
    if (!lightboxThumbnails) return;
    lightboxThumbnails.innerHTML = '';
    galleryPhotos.forEach((src, idx) => {
      const thumb = document.createElement('button');
      thumb.className = `lightbox-thumb-btn ${idx === currentPhotoIndex ? 'active' : ''}`;
      thumb.setAttribute('type', 'button');
      thumb.setAttribute('aria-label', `View Archive Still ${idx + 1}`);
      thumb.innerHTML = `<img src="${galleryThumbs[idx] || src}" alt="Still ${idx + 1}" decoding="async">`;
      thumb.addEventListener('click', (e) => {
        e.stopPropagation();
        playTheatricalClick();
        currentPhotoIndex = idx;
        updateLightbox();
      });
      lightboxThumbnails.appendChild(thumb);
    });
  }

  // Get active navigable indices (honoring active category filter on gallery.html)
  function getActiveNavigableIndices() {
    const visibleCards = Array.from(document.querySelectorAll('.gallery-theatre-card:not(.is-filtered-out)'));
    if (visibleCards.length > 0) {
      return visibleCards.map(c => parseInt(c.getAttribute('data-gallery-index'), 10)).filter(n => !isNaN(n));
    }
    return galleryPhotos.map((_, i) => i);
  }

  window.openLightbox = function(index, fallbackSrc) {
    if (!lightboxOverlay) return;
    initAudio();
    if (isSoundEnabled) {
      playStageGong();
    }
    currentPhotoIndex = (typeof index === 'number' && index >= 0 && index < galleryPhotos.length) ? index : 0;
    buildLightboxThumbnails();
    updateLightbox(fallbackSrc);
    lightboxOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
  };

  function updateLightbox(fallbackSrc) {
    if (!lightboxImg) return;

    const targetSrc = galleryPhotos[currentPhotoIndex] || fallbackSrc || 'images/gallery/photo-01.webp?v=20261207j';
    preloadPhotoAt(currentPhotoIndex + 1);

    // Show gold stage loading spinner
    if (lightboxSpinner) lightboxSpinner.classList.add('visible');

    // Setup handlers before assigning src to eliminate race conditions
    lightboxImg.onload = () => {
      if (lightboxSpinner) lightboxSpinner.classList.remove('visible');
      lightboxImg.style.opacity = '1';
      lightboxImg.style.transform = 'scale(1)';
    };

    lightboxImg.onerror = () => {
      if (lightboxSpinner) lightboxSpinner.classList.remove('visible');
      lightboxImg.style.opacity = '1';
    };

    lightboxImg.src = targetSrc;

    // Synchronous memory cache detection — render immediately with 0 delay
    if (lightboxImg.complete && lightboxImg.naturalWidth > 0) {
      if (lightboxSpinner) lightboxSpinner.classList.remove('visible');
      lightboxImg.style.opacity = '1';
      lightboxImg.style.transform = 'scale(1)';
    }

    // Dynamic theatrical caption & counter
    if (lightboxCaption) {
      const currentNum = String(currentPhotoIndex + 1).padStart(2, '0');
      const totalNum = String(galleryPhotos.length).padStart(2, '0');
      const still = GALLERY_STILLS[currentPhotoIndex] || {
        title: "DRACULA Photo Gallery",
        desc: "SRMCEM Lucknow"
      };
      lightboxCaption.innerHTML = `
        <div class="lightbox-caption-pill">
          <span class="lightbox-counter">Photo ${currentNum} / ${totalNum}</span>
          <span class="lightbox-society">${still.title}</span>
          <span class="lightbox-cue">${still.desc}</span>
        </div>
      `;
    }

    // Update active thumbnail in filmstrip
    if (lightboxThumbnails) {
      const thumbs = lightboxThumbnails.querySelectorAll('.lightbox-thumb-btn');
      thumbs.forEach((t, i) => {
        if (i === currentPhotoIndex) {
          t.classList.add('active');
          const targetLeft = t.offsetLeft - (lightboxThumbnails.clientWidth / 2) + (t.clientWidth / 2);
          lightboxThumbnails.scrollTo({ left: targetLeft, behavior: 'smooth' });
        } else {
          t.classList.remove('active');
        }
      });
    }
  }

  function closeLightbox() {
    if (!lightboxOverlay) return;
    lightboxOverlay.classList.remove('active');
    document.body.style.overflow = '';
    if (lightboxImg) lightboxImg.removeAttribute('src');
  }

  function showPrevPhoto() {
    playTheatricalClick();
    const navIndices = getActiveNavigableIndices();
    const curPos = navIndices.indexOf(currentPhotoIndex);
    if (curPos !== -1) {
      const nextPos = (curPos - 1 + navIndices.length) % navIndices.length;
      currentPhotoIndex = navIndices[nextPos];
    } else {
      currentPhotoIndex = (currentPhotoIndex - 1 + galleryPhotos.length) % galleryPhotos.length;
    }
    updateLightbox();
  }

  function showNextPhoto() {
    playTheatricalClick();
    const navIndices = getActiveNavigableIndices();
    const curPos = navIndices.indexOf(currentPhotoIndex);
    if (curPos !== -1) {
      const nextPos = (curPos + 1) % navIndices.length;
      currentPhotoIndex = navIndices[nextPos];
    } else {
      currentPhotoIndex = (currentPhotoIndex + 1) % galleryPhotos.length;
    }
    updateLightbox();
  }

  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  if (lightboxPrev) lightboxPrev.addEventListener('click', (e) => {
    e.stopPropagation();
    showPrevPhoto();
  });
  if (lightboxNext) lightboxNext.addEventListener('click', (e) => {
    e.stopPropagation();
    showNextPhoto();
  });

  // Close when clicking modal backdrop outside the photo frame
  if (lightboxOverlay) {
    lightboxOverlay.addEventListener('click', (e) => {
      if (e.target === lightboxOverlay || e.target.classList.contains('lightbox-backdrop-click-target')) {
        closeLightbox();
      }
    });
  }

  // Keyboard navigation for Lightbox (Esc, Left Arrow, Right Arrow)
  document.addEventListener('keydown', (e) => {
    if (!lightboxOverlay || !lightboxOverlay.classList.contains('active')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') showPrevPhoto();
    if (e.key === 'ArrowRight') showNextPhoto();
  });

  // Mobile Touch Swipe Navigation
  let touchStartX = 0;
  let touchEndX = 0;
  if (lightboxOverlay) {
    lightboxOverlay.addEventListener('touchstart', (e) => {
      touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    lightboxOverlay.addEventListener('touchend', (e) => {
      touchEndX = e.changedTouches[0].screenX;
      const diff = touchEndX - touchStartX;
      if (Math.abs(diff) > 50) {
        if (diff > 0) showPrevPhoto();
        else showNextPhoto();
      }
    }, { passive: true });
  }

  // Delegated click listener for ALL gallery triggers across the website
  document.addEventListener('click', (e) => {
    const card = e.target.closest('[data-gallery-index]');
    if (card) {
      e.preventDefault();
      const idx = parseInt(card.getAttribute('data-gallery-index'), 10);
      const img = card.querySelector('img');
      const fallback = img ? img.getAttribute('src') : null;
      window.openLightbox(idx, fallback);
    }
  });

  // ----------------------------------------------------
  // DYNAMIC PROSCENIUM GALLERY SPOTLIGHT & FILMSTRIP ENGINE
  // ----------------------------------------------------
  const spotlightHeroFrame = document.getElementById('spotlightHeroFrame');
  const spotlightHeroImg = document.getElementById('spotlightHeroImg');
  const spotlightProgressBar = document.getElementById('spotlightProgressBar');
  const spotlightFrameCounter = document.getElementById('spotlightFrameCounter');
  const spotlightHudTitle = document.getElementById('spotlightHudTitle');
  const spotlightPrevBtn = document.getElementById('spotlightPrevBtn');
  const spotlightNextBtn = document.getElementById('spotlightNextBtn');
  const spotlightPlayToggleBtn = document.getElementById('spotlightPlayToggleBtn');
  const spotlightPlayIcon = document.getElementById('spotlightPlayIcon');
  const spotlightPlayText = document.getElementById('spotlightPlayText');
  const spotlightShuffleBtn = document.getElementById('spotlightShuffleBtn');
  const spotlightFilmstripTrack = document.getElementById('spotlightFilmstripTrack');
  const spotlightExpandBtn = document.getElementById('spotlightExpandBtn');

  if (spotlightHeroImg && typeof galleryPhotos !== 'undefined' && galleryPhotos.length > 0) {
    let spotlightIndex = 0;
    let isAutoplayActive = true;
    let spotlightTimer = null;
    const SLIDE_DURATION = 4200;

    // Build filmstrip thumbnails
    if (spotlightFilmstripTrack) {
      spotlightFilmstripTrack.innerHTML = '';
      galleryPhotos.forEach((src, idx) => {
        const thumb = document.createElement('button');
        thumb.className = `spotlight-strip-thumb ${idx === 0 ? 'active' : ''}`;
        thumb.setAttribute('type', 'button');
        thumb.setAttribute('aria-label', `Spotlight Still ${idx + 1}`);
        thumb.innerHTML = `
          <img src="${galleryThumbs[idx] || src}" alt="Still ${idx + 1}" decoding="async">
          <span class="thumb-index-tag">${String(idx + 1).padStart(2, '0')}</span>
        `;
        thumb.addEventListener('click', (e) => {
          e.stopPropagation();
          playTheatricalClick();
          setSpotlightIndex(idx, true);
        });
        spotlightFilmstripTrack.appendChild(thumb);
      });
    }

    function setSpotlightIndex(index, userTriggered = false) {
      spotlightIndex = (index + galleryPhotos.length) % galleryPhotos.length;
      preloadPhotoAt(spotlightIndex + 1);

      // Update ambient backdrop
      const spotlightAmbientBlur = document.getElementById('spotlightAmbientBlur');
      if (spotlightAmbientBlur) {
        spotlightAmbientBlur.style.backgroundImage = `url("${galleryPhotos[spotlightIndex]}")`;
      }

      // Update hero image with smooth crossfade
      spotlightHeroImg.style.opacity = '0.15';
      spotlightHeroImg.style.transform = 'scale(0.98)';

      setTimeout(() => {
        spotlightHeroImg.src = galleryPhotos[spotlightIndex];
        spotlightHeroImg.onload = () => {
          spotlightHeroImg.style.opacity = '1';
          spotlightHeroImg.style.transform = 'scale(1)';
        };
        if (spotlightHeroImg.complete) {
          spotlightHeroImg.style.opacity = '1';
          spotlightHeroImg.style.transform = 'scale(1)';
        }
      }, 100);

      // Update counter and authentic title & subtitle
      if (spotlightFrameCounter) {
        spotlightFrameCounter.textContent = `Photo ${String(spotlightIndex + 1).padStart(2, '0')} / ${String(galleryPhotos.length).padStart(2, '0')}`;
      }
      const still = GALLERY_STILLS[spotlightIndex] || {
        title: "DRACULA Theatrical Archive",
        desc: "Where Stories Come Alive • SRMCEM"
      };
      if (spotlightHudTitle) {
        spotlightHudTitle.textContent = still.title;
      }
      const spotlightHudSub = document.getElementById('spotlightHudSub');
      if (spotlightHudSub) {
        spotlightHudSub.textContent = still.desc;
      }

      // Update active thumbnail in filmstrip
      if (spotlightFilmstripTrack) {
        const thumbs = spotlightFilmstripTrack.querySelectorAll('.spotlight-strip-thumb');
        thumbs.forEach((t, i) => {
          if (i === spotlightIndex) {
            t.classList.add('active');
            const targetLeft = t.offsetLeft - (spotlightFilmstripTrack.clientWidth / 2) + (t.clientWidth / 2);
            spotlightFilmstripTrack.scrollTo({ left: targetLeft, behavior: 'smooth' });
          } else {
            t.classList.remove('active');
          }
        });
      }

      resetProgressBar();

      if (userTriggered && isAutoplayActive) {
        restartAutoplayTimer();
      }
    }

    function resetProgressBar() {
      if (!spotlightProgressBar) return;
      spotlightProgressBar.style.transition = 'none';
      spotlightProgressBar.style.width = '0%';
      void spotlightProgressBar.offsetWidth;
      if (isAutoplayActive) {
        spotlightProgressBar.style.transition = `width ${SLIDE_DURATION}ms linear`;
        spotlightProgressBar.style.width = '100%';
      }
    }

    function restartAutoplayTimer() {
      if (spotlightTimer) clearInterval(spotlightTimer);
      resetProgressBar();
      if (!isAutoplayActive) return;
      spotlightTimer = setInterval(() => {
        setSpotlightIndex(spotlightIndex + 1, false);
      }, SLIDE_DURATION);
    }

    function toggleAutoplay() {
      playTheatricalClick();
      isAutoplayActive = !isAutoplayActive;
      if (isAutoplayActive) {
        if (spotlightPlayIcon) spotlightPlayIcon.textContent = '❚❚';
        if (spotlightPlayText) spotlightPlayText.textContent = 'PAUSE';
        if (spotlightPlayToggleBtn) spotlightPlayToggleBtn.classList.remove('paused');
        restartAutoplayTimer();
      } else {
        if (spotlightPlayIcon) spotlightPlayIcon.textContent = '▶';
        if (spotlightPlayText) spotlightPlayText.textContent = 'PLAY';
        if (spotlightPlayToggleBtn) spotlightPlayToggleBtn.classList.add('paused');
        if (spotlightTimer) clearInterval(spotlightTimer);
        if (spotlightProgressBar) {
          spotlightProgressBar.style.transition = 'none';
          spotlightProgressBar.style.width = '0%';
        }
      }
    }

    if (spotlightPrevBtn) {
      spotlightPrevBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        playTheatricalClick();
        setSpotlightIndex(spotlightIndex - 1, true);
      });
    }

    if (spotlightNextBtn) {
      spotlightNextBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        playTheatricalClick();
        setSpotlightIndex(spotlightIndex + 1, true);
      });
    }

    if (spotlightPlayToggleBtn) {
      spotlightPlayToggleBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        toggleAutoplay();
      });
    }

    if (spotlightShuffleBtn) {
      spotlightShuffleBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        playTheatricalClick();
        let nextRandom;
        do {
          nextRandom = Math.floor(Math.random() * galleryPhotos.length);
        } while (nextRandom === spotlightIndex && galleryPhotos.length > 1);

        if (spotlightHeroFrame) {
          spotlightHeroFrame.classList.add('spotlight-flash');
          setTimeout(() => {
            if (spotlightHeroFrame) spotlightHeroFrame.classList.remove('spotlight-flash');
          }, 380);
        }
        setSpotlightIndex(nextRandom, true);
      });
    }

    if (spotlightExpandBtn) {
      spotlightExpandBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        playTheatricalClick();
        window.openLightbox(spotlightIndex);
      });
    }

    if (spotlightHeroFrame) {
      spotlightHeroFrame.addEventListener('click', () => {
        playTheatricalClick();
        window.openLightbox(spotlightIndex);
      });
    }

    setSpotlightIndex(0);
    restartAutoplayTimer();
  }

  // ----------------------------------------------------
  // 8. PRODUCTION DOSSIER MODAL
  // ----------------------------------------------------
  const prodModal = document.getElementById('prodModal');
  const prodClose = document.getElementById('prodClose');
  const prodTitle = document.getElementById('modalProdTitle');
  const prodCategory = document.getElementById('modalProdCategory');
  const prodSynopsis = document.getElementById('modalProdSynopsis');
  const prodDirector = document.getElementById('modalProdDirector');
  const prodCast = document.getElementById('modalProdCast');
  const prodAwards = document.getElementById('modalProdAwards');

  const productionsData = {
    'yamraj': {
      title: 'Yamraj Ki Adalat',
      category: 'Stage Play',
      synopsis: 'Satirical courtroom stage play in Yamraj\'s court putting everyday excuses and hypocrisy on trial.',
      director: 'Writer: Saurabh Mishra | Lead: Sankalp Shrivastava (Yamraj)',
      cast: 'Sankalp Shrivastava & DRACULA Stage Cast',
      awards: 'Best Presentation Award — Abhivyakti 2K26'
    },
    'samaj': {
      title: 'Samaj (समाज)',
      category: 'Nukkad Natak',
      synopsis: 'Street play on India\'s language divide built around sharp dialogue and group timing.',
      director: 'Writer: Prabuddha Singh | Directors: Prabuddha Singh & Anshit Giri',
      cast: 'DRACULA Nukkad Team',
      awards: 'Campus & Inter-College Street Play'
    },
    'trp': {
      title: 'TRP Ka Circus',
      category: 'Nukkad Natak',
      synopsis: 'Street satire on sensational TV news, paid coverage, and how headlines turn crises into entertainment.',
      director: 'Writer: Aditya Singh | Directors: Aditya Singh & Prabuddha Singh',
      cast: 'DRACULA Nukkad Team',
      awards: 'Finalist — IIT Roorkee'
    },
    'girdhar': {
      title: 'Main Toh Girdhar Ki (मैं तो गिरधर की)',
      category: 'Classical Stage Play',
      synopsis: 'Classical stage play following Meera Bai\'s devotion to Krishna.',
      director: 'Writer: Honey Singh | Directors: Anshika Agarwal & Honey Singh',
      cast: 'DRACULA Stage Cast',
      awards: 'Classical Stage Play'
    },
    'sita': {
      title: 'Sita Swayamvar (सीता स्वयंवर)',
      category: 'Mythological Stage Play',
      synopsis: 'Stage retelling of King Janak\'s court in Mithila and the breaking of the Shiva Dhanush by Ram.',
      director: 'DRACULA Stage Team',
      cast: 'Full Club Cast',
      awards: 'Mythological Drama'
    },
    'alone': {
      title: 'Alone Spotlight',
      category: 'Monoacts',
      synopsis: 'Annual solo monoact event where one actor carries an entire scene alone without props or chorus.',
      director: 'DRACULA Solo Wing',
      cast: 'Solo Performers',
      awards: 'Annual Solo Event'
    },
    'mahabharat': {
      title: 'Mahabharat (महाभारत)',
      category: 'Stage Play',
      synopsis: 'Multi-act stage play centered on duty and conflict at Kurukshetra.',
      director: 'DRACULA Team',
      cast: 'Full Club Cast',
      awards: 'Annual Stage Play'
    }
  };

  document.querySelectorAll('[data-prod]').forEach(card => {
    card.addEventListener('click', (e) => {
      e.preventDefault();
      const prodKey = card.getAttribute('data-prod');
      const data = productionsData[prodKey];
      if (data && prodModal) {
        initAudio();
        if (isSoundEnabled) {
          playStageGong();
        }
        prodTitle.textContent = data.title;
        prodCategory.textContent = data.category;
        prodSynopsis.textContent = data.synopsis;
        prodDirector.textContent = data.director;
        prodCast.textContent = data.cast;
        prodAwards.textContent = data.awards;
        prodModal.classList.add('active');
      }
    });
  });

  if (prodClose && prodModal) {
    prodClose.addEventListener('click', () => prodModal.classList.remove('active'));
  }

  // ----------------------------------------------------
  // 9. FAQ ACCORDION
  // ----------------------------------------------------
  const faqQuestions = document.querySelectorAll('.faq-question');
  faqQuestions.forEach(q => {
    q.addEventListener('click', () => {
      const parent = q.parentElement;
      parent.classList.toggle('open');
    });
  });

  // ----------------------------------------------------
  // 10. CLOSE MODALS ON ESCAPE & BACKDROP CLICK
  // ----------------------------------------------------
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeLightbox();
      if (videoModal) {
        videoModal.classList.remove('active');
        if (performanceVideo) performanceVideo.pause();
      }
      if (prodModal) prodModal.classList.remove('active');
    } else if (e.key === 'ArrowRight' && lightboxOverlay && lightboxOverlay.classList.contains('active')) {
      currentPhotoIndex = (currentPhotoIndex + 1) % galleryPhotos.length;
      updateLightbox();
    } else if (e.key === 'ArrowLeft' && lightboxOverlay && lightboxOverlay.classList.contains('active')) {
      currentPhotoIndex = (currentPhotoIndex - 1 + galleryPhotos.length) % galleryPhotos.length;
      updateLightbox();
    }
  });

  document.querySelectorAll('.modal-overlay').forEach(overlay => {
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) {
        overlay.classList.remove('active');
        if (performanceVideo) performanceVideo.pause();
      }
    });
  });

  // ----------------------------------------------------
  // 11. INTERACTIVE STAGE SPOTLIGHT CURSOR FOLLOWER
  // ----------------------------------------------------
  const heroEl = document.getElementById('hero');
  if (heroEl) {
    heroEl.addEventListener('mousemove', (e) => {
      const rect = heroEl.getBoundingClientRect();
      const x = Math.round(((e.clientX - rect.left) / rect.width) * 100);
      const y = Math.round(((e.clientY - rect.top) / rect.height) * 100);
      heroEl.style.setProperty('--spotlight-x', `${x}%`);
      heroEl.style.setProperty('--spotlight-y', `${y}%`);
    }, { passive: true });
  }

  // ----------------------------------------------------
  // 12. THEATRICAL SCROLL REVEAL OBSERVER
  // ----------------------------------------------------
  const revealElements = document.querySelectorAll('.theatre-reveal, .theatre-reveal-stagger');
  function markInViewReveals() {
    revealElements.forEach(el => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 1.25 && rect.bottom > -100) {
        el.classList.add('is-visible');
      }
    });
  }
  markInViewReveals();
  window.addEventListener('load', markInViewReveals);

  if ('IntersectionObserver' in window && revealElements.length > 0) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.05, rootMargin: '0px 0px -10px 0px' });

    revealElements.forEach(el => revealObserver.observe(el));
  } else {
    // Fallback for browsers without IntersectionObserver
    revealElements.forEach(el => el.classList.add('is-visible'));
  }

  // ----------------------------------------------------
  // 14. 3D THEATRICAL CARD TILT & DYNAMIC GLARE SHEEN ENGINE
  // ----------------------------------------------------
  function init3DCardTiltEngine() {
    const tiltElements = document.querySelectorAll(
      '.tilt-card, .prod-card, .team-person-card, .royal-stageportal-card, .royal-wing-card, .craft-card, .playbill-card, .milestone-item, .milestone-card, .featured-prod-hero, .team-ensemble-banner'
    );

    tiltElements.forEach(card => {
      // Ensure glare sheen child exists
      if (!card.querySelector('.card-glare')) {
        const glare = document.createElement('div');
        glare.className = 'card-glare';
        card.appendChild(glare);
      }

      let bounds = null;

      card.addEventListener('mouseenter', () => {
        bounds = card.getBoundingClientRect();
        card.classList.add('tilt-moving');
      });

      card.addEventListener('mousemove', (e) => {
        if (!bounds) bounds = card.getBoundingClientRect();
        const mouseX = e.clientX - bounds.left;
        const mouseY = e.clientY - bounds.top;

        const normX = mouseX / bounds.width;  // 0 to 1
        const normY = mouseY / bounds.height; // 0 to 1

        const rotX = ((0.5 - normY) * 12).toFixed(2);
        const rotY = ((normX - 0.5) * 12).toFixed(2);

        card.style.transform = `perspective(1000px) rotateX(${rotX}deg) rotateY(${rotY}deg) translateY(-4px)`;
        card.style.setProperty('--glare-x', `${(normX * 100).toFixed(1)}%`);
        card.style.setProperty('--glare-y', `${(normY * 100).toFixed(1)}%`);
      }, { passive: true });

      card.addEventListener('mouseleave', () => {
        card.classList.remove('tilt-moving');
        card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0)';
        bounds = null;
      });
    });
  }

  // 3D card tilt disabled for steady, grounded card hover states

  // ----------------------------------------------------
  // 15. GRAND PROSCENIUM DUAL VOLUMETRIC SPOTLIGHTS & STAGE HAZE ENGINE
  // ----------------------------------------------------
  function initHeroStageAtmosphereEngine() {
    const heroCanvas = document.getElementById('heroStageCanvas');
    if (!heroCanvas) return;

    const ctx = heroCanvas.getContext('2d');
    let heroParticles = [];
    let smokePuffs = [];
    let heroAnimFrame = null;
    let heroMouseX = null;
    let heroMouseY = null;

    function resize() {
      const parent = heroCanvas.parentElement;
      if (!parent) return;
      heroCanvas.width = parent.offsetWidth;
      heroCanvas.height = parent.offsetHeight;
    }

    resize();
    window.addEventListener('resize', resize);

    // Track mouse over hero for interactive theatrical lighting
    const heroEl = document.getElementById('hero');
    if (heroEl) {
      heroEl.addEventListener('mousemove', (e) => {
        const rect = heroCanvas.getBoundingClientRect();
        heroMouseX = e.clientX - rect.left;
        heroMouseY = e.clientY - rect.top;
      }, { passive: true });

      heroEl.addEventListener('mouseleave', () => {
        heroMouseX = null;
        heroMouseY = null;
      });
    }

    // Atmospheric Smoke / Stage Haze Cloud Puff
    class SmokePuff {
      constructor(w, h) {
        this.w = w;
        this.h = h;
        this.reset();
      }

      reset() {
        this.x = Math.random() * this.w;
        this.y = this.h * 0.65 + Math.random() * (this.h * 0.35);
        this.radius = Math.random() * 90 + 70;
        this.vx = (Math.random() - 0.48) * 0.35;
        this.vy = -(Math.random() * 0.15 + 0.05);
        this.alpha = Math.random() * 0.07 + 0.025;
        this.maxAlpha = this.alpha;
        this.life = 0;
        this.maxLife = Math.random() * 400 + 300;
      }

      update() {
        this.x += this.vx;
        this.y += this.vy;
        this.life++;
        const half = this.maxLife / 2;
        if (this.life < half) {
          this.alpha = (this.life / half) * this.maxAlpha;
        } else {
          this.alpha = (1 - (this.life - half) / half) * this.maxAlpha;
        }
        if (this.life >= this.maxLife || this.y < this.h * 0.4) {
          this.reset();
        }
      }

      draw(context) {
        if (this.alpha <= 0.001) return;
        context.save();
        const grad = context.createRadialGradient(this.x, this.y, 0, this.x, this.y, this.radius);
        grad.addColorStop(0, `rgba(200, 170, 190, ${this.alpha * 0.8})`);
        grad.addColorStop(0.5, `rgba(140, 20, 40, ${this.alpha * 0.35})`);
        grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
        context.fillStyle = grad;
        context.beginPath();
        context.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        context.fill();
        context.restore();
      }
    }

    // Glowing Golden Stage Dust Mote
    class StageMote {
      constructor(w, h) {
        this.reset(w, h, true);
      }

      reset(w, h, randomY = false) {
        this.w = w;
        this.h = h;
        this.x = Math.random() * w;
        this.y = randomY ? Math.random() * h : h + 15;
        this.size = Math.random() * 2.4 + 0.8;
        this.speedY = -(Math.random() * 0.7 + 0.25);
        this.speedX = (Math.random() - 0.5) * 0.45;
        this.opacity = Math.random() * 0.65 + 0.25;
        this.fadeRate = Math.random() * 0.003 + 0.001;
        this.isGold = Math.random() > 0.35;
        this.twinkleSpeed = Math.random() * 0.04 + 0.02;
        this.twinklePhase = Math.random() * Math.PI * 2;
      }

      update() {
        this.y += this.speedY;
        this.x += this.speedX + Math.sin(this.y * 0.015) * 0.3;
        this.opacity -= this.fadeRate;
        this.twinklePhase += this.twinkleSpeed;

        if (this.y < -15 || this.opacity <= 0) {
          this.reset(this.w, this.h);
        }
      }

      draw(context) {
        const pulse = 0.7 + 0.3 * Math.sin(this.twinklePhase);
        const finalAlpha = Math.max(0, this.opacity * pulse);
        context.save();
        context.beginPath();
        context.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        context.fillStyle = this.isGold
          ? `rgba(235, 195, 115, ${finalAlpha})`
          : `rgba(225, 45, 60, ${finalAlpha * 0.8})`;
        context.shadowColor = this.isGold ? 'rgba(235, 195, 115, 0.85)' : 'rgba(225, 45, 60, 0.75)';
        context.shadowBlur = 8;
        context.fill();
        context.restore();
      }
    }

    const moteCount = window.innerWidth < 768 ? 25 : 55;
    for (let i = 0; i < moteCount; i++) {
      heroParticles.push(new StageMote(heroCanvas.width, heroCanvas.height));
    }

    const puffCount = window.innerWidth < 768 ? 6 : 14;
    for (let j = 0; j < puffCount; j++) {
      smokePuffs.push(new SmokePuff(heroCanvas.width, heroCanvas.height));
    }

    let time = 0;

    function renderSpotlights(context, w, h) {
      context.save();
      context.globalCompositeOperation = 'screen';

      const isMobile = w < 768;
      // Dual stage torch sources from upper proscenium corners
      const spotLeftX = isMobile ? w * 0.08 : w * 0.14;
      const spotLeftY = -30;
      const spotRightX = isMobile ? w * 0.92 : w * 0.86;
      const spotRightY = -30;

      // Smooth responsive sweep across hero stage
      let targetLeftX = w * 0.44 + Math.sin(time * 0.0010) * (w * (isMobile ? 0.14 : 0.18));
      let targetLeftY = h * 0.88 + Math.cos(time * 0.0013) * 32;

      let targetRightX = w * 0.56 - Math.cos(time * 0.0011) * (w * (isMobile ? 0.14 : 0.18));
      let targetRightY = h * 0.88 + Math.sin(time * 0.0012) * 32;

      // Subtle pointer attraction on desktop
      if (!isMobile && heroMouseX !== null && heroMouseY !== null) {
        targetLeftX = targetLeftX * 0.72 + heroMouseX * 0.28;
        targetLeftY = targetLeftY * 0.72 + heroMouseY * 0.28;
        targetRightX = targetRightX * 0.72 + heroMouseX * 0.28;
        targetRightY = targetRightY * 0.72 + heroMouseY * 0.28;
      }

      const beamSpread = isMobile ? Math.max(70, w * 0.22) : Math.max(130, w * 0.11);

      // 1. Warm Golden Amber Proscenium Torch Beam
      drawConicalBeam(context, spotLeftX, spotLeftY, targetLeftX, targetLeftY, beamSpread, 'rgba(235, 190, 95, 0.17)', 'rgba(235, 190, 95, 0)');

      // 2. Deep Dramatic Crimson Theatrical Torch Beam
      drawConicalBeam(context, spotRightX, spotRightY, targetRightX, targetRightY, beamSpread, 'rgba(220, 32, 48, 0.15)', 'rgba(220, 32, 48, 0)');

      context.restore();
    }

    function drawConicalBeam(context, sx, sy, tx, ty, beamRadius, centerColor, edgeColor) {
      const angle = Math.atan2(ty - sy, tx - sx);
      const dist = Math.hypot(tx - sx, ty - sy);
      const halfAngle = Math.atan2(beamRadius, dist);

      const p1x = sx;
      const p1y = sy;
      const p2x = sx + Math.cos(angle - halfAngle) * (dist * 1.35);
      const p2y = sy + Math.sin(angle - halfAngle) * (dist * 1.35);
      const p3x = sx + Math.cos(angle + halfAngle) * (dist * 1.35);
      const p3y = sy + Math.sin(angle + halfAngle) * (dist * 1.35);

      context.save();
      context.beginPath();
      context.moveTo(p1x, p1y);
      context.lineTo(p2x, p2y);
      context.lineTo(p3x, p3y);
      context.closePath();

      const grad = context.createRadialGradient(sx, sy, 10, tx, ty, dist * 1.2);
      grad.addColorStop(0, centerColor);
      grad.addColorStop(0.7, centerColor.replace(/[\d.]+\)$/, '0.04)'));
      grad.addColorStop(1, edgeColor);

      context.fillStyle = grad;
      context.fill();
      context.restore();
    }

    let isHeroVisible = true;

    function render() {
      if (!isHeroVisible) return;
      time += 16;
      ctx.clearRect(0, 0, heroCanvas.width, heroCanvas.height);

      // 1. Draw dual volumetric stage torch spotlights
      renderSpotlights(ctx, heroCanvas.width, heroCanvas.height);

      // 2. Draw subtle stage haze
      smokePuffs.forEach(puff => {
        puff.update();
        puff.draw(ctx);
      });

      heroAnimFrame = requestAnimationFrame(render);
    }

    // Performance Optimization: Auto-pause stage atmosphere loop when off-screen
    if ('IntersectionObserver' in window) {
      const heroObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            if (!isHeroVisible) {
              isHeroVisible = true;
              if (heroAnimFrame) cancelAnimationFrame(heroAnimFrame);
              heroAnimFrame = requestAnimationFrame(render);
            }
          } else {
            isHeroVisible = false;
            if (heroAnimFrame) {
              cancelAnimationFrame(heroAnimFrame);
              heroAnimFrame = null;
            }
          }
        });
      }, { threshold: 0.05 });
      heroObserver.observe(heroCanvas);
    }

    render();
  }

  initHeroStageAtmosphereEngine();

  // ----------------------------------------------------
  // 16. THEATRICAL DYNAMIC NUMBER COUNTERS
  // ----------------------------------------------------
  function initNumberCounters() {
    const counters = document.querySelectorAll('.counter-number');
    if (!counters.length) return;

    let hasCounted = false;

    function startCounting() {
      if (hasCounted) return;
      hasCounted = true;

      counters.forEach(counter => {
        const target = parseInt(counter.getAttribute('data-target'), 10);
        if (isNaN(target)) return;

        const duration = 1600; // ms
        const startTime = performance.now();
        const startVal = 0;

        function updateVal(now) {
          const elapsed = now - startTime;
          const progress = Math.min(elapsed / duration, 1);
          // Ease-out cubic
          const eased = 1 - Math.pow(1 - progress, 3);
          const current = Math.floor(startVal + (target - startVal) * eased);

          if (target === 2003) {
            counter.textContent = current;
          } else if (target === 5) {
            counter.innerHTML = `${current}&times;`;
          } else if (target === 100) {
            counter.textContent = `${current}%`;
          } else if (target === 4) {
            counter.textContent = `${current} Wings`;
          } else {
            counter.textContent = `${current}+`;
          }

          if (progress < 1) {
            requestAnimationFrame(updateVal);
          }
        }

        requestAnimationFrame(updateVal);
      });
    }

    if ('IntersectionObserver' in window) {
      const obs = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            startCounting();
            obs.disconnect();
          }
        });
      }, { threshold: 0.2 });

      counters.forEach(c => obs.observe(c));
    } else {
      startCounting();
    }
  }

  // 17. ALUMNI HORIZONTAL SIDE-SCROLL ARROW NAVIGATION
  const alumniTrack = document.getElementById('alumniScrollTrack');
  const alumniPrev = document.getElementById('alumniScrollPrev');
  const alumniNext = document.getElementById('alumniScrollNext');
  if (alumniTrack && alumniPrev && alumniNext) {
    alumniPrev.addEventListener('click', () => {
      alumniTrack.scrollBy({ left: -220, behavior: 'smooth' });
    });
    alumniNext.addEventListener('click', () => {
      alumniTrack.scrollBy({ left: 220, behavior: 'smooth' });
    });
  }
  // Static tabular figures rendered directly without artificial 0-to-year counting animation

  // 18. EVENTS PAGE DYNAMIC COUNTDOWN & CATEGORY FILTERING
  function initEventsPageDynamics() {
    // A. Live Countdown Timer to Republic Day Special Act (26 Jan 2027 09:00:00)
    const countdownWrap = document.getElementById('eventLiveCountdown');
    const evDays = document.getElementById('evDays');
    const evHours = document.getElementById('evHours');
    const evMins = document.getElementById('evMins');
    const evSecs = document.getElementById('evSecs');

    if (countdownWrap && evDays && evHours && evMins && evSecs) {
      const targetDate = new Date('2027-01-26T09:00:00').getTime();

      function updateCountdown() {
        const now = new Date().getTime();
        const diff = targetDate - now;

        if (diff > 0) {
          const days = Math.floor(diff / (1000 * 60 * 60 * 24));
          const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
          const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
          const seconds = Math.floor((diff % (1000 * 60)) / 1000);

          evDays.textContent = days < 10 ? '0' + days : days;
          evHours.textContent = hours < 10 ? '0' + hours : hours;
          evMins.textContent = minutes < 10 ? '0' + minutes : minutes;
          evSecs.textContent = seconds < 10 ? '0' + seconds : seconds;
        } else {
          evDays.textContent = '00';
          evHours.textContent = '00';
          evMins.textContent = '00';
          evSecs.textContent = '00';
        }
      }

      updateCountdown();
      setInterval(updateCountdown, 1000);
    }

    // B. Interactive Category Filter Pills
    const filterPills = document.querySelectorAll('.events-filter-pill');
    const tableRows = document.querySelectorAll('.event-schedule-row');
    const mobileCards = document.querySelectorAll('.playbill-mobile-cards .playbill-card');

    if (filterPills.length > 0) {
      filterPills.forEach(pill => {
        pill.addEventListener('click', () => {
          const filterValue = pill.getAttribute('data-filter');

          // Update active state
          filterPills.forEach(p => p.classList.remove('active'));
          pill.classList.add('active');

          // Filter desktop table rows
          tableRows.forEach(row => {
            const categories = (row.getAttribute('data-category') || '').split(' ');
            if (filterValue === 'all' || categories.includes(filterValue)) {
              row.classList.remove('is-hidden');
              row.classList.add('is-filtered-in');
            } else {
              row.classList.add('is-hidden');
              row.classList.remove('is-filtered-in');
            }
          });

          // Filter mobile cards
          mobileCards.forEach(card => {
            const categories = (card.getAttribute('data-category') || '').split(' ');
            if (filterValue === 'all' || categories.includes(filterValue)) {
              card.classList.remove('is-hidden');
              card.classList.add('is-filtered-in');
            } else {
              card.classList.add('is-hidden');
              card.classList.remove('is-filtered-in');
            }
          });
        });
      });
    }
  }

  initEventsPageDynamics();

  /* ========================================================
     MOTION PRIMITIVES (Vanilla JS • Compositor-Only • 60fps)
     1. ScrollProgress — top cinema reel progress hairline
     2. AnimatedBackground — sliding active tab indicator
     3. SlidingNumber tick — subtle flip-step on countdown digits
     ======================================================== */
  function initMotionPrimitives() {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // 1. ScrollProgress hairline
    if (!document.querySelector('.mp-scroll-progress')) {
      const bar = document.createElement('div');
      bar.className = 'mp-scroll-progress';
      bar.setAttribute('aria-hidden', 'true');
      document.body.appendChild(bar);

      let ticking = false;
      const updateProgress = () => {
        const doc = document.documentElement;
        const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
        const progress = Math.min(1, Math.max(0, window.scrollY / maxScroll));
        bar.style.transform = `scaleX(${progress.toFixed(4)})`;
        ticking = false;
      };

      updateProgress();
      window.addEventListener('scroll', () => {
        if (!ticking) {
          ticking = true;
          window.requestAnimationFrame(updateProgress);
        }
      }, { passive: true });
      window.addEventListener('resize', updateProgress, { passive: true });
    }

    // 2. AnimatedBackground sliding indicator for filter bars
    const initSlidingTabs = (containerSelector, itemSelector) => {
      document.querySelectorAll(containerSelector).forEach((container) => {
        const items = container.querySelectorAll(itemSelector);
        if (!items.length) return;

        const indicator = document.createElement('span');
        indicator.className = 'mp-tab-indicator';
        indicator.setAttribute('aria-hidden', 'true');
        container.prepend(indicator);
        container.classList.add('mp-has-indicator');

        const moveTo = (el, instant) => {
          if (!el) {
            indicator.style.opacity = '0';
            return;
          }
          const cRect = container.getBoundingClientRect();
          const eRect = el.getBoundingClientRect();
          const x = eRect.left - cRect.left + container.scrollLeft;
          const y = eRect.top - cRect.top + container.scrollTop;

          if (instant || prefersReduced) {
            indicator.style.transition = 'none';
          }
          indicator.style.width = `${eRect.width}px`;
          indicator.style.height = `${eRect.height}px`;
          indicator.style.transform = `translate3d(${x}px, ${y}px, 0)`;
          indicator.style.opacity = '1';

          if (instant || prefersReduced) {
            void indicator.offsetWidth;
            indicator.style.transition = '';
          }
        };

        const syncActive = (instant) => {
          const active = container.querySelector(`${itemSelector}.active`) || items[0];
          moveTo(active, instant);
        };

        syncActive(true);
        items.forEach((btn) => {
          btn.addEventListener('click', () => {
            window.requestAnimationFrame(() => moveTo(btn, false));
          });
        });
        window.addEventListener('resize', () => syncActive(true), { passive: true });
        if (document.fonts && document.fonts.ready) {
          document.fonts.ready.then(() => syncActive(true));
        }
      });
    };

    // Productions archive filter buttons (All / Stage Plays / Nukkad Natak / Monoacts)
    document.querySelectorAll('.filter-bar').forEach((bar) => {
      const buttons = Array.from(bar.querySelectorAll('.filter-btn[data-filter]'));
      if (!buttons.length) return;
      const cards = Array.from(document.querySelectorAll('.featured-prod-hero[data-category], .prod-card[data-category]'));
      if (!cards.length) return;

      buttons.forEach((btn) => {
        btn.addEventListener('click', () => {
          const filter = (btn.getAttribute('data-filter') || 'all').toLowerCase();
          buttons.forEach((b) => {
            b.classList.toggle('active', b === btn);
            b.setAttribute('aria-pressed', b === btn ? 'true' : 'false');
          });
          cards.forEach((card) => {
            const cats = (card.getAttribute('data-category') || '').toLowerCase().split(/\s+/);
            const show = filter === 'all' || cats.includes(filter);
            card.style.display = show ? '' : 'none';
          });
        });
      });
    });

    initSlidingTabs('.filter-bar', '.filter-btn');
    initSlidingTabs('.events-filter-bar', '.events-filter-pill');

    // 3. Subtle digit-tick animation on events countdown values
    if (!prefersReduced) {
      ['evDays', 'evHours', 'evMins', 'evSecs'].forEach((id) => {
        const el = document.getElementById(id);
        if (!el || typeof MutationObserver === 'undefined') return;
        let lastVal = el.textContent;
        const obs = new MutationObserver(() => {
          if (el.textContent !== lastVal) {
            lastVal = el.textContent;
            el.classList.remove('mp-digit-tick');
            void el.offsetWidth;
            el.classList.add('mp-digit-tick');
          }
        });
        obs.observe(el, { childList: true, characterData: true, subtree: true });
      });
    }

    // 4. useScroll + useTransform Hero Parallax (desktop & mobile safe)
    const heroSection = document.querySelector('.hero');
    const heroBackdrop = document.querySelector('.hero-backdrop');
    const heroCopy = document.querySelector('.hero-copy');
    if (heroSection && heroBackdrop && !prefersReduced) {
      let heroTick = false;
      const updateHeroParallax = () => {
        const y = window.scrollY;
        const h = Math.max(1, heroSection.offsetHeight);
        const ratio = Math.min(1.2, Math.max(0, y / h));
        const bgY = ratio * 46;
        const bgScale = 1.03 + ratio * 0.04;
        heroBackdrop.style.transform = `translate3d(0, ${bgY.toFixed(1)}px, 0) scale(${bgScale.toFixed(3)})`;
        if (heroCopy && ratio <= 1) {
          heroCopy.style.transform = `translate3d(0, ${(ratio * 24).toFixed(1)}px, 0)`;
          heroCopy.style.opacity = `${Math.max(0.28, 1 - ratio * 0.65).toFixed(3)}`;
        }
        heroTick = false;
      };
      updateHeroParallax();
      window.addEventListener('scroll', () => {
        if (!heroTick) {
          heroTick = true;
          window.requestAnimationFrame(updateHeroParallax);
        }
      }, { passive: true });
    }

    // 5. AnimatedBackground sliding underline on top navbar links
    const navEl = document.querySelector('header.topbar nav.nav');
    if (navEl && window.matchMedia('(min-width: 860px)').matches) {
      const navLinks = Array.from(navEl.querySelectorAll('a')).filter(
        (a) => !a.classList.contains('btn') && !a.classList.contains('replay-btn')
      );
      if (navLinks.length > 0) {
        const underline = document.createElement('span');
        underline.className = 'mp-nav-underline';
        underline.setAttribute('aria-hidden', 'true');
        navEl.classList.add('mp-has-underline');
        navEl.appendChild(underline);

        const placeUnderline = (link, instant) => {
          if (!link) {
            underline.style.opacity = '0';
            return;
          }
          const nRect = navEl.getBoundingClientRect();
          const lRect = link.getBoundingClientRect();
          if (instant || prefersReduced) underline.style.transition = 'none';
          underline.style.width = `${lRect.width}px`;
          underline.style.transform = `translate3d(${(lRect.left - nRect.left).toFixed(1)}px, 0, 0)`;
          underline.style.opacity = '1';
          if (instant || prefersReduced) {
            void underline.offsetWidth;
            underline.style.transition = '';
          }
        };

        const activeLink = navLinks.find((a) => a.classList.contains('active'));
        placeUnderline(activeLink || null, true);

        navLinks.forEach((link) => {
          link.addEventListener('mouseenter', () => placeUnderline(link, false));
          link.addEventListener('focus', () => placeUnderline(link, false));
        });
        navEl.addEventListener('mouseleave', () => placeUnderline(activeLink || null, false));
        window.addEventListener('resize', () => placeUnderline(activeLink || null, true), { passive: true });
      }
    }

    // 6. InView Stagger Group for cards & editorial blocks
    if (!prefersReduced && typeof IntersectionObserver !== 'undefined') {
      const staggerTargets = [
        '.hero-badge-row .hero-badge-item',
        '.prod-card',
        '.gallery-theatre-card',
        '.royal-stageportal-card',
        '.featured-prod-hero',
        '.event-schedule-row'
      ];
      const seen = new Set();
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-inview');
              io.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.08, rootMargin: '0px 0px -24px 0px' }
      );

      staggerTargets.forEach((sel) => {
        document.querySelectorAll(sel).forEach((el, idx) => {
          if (seen.has(el)) return;
          seen.add(el);
          // Skip elements already inside hidden containers or already animated
          if (el.classList.contains('is-hidden') || el.classList.contains('reveal')) return;
          const delay = Math.min(idx % 6, 5) * 55;
          el.style.setProperty('--mp-delay', `${delay}ms`);
          el.classList.add('mp-inview');
          io.observe(el);
        });
      });

      // Safety fallback: ensure nothing stays hidden after initial reveal pass
      setTimeout(() => {
        document.querySelectorAll('.mp-inview:not(.is-inview)').forEach((el) => {
          const rect = el.getBoundingClientRect();
          if (rect.top < window.innerHeight * 1.15) {
            el.classList.add('is-inview');
            io.unobserve(el);
          }
        });
      }, 650);
    }

    // 7. Restrained Magnetic tactile pull on primary CTAs (desktop fine pointer only)
    if (!prefersReduced && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
      const maxPull = 3.5;
      document.querySelectorAll('.hero-actions .btn, .cta-band .btn, .btn.primary').forEach((btn) => {
        btn.classList.add('mp-magnetic');
        btn.addEventListener('pointermove', (e) => {
          const r = btn.getBoundingClientRect();
          const dx = ((e.clientX - (r.left + r.width / 2)) / (r.width / 2)) * maxPull;
          const dy = ((e.clientY - (r.top + r.height / 2)) / (r.height / 2)) * maxPull;
          btn.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
        });
        btn.addEventListener('pointerleave', () => {
          btn.style.transform = '';
        });
      });
    }

    // 8. TextEffect (visible-safe reveal on major editorial headings)
    if (!prefersReduced && typeof IntersectionObserver !== 'undefined') {
      const textTargets = Array.from(
        document.querySelectorAll('.royal-section-title, .section-title, .page-hero h1')
      );
      const revealVisibleText = () => {
        textTargets.forEach((el) => {
          if (el.classList.contains('is-revealed')) return;
          const r = el.getBoundingClientRect();
          if (r.top < window.innerHeight * 1.15) {
            el.classList.add('is-revealed');
          }
        });
      };
      const textIO = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-revealed');
              textIO.unobserve(entry.target);
            }
          });
        },
        { threshold: 0, rootMargin: '0px 0px 80px 0px' }
      );
      textTargets.forEach((el) => {
        el.classList.add('mp-text-effect');
        textIO.observe(el);
      });

      // Immediate + scroll safety reveal so headings never stall on fast desktop scroll
      revealVisibleText();
      window.addEventListener('scroll', revealVisibleText, { passive: true });
      setTimeout(revealVisibleText, 300);

      // 9. CurtainWipe (stage-curtain clip reveal on playbill & gallery frames)
      const curtainTargets = document.querySelectorAll(
        '.featured-prod-img-wrap, .royal-stageportal-media'
      );
      const curtainIO = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-revealed');
              curtainIO.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.1 }
      );
      curtainTargets.forEach((el) => {
        el.classList.add('mp-curtain-wipe');
        curtainIO.observe(el);
      });

      setTimeout(() => {
        document.querySelectorAll('.mp-curtain-wipe:not(.is-revealed)').forEach((el) => {
          const r = el.getBoundingClientRect();
          if (r.top < window.innerHeight * 1.1) {
            el.classList.add('is-revealed');
            curtainIO.unobserve(el);
          }
        });
      }, 550);
    }

    // 10. BorderSpotlight (subtle 1px brass-rim trace on card hover, desktop only)
    if (!prefersReduced && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
      document.querySelectorAll('.prod-card, .featured-prod-hero, .royal-stageportal-card').forEach((card) => {
        if (card.querySelector(':scope > .mp-spot-ring')) return;
        card.classList.add('mp-border-spot');
        const ring = document.createElement('span');
        ring.className = 'mp-spot-ring';
        ring.setAttribute('aria-hidden', 'true');
        card.appendChild(ring);
        card.addEventListener('pointermove', (e) => {
          const rect = card.getBoundingClientRect();
          ring.style.setProperty('--spot-x', `${(e.clientX - rect.left).toFixed(1)}px`);
          ring.style.setProperty('--spot-y', `${(e.clientY - rect.top).toFixed(1)}px`);
        });
      });
    }

    // 10b. BorderTrail (motion-primitives orbiting brass/crimson edge light)
    if (!prefersReduced) {
      const trailTargets = [
        { sel: '.royal-stageportal-card', size: '150px', dur: '7.5s', delay: '0s', subtle: false },
        { sel: '.featured-prod-hero', size: '160px', dur: '8.5s', delay: '-2.6s', subtle: false },
        { sel: '.highlight-item', size: '110px', dur: '6.8s', delay: '-1.4s', subtle: true },
        { sel: '.vm-card', size: '150px', dur: '8.2s', delay: '-1.2s', subtle: false },
        { sel: '.royal-wing-card', size: '130px', dur: '7.8s', delay: '-2.0s', subtle: true },
        { sel: '.awards-card', size: '125px', dur: '7.2s', delay: '-0.8s', subtle: true }
      ];
      trailTargets.forEach((cfg) => {
        document.querySelectorAll(cfg.sel).forEach((el, idx) => {
          if (el.querySelector(':scope > .mp-trail-mask')) return;
          el.classList.add('mp-border-trail');
          if (cfg.subtle) el.classList.add('is-subtle');
          el.style.setProperty('--mp-trail-size', cfg.size);
          el.style.setProperty('--mp-trail-dur', cfg.dur);
          el.style.setProperty('--mp-trail-delay', idx > 0 ? `-${(idx * 2.4).toFixed(1)}s` : cfg.delay);
          const mask = document.createElement('span');
          mask.className = 'mp-trail-mask';
          mask.setAttribute('aria-hidden', 'true');
          el.appendChild(mask);
        });
      });
    }

    // 10c. InfiniteSlider — Productions Reel (seamless loop + smooth hover slowdown via WAAPI)
    if (!prefersReduced) {
      document.querySelectorAll('[data-infinite-slider]').forEach((viewport) => {
        const track = viewport.querySelector('.mp-infinite-track');
        if (!track || track.dataset.cloned) return;
        const originals = Array.from(track.children);
        originals.forEach((node) => {
          const clone = node.cloneNode(true);
          clone.setAttribute('aria-hidden', 'true');
          clone.tabIndex = -1;
          track.appendChild(clone);
        });
        track.dataset.cloned = '1';

        const anim = track.animate(
          [{ transform: 'translate3d(0, 0, 0)' }, { transform: 'translate3d(-50%, 0, 0)' }],
          { duration: 30000, iterations: Infinity, easing: 'linear' }
        );
        viewport.addEventListener('pointerenter', () => {
          anim.playbackRate = 0.25;
        });
        viewport.addEventListener('pointerleave', () => {
          anim.playbackRate = 1;
        });
      });
    }

    // 10d. SlidingNumber Live Backstage Clock (IST HH:MM:SS)
    document.querySelectorAll('[data-sliding-clock]').forEach((clockEl) => {
      const container = clockEl.querySelector('.mp-clock-digits');
      if (!container || container.dataset.ready) return;
      container.dataset.ready = '1';

      const makeDigitSlot = () => {
        const slot = document.createElement('span');
        slot.className = 'mp-digit-slot';
        const strip = document.createElement('span');
        strip.className = 'mp-digit-strip';
        for (let d = 0; d <= 9; d++) {
          const cell = document.createElement('span');
          cell.textContent = String(d);
          strip.appendChild(cell);
        }
        slot.appendChild(strip);
        return { slot, strip, val: -1 };
      };

      const makeSep = () => {
        const sep = document.createElement('span');
        sep.className = 'mp-clock-sep';
        sep.textContent = ':';
        return sep;
      };

      const slots = [
        makeDigitSlot(), makeDigitSlot(),
        makeDigitSlot(), makeDigitSlot(),
        makeDigitSlot(), makeDigitSlot()
      ];

      container.append(
        slots[0].slot, slots[1].slot, makeSep(),
        slots[2].slot, slots[3].slot, makeSep(),
        slots[4].slot, slots[5].slot
      );

      const fmt = new Intl.DateTimeFormat('en-GB', {
        timeZone: 'Asia/Kolkata',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false
      });

      const tick = () => {
        const str = fmt.format(new Date()).replace(/:/g, '');
        for (let i = 0; i < 6; i++) {
          const d = Number(str[i]);
          if (Number.isNaN(d) || slots[i].val === d) continue;
          slots[i].val = d;
          slots[i].strip.style.transform = `translate3d(0, ${-d * 1.2}em, 0)`;
        }
      };

      tick();
      setInterval(tick, 1000);
    });

    // 11. Point-origin tactile ripple on buttons & filter pills
    if (!prefersReduced) {
      const rippleSel = '.btn, .filter-btn, .events-filter-pill, .replay-btn, .topbar-sound-btn';
      document.addEventListener('pointerdown', (e) => {
        const target = e.target.closest(rippleSel);
        if (!target || target.disabled) return;
        const rect = target.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const ripple = document.createElement('span');
        ripple.className = 'mp-btn-ripple';
        ripple.setAttribute('aria-hidden', 'true');
        ripple.style.width = `${size}px`;
        ripple.style.height = `${size}px`;
        ripple.style.left = `${e.clientX - rect.left}px`;
        ripple.style.top = `${e.clientY - rect.top}px`;
        target.appendChild(ripple);
        ripple.addEventListener('animationend', () => ripple.remove(), { once: true });
        setTimeout(() => { if (ripple.parentNode) ripple.remove(); }, 650);
      }, { passive: true });
    }
  }

  initMotionPrimitives();
});
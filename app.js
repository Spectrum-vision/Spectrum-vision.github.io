(() => {
  'use strict';

  const SCREENSHOTS = [
    {
      src: 'screenshots/home.png',
      title: 'Главный экран Spectrum Vision PRO',
      desc: 'Медиатека 4K HDR, панель «Прямой эфир ТВ», «Продолжить просмотр» и нижний докбар.'
    },
    {
      src: 'screenshots/iptv_folders.png',
      title: 'Раздел ТВ / IPTV — категории и Мастер настройки',
      desc: 'Выбор страны, 8 федеральных округов РФ, жанры, загрузка +M3U, Телегид, Сканер ТВ и защищённые «Любимые ★».'
    },
    {
      src: 'screenshots/iptv_channels.png',
      title: 'Федеральные и региональные каналы (8 округов РФ)',
      desc: 'Официальные логотипы каналов, живой Телегид (EPG) и быстрое переключение зеркал.'
    },
    {
      src: 'screenshots/iptv_scanner.png',
      title: '3D-радар 2-фазного Сканера ТВ',
      desc: 'Аудит базы с пингом в миллисекундах, проверкой сегмента, заменой зеркал и ручным редактором потоков.'
    },
    {
      src: 'screenshots/live_hud.png',
      title: 'Прозрачный HUD прямого эфира',
      desc: 'Скрывается полностью и появляется строго при наведении мыши: индикатор «Эфир», график битрейта, Зеркала и Телегид.'
    },
    {
      src: 'screenshots/music.png',
      title: 'Независимый раздел «Музыка»',
      desc: 'Музыкальные видеоканалы, 3D-тюнер, аудиовизуализатор, жанры и звуковые DSP-сцены.'
    },
    {
      src: 'screenshots/settings.png',
      title: 'Настройки SPECTRUM HDR PRO, Ambilight и Звука',
      desc: 'Anti-Clip Spline (10-bit HDR10), Ambilight Оптик-Ореол, FidelityFX CAS, Frame Gen, буфер ОЗУ, Spatial 3D, DRC и Hi-Res.'
    },
    {
      src: 'screenshots/gamepad_wheel.png',
      title: 'Консольный режим геймпада — 3D-колесо',
      desc: 'Удерживайте RT на геймпаде для вызова 3D-радиального навигатора категорий и каналов.'
    },
    {
      src: 'screenshots/sleep_timer.png',
      title: 'Таймер сна и питания ПК',
      desc: 'Автоматическая пауза, закрытие плеера, сон или выключение компьютера по таймеру.'
    },
    {
      src: 'screenshots/theme_aurora.png',
      title: 'Тема «Polar Aurora»',
      desc: 'Процедурный материал северного сияния с кастомными оттенками.'
    },
    {
      src: 'screenshots/theme_cyberpunk.png',
      title: 'Тема «Cyberpunk»',
      desc: 'Контрастные неоновые акценты и HUD-эстетика.'
    },
    {
      src: 'screenshots/theme_glass.png',
      title: 'Тема «IPTV Glass 3D»',
      desc: 'Объёмные стеклянные карточки с глубокой рефракцией и чёткими гранями.'
    }
  ];

  // 1. Detect In-App Browsers (VK / Telegram / Instagram / Android WebView)
  const inappBanner = document.getElementById('inappBanner');
  const inappClose = document.getElementById('inappClose');
  const ua = navigator.userAgent || '';
  if (inappBanner && /(VKAndroidApp|VKClient|Telegram|Instagram|FBAN|FBAV|; wv\))/i.test(ua)) {
    inappBanner.hidden = false;
  }
  if (inappClose && inappBanner) {
    inappClose.addEventListener('click', () => { inappBanner.hidden = true; });
  }

  // 2. Download Feedback Toast
  const dlToast = document.getElementById('dlToast');
  const dlToastClose = document.getElementById('dlToastClose');
  let toastTimer = null;

  document.querySelectorAll('[data-download-trigger]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (!dlToast) return;
      dlToast.hidden = false;
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => { dlToast.hidden = true; }, 9000);
    });
  });

  if (dlToastClose && dlToast) {
    dlToastClose.addEventListener('click', () => { dlToast.hidden = true; });
  }

  // 3. Mobile Navigation
  const navToggle = document.getElementById('navToggle');
  const mainNav = document.getElementById('mainNav');
  if (navToggle && mainNav) {
    navToggle.addEventListener('click', () => {
      const open = mainNav.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', String(open));
    });
    mainNav.querySelectorAll('a').forEach((a) => {
      a.addEventListener('click', () => {
        mainNav.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // 4. Hero Monitor Ambilight Toggle
  const heroMonitor = document.getElementById('heroMonitor');
  const ambiBtns = document.querySelectorAll('[data-ambi]');
  ambiBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const mode = btn.getAttribute('data-ambi');
      if (heroMonitor && mode) heroMonitor.setAttribute('data-ambilight', mode);
      ambiBtns.forEach((b) => b.classList.toggle('active', b === btn));
    });
  });

  // 5. Interactive PC Profile & FPS / Buffer Configurator
  const cfgState = { display: '60', ram: '16', net: 'fiber' };
  const cfgFps = document.getElementById('cfgFps');
  const cfgBuf = document.getElementById('cfgBuf');
  const cfgVideo = document.getElementById('cfgVideo');

  function updateConfigurator() {
    if (!cfgFps || !cfgBuf || !cfgVideo) return;

    if (cfgState.display === '165') {
      cfgFps.textContent = '120–165 FPS · Direct2D 1.1 ULTRA';
      cfgVideo.textContent = 'Frame Gen (GPU / RIFE x2) + CAS + Ambilight';
    } else if (cfgState.display === '4k') {
      cfgFps.textContent = '60–120 FPS · 10-bit HDR10 PQ';
      cfgVideo.textContent = 'SPECTRUM HDR PRO (Anti-Clip) + CAS + Ambilight';
    } else {
      cfgFps.textContent = '60 FPS · Direct2D 1.1';
      cfgVideo.textContent = 'FidelityFX CAS + Ambilight Оптик-Ореол';
    }

    if (cfgState.net === 'sport') {
      cfgBuf.textContent = 'Быстрый эфир (24 МБ / 6с)';
    } else if (cfgState.net === 'unstable') {
      cfgBuf.textContent = cfgState.ram === '4'
        ? 'Сбалансированный (80 МБ / 25с)'
        : 'Анти-фриз Макс (160 МБ / 40с)';
    } else {
      cfgBuf.textContent = cfgState.ram === '32' || cfgState.display === '4k'
        ? 'Сбалансированный (80 МБ / 25с)'
        : 'АВТО (64 МБ / 20с)';
    }
  }

  document.querySelectorAll('.cfg-pills').forEach((group) => {
    const key = group.getAttribute('data-cfg');
    group.querySelectorAll('button').forEach((btn) => {
      btn.addEventListener('click', () => {
        cfgState[key] = btn.getAttribute('data-val');
        group.querySelectorAll('button').forEach((b) => b.classList.toggle('active', b === btn));
        updateConfigurator();
      });
    });
  });
  updateConfigurator();

  // 6. RAM-Only IPTV Buffer Switcher
  const BUFFERS = {
    auto: {
      mem: '64 МБ',
      sec: '20 сек',
      use: '3 сегмента',
      width: '40%',
      note: 'Баланс по умолчанию: быстрый старт канала за счёт 3 сегментов и 20-секундный запас в оперативной памяти.'
    },
    fast: {
      mem: '24 МБ',
      sec: '6 сек',
      use: 'Спорт / Эфир',
      width: '18%',
      note: 'Минимальная задержка переключения и эфира — оптимально для спортивных трансляций и быстрого серфинга.'
    },
    balanced: {
      mem: '80 МБ',
      sec: '25 сек',
      use: 'Комфорт HD / 4K',
      width: '55%',
      note: 'Увеличенный запас в ОЗУ для ровного воспроизведения высокобитрейтных 1080p и 4K потоков.'
    },
    max: {
      mem: '160 МБ',
      sec: '40 сек',
      use: 'Анти-фриз Макс',
      width: '100%',
      note: 'Максимальная защита от кратковременных просадок сети: до 40 секунд эфира держится строго в ОЗУ без записи на SSD.'
    }
  };

  const bufBtns = document.querySelectorAll('[data-buf]');
  const bufMem = document.getElementById('bufMem');
  const bufSec = document.getElementById('bufSec');
  const bufUse = document.getElementById('bufUse');
  const bufBar = document.getElementById('bufBar');
  const bufNote = document.getElementById('bufNote');

  bufBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const data = BUFFERS[btn.getAttribute('data-buf')];
      if (!data) return;
      bufBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('active', active);
        b.setAttribute('aria-selected', String(active));
      });
      if (bufMem) bufMem.textContent = data.mem;
      if (bufSec) bufSec.textContent = data.sec;
      if (bufUse) bufUse.textContent = data.use;
      if (bufBar) bufBar.style.width = data.width;
      if (bufNote) bufNote.textContent = data.note;
    });
  });

  // 7. Interactive Theme Deck + Live Ambient Glow Intensity
  const THEMES = {
    glass: {
      src: 'screenshots/theme_glass.png',
      title: 'IPTV Glass 3D',
      desc: 'Объёмные стеклянные карточки с глубокой рефракцией и акцентными гранями.',
      index: 11
    },
    aurora: {
      src: 'screenshots/theme_aurora.png',
      title: 'Polar Aurora',
      desc: 'Процедурный материал северного сияния с настраиваемыми оттенками.',
      index: 9
    },
    cyberpunk: {
      src: 'screenshots/theme_cyberpunk.png',
      title: 'Cyberpunk',
      desc: 'Контрастные неоновые акценты и HUD-эстетика.',
      index: 10
    }
  };

  const themeDeck = document.getElementById('themeDeck');
  const themeImg = document.getElementById('themePreviewImg');
  const themeTitle = document.getElementById('themePreviewTitle');
  const themeDesc = document.getElementById('themePreviewDesc');
  const themeZoomBtn = document.getElementById('themeZoomBtn');
  const themeGlowRange = document.getElementById('themeGlowRange');
  const themeControls = document.querySelectorAll('[data-theme]');
  let activeThemeIdx = 11;

  function setTheme(key) {
    const t = THEMES[key];
    if (!t) return;
    activeThemeIdx = t.index;
    if (themeDeck) themeDeck.setAttribute('data-theme-ambient', key);
    if (themeImg) {
      themeImg.style.opacity = '0.35';
      setTimeout(() => {
        themeImg.src = t.src;
        themeImg.alt = `Тема оформления ${t.title}`;
        themeImg.setAttribute('data-gallery-index', String(t.index));
        themeImg.style.opacity = '1';
      }, 110);
    }
    if (themeTitle) themeTitle.textContent = t.title;
    if (themeDesc) themeDesc.textContent = t.desc;
    themeControls.forEach((el) => {
      const match = el.getAttribute('data-theme') === key;
      el.classList.toggle('active', match);
      if (el.getAttribute('role') === 'tab') el.setAttribute('aria-selected', String(match));
    });
  }

  themeControls.forEach((el) => {
    el.addEventListener('click', () => setTheme(el.getAttribute('data-theme')));
  });
  if (themeZoomBtn) {
    themeZoomBtn.addEventListener('click', () => openLightbox(activeThemeIdx));
  }
  if (themeGlowRange && themeDeck) {
    themeGlowRange.addEventListener('input', () => {
      themeDeck.style.setProperty('--glow-strength', String(Number(themeGlowRange.value) / 100));
    });
  }

  // 8. Contact Sheet Filter
  const filterBtns = document.querySelectorAll('[data-filter]');
  const cards = document.querySelectorAll('.sheet-card');
  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const f = btn.getAttribute('data-filter');
      filterBtns.forEach((b) => b.classList.toggle('active', b === btn));
      cards.forEach((c) => {
        const show = f === 'all' || c.getAttribute('data-cat') === f;
        c.classList.toggle('hidden', !show);
      });
    });
  });

  // 9. Fullscreen Lightbox (Keyboard + Touch Swipe)
  const lightbox = document.getElementById('lightbox');
  const lbImage = document.getElementById('lbImage');
  const lbTitle = document.getElementById('lbTitle');
  const lbDesc = document.getElementById('lbDesc');
  const lbCounter = document.getElementById('lbCounter');
  const lbPrev = document.getElementById('lbPrev');
  const lbNext = document.getElementById('lbNext');
  let lbIndex = 0;

  function renderLightbox(idx) {
    const n = SCREENSHOTS.length;
    lbIndex = (idx + n) % n;
    const item = SCREENSHOTS[lbIndex];
    if (lbImage) {
      lbImage.src = item.src;
      lbImage.alt = item.title;
    }
    if (lbTitle) lbTitle.textContent = item.title;
    if (lbDesc) lbDesc.textContent = item.desc;
    if (lbCounter) lbCounter.textContent = `${String(lbIndex + 1).padStart(2, '0')} / ${n}`;
  }

  function openLightbox(idx) {
    if (!lightbox) return;
    renderLightbox(Number(idx) || 0);
    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  document.querySelectorAll('[data-gallery-index]').forEach((el) => {
    el.addEventListener('click', () => openLightbox(el.getAttribute('data-gallery-index')));
  });
  document.querySelectorAll('[data-open-lightbox]').forEach((el) => {
    el.addEventListener('click', () => openLightbox(el.getAttribute('data-open-lightbox')));
  });
  document.querySelectorAll('[data-close-lightbox]').forEach((el) => {
    el.addEventListener('click', closeLightbox);
  });
  if (lbPrev) lbPrev.addEventListener('click', () => renderLightbox(lbIndex - 1));
  if (lbNext) lbNext.addEventListener('click', () => renderLightbox(lbIndex + 1));

  document.addEventListener('keydown', (e) => {
    if (!lightbox || !lightbox.classList.contains('open')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') renderLightbox(lbIndex - 1);
    if (e.key === 'ArrowRight') renderLightbox(lbIndex + 1);
  });

  if (lightbox) {
    let startX = 0;
    lightbox.addEventListener('touchstart', (e) => {
      if (e.changedTouches && e.changedTouches[0]) startX = e.changedTouches[0].screenX;
    }, { passive: true });
    lightbox.addEventListener('touchend', (e) => {
      if (e.changedTouches && e.changedTouches[0]) {
        const diff = e.changedTouches[0].screenX - startX;
        if (Math.abs(diff) > 45) renderLightbox(diff < 0 ? lbIndex + 1 : lbIndex - 1);
      }
    }, { passive: true });
  }

  // 10. Copy SHA-256
  const copyBtn = document.getElementById('copyShaBtn');
  const shaEl = document.getElementById('shaValue');
  if (copyBtn && shaEl) {
    copyBtn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(shaEl.textContent.trim());
        copyBtn.textContent = 'Скопировано ✓';
      } catch {
        const range = document.createRange();
        range.selectNodeContents(shaEl);
        const sel = window.getSelection();
        sel.removeAllRanges();
        sel.addRange(range);
        copyBtn.textContent = 'Выделено';
      }
      setTimeout(() => { copyBtn.textContent = 'Копировать'; }, 1800);
    });
  }

  // 11. Subtle Scroll-Reveal
  if ('IntersectionObserver' in window) {
    document.documentElement.classList.add('js-reveal');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });
    document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
  }

  // 12. Lightweight Live Visit & Download Analytics (Abacus API, zero cookies/registration)
  const STATS_NS = 'spectrum-vision.github.io';
  const STATS_API = 'https://abacus.jasoncameron.dev';
  const openStatsBtn = document.getElementById('openStatsBtn');
  const footerStatsText = document.getElementById('footerStatsText');
  const statsModal = document.getElementById('statsModal');
  const statUniques = document.getElementById('statUniques');
  const statViews = document.getElementById('statViews');
  const statEngaged = document.getElementById('statEngaged');
  const statDownloads = document.getElementById('statDownloads');
  const refreshStatsBtn = document.getElementById('refreshStatsBtn');

  const isStatsView = new URLSearchParams(window.location.search).has('stats');
  const isLocalHost = /^(localhost|127\.0\.0\.1)$/i.test(window.location.hostname);

  async function counterCall(action, key) {
    try {
      const res = await fetch(`${STATS_API}/${action}/${STATS_NS}/${key}`, { cache: 'no-store' });
      if (!res.ok) return 0;
      const data = await res.json();
      return typeof data.value === 'number' ? data.value : 0;
    } catch {
      return null;
    }
  }

  function renderStats(u, v, e, d) {
    if (u === null && v === null && e === null && d === null) return;
    const fmt = (n) => (typeof n === 'number' ? n.toLocaleString('ru-RU') : '0');
    if (statUniques) statUniques.textContent = fmt(u);
    if (statViews) statViews.textContent = fmt(v);
    if (statEngaged) statEngaged.textContent = fmt(e);
    if (statDownloads) statDownloads.textContent = fmt(d);
    if (footerStatsText && openStatsBtn) {
      footerStatsText.textContent = `Посетителей: ${fmt(u)} · Скачиваний: ${fmt(d)}`;
      openStatsBtn.hidden = false;
    }
  }

  function openStatsModal() {
    if (!statsModal) return;
    statsModal.classList.add('open');
    statsModal.setAttribute('aria-hidden', 'false');
  }

  function closeStatsModal() {
    if (!statsModal) return;
    statsModal.classList.remove('open');
    statsModal.setAttribute('aria-hidden', 'true');
  }

  async function readAllStats() {
    const [u, v, e, d] = await Promise.all([
      counterCall('get', 'uniques'),
      counterCall('get', 'views'),
      counterCall('get', 'engaged'),
      counterCall('get', 'downloads')
    ]);
    renderStats(u, v, e, d);
  }

  (async () => {
    const shouldCount = !isStatsView && !isLocalHost;
    let uniqueAction = 'get';
    if (shouldCount) {
      try {
        if (!localStorage.getItem('sv_unique_v1')) {
          uniqueAction = 'hit';
          localStorage.setItem('sv_unique_v1', '1');
        }
      } catch {
        uniqueAction = 'get';
      }
    }

    const [u, v, e, d] = await Promise.all([
      counterCall(uniqueAction, 'uniques'),
      counterCall(shouldCount ? 'hit' : 'get', 'views'),
      counterCall('get', 'engaged'),
      counterCall('get', 'downloads')
    ]);
    renderStats(u, v, e, d);
    if (isStatsView) openStatsModal();

    // Count engaged readers (stayed 20s+ OR scrolled >60% of page, once per session)
    if (shouldCount) {
      let engagedSent = false;
      const markEngaged = () => {
        if (engagedSent) return;
        engagedSent = true;
        counterCall('hit', 'engaged').then((val) => {
          if (statEngaged && typeof val === 'number') {
            statEngaged.textContent = val.toLocaleString('ru-RU');
          }
        });
      };
      setTimeout(markEngaged, 20000);
      window.addEventListener('scroll', () => {
        if (engagedSent) return;
        const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        if (window.scrollY / maxScroll > 0.6) markEngaged();
      }, { passive: true });
    }
  })();

  // Count .exe download clicks (only on live site, not localhost)
  document.querySelectorAll('[data-download-trigger]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (!isLocalHost) {
        counterCall('hit', 'downloads').then((val) => {
          if (statDownloads && typeof val === 'number') {
            statDownloads.textContent = val.toLocaleString('ru-RU');
          }
        });
      }
    });
  });

  if (openStatsBtn) openStatsBtn.addEventListener('click', () => { openStatsModal(); readAllStats(); });
  if (refreshStatsBtn) refreshStatsBtn.addEventListener('click', readAllStats);
  document.querySelectorAll('[data-close-stats]').forEach((el) => {
    el.addEventListener('click', closeStatsModal);
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && statsModal && statsModal.classList.contains('open')) closeStatsModal();
  });

  // 13. Auto-sync version.txt from main release repository
  (async () => {
    try {
      const res = await fetch('https://raw.githubusercontent.com/Aleksey-Pasechnik/Spectrum-vision-iptv-hdr-4k/main/version.txt', { cache: 'no-store' });
      if (!res.ok) return;
      const lines = (await res.text()).split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
      const ver = lines[0];
      if (!/^\d+\.\d+(\.\d+)?/.test(ver)) return;
      document.querySelectorAll('[data-version]').forEach((el) => { el.textContent = `v${ver}`; });
      const shaLine = lines.find((l) => /^SHA-256:/i.test(l));
      if (shaLine && shaEl) {
        const hash = shaLine.replace(/^SHA-256:\s*/i, '').trim();
        if (hash) shaEl.textContent = hash;
      }
    } catch {
      // Keep baked-in v1.0.6 metadata
    }
  })();
})();

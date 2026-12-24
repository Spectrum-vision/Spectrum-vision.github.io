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

  // 1. Mobile Navigation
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

  // 2. Hero Monitor Ambilight Toggle
  const heroMonitor = document.getElementById('heroMonitor');
  const ambiBtns = document.querySelectorAll('[data-ambi]');
  ambiBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const mode = btn.getAttribute('data-ambi');
      if (heroMonitor && mode) heroMonitor.setAttribute('data-ambilight', mode);
      ambiBtns.forEach((b) => b.classList.toggle('active', b === btn));
    });
  });

  // 3. RAM-Only IPTV Buffer Switcher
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

  // 4. Interactive Theme Deck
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

  const themeImg = document.getElementById('themePreviewImg');
  const themeTitle = document.getElementById('themePreviewTitle');
  const themeDesc = document.getElementById('themePreviewDesc');
  const themeZoomBtn = document.getElementById('themeZoomBtn');
  const themeControls = document.querySelectorAll('[data-theme]');
  let activeThemeIdx = 11;

  function setTheme(key) {
    const t = THEMES[key];
    if (!t) return;
    activeThemeIdx = t.index;
    if (themeImg) {
      themeImg.src = t.src;
      themeImg.alt = `Тема оформления ${t.title}`;
      themeImg.setAttribute('data-gallery-index', String(t.index));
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

  // 5. Contact Sheet Filter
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

  // 6. Fullscreen Lightbox (Keyboard + Touch Swipe)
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

  // 7. Copy SHA-256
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

  // 8. Auto-sync version.txt on GitHub Pages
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

// =========================================================================
// ПРЕЛОАДЕР EMERALD ROKSI (АПЕРТУРНОЕ РАСКРЫТИЕ, СКОРОСТЬ 1X)
// =========================================================================
const PRELOADER_CONFIG = {
  leftWord: 'EMERALD',
  rightWord: 'ROKSI',
  // Заставка показывается 1 раз за сессию; повторить можно кнопкой «Прелоадер»
  playOncePerSession: true,
  sessionKey: 'emerald_roksi_preloader_seen'
};

const preloaderState = {
  rafId: 0,
  runToken: 0,
  active: false,
  cookieQueued: false
};

function createCubicBezier(x1, y1, x2, y2) {
  const cx = 3 * x1;
  const bx = 3 * (x2 - x1) - cx;
  const ax = 1 - cx - bx;
  const cy = 3 * y1;
  const by = 3 * (y2 - y1) - cy;
  const ay = 1 - cy - by;
  const sampleX = t => ((ax * t + bx) * t + cx) * t;
  const sampleY = t => ((ay * t + by) * t + cy) * t;
  const sampleDX = t => (3 * ax * t + 2 * bx) * t + cx;
  return x => {
    if (x <= 0) return 0;
    if (x >= 1) return 1;
    let t = x;
    for (let i = 0; i < 6; i++) {
      const dx = sampleDX(t);
      if (Math.abs(dx) < 1e-6) break;
      t -= (sampleX(t) - x) / dx;
      if (t < 0) t = 0;
      if (t > 1) t = 1;
    }
    return sampleY(t);
  };
}

const easeSweep = createCubicBezier(0.22, 1, 0.36, 1);
const easeSplit = createCubicBezier(0.76, 0, 0.24, 1);
const easeAperture = createCubicBezier(0.68, 0, 0.2, 1);
const easeFadeOut = createCubicBezier(0.25, 0.1, 0.25, 1);

function lerp(a, b, t) {
  return a + (b - a) * t;
}

function mixHexRgb(rgbA, rgbB, t) {
  const r = Math.round(lerp(rgbA[0], rgbB[0], t));
  const g = Math.round(lerp(rgbA[1], rgbB[1], t));
  const b = Math.round(lerp(rgbA[2], rgbB[2], t));
  return `rgb(${r}, ${g}, ${b})`;
}

function setSvgRect(el, x, y, w, h, r) {
  if (!el) return;
  el.setAttribute('x', x.toFixed(1));
  el.setAttribute('y', y.toFixed(1));
  el.setAttribute('width', Math.max(0, w).toFixed(1));
  el.setAttribute('height', Math.max(0, h).toFixed(1));
  el.setAttribute('rx', Math.max(0, r).toFixed(1));
  el.setAttribute('ry', Math.max(0, r).toFixed(1));
}

function finishSitePreloader() {
  if (preloaderState.rafId) {
    window.cancelAnimationFrame(preloaderState.rafId);
    preloaderState.rafId = 0;
  }
  clearTimeout(window.erFailsafe);
  preloaderState.active = false;
  document.documentElement.classList.remove('is-loading');
  const root = document.getElementById('sitePreloader');
  const hero = document.getElementById('heroStage');
  if (root) {
    root.classList.add('is-done');
    root.classList.remove('is-opening');
    root.style.opacity = '';
    root.style.transition = '';
  }
  if (hero) {
    hero.style.transform = '';
    hero.style.willChange = '';
  }
  syncBodyScrollLock();
  if (preloaderState.cookieQueued) {
    preloaderState.cookieQueued = false;
    initCookieBanner();
  }
}

function skipSitePreloader(instant = false) {
  const root = document.getElementById('sitePreloader');
  if (!root || root.classList.contains('is-done')) return;
  preloaderState.runToken++;
  if (preloaderState.rafId) {
    window.cancelAnimationFrame(preloaderState.rafId);
    preloaderState.rafId = 0;
  }
  if (instant) {
    finishSitePreloader();
    return;
  }
  root.style.transition = 'opacity 0.28s ease';
  root.style.opacity = '0';
  setTimeout(() => {
    root.style.transition = '';
    finishSitePreloader();
  }, 290);
}

// Ждём то, что видно на первом экране; полоска показывает реальный прогресс.
// Лимит 8 секунд, чтобы медленная сеть не держала посетителя на заставке.
function waitForPreloaderAssets(onProgress) {
  const loadImage = src => new Promise(resolve => {
    const img = new Image();
    img.onload = img.onerror = resolve;
    img.src = src;
  });
  const tasks = [
    document.fonts ? document.fonts.ready : Promise.resolve(),
    loadImage(state.settings.heroPhoto || SPHYNX_PHOTOS.heroMain),
    loadImage(SPHYNX_PHOTOS.heroFloat),
    new Promise(resolve => {
      if (document.readyState === 'complete') resolve();
      else window.addEventListener('load', resolve, { once: true });
    })
  ];
  let done = 0;
  tasks.forEach(t => Promise.resolve(t).then(() => onProgress(++done / tasks.length)));
  return Promise.race([Promise.all(tasks), new Promise(r => setTimeout(r, 8000))]);
}

async function runSitePreloader(forceReplay = false) {
  const root = document.getElementById('sitePreloader');
  const svg = document.getElementById('erCurtainSvg');
  const maskBase = document.getElementById('erMaskBase');
  const curtainFill = document.getElementById('erCurtainFill');
  const curtainGrain = document.getElementById('erCurtainGrain');
  const hole = document.getElementById('erApertureHole');
  const rim = document.getElementById('erApertureRim');
  const lockup = document.getElementById('erWordLockup');
  const wordLeft = document.getElementById('erWordLeft');
  const wordRight = document.getElementById('erWordRight');

  if (!root || !svg || !hole || !lockup || !wordLeft || !wordRight) {
    initCookieBanner();
    return;
  }

  if (!forceReplay && PRELOADER_CONFIG.playOncePerSession) {
    try {
      if (sessionStorage.getItem(PRELOADER_CONFIG.sessionKey) === '1') {
        finishSitePreloader();
        initCookieBanner();
        return;
      }
    } catch (e) {}
  }

  try {
    sessionStorage.setItem(PRELOADER_CONFIG.sessionKey, '1');
  } catch (e) {}

  clearTimeout(window.erFailsafe);
  window.erFailsafe = setTimeout(finishSitePreloader, 15000);
  const myToken = ++preloaderState.runToken;
  if (preloaderState.rafId) {
    window.cancelAnimationFrame(preloaderState.rafId);
    preloaderState.rafId = 0;
  }

  wordLeft.textContent = PRELOADER_CONFIG.leftWord;
  wordRight.textContent = PRELOADER_CONFIG.rightWord;

  // Сброс всех стилей к начальному кадру
  preloaderState.active = true;
  preloaderState.cookieQueued = true;
  root.classList.remove('is-done', 'is-opening');
  root.style.transition = '';
  root.style.opacity = '1';
  lockup.style.opacity = '1';
  lockup.style.transform = 'none';
  lockup.style.webkitMaskImage = 'linear-gradient(104deg, #000 -45%, rgba(0,0,0,0.08) -12%, transparent 22%)';
  lockup.style.maskImage = 'linear-gradient(104deg, #000 -45%, rgba(0,0,0,0.08) -12%, transparent 22%)';

  wordLeft.style.transform = 'translate3d(0, 0, 0) scale(1)';
  wordRight.style.transform = 'translate3d(0, 0, 0) scale(1)';
  wordLeft.style.opacity = '1';
  wordRight.style.opacity = '1';
  wordLeft.style.color = '#F7F4EF';
  wordRight.style.color = '#F7F4EF';
  wordLeft.style.textShadow = '0 2px 24px rgba(18, 30, 25, 0.2)';
  wordRight.style.textShadow = '0 2px 24px rgba(18, 30, 25, 0.2)';

  const vw = Math.max(320, window.innerWidth || 1280);
  const vh = Math.max(480, window.innerHeight || 720);
  svg.setAttribute('viewBox', `0 0 ${vw} ${vh}`);
  setSvgRect(maskBase, 0, 0, vw, vh, 0);
  setSvgRect(curtainFill, 0, 0, vw, vh, 0);
  setSvgRect(curtainGrain, 0, 0, vw, vh, 0);
  setSvgRect(hole, vw / 2, vh / 2, 0, 0, 0);
  setSvgRect(rim, vw / 2, vh / 2, 0, 0, 0);
  if (rim) rim.setAttribute('stroke-opacity', '0');

  syncBodyScrollLock();

  const progress = document.getElementById('erProgress');
  const bar = progress.firstElementChild;
  progress.classList.remove('is-hidden');
  bar.style.transform = 'scaleX(0)';
  lockup.style.opacity = '0';

  let ready = false;
  waitForPreloaderAssets(p => {
    if (myToken === preloaderState.runToken) bar.style.transform = `scaleX(${p})`;
  }).then(() => {
    ready = true;
    bar.style.transform = 'scaleX(1)';
  });

  // Коротко ждём шрифт, чтобы слова не «прыгнули» при его подгрузке
  if (document.fonts) {
    await Promise.race([
      document.fonts.load('600 48px "Cormorant Garamond"').catch(() => {}),
      new Promise(r => setTimeout(r, 600))
    ]);
  }
  if (myToken !== preloaderState.runToken) return;

  const vwSafe = () => Math.max(320, window.innerWidth || 1280);
  const cornerScale = vwSafe() < 640 ? 0.78 : 0.74;
  let leftSplitDx = 0, rightSplitDx = 0, leftCornerDy = 0, rightCornerDy = 0;
  let measured = false;

  // Координаты слов измеряем перед разъездом, когда шрифт точно загружен
  function measureWords() {
    measured = true;
    lockup.style.transform = 'none';
    const leftRect = wordLeft.getBoundingClientRect();
    const rightRect = wordRight.getBoundingClientRect();
    const padX = Math.max(18, Math.min(54, vw * 0.04));
    const padTop = Math.max(18, Math.min(40, vh * 0.036));
    const padBottom = Math.max(18, Math.min(40, vh * 0.038));
    leftSplitDx = padX - leftRect.left;
    rightSplitDx = (vw - padX) - rightRect.right;
    leftCornerDy = (padTop + (leftRect.height * cornerScale) / 2) - (leftRect.top + leftRect.height / 2);
    rightCornerDy = (vh - padBottom - (rightRect.height * cornerScale) / 2) - (rightRect.top + rightRect.height / 2);
  }

  const hero = document.getElementById('heroStage');
  if (hero) {
    hero.style.willChange = 'transform';
    hero.style.transform = 'scale(1.045)';
  }

  // Цвета слов: тёплый крем на тёмном изумруде -> глубокий изумруд поверх кремового сайта
  const CREAM_RGB = [247, 244, 239];
  const EMERALD_RGB = [47, 72, 62];

  // Тайминги фаз (скорость 1x, в миллисекундах)
  const T_SWEEP_END = 820;
  const T_HOLD_END = 1020;
  const T_SPLIT_END = 1760;
  const T_PAUSE_END = 1880;
  const T_OPEN_END = 3060;
  const T_FRAME_END = 3260;
  const T_DONE = 3720;

  let elapsed = 0;
  let lastTime = performance.now();

  function tick(now) {
    if (myToken !== preloaderState.runToken) return;
    elapsed += Math.max(0, now - lastTime);
    lastTime = now;
    // Пока сайт не загружен, анимация стоит на этом кадре
    if (!ready) elapsed = Math.min(elapsed, T_HOLD_END);
    if (elapsed > T_HOLD_END && !measured) {
      measureWords();
      progress.classList.add('is-hidden');
    }

    // 1. Появление слева направо с лёгким выравниванием наклона
    if (elapsed <= T_SWEEP_END) {
      const p = easeSweep(Math.min(1, elapsed / T_SWEEP_END));
      const solid = lerp(-24, 112, p);
      const fade = lerp(12, 134, p);
      const end = lerp(48, 156, p);
      const maskStr = `linear-gradient(104deg, #000 ${solid.toFixed(1)}%, rgba(0,0,0,0.12) ${fade.toFixed(1)}%, transparent ${end.toFixed(1)}%)`;
      lockup.style.opacity = Math.min(1, p * 2.6).toFixed(3);
      lockup.style.webkitMaskImage = maskStr;
      lockup.style.maskImage = maskStr;
      lockup.style.transform = `translate3d(0, ${(8 * (1 - p)).toFixed(2)}px, 0) rotate(${(-3.2 * (1 - p)).toFixed(2)}deg)`;
    } else {
      lockup.style.opacity = '1';
      lockup.style.webkitMaskImage = 'none';
      lockup.style.maskImage = 'none';
      lockup.style.transform = 'none';
    }

    // 2. Горизонтальный разъезд слов к краям
    if (elapsed > T_HOLD_END && elapsed <= T_PAUSE_END) {
      const rawSplit = Math.min(1, (elapsed - T_HOLD_END) / (T_SPLIT_END - T_HOLD_END));
      const pSplit = easeSplit(rawSplit);
      wordLeft.style.transform = `translate3d(${(leftSplitDx * pSplit).toFixed(2)}px, 0, 0) scale(1)`;
      wordRight.style.transform = `translate3d(${(rightSplitDx * pSplit).toFixed(2)}px, 0, 0) scale(1)`;
    }

    // 3. Раскрытие скруглённой изумрудной апертуры + диагональный уход слов в углы
    if (elapsed > T_PAUSE_END && elapsed <= T_OPEN_END) {
      if (!root.classList.contains('is-opening')) {
        root.classList.add('is-opening');
      }
      const rawOpen = Math.min(1, (elapsed - T_PAUSE_END) / (T_OPEN_END - T_PAUSE_END));
      const pOpen = easeAperture(rawOpen);

      const holeW = vw * (0.03 + 1.16 * pOpen);
      const holeH = vh * (0.03 + 1.16 * pOpen);
      const holeX = (vw - holeW) / 2;
      const holeY = (vh - holeH) / 2;
      const maxR = Math.min(holeW, holeH) * 0.44;
      const holeR = maxR * Math.pow(Math.max(0, 1 - pOpen * 0.92), 0.72);
      setSvgRect(hole, holeX, holeY, holeW, holeH, holeR);

      if (rim) {
        setSvgRect(rim, holeX, holeY, holeW, holeH, holeR);
        const rimAlpha = Math.sin(Math.min(1, rawOpen) * Math.PI) * 0.65;
        rim.setAttribute('stroke-opacity', rimAlpha.toFixed(3));
      }

      if (hero) {
        hero.style.transform = `scale(${lerp(1.045, 1, pOpen).toFixed(4)})`;
      }

      const curScale = lerp(1, cornerScale, pOpen);
      wordLeft.style.transform = `translate3d(${leftSplitDx.toFixed(2)}px, ${(leftCornerDy * pOpen).toFixed(2)}px, 0) scale(${curScale.toFixed(4)})`;
      wordRight.style.transform = `translate3d(${rightSplitDx.toFixed(2)}px, ${(rightCornerDy * pOpen).toFixed(2)}px, 0) scale(${curScale.toFixed(4)})`;

      const colorMix = Math.min(1, Math.max(0, (rawOpen - 0.54) / 0.36));
      const col = mixHexRgb(CREAM_RGB, EMERALD_RGB, colorMix);
      wordLeft.style.color = col;
      wordRight.style.color = col;
      if (colorMix > 0.35) {
        wordLeft.style.textShadow = 'none';
        wordRight.style.textShadow = 'none';
      }
    }

    // 4. Короткая композиционная пауза и мягкое растворение слов над сайтом
    if (elapsed > T_OPEN_END) {
      setSvgRect(hole, -vw * 0.1, -vh * 0.1, vw * 1.2, vh * 1.2, 0);
      if (rim) rim.setAttribute('stroke-opacity', '0');
      if (hero) {
        hero.style.transform = '';
        hero.style.willChange = '';
      }
      if (elapsed > T_FRAME_END) {
        const rawFade = Math.min(1, (elapsed - T_FRAME_END) / (T_DONE - T_FRAME_END));
        const pFade = easeFadeOut(rawFade);
        const op = (1 - pFade).toFixed(3);
        const drift = 14 * pFade;
        wordLeft.style.opacity = op;
        wordRight.style.opacity = op;
        wordLeft.style.transform = `translate3d(${leftSplitDx.toFixed(2)}px, ${(leftCornerDy - drift).toFixed(2)}px, 0) scale(${cornerScale.toFixed(4)})`;
        wordRight.style.transform = `translate3d(${rightSplitDx.toFixed(2)}px, ${(rightCornerDy + drift).toFixed(2)}px, 0) scale(${cornerScale.toFixed(4)})`;
      }
    }

    if (elapsed < T_DONE) {
      preloaderState.rafId = window.requestAnimationFrame(tick);
    } else {
      finishSitePreloader();
    }
  }

  preloaderState.rafId = window.requestAnimationFrame(tick);
}

function replaySitePreloader() {
  if (state.mode !== 'site') {
    switchMode('site');
  }
  if (state.page !== 'home') {
    navigate('home');
  }
  window.scrollTo({ top: 0, behavior: 'auto' });
  runSitePreloader(true);
}

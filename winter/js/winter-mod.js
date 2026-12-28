(function(){if(window.__WM_BOOT_ERR)return;window.__WM_BOOT_ERR=true;var errs=[];function show(m){errs.push(String(m));var b=document.getElementById("wm-err-box");if(!b&&document.body){b=document.createElement("div");b.id="wm-err-box";b.style.cssText="position:fixed;left:10px;bottom:10px;right:10px;max-height:38vh;overflow:auto;z-index:999999;background:rgba(127,29,29,.95);color:#fff;font:12px/1.4 monospace;padding:8px 10px;border-radius:8px;border:1px solid #fca5a5;white-space:pre-wrap;";document.body.appendChild(b);}if(b)b.textContent=errs.join("\n---\n");}window.addEventListener("error",function(e){show("ERR: "+(e.message||e)+" @ "+(e.filename||"")+":"+(e.lineno||""));});window.addEventListener("unhandledrejection",function(e){show("PROMISE: "+((e.reason&&(e.reason.stack||e.reason.message))||e.reason));});})();
(function () {
  "use strict";
  var SETTINGS_KEY = "mm_subway_settings_v15";
var LEGACY_KEYS = ["mm_subway_settings_v1", "mm_subway_settings", "mm_settings_v1", "money_mod_settings"];
  var THEME_KEY = "mm_subway_theme_v44";
  var IS_TOUCH = ("ontouchstart" in window) || (navigator.maxTouchPoints > 0) || /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent || "");
  var IS_LOW_END = IS_TOUCH || (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 4) || (navigator.deviceMemory && navigator.deviceMemory <= 4);
  var CAP_DPR = Math.min(window.devicePixelRatio || 1, IS_TOUCH ? 1.15 : (IS_LOW_END ? 1.25 : 1.5));
  var NUM_FONT = "'Lilita One', 'Rubik', sans-serif";
  var CYR_FONT = "'Rubik', system-ui, -apple-system, sans-serif";
  var COL_NUM_BASE = [255, 255, 255];
  var COL_STROKE_BASE = [30, 36, 56];
  var COL_NUM_GREEN = [92, 255, 118];
  var COL_STROKE_GREEN = [18, 92, 38];
  var COL_NUM_RED = [255, 76, 76];
  var COL_STROKE_RED = [102, 18, 24];
  var COL_NUM_GOLD = [255, 224, 62];
  var COL_STROKE_GOLD = [92, 48, 8];
  var COL_NUM_BLUE = [105, 210, 255];
  var COL_STROKE_BLUE = [16, 62, 108];
  var MM_RANK_NAME_MAP = {
    yutani: "shadow_k9", spike: "MaxVeloce", fresh: "alex.run", tricky: "KIRA_77",
    lucy: "nora_x", ninja: "GhostByte", brody: "dan_04", tagbot: "Vexor",
    tasha: "mila.sky", king: "leo_pro", jake: "Tyler99", frizzy: "zoe_dash",
    frank: "drift_m", zoe: "sky_runner"
  };
  var defaults = { startBalance: 1000, currency: "\u20bd", timerSec: 60, hoverboardCost: 100, lang: "ru" };
  var RANK_PLAYERS = [
    { name: "shadow_k9", score: 999999 },
    { name: "MaxVeloce", score: 810312 },
    { name: "alex.run",  score: 555555 },
    { name: "KIRA_77",   score: 345678 },
    { name: "nora_x",    score: 171110 },
    { name: "GhostByte", score: 123456 },
    { name: "dan_04",    score: 65900  },
    { name: "Vexor",     score: 15505  },
    { name: "mila.sky",  score: 1000   },
    { name: "leo_pro",   score: 500    }
  ];
  function loadSettings() {
    var raw = null;
    try {
      raw = localStorage.getItem(SETTINGS_KEY);
      if (!raw) { for (var i = 0; i < LEGACY_KEYS.length; i++) { raw = localStorage.getItem(LEGACY_KEYS[i]); if (raw) break; } }
      if (!raw) {
        for (var k = 0; k < localStorage.length; k++) {
          var kn = localStorage.key(k);
          if (kn && kn.indexOf("mm_") === 0 && kn.indexOf("theme") === -1) {
            var val = localStorage.getItem(kn);
            if (val && val.indexOf("startBalance") !== -1) { raw = val; break; }
          }
        }
      }
    } catch (e) {}
    var p = {};
    try { if (raw) p = JSON.parse(raw) || {}; } catch (e) {}
    var cur = typeof p.currency === "string" ? p.currency.slice(0, 6) : defaults.currency;
    if (cur === "\u0432\u201a\u0405") cur = "\u20bd";
    return {
      startBalance: Math.max(10, Math.round(Number(p.startBalance) > 0 ? Number(p.startBalance) : defaults.startBalance)),
      currency: cur,
      timerSec: Math.max(10, Math.round(Number(p.timerSec) >= 10 ? Number(p.timerSec) : defaults.timerSec)),
      hoverboardCost: Math.max(0, Math.round(Number(p.hoverboardCost) >= 0 ? Number(p.hoverboardCost) : defaults.hoverboardCost)),
      lang: (p.lang === "en" || p.lang === "ru") ? p.lang : defaults.lang
    };
  }
  function saveSettings(s) {
    try {
      var str = JSON.stringify(s);
      localStorage.setItem(SETTINGS_KEY, str);
      for (var i = 0; i < LEGACY_KEYS.length; i++) {
        if (localStorage.getItem(LEGACY_KEYS[i])) localStorage.setItem(LEGACY_KEYS[i], str);
      }
    } catch (e) {}
  }
  var STR = {
  ru: {
    settingsTitle: "Настройки",
    settingsSub: "НАСТРОЙКИ И ПРАВИЛА",
    langSection: "Язык / Language",
    balanceSection: "Баланс и валюта",
    currencyLabel: "Валюта, 0–6 символов (можно оставить пустой)",
    currencyPlaceholder: "Например: ₽ или USD",
    startBalanceLabel: "Стартовый баланс",
    boardCostLabel: "Стоимость ховерборда при двойном тапе (0 = бесплатно)",
    saveBtn: "Сохранить",
    savedMsg: "Сохранено. Новый баланс применится к следующему забегу.",
    nomPreview: "На рельсах (10% / 25% / 50% / 100%): ",
    howToEnd: "Как закончить раунд",
    ruleBlueTitle: "Синяя иконка — нажимайте",
    ruleBlueText: "Нажмите на иконку выхода сверху. Впереди на чистой полосе или на крыше поезда появится портал ВЫХОД — вбегите прямо в него.",
    ruleGrayTitle: "Серая иконка — подождите",
    ruleGrayText: "Пока она серая, новый выход не появится. Если вы пробежали выход, дождитесь, когда иконка снова станет синей, и нажмите ещё раз.",
    ruleFootPC: "На компьютере выход также можно вызвать клавишей C, когда иконка синяя.",
    ruleFootMobile: "На смартфоне управляйте свайпами (влево, вправо, вверх, вниз) и двойным тапом для ховерборда.",
    newRunBtn: "Новый забег",
    freeLabel: "Бесплатно",
    portalSign: "ВЫХОД",
    startPromptSinglePC: "Нажмите пробел, чтобы играть",
    startPromptSingleMob: "Нажмите на экран, чтобы играть",
    backTitle: "В меню",
    gearTitle: "Настройки",
    exitTitle: "Вызвать портал выхода (C)",
    boardTitle: "Стоимость ховерборда (двойной тап / Пробел)",
    pause: "ПАУЗА",
    menu: "Меню",
    resume: "ПРОДОЛЖИТЬ",
    goTitle: "ИГРА ОКОНЧЕНА",
    timeUpTitle: "ВРЕМЯ ВЫШЛО",
    goScore: "СЧЁТ",
    goBal: "БАЛАНС",
    topRun: "РЕЙТИНГ",
    you: "Вы",
    playAgain: "ИГРАТЬ",
    toMenu: "В МЕНЮ",
    classicTip: "Обычная версия (New York)",
    nyTip: "Новогодняя версия (Winter Holiday)"
  },
  en: {
    settingsTitle: "Settings",
    settingsSub: "SETTINGS & RULES",
    langSection: "Language / Язык",
    balanceSection: "Balance & Currency",
    currencyLabel: "Currency, 0–6 chars (can be left empty)",
    currencyPlaceholder: "e.g. $ or USD",
    startBalanceLabel: "Starting balance",
    boardCostLabel: "Hoverboard cost on double-tap (0 = free)",
    saveBtn: "Save",
    savedMsg: "Saved. New balance will apply on the next run.",
    nomPreview: "On tracks (10% / 25% / 50% / 100%): ",
    howToEnd: "How to finish a run",
    ruleBlueTitle: "Blue icon — tap it",
    ruleBlueText: "Tap the exit icon at the top. Ahead on a clear track or train roof an EXIT portal will await — run straight into it.",
    ruleGrayTitle: "Gray icon — wait",
    ruleGrayText: "While it is gray, a new exit cannot spawn. If you missed the exit, wait until the icon turns blue again and tap it.",
    ruleFootPC: "On PC you can also summon the exit with the C key when the icon is blue.",
    ruleFootMobile: "On mobile swipe left/right/up/down to move and double-tap the track for hoverboard.",
    newRunBtn: "New race",
    freeLabel: "Free",
    portalSign: "EXIT",
    startPromptSinglePC: "Press the space bar to play",
    startPromptSingleMob: "Tap screen to play",
    backTitle: "Back to menu",
    gearTitle: "Settings",
    exitTitle: "Summon exit portal (C)",
    boardTitle: "Hoverboard cost (double-tap / Space)",
    pause: "PAUSE",
    menu: "Menu",
    resume: "RESUME",
    goTitle: "GAME OVER",
    timeUpTitle: "TIME'S UP",
    goScore: "SCORE",
    goBal: "BALANCE",
    topRun: "TOP RUN",
    you: "You",
    playAgain: "PLAY",
    toMenu: "MAIN MENU",
    classicTip: "Classic Version (New York)",
    nyTip: "New Year Version (Winter Holiday)"
  }
};
  var state = {  exitDelayLeft: 0, exitCooldown: 0, portalGlow: null, portalBorn: 0, portalBaseY: 13.4, portalOnTrain: false,
  crashTs: 0, gameoverTimer: null, pausedBySettings: false,
    settings: loadSettings(),
    game: null, app: null, hooked: false,
    worldMatCtor: null,
    balCanvas: document.createElement("canvas"),
    balCacheKey: "", balLogicalW: 0, balLogicalH: 0, balBaselineY: 0, balCenterNormX: 0.5, lastBaseSize: 36,
    heroFlashTag: "base", heroFlashFill: null, heroFlashStroke: null, heroFlashStart: 0, heroFlashDur: 0,
    heroPopStart: -9999, heroPopPower: 0.14, heroShakeUntil: 0,
    lastHeroProj: null, lastHeroTopY: 0, syncedPose: null, smoothBalX: null, smoothBalY: null, hoverboardErrorUntil: 0, portalLastSafeCheckTs: 0, portalFloorY: 0,
    overlayRect: { left: 0, top: 0, width: window.innerWidth, height: window.innerHeight },
    frameVisible: true,
    balance: 1000, runBaseBalance: 1000, runScore: 0,
    isRunning: false, isPaused: false, settingsOpen: false, cashoutOpen: false, gameoverOpen: false,
    timeLeft: 60, elapsed: 0, lastFrameTs: 0, lastUiCleanTs: 0,
    deck: [], lastDeckKind: null, runPickupCounter: 0,
    pendingCoins: [], activePickups: [], activeStars: [],
    portalEntity: null, portalArrow: null, portalLaneX: 0, portalZ: 0,
    fx: [], fxCache: {}, texCache: {}, reskinnedMaps: {}, allReskinned: false, lastTexCheckTs: 0,
    lastHbTapTs: 0, readyNotified: false, uiMounted: false
  };
  state.balance = state.settings.startBalance;
  state.runBaseBalance = state.settings.startBalance;
  state.timeLeft = state.settings.timerSec;
  var balCtx = state.balCanvas.getContext("2d", { willReadFrequently: true });
    (function loadWinterFonts() {
    if (!document.getElementById("wm-lilita-font")) {
      var st = document.createElement("style");
      st.id = "wm-lilita-font";
      st.textContent =
        "@font-face{font-family:'Lilita One';font-style:normal;font-weight:400;font-display:swap;src:url('assets/font/lilita-one.woff2') format('woff2');}" +
        "@font-face{font-family:'Titan One';font-style:normal;font-weight:400;font-display:swap;src:url('assets/font/titan-one.woff2') format('woff2');}";
      document.head.appendChild(st);
    }
    if (!document.getElementById("wm-rubik-font")) {
      var l = document.createElement("link");
      l.id = "wm-rubik-font";
      l.rel = "stylesheet";
      l.href = "https://fonts.googleapis.com/css2?family=Rubik:wght@700;800&display=swap";
      document.head.appendChild(l);
    }
    if (document.fonts) {
      try {
        document.fonts.load("400 48px 'Lilita One'").then(function () { state.balCacheKey = ""; });
        document.fonts.load("400 50px 'Titan One'").then(function () { applyDesktopMenuProportions(state.game); });
        document.fonts.load("800 48px 'Rubik'").then(function () { state.balCacheKey = ""; });
        document.fonts.ready.then(function () { state.balCacheKey = ""; });
      } catch (e) {}
    }
  })();
    function tr(k) { return (STR[state.settings.lang] || STR.ru)[k] || k; }
  function formatInt(n) {
    if (!isFinite(n)) return "0";
    return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  }
  function fmtMoney(n) { var cur = (state.settings.currency || "").trim(); return cur ? (formatInt(n) + " " + cur) : formatInt(n); }
  function calcPercentAmount(base, pct) { return Math.max(1, Math.round(base * pct)); }
  function isAsciiText(s) { return !s || /^[\x20-\x7E]+$/.test(s); }
  function makeNumFont(sizePx) {
    return "400 " + Math.round(sizePx) + "px " + NUM_FONT;
  }
  function makeCurrencyFont(sizePx, curText) {
    if (isAsciiText(curText)) {
      return "400 " + Math.round(sizePx) + "px " + NUM_FONT;
    }
    return "800 " + Math.round(sizePx) + "px " + CYR_FONT;
  }
  function clamp255(v) { return v < 0 ? 0 : (v > 255 ? 255 : (v | 0)); }
  function getPIXI() { return window.__WM_PIXI || window.PIXI || null; }
  function lerpRgb(a, b, t) {
    var r = Math.round(a[0] + (b[0] - a[0]) * t);
    var g = Math.round(a[1] + (b[1] - a[1]) * t);
    var bl = Math.round(a[2] + (b[2] - a[2]) * t);
    return "rgb(" + r + "," + g + "," + bl + ")";
  }
  function measureSpacedText(c, text, spacing) {
    if (!text) return 0;
    var w = 0;
    for (var i = 0; i < text.length; i++) {
      w += c.measureText(text[i]).width;
      if (i < text.length - 1) w += spacing;
    }
    return w;
  }
  function drawSpacedText(c, text, x, y, spacing, isStroke) {
    if (!text) return;
    var cx = x;
    for (var i = 0; i < text.length; i++) {
      var ch = text[i];
      if (isStroke) c.strokeText(ch, cx, y);
      else c.fillText(ch, cx, y);
      cx += c.measureText(ch).width + spacing;
    }
  }
  function roundRectPath(c, x, y, w, h, r) {
    var rr = Math.min(r, w * 0.5, h * 0.5);
    c.beginPath();
    c.moveTo(x + rr, y);
    c.lineTo(x + w - rr, y);
    c.quadraticCurveTo(x + w, y, x + w, y + rr);
    c.lineTo(x + w, y + h - rr);
    c.quadraticCurveTo(x + w, y + h, x + w - rr, y + h);
    c.lineTo(x + rr, y + h);
    c.quadraticCurveTo(x, y + h, x, y + h - rr);
    c.lineTo(x, y + rr);
    c.quadraticCurveTo(x, y, x + rr, y);
    c.closePath();
  }
  function getEntPos(ent) {
    var b = ent && ent.body;
    return {
      x: (b && typeof b.x === "number") ? b.x : (Number(ent && ent.x) || 0),
      y: (b && typeof b.y === "number") ? b.y : (Number(ent && ent.y) || 0),
      z: (b && typeof b.z === "number") ? b.z : (Number(ent && ent.z) || 0),
      bottom: (b && typeof b.bottom === "number") ? b.bottom : (Number(ent && ent.y) || 0)
    };
  }
  function scanForWorldMatCtor(node, depth) {
    if (!node || typeof node !== "object" || depth > 8) return null;
    try {
      var m = node.view3d && node.view3d.material;
      if (m && typeof m.constructor === "function") {
        if ("customFog" in m || "bend" in m || (m.uniforms && ("uBend" in m.uniforms || "uFogDistance" in m.uniforms))) return m.constructor;
      }
      var ch = (node.container && node.container.children) || node.children;
      if (Array.isArray(ch)) {
        for (var i = 0; i < ch.length; i++) {
          var found = scanForWorldMatCtor(ch[i], depth + 1);
          if (found) return found;
        }
      }
    } catch (e) {}
    return null;
  }
  function getWorldMatCtor(hintEnt) {
    if (state.worldMatCtor) return state.worldMatCtor;
    var found = null;
    if (hintEnt) found = scanForWorldMatCtor(hintEnt, 0);
    if (!found && state.game && state.game.container && state.game.container.root) found = scanForWorldMatCtor(state.game.container.root, 0);
    if (!found && state.app && state.app.library && typeof state.app.library.getEntity === "function") {
      try { found = scanForWorldMatCtor(state.app.library.getEntity("currency_coin"), 0); } catch (e) {}
    }
    if (found) state.worldMatCtor = found;
    return found;
  }
  function acquireSharedWorldMat(tex, hintEnt, fallbackMat) {
    if (!tex) return fallbackMat || null;
    if (tex._wmSharedMat) return tex._wmSharedMat;
    try {
      if (fallbackMat) {
        fallbackMat.opacity = 1;
        tex._wmSharedMat = fallbackMat;
        return fallbackMat;
      }
      var WorldMat = getWorldMatCtor(hintEnt);
      if (WorldMat) {
        var mat = new WorldMat({ map: tex, diffuseMap: tex, customFog: false, rails: false });
        mat.opacity = 1;
        tex._wmSharedMat = mat;
        return mat;
      }
    } catch (e) {}
    return fallbackMat || null;
  }
  function configureWorldPlaneState(plane, noDepthTest) {
    if (!plane || !plane.view3d) return;
    plane.view3d.renderable = true;
    if (plane.view3d.state) {
      plane.view3d.state.blend = true;
      plane.view3d.state.depthTest = !noDepthTest;
      plane.view3d.state.culling = false;
      if ("depthMask" in plane.view3d.state) plane.view3d.state.depthMask = false;
    }
  }
  function ensurePlaneVisibleInScene(parentEnt, plane) {
    if (!plane) return;
    plane.visible = true;
    try {
      if (parentEnt && parentEnt.active === false) parentEnt.active = true;
      plane.active = true;
      if (plane._gc && plane.scene && Array.isArray(plane.scene._entitiesToRemove)) {
        var gci = plane.scene._entitiesToRemove.indexOf(plane);
        if (gci !== -1) plane.scene._entitiesToRemove.splice(gci, 1);
        plane._gc = false;
      }
      if (parentEnt && parentEnt.scene && !plane.scene && typeof parentEnt.scene.addToScene === "function") {
        parentEnt.scene.addToScene(plane);
      }
      var Tools = window.__WM_TOOLS;
      if (Tools && Tools.toggleRenderable) Tools.toggleRenderable(plane, true, true);
      if (plane.view3d) {
        plane.view3d.renderable = true;
        if (plane.view3d.material) plane.view3d.material.opacity = 1;
        if (plane.scene && plane.scene.view3d && plane.scene.view3d.layers) {
          var lyr = plane.view3d.layer || plane.scene.view3d.layers.getLayer(plane.view3d.layerId || "default");
          if (lyr) {
            if (!plane.view3d.layer) lyr.add(plane);
            else if (!plane.view3d.group && typeof lyr._onChange === "function") lyr._onChange(plane);
          }
        }
      }
    } catch (e) {}
  }
  function createWorldSpritePlane(w, h, tex, hintEnt, noDepthTest, poolKey) {
    var Tools = window.__WM_TOOLS;
    if (!Tools || typeof Tools.plane !== "function" || !tex) return null;
    if (!state.planePools) state.planePools = {};
    var pKey = poolKey ? (poolKey + "|" + Math.round(w * 10) + "x" + Math.round(h * 10) + (noDepthTest ? "|nd" : "")) : null;
    if (pKey && state.planePools[pKey] && state.planePools[pKey].length) {
      var arr = state.planePools[pKey];
      var reused = null;
      for (var pi = arr.length - 1; pi >= 0; pi--) {
        var cand = arr[pi];
        if (!cand || cand._destroyed) { arr.splice(pi, 1); continue; }
        // Переиспользуем только полностью отцеплённую от сцены плоскость (без отложенного _gc!)
        if (!cand._gc && !cand.scene && !cand.parent) {
          reused = arr.splice(pi, 1)[0];
          break;
        }
      }
      if (reused) {
        reused._wmInPool = false;
        reused.visible = true;
        reused.active = true;
        reused.x = 0; reused.y = 0; reused.z = 0;
        reused.rx = 0; reused.ry = 0; reused.rz = 0;
        if (reused.scale && typeof reused.scale.set === "function") reused.scale.set(1, 1, 1);
        try {
          if (Tools.toggleRenderable) Tools.toggleRenderable(reused, true, true);
          if (reused.view3d) {
            var sMat = acquireSharedWorldMat(tex, hintEnt, reused.view3d.material);
            if (sMat && reused.view3d.material !== sMat) reused.view3d.material = sMat;
            if (reused.view3d.material) reused.view3d.material.opacity = 1;
          }
          configureWorldPlaneState(reused, noDepthTest);
        } catch (e) {}
        return reused;
      }
    }
    var plane = Tools.plane(w, h, 0.999, tex);
    plane._wmVisual = true;
    plane._wmPoolKey = pKey;
    plane._wmInPool = false;
    plane.visible = true;
    plane.active = true;
    try {
      if (plane.view3d) {
        var mat = acquireSharedWorldMat(tex, hintEnt, plane.view3d.material);
        if (mat && plane.view3d.material !== mat) plane.view3d.material = mat;
        if (plane.view3d.material) plane.view3d.material.opacity = 1;
      }
      configureWorldPlaneState(plane, noDepthTest);
    } catch (e) {}
    return plane;
  }
  function releaseWorldSpritePlane(plane) {
    if (!plane || !plane._wmPoolKey || plane._wmInPool) return;
    if (!state.planePools) state.planePools = {};
    var arr = state.planePools[plane._wmPoolKey] || (state.planePools[plane._wmPoolKey] = []);
    if (arr.length < 48) {
      plane._wmInPool = true;
      arr.push(plane);
    }
  }
  var ASSETS = { wreath: null, star: null, firecracker: null };
  function loadImg(name, path) {
    var img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = function () { ASSETS[name] = img; rebuildLoadedSpriteTextures(name); };
    img.src = path + "?v=68";
  }
  loadImg("wreath", "assets/images/ny_wreath.png");
  loadImg("star", "assets/images/ny_star_x2.png");
  loadImg("firecracker", "assets/images/ny_firecracker.png");
  function rebuildLoadedSpriteTextures(name) {
    if (name === "firecracker" && state.texCache["div2"]) {
      drawDiv2ToCanvas(state.texCache["div2"].canvas);
      try { state.texCache["div2"].tex.baseTexture.update(); } catch (e) {}
    }
    if (name === "star" && state.texCache["star_x2"]) {
      drawStarX2ToCanvas(state.texCache["star_x2"].canvas);
      try { state.texCache["star_x2"].tex.baseTexture.update(); } catch (e) {}
    }
    if (name === "wreath") {
      var wKeys = ["portal_wreath", "wm_portal_wreath_v70", "wm_portal_wreath_v71"];
      for (var wi = 0; wi < wKeys.length; wi++) {
        var wk = wKeys[wi];
        if (state.texCache[wk]) {
          drawPortalWreathCanvas(state.texCache[wk].canvas);
          try { state.texCache[wk].tex.baseTexture.update(); } catch (e) {}
        }
      }
    }
  }
  function flipCopy(srcCnv, dstCnv) {
    var c = dstCnv.getContext("2d"), W = dstCnv.width, H = dstCnv.height;
    c.clearRect(0, 0, W, H);
    c.save();
    c.imageSmoothingEnabled = true;
    c.imageSmoothingQuality = "high";
    c.translate(0, H);
    c.scale(1, -1);
    c.drawImage(srcCnv, 0, 0, W, H);
    c.restore();
  }
  var tmpNomCnv = null, tmpFillCnv = null;
  function drawAddNominalCanvas(cnv, amount) {
    var W = cnv.width, H = cnv.height;
    if (!tmpNomCnv || tmpNomCnv.width !== W || tmpNomCnv.height !== H) {
      tmpNomCnv = document.createElement("canvas"); tmpNomCnv.width = W; tmpNomCnv.height = H;
      tmpFillCnv = document.createElement("canvas"); tmpFillCnv.width = W; tmpFillCnv.height = H;
    }
    var nc = tmpNomCnv.getContext("2d"), fc = tmpFillCnv.getContext("2d");
    nc.clearRect(0, 0, W, H); fc.clearRect(0, 0, W, H);
    var cx = W * 0.5, cy = H * 0.5;
    nc.save();
    nc.translate(cx, cy);
    nc.scale(1.45, 0.88);
    var greenGlow = nc.createRadialGradient(0, 0, 14, 0, 0, 142);
    greenGlow.addColorStop(0.00, "rgba(38, 204, 98, 0.44)");
    greenGlow.addColorStop(0.42, "rgba(24, 168, 76, 0.24)");
    greenGlow.addColorStop(0.74, "rgba(18, 128, 56, 0.08)");
    greenGlow.addColorStop(1.00, "rgba(14, 98, 44, 0.00)");
    nc.fillStyle = greenGlow;
    nc.beginPath(); nc.arc(0, 0, 142, 0, Math.PI * 2); nc.fill();
    nc.restore();
    var label = "+" + formatInt(amount);
    var fs = label.length <= 4 ? 128 : (label.length <= 6 ? 112 : (label.length <= 8 ? 96 : 80));
    var spacing = Math.max(2.5, fs * 0.036);
    nc.save();
    nc.font = makeNumFont(fs);
    nc.textAlign = "left"; nc.textBaseline = "middle"; nc.lineJoin = "round"; nc.miterLimit = 2;
    var tw = measureSpacedText(nc, label, spacing);
    var sx = cx - tw * 0.5;
    nc.save();
    nc.shadowColor = "rgba(8, 36, 18, 0.48)"; nc.shadowBlur = 7; nc.shadowOffsetY = 4;
    nc.lineWidth = 17; nc.strokeStyle = "#10632b";
    drawSpacedText(nc, label, sx, cy + 2.5, spacing, true);
    nc.restore();
    nc.lineWidth = 15; nc.strokeStyle = "#1a8a3d";
    drawSpacedText(nc, label, sx, cy, spacing, true);
    nc.restore();
    fc.save();
    fc.globalCompositeOperation = "source-over";
    fc.font = makeNumFont(fs);
    fc.textAlign = "left"; fc.textBaseline = "middle"; fc.lineJoin = "round";
    fc.fillStyle = "#ffffff";
    drawSpacedText(fc, label, sx, cy, spacing, false);
    fc.globalCompositeOperation = "source-atop";
    fc.fillStyle = "rgba(9, 88, 42, 0.86)";
    fc.translate(cx, cy);
    fc.rotate(-Math.PI / 6);
    var stripeH = Math.max(15, Math.round(fs * 0.165));
    var gapY = fs * 0.22;
    fc.fillRect(-W, -gapY - stripeH * 0.5, W * 2, stripeH);
    fc.fillRect(-W, gapY - stripeH * 0.5, W * 2, stripeH);
    fc.restore();
    nc.drawImage(tmpFillCnv, 0, 0);
    flipCopy(tmpNomCnv, cnv);
  }
  function drawDiv2ToCanvas(cnv) {
    var c = cnv.getContext("2d"), W = cnv.width, H = cnv.height;
    c.clearRect(0, 0, W, H); c.save();
    c.imageSmoothingEnabled = true; c.imageSmoothingQuality = "high";
    c.translate(0, H); c.scale(1, -1);
    if (ASSETS.firecracker) {
      var img = ASSETS.firecracker;
      var sc = Math.min((W * 0.94) / img.width, (H * 0.94) / img.height);
      var dw = img.width * sc, dh = img.height * sc;
      c.drawImage(img, (W - dw) * 0.5, (H - dh) * 0.5, dw, dh);
    } else {
      drawDiv2Shape(c, W * 0.5, H * 0.5, W / 260);
    }
    c.restore();
  }
  function drawStarX2ToCanvas(cnv) {
    var c = cnv.getContext("2d"), W = cnv.width, H = cnv.height;
    c.clearRect(0, 0, W, H); c.save();
    c.imageSmoothingEnabled = true; c.imageSmoothingQuality = "high";
    c.translate(0, H); c.scale(1, -1);
    if (ASSETS.star) {
      var img = ASSETS.star;
      var sc = Math.min((W * 0.94) / img.width, (H * 0.94) / img.height);
      var dw = img.width * sc, dh = img.height * sc;
      c.drawImage(img, (W - dw) * 0.5, (H - dh) * 0.5, dw, dh);
    } else {
      c.font = makeNumFont(180); c.textAlign = "center"; c.textBaseline = "middle";
      c.lineWidth = 22; c.strokeStyle = "#7c3b06"; c.strokeText("×2", W * 0.5, H * 0.5);
      c.fillStyle = "#ffe03e"; c.fillText("×2", W * 0.5, H * 0.5);
    }
    c.restore();
  }
    function drawStarGlowCanvas(cnv) {
    var c = cnv.getContext("2d");
    var w = cnv.width, h = cnv.height, cx = w * 0.5, cy = h * 0.5, r = cx - 2;
    c.clearRect(0, 0, w, h);
    var g = c.createRadialGradient(cx, cy, r * 0.1, cx, cy, r);
    g.addColorStop(0.00, "rgba(255, 214, 46, 0.50)");
    g.addColorStop(0.38, "rgba(245, 178, 22, 0.30)");
    g.addColorStop(0.70, "rgba(218, 136, 12, 0.10)");
    g.addColorStop(1.00, "rgba(188, 108, 8, 0.00)");
    c.fillStyle = g;
    c.beginPath(); c.arc(cx, cy, r, 0, Math.PI * 2); c.fill();
  }

  function ensureStarGlowAndNoSpin(ent) {
    if (!ent) return;
    if (typeof ent.rx === "number") ent.rx = 0;
    if (typeof ent.ry === "number") ent.ry = 0;
    if (typeof ent.rz === "number") ent.rz = 0;
    if (ent.view3d && ent.view3d.rotation && typeof ent.view3d.rotation.set === "function") {
      ent.view3d.rotation.set(0, 0, 0);
    }
    var baseY = ent._wmPlane ? ent._wmPlane.y : (ent._wmBaseY || 1.5);
    if (ent._wmPlane) {
      ent._wmPlane.rx = 0; ent._wmPlane.ry = 0; ent._wmPlane.rz = 0;
      if (ent._wmPlane.view3d && ent._wmPlane.view3d.rotation && typeof ent._wmPlane.view3d.rotation.set === "function") {
        ent._wmPlane.view3d.rotation.set(0, 0, 0);
      }
    }
    if (!ent._wmStarGlow) {
      var glowTex = getCachedTex("wm_star_glow_v70", 128, 128, drawStarGlowCanvas, 0);
      var gp = createWorldSpritePlane(17.5, 17.5, glowTex, ent, false, "wm_star_glow");
      if (gp) {
        gp.x = 0; gp.y = baseY; gp.z = -1.8;
        gp.rx = 0; gp.ry = 0; gp.rz = 0;
        try {
          if (typeof ent.addChild === "function") ent.addChild(gp);
          ent._wmStarGlow = gp;
          ensurePlaneVisibleInScene(ent, gp);
          gp.x = 0; gp.y = baseY; gp.z = -1.8;
        } catch (e) {}
      }
    } else {
      ent._wmStarGlow.y = baseY;
      ent._wmStarGlow.z = -1.8;
      ent._wmStarGlow.rx = 0; ent._wmStarGlow.ry = 0; ent._wmStarGlow.rz = 0;
      if (ent._wmStarGlow.view3d && ent._wmStarGlow.view3d.rotation && typeof ent._wmStarGlow.view3d.rotation.set === "function") {
        ent._wmStarGlow.view3d.rotation.set(0, 0, 0);
      }
    }
  }
  function drawPortalWreathCanvas(cnv) {
    var c = cnv.getContext("2d"), W = cnv.width, H = cnv.height;
    c.clearRect(0, 0, W, H); c.save();
    c.imageSmoothingEnabled = true; c.imageSmoothingQuality = "high";
    c.translate(0, H); c.scale(1, -1);
    if (ASSETS.wreath && ASSETS.wreath.naturalWidth > 0) {
      var img = ASSETS.wreath;
      var pad = 0.05;
      c.drawImage(img, 0, 0, img.width, img.height, W * pad, H * pad, W * (1 - pad * 2), H * (1 - pad * 2));
    } else {
      var sc = W / 512;
      c.scale(sc, sc);
      c.save();
      c.translate(256, 88);
      c.beginPath();
      c.moveTo(-24, -56); c.lineTo(24, -56); c.lineTo(24, -4); c.lineTo(58, -4);
      c.lineTo(0, 58); c.lineTo(-58, -4); c.lineTo(-24, -4); c.closePath();
      c.lineJoin = "round"; c.lineWidth = 10; c.strokeStyle = "#0b3d18"; c.stroke();
      c.fillStyle = "#3fe04d"; c.fill();
      c.restore();
      var g = c.createRadialGradient(256, 305, 20, 256, 305, 190);
      g.addColorStop(0, "#fef9c3"); g.addColorStop(0.55, "#4ade80"); g.addColorStop(1, "#15803d");
      c.fillStyle = g; c.beginPath(); c.arc(256, 305, 190, 0, Math.PI * 2); c.fill();
      c.lineWidth = 14; c.strokeStyle = "#fde047"; c.stroke();
      var signText = tr("portalSign");
      c.font = isAsciiText(signText) ? makeNumFont(88) : "800 78px " + CYR_FONT;
      c.textAlign = "center"; c.textBaseline = "middle"; c.lineJoin = "round";
      c.lineWidth = 16; c.strokeStyle = "#052e16"; c.strokeText(signText, 256, 305);
      c.fillStyle = "#d9f99d"; c.fillText(signText, 256, 305);
    }
    c.restore();
  }
  function drawPortalArrowCanvas(cnv) {
    var c = cnv.getContext("2d"), W = cnv.width, H = cnv.height;
    c.clearRect(0, 0, W, H); c.save();
    c.imageSmoothingEnabled = true; c.imageSmoothingQuality = "high";
    c.translate(0, H); c.scale(1, -1);
    if (ASSETS.wreath) {
      var img = ASSETS.wreath;
      c.drawImage(img, Math.floor(img.width * 0.28), 0, Math.floor(img.width * 0.44), Math.floor(img.height * 0.315), W * 0.08, H * 0.04, W * 0.84, H * 0.92);
    }
    c.restore();
  }
  function prewarmWinterTextures() {
    try {
      var base = Math.round(state.runBaseBalance || state.settings.startBalance || 1000);
      var pcts = [0.10, 0.25, 0.50, 1.00];
      for (var i = 0; i < pcts.length; i++) {
        (function (amt) {
          getCachedTex("add_" + amt, 512, 256, function (cnv) { drawAddNominalCanvas(cnv, amt); }, amt);
        })(calcPercentAmount(base, pcts[i]));
      }
      getCachedTex("div2", 512, 512, drawDiv2ToCanvas, 0);
      getCachedTex("star_x2", 512, 512, drawStarX2ToCanvas, 0);
      getCachedTex("wm_star_glow_v70", 128, 128, drawStarGlowCanvas, 0);
    } catch (e) {}
  }
  function getCachedTex(key, w, h, drawFn, metaAmount) {
    if (state.texCache[key]) return state.texCache[key].tex;
    var PIXI = getPIXI();
    if (!PIXI || !PIXI.Texture) return null;
    var cnv = document.createElement("canvas");
    cnv.width = w; cnv.height = h;
    drawFn(cnv);
    var tex = PIXI.Texture.from(cnv);
    state.texCache[key] = { canvas: cnv, tex: tex, amount: metaAmount || 0 };
    return tex;
  }
  function drawDiv2Shape(c, cx, cy, scale) {
    c.save();
    c.translate(cx, cy);
    c.scale(scale, scale);
    var barX = -76, barY = -9, barW = 62, barH = 22, barR = 8;
    var dotX = -58, dotW = 25, dotH = 23, dotR = 8;
    var topDotY = -46, botDotY = 26, twoX = 35, twoY = 5;
    c.font = makeNumFont(164);
    c.textAlign = "center"; c.textBaseline = "middle"; c.lineJoin = "round"; c.miterLimit = 2;
    c.save();
    c.shadowColor = "rgba(0, 0, 0, 0.42)"; c.shadowBlur = 6; c.shadowOffsetY = 4;
    c.lineWidth = 23; c.strokeStyle = "#ffffff";
    roundRectPath(c, barX, barY, barW, barH, barR); c.stroke();
    roundRectPath(c, dotX, topDotY, dotW, dotH, dotR); c.stroke();
    roundRectPath(c, dotX, botDotY, dotW, dotH, dotR); c.stroke();
    c.strokeText("2", twoX, twoY);
    c.restore();
    c.lineWidth = 23; c.strokeStyle = "#ffffff";
    roundRectPath(c, barX, barY, barW, barH, barR); c.stroke();
    roundRectPath(c, dotX, topDotY, dotW, dotH, dotR); c.stroke();
    roundRectPath(c, dotX, botDotY, dotW, dotH, dotR); c.stroke();
    c.strokeText("2", twoX, twoY);
    var dg = c.createLinearGradient(0, -66, 0, 66);
    dg.addColorStop(0, "#ff483e"); dg.addColorStop(0.55, "#fc342b"); dg.addColorStop(1, "#e8221b");
    c.fillStyle = dg;
    roundRectPath(c, barX, barY, barW, barH, barR); c.fill();
    roundRectPath(c, dotX, topDotY, dotW, dotH, dotR); c.fill();
    roundRectPath(c, dotX, botDotY, dotW, dotH, dotR); c.fill();
    c.fillText("2", twoX, twoY);
    c.restore();
  }
  function getFxSprite(kind, text, size) {
    var key = kind + "|" + text + "|" + size;
    if (state.fxCache[key]) return state.fxCache[key];
    var cnv = document.createElement("canvas");
    var c = cnv.getContext("2d");
    var scale = IS_TOUCH ? 1.25 : 1.5;
    var pad = 20, lw, lh;
    if (kind === "div2") {
      lw = Math.ceil(size * 2.15 + pad * 2);
      lh = Math.ceil(size * 1.55 + pad * 2);
      cnv.width = Math.ceil(lw * scale); cnv.height = Math.ceil(lh * scale);
      c.scale(scale, scale);
      drawDiv2Shape(c, lw / 2, lh / 2, size / 164);
    } else {
      c.font = makeNumFont(size);
      var tw = c.measureText(text).width;
      lw = Math.ceil(tw + pad * 2.4);
      lh = Math.ceil(size * 1.5 + pad * 2);
      cnv.width = Math.ceil(lw * scale); cnv.height = Math.ceil(lh * scale);
      c.scale(scale, scale);
      c.font = makeNumFont(size);
      c.textAlign = "center"; c.textBaseline = "middle"; c.lineJoin = "round"; c.miterLimit = 2;
      var cx = lw / 2, cy = lh / 2;
      if (kind === "mul2") {
        c.lineWidth = Math.max(5, size * 0.17);
        c.strokeStyle = "rgba(42, 20, 4, 0.55)"; c.strokeText(text, cx, cy + 3);
        c.strokeStyle = "#5c3008"; c.strokeText(text, cx, cy);
        var mg = c.createLinearGradient(0, cy - size * 0.5, 0, cy + size * 0.5);
        mg.addColorStop(0, "#fff066"); mg.addColorStop(0.55, "#ffd026"); mg.addColorStop(1, "#f59e0b");
        c.fillStyle = mg; c.fillText(text, cx, cy);
      } else {
        c.lineWidth = Math.max(4.5, size * 0.17);
        c.strokeStyle = "#10632b"; c.strokeText(text, cx, cy + 3);
        c.strokeStyle = "#1a8a3d"; c.strokeText(text, cx, cy);
        c.fillStyle = "#ffffff"; c.fillText(text, cx, cy);
      }
    }
    var sp = { canvas: cnv, w: lw, h: lh };
    state.fxCache[key] = sp;
    return sp;
  }
  function getFx3DTex(kind, text, size) {
    var key = "fx3d_" + kind + "_" + text + "_" + size;
    if (state.texCache[key]) return state.texCache[key];
    var PIXI = getPIXI();
    if (!PIXI || !PIXI.Texture) return null;
    var sp = getFxSprite(kind, text, size);
    var cnv = document.createElement("canvas");
    cnv.width = sp.canvas.width; cnv.height = sp.canvas.height;
    flipCopy(sp.canvas, cnv);
    var tex = PIXI.Texture.from(cnv);
    var entry = { tex: tex, w: sp.w, h: sp.h };
    state.texCache[key] = entry;
    return entry;
  }
  function addScreenFX(opts) {
    try {
      var sp = getFxSprite(opts.kind, opts.text, opts.size || 38);
      var highRise = Math.round(Math.max(110, state.lastBaseSize * 3.1));
      state.fx.push({
        sprite: sp,
        born: performance.now(),
        life: opts.life || 520,
        rise: opts.rise || highRise
      });
      if (state.fx.length > 8) state.fx.shift();
    } catch (e) {}
  }
  function drawScreenFX2D(now) {
    if (!overlayCtx || !state.lastHeroProj || !state.fx.length) return;
    overlayCtx.save();
    for (var i = state.fx.length - 1; i >= 0; i--) {
      var fx = state.fx[i];
      if (!fx || !fx.sprite) { state.fx.splice(i, 1); continue; }
      var age = now - fx.born;
      if (age >= fx.life) { state.fx.splice(i, 1); continue; }
      var t = age / fx.life;
      var easeOut = 1 - Math.pow(1 - t, 2.2);
      var alpha = Math.max(0, 1 - Math.pow(t, 1.35));
      var popScale = t < 0.2 ? 0.88 + (t / 0.2) * 0.18 : 1.06 - ((t - 0.2) / 0.8) * 0.04;
      var x = state.lastHeroProj.x;
      var y = state.lastHeroTopY - easeOut * fx.rise;
      var dw = fx.sprite.w * popScale;
      var dh = fx.sprite.h * popScale;
      overlayCtx.globalAlpha = alpha;
      overlayCtx.drawImage(fx.sprite.canvas, x - dw * 0.5, y - dh * 0.5, dw, dh);
    }
    overlayCtx.restore();
  }
  function flashHero(tag, fillRgb, strokeRgb, ms, popPower, shake) {
    var now = performance.now();
    state.heroFlashTag = tag;
    state.heroFlashFill = fillRgb;
    state.heroFlashStroke = strokeRgb;
    state.heroFlashStart = now;
    state.heroFlashDur = ms || 520;
    if (popPower) { state.heroPopStart = now; state.heroPopPower = popPower; }
    if (shake) state.heroShakeUntil = now + 260;
  }
  function setNodeScale(node, sc) {
    if (!node) return;
    if (typeof node.sx === "number") { node.sx = sc; node.sy = sc; }
    else if (node.scale && typeof node.scale.set === "function") { node.scale.set(sc, sc, 1); }
    else if (node.view3d && node.view3d.scale && typeof node.view3d.scale.set === "function") { node.view3d.scale.set(sc, sc, 1); }
  }
  function getWinterCameraPose(game, hx, hy, hz, noShake) {
    var camY = (game && game.hero && game.hero.player && typeof game.hero.player.cameraY === "number")
      ? game.hero.player.cameraY
      : hy;
    var pose = { x: hx * 0.75, y: camY + 33.8, z: hz + 33, rx: -0.375, ry: 0, fov: 68 };
    var rig = game && game.camera && game.camera.rig;
    if (rig) {
      var tunY = rig._tunnel ? rig._tunnel.y : 0;
      var tunRx = rig._tunnel ? rig._tunnel.rx : 0;
      var shX = noShake ? 0 : (rig.x || 0);
      var shY = noShake ? 0 : (rig.y || 0);
      pose.x = (rig.mainX || 0) + (rig.idleX || 0) + shX;
      pose.y = (rig.mainY || 0) + (rig.idleY || 0) + tunY + shY;
      pose.z = (rig.mainZ || 0) + (rig.idleZ || 0);
      pose.rx = (rig.mainRotX || 0) + (rig.idleRotX || 0) + tunRx;
      pose.ry = (rig.mainRotY || 0) + (rig.idleRotY || 0);
      if (typeof rig.fov === "number" && rig.fov > 10 && rig.fov < 160) pose.fov = rig.fov;
      return pose;
    }
    var cam = game && game.camera;
    if (cam) {
      var cObj = cam.camera || cam;
      if (typeof cObj.x === "number" && isFinite(cObj.x)) pose.x = cObj.x;
      if (typeof cObj.y === "number" && isFinite(cObj.y)) pose.y = cObj.y;
      if (typeof cObj.z === "number" && isFinite(cObj.z)) pose.z = cObj.z;
      if (typeof cObj.rx === "number" && isFinite(cObj.rx)) pose.rx = cObj.rx;
      if (typeof cObj.ry === "number" && isFinite(cObj.ry)) pose.ry = cObj.ry;
      if (typeof cObj.fov === "number" && cObj.fov > 10 && cObj.fov < 160) pose.fov = cObj.fov;
    }
    return pose;
  }

  function getWinterViewProjElements(game) {
    try {
      var camComp = game && game.view3d && game.view3d.camera && game.view3d.camera.camera;
      if (camComp && camComp.viewProjection && camComp.viewProjection.elements && camComp.viewProjection.elements.length === 16) {
        var el = camComp.viewProjection.elements;
        if (isFinite(el[0]) && isFinite(el[5]) && (el[0] !== 0 || el[5] !== 0)) return el;
      }
    } catch (e) {}
    return null;
  }

  function project3DToScreen(wx, wy, wz, cam, w, h, game) {
    var bx = (game && typeof game.bendX === "number" && isFinite(game.bendX)) ? game.bendX : 0;
    var by = (game && typeof game.bendY === "number" && isFinite(game.bendY)) ? game.bendY : 0;
    var m = getWinterViewProjElements(game);
    if (m) {
      var cx = m[0] * wx + m[4] * wy + m[8] * wz + m[12];
      var cy = m[1] * wx + m[5] * wy + m[9] * wz + m[13];
      var cw = m[3] * wx + m[7] * wy + m[11] * wz + m[15];
      if (cw <= 1.0) return null;
      var z2 = cw * cw;
      cx += z2 * bx;
      cy += z2 * by;
      var ndcX = cx / cw;
      var ndcY = cy / cw;
      return {
        x: (ndcX * 0.5 + 0.5) * w,
        y: (0.5 - ndcY * 0.5) * h,
        depth: cw
      };
    }
    var dx = wx - cam.x;
    var dy = wy - cam.y;
    var dz = wz - cam.z;
    if (cam.ry) {
      var cyr = Math.cos(-cam.ry), syr = Math.sin(-cam.ry);
      var nx = dx * cyr + dz * syr;
      var nz = -dx * syr + dz * cyr;
      dx = nx; dz = nz;
    }
    var cxr = Math.cos(-cam.rx), sxr = Math.sin(-cam.rx);
    var yCam = dy * cxr - dz * sxr;
    var zCam = dy * sxr + dz * cxr;
    var depth = -zCam;
    if (depth <= 2) return null;

    var f = 1 / Math.tan((cam.fov * Math.PI) / 360);
    var aspect = w / Math.max(1, h);
    var clipX = dx * (f / aspect) + depth * depth * bx;
    var clipY = yCam * f + depth * depth * by;
    var ndcX2 = clipX / depth;
    var ndcY2 = clipY / depth;
    return {
      x: (ndcX2 * 0.5 + 0.5) * w,
      y: (0.5 - ndcY2 * 0.5) * h,
      depth: depth
    };
  }

  function ensureBalanceSprite2D(numText, curText, rawBaseSize, maxW, flashStep, isRedFlash, numFill, numStroke) {
    var key =
      numText + "|" + curText + "|" + Math.round(rawBaseSize) + "|" + Math.round(maxW) + "|" +
      state.heroFlashTag + "|" + flashStep;
    if (state.balCacheKey === key) return;
    state.balCacheKey = key;

    var baseSize = rawBaseSize;
    var curSize = baseSize * 0.58;
    var numSpacing = Math.max(1.2, baseSize * 0.042);
    var curSpacing = Math.max(1.0, curSize * 0.042);

    balCtx.font = makeNumFont(baseSize);
    var numW = measureSpacedText(balCtx, numText, numSpacing);
    var gap = curText ? Math.round(baseSize * 0.17) : 0;
    balCtx.font = makeCurrencyFont(curSize, curText);
    var curW = curText ? measureSpacedText(balCtx, curText, curSpacing) : 0;
    var totalW = numW + gap + curW;

    if (totalW > maxW && totalW > 0) {
      var fit = maxW / totalW;
      baseSize *= fit;
      curSize *= fit;
      numSpacing *= fit;
      curSpacing *= fit;
      balCtx.font = makeNumFont(baseSize);
      numW = measureSpacedText(balCtx, numText, numSpacing);
      gap = curText ? Math.round(baseSize * 0.17) : 0;
      balCtx.font = makeCurrencyFont(curSize, curText);
      curW = curText ? measureSpacedText(balCtx, curText, curSpacing) : 0;
      totalW = numW + gap + curW;
    }

    state.lastBaseSize = baseSize;
    var padX = Math.ceil(baseSize * 0.50);
    var padTop = Math.ceil(baseSize * 0.32);
    var padBot = Math.ceil(baseSize * 0.38);
    var lw = Math.ceil((totalW + padX * 2) / 4) * 4;
    var lh = Math.ceil((baseSize * 1.05 + padTop + padBot) / 4) * 4;
    var dpr = CAP_DPR;

    var pw = Math.max(4, Math.round(lw * dpr));
    var ph = Math.max(4, Math.round(lh * dpr));
    if (state.balCanvas.width !== pw || state.balCanvas.height !== ph) {
      state.balCanvas.width = pw;
      state.balCanvas.height = ph;
    }

    balCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    balCtx.clearRect(0, 0, lw, lh);
    balCtx.textBaseline = "alphabetic";
    balCtx.textAlign = "left";
    balCtx.lineJoin = "round";
    balCtx.miterLimit = 2;

    var startX = padX;
    var baseY = padTop + baseSize * 0.92;
    var shadowDy = Math.max(2, Math.round(baseSize * 0.075));
    var strokeW = Math.max(4.0, baseSize * 0.13);

    balCtx.font = makeNumFont(baseSize);
    balCtx.lineWidth = strokeW;
    balCtx.strokeStyle = "rgba(12, 16, 30, 0.52)";
    drawSpacedText(balCtx, numText, startX, baseY + shadowDy, numSpacing, true);
    balCtx.strokeStyle = numStroke;
    drawSpacedText(balCtx, numText, startX, baseY, numSpacing, true);
    balCtx.fillStyle = numFill;
    drawSpacedText(balCtx, numText, startX, baseY, numSpacing, false);

    if (curText) {
      var curX = startX + numW + gap;
      var curY = baseY - baseSize * 0.04;
      var curStrokeW = Math.max(3.0, curSize * 0.16);
      var curStrokeCol = isRedFlash ? "rgb(102,18,24)" : "#4a2708";

      balCtx.font = makeCurrencyFont(curSize, curText);
      balCtx.lineWidth = curStrokeW;
      balCtx.strokeStyle = "rgba(30, 14, 4, 0.45)";
      drawSpacedText(balCtx, curText, curX, curY + shadowDy, curSpacing, true);
      balCtx.strokeStyle = curStrokeCol;
      drawSpacedText(balCtx, curText, curX, curY, curSpacing, true);

      if (isRedFlash) {
        balCtx.fillStyle = "#ff4c4c";
      } else {
        var cg = balCtx.createLinearGradient(0, curY - curSize, 0, curY);
        cg.addColorStop(0, "#ffe854");
        cg.addColorStop(0.55, "#ffc824");
        cg.addColorStop(1, "#f5a012");
        balCtx.fillStyle = cg;
      }
      drawSpacedText(balCtx, curText, curX, curY, curSpacing, false);
    }

    state.balLogicalW = lw;
    state.balLogicalH = lh;
    state.balBaselineY = baseY;
    if (!state.balInkCenterCache) state.balInkCenterCache = {};
    var inkKey = numText + "|" + curText + "|" + Math.round(rawBaseSize) + "|" + Math.round(maxW) + "|" + pw;
    var mmCx = state.balInkCenterCache[inkKey];
    if (typeof mmCx !== "number") {
      mmCx = (padX + totalW * 0.5) / lw;
      try {
        var mmImg = balCtx.getImageData(0, 0, pw, ph).data, mmMinX = pw, mmMaxX = -1;
        for (var mmY = 0; mmY < ph; mmY++) {
          var mmRow = mmY * pw * 4;
          for (var mmX = 0; mmX < pw; mmX++) {
            if (mmImg[mmRow + mmX * 4 + 3] >= 48) {
              if (mmX < mmMinX) mmMinX = mmX;
              if (mmX > mmMaxX) mmMaxX = mmX;
            }
          }
        }
        if (mmMaxX >= mmMinX) mmCx = ((mmMinX + mmMaxX + 1) * 0.5) / pw;
      } catch (e) {}
      if (Object.keys(state.balInkCenterCache).length > 120) state.balInkCenterCache = {};
      state.balInkCenterCache[inkKey] = mmCx;
    }
    state.balCenterNormX = mmCx;
  }

  function captureSyncedBalancePose(game) {
    // Живой расчёт выполняется напрямую из hero.body и camera.rig в drawHeroBalance2D (1-в-1 с обычной версией без отставания)
  }

  function drawHeroBalance2D(game, w, h, now, dt) {
    if (!overlayCtx || !game || !game.hero || !game.hero.body) return;
    var show = !!(state.isRunning && !state.cashoutOpen && !state.gameoverOpen);
    if (!show) return;

    var hero = game.hero;
    var b = hero.body;
    var wt = hero.transform && hero.transform.worldTransform && hero.transform.worldTransform.elements;
    var hx = (wt && wt.length === 16 && isFinite(wt[12])) ? wt[12] : ((typeof hero.x === "number" && isFinite(hero.x)) ? hero.x : ((typeof b.x === "number" && isFinite(b.x)) ? b.x : 0));
    var bottomY = (typeof b.bottom === "number" && isFinite(b.bottom))
      ? b.bottom
      : ((typeof b.y === "number" && isFinite(b.y)) ? b.y : (Number(hero.y) || 0));
    var hz = (wt && wt.length === 16 && isFinite(wt[14])) ? wt[14] : ((typeof hero.z === "number" && isFinite(hero.z)) ? hero.z : ((typeof b.z === "number" && isFinite(b.z)) ? b.z : 0));
    var heroH = (typeof b.height === "number" && b.height > 0) ? b.height : 11;
    var itemExtraY = 0;
    try {
      if (hero.jetpack && typeof hero.jetpack.isOn === "function" && hero.jetpack.isOn()) itemExtraY = Math.max(itemExtraY, 1.5);
      if (hero.pogo && typeof hero.pogo.isOn === "function" && hero.pogo.isOn()) itemExtraY = Math.max(itemExtraY, 2.0);
      if (hero.hoverboard && typeof hero.hoverboard.isOn === "function" && hero.hoverboard.isOn()) itemExtraY = Math.max(itemExtraY, 1.6);
      if (hero.sneakers && typeof hero.sneakers.isOn === "function" && hero.sneakers.isOn()) itemExtraY = Math.max(itemExtraY, 0.75);
      if (hero.magnet && typeof hero.magnet.isOn === "function" && hero.magnet.isOn()) itemExtraY = Math.max(itemExtraY, 0.45);
    } catch (eItem) {}
    var targetHeadOff = Math.max(6.2, heroH - 0.10) + itemExtraY;
    var safeDt = Math.min(0.05, Math.max(0.001, dt || 0.016));
    if (typeof state.smoothHeadOff !== "number" || !isFinite(state.smoothHeadOff)) state.smoothHeadOff = targetHeadOff;
    state.smoothHeadOff += (targetHeadOff - state.smoothHeadOff) * (1 - Math.exp(-safeDt * 18));
    var headY = bottomY + state.smoothHeadOff;

    var cam = getWinterCameraPose(game, hx, bottomY, hz, false);
    var proj = project3DToScreen(hx, headY, hz, cam, w, h, game);
    if (!proj) return;

    var numText = formatInt(state.balance);
    var curText = (state.settings.currency || "").trim();
    var isPortrait = h > w;
    var rawBaseSize = isPortrait
      ? Math.max(26, Math.min(40, w * 0.088))
      : Math.max(32, Math.min(48, Math.min(w, h) * 0.086));

    var numFill = "rgb(255,255,255)";
    var numStroke = "rgb(30,36,56)";
    var isRedFlash = false;
    var flashStep = 0;

    if (state.heroFlashFill && state.heroFlashStroke && state.heroFlashDur > 0) {
      var fAge = now - state.heroFlashStart;
      if (fAge < state.heroFlashDur) {
        var hold = state.heroFlashDur * 0.45;
        var blend = fAge <= hold ? 0 : (fAge - hold) / (state.heroFlashDur - hold);
        flashStep = 1 + Math.round(blend * 8);
        var qBlend = (flashStep - 1) / 8;
        numFill = lerpRgb(state.heroFlashFill, COL_NUM_BASE, qBlend);
        numStroke = lerpRgb(state.heroFlashStroke, COL_STROKE_BASE, qBlend);
        if (state.heroFlashFill[0] > 200 && state.heroFlashFill[1] < 120) isRedFlash = true;
      } else {
        state.heroFlashFill = null;
        state.heroFlashStroke = null;
        state.heroFlashTag = "base";
      }
    }

    ensureBalanceSprite2D(numText, curText, rawBaseSize, w * 0.84, flashStep, isRedFlash, numFill, numStroke);

    var scaleBoost = 1;
    var popAge = now - state.heroPopStart;
    if (popAge >= 0 && popAge < 240) {
      scaleBoost = 1 + state.heroPopPower * Math.sin((popAge / 240) * Math.PI);
    }
    var shakeX = now < state.heroShakeUntil ? Math.sin(now * 0.068) * 5 : 0;

    var drawW = state.balLogicalW * scaleBoost;
    var drawH = state.balLogicalH * scaleBoost;
    var targetX = proj.x - state.lastBaseSize * 0.34;
    var targetY = Math.max(state.lastBaseSize + 12, Math.min(h - 10, proj.y));
    if (typeof state.smoothBalX !== "number" || !isFinite(state.smoothBalX) || Math.abs(targetX - state.smoothBalX) > w * 0.35) {
      state.smoothBalX = targetX;
      state.smoothBalY = targetY;
    } else {
      var aX = 1 - Math.exp(-safeDt * 42);
      var aY = 1 - Math.exp(-safeDt * 28);
      state.smoothBalX += (targetX - state.smoothBalX) * aX;
      state.smoothBalY += (targetY - state.smoothBalY) * aY;
    }
    var baseY = state.smoothBalY;
    var dx = state.smoothBalX - drawW * (typeof state.balCenterNormX === "number" ? state.balCenterNormX : 0.5) + shakeX;
    if (isPortrait) {
      var minDx = 4 - drawW * 0.14;
      var maxDx = w - drawW * 0.86 - 4;
      if (maxDx > minDx) dx = Math.max(minDx, Math.min(maxDx, dx));
    }
    var dy = baseY - state.balBaselineY * scaleBoost;

    overlayCtx.drawImage(state.balCanvas, dx, dy, drawW, drawH);
    state.lastHeroProj = { x: state.smoothBalX, y: baseY - state.lastBaseSize * 0.5 };
    state.lastHeroTopY = baseY - state.lastBaseSize * 0.92;
  }

  function updateBalanceAndFx3D(game, now) {
    try {
      if (state.balPlane) {
        state.balPlane.visible = false;
        if (state.balPlane.view3d) state.balPlane.view3d.renderable = false;
      }
      var show = !!(game && game.hero && (state.isRunning || state.cashoutOpen) && !state.gameoverOpen);
      if (!show) {
        for (var ci = state.fx.length - 1; ci >= 0; ci--) {
          var cfx = state.fx[ci];
          if (cfx && cfx.plane) {
            cfx.plane.visible = false;
            if (cfx.plane.view3d) cfx.plane.view3d.renderable = false;
            try { game.removeChild(cfx.plane); } catch (e) {}
          }
          state.fx.splice(ci, 1);
        }
        return;
      }
      var hero = game.hero, hp = getEntPos(hero);
      var hx = (typeof hero.x === "number" && isFinite(hero.x)) ? hero.x : hp.x;
      var hy = (hero.body && typeof hero.body.bottom === "number" && isFinite(hero.body.bottom))
        ? hero.body.bottom : ((typeof hero.y === "number" && isFinite(hero.y)) ? hero.y : hp.bottom);
      var hz = (typeof hero.z === "number" && isFinite(hero.z)) ? hero.z : hp.z;
      var heroH = (hero.body && typeof hero.body.height === "number" && hero.body.height > 0) ? hero.body.height : 11;
      var headOffset = heroH < 7 ? 7.8 : 11.8;
      for (var fi = state.fx.length - 1; fi >= 0; fi--) {
        var fx = state.fx[fi];
        if (!fx || !fx.plane) { state.fx.splice(fi, 1); continue; }
        var age = now - fx.born;
        if (age >= fx.life) {
          fx.plane.visible = false;
          if (fx.plane.view3d) fx.plane.view3d.renderable = false;
          try { game.removeChild(fx.plane); } catch (e) {}
          state.fx.splice(fi, 1);
          continue;
        }
        if (hy > fx.baseY) fx.baseY = hy;
        var t = age / fx.life, easeOut = 1 - Math.pow(1 - t, 2.2), alpha = Math.max(0, 1 - Math.pow(t, 1.35));
        var popScale = t < 0.2 ? 0.88 + (t / 0.2) * 0.18 : 1.06 - ((t - 0.2) / 0.8) * 0.04;
        fx.plane.x = hx;
        fx.plane.y = fx.baseY + headOffset + 3.8 + easeOut * fx.rise3d;
        fx.plane.z = hz + 0.3;
        setNodeScale(fx.plane, popScale);
        if (fx.plane.view3d && fx.plane.view3d.material) {
          fx.plane.view3d.material.opacity = alpha;
          if (fx.plane.view3d.material.uniforms && "uAlpha" in fx.plane.view3d.material.uniforms) fx.plane.view3d.material.uniforms.uAlpha = alpha;
        }
        if ("alpha" in fx.plane) fx.plane.alpha = alpha;
      }
    } catch (e) {}
  }

  function grain(x, y) {
    var n = Math.sin(x * 12.9898 + y * 78.233) * 43758.5453;
    return (n - Math.floor(n)) - 0.5;
  }
  function buildHolidayTextureCanvas(kind, origTex) {
    var bt = origTex && origTex.baseTexture;
    var src = bt && ((bt.resource && (bt.resource.bitmap || bt.resource.source)) || bt.source);
    if (!src) return null;
    var W = src.naturalWidth || src.videoWidth || src.width || 0;
    var H = src.naturalHeight || src.videoHeight || src.height || 0;
    if (W < 8 || H < 8) return null;
    var out = document.createElement("canvas");
    out.width = W; out.height = H;
    var c = out.getContext("2d");
    try { c.drawImage(src, 0, 0, W, H); } catch (e) { return null; }
    var img;
    try { img = c.getImageData(0, 0, W, H); } catch (e) { return null; }
    var d = img.data;
    for (var y = 0; y < H; y++) {
      var v = y / H, row = y * W * 4;
      for (var x = 0; x < W; x++) {
        var idx = row + x * 4;
        if (d[idx + 3] < 10) continue;
        var r = d[idx], g = d[idx + 1], b = d[idx + 2], u = x / W;
        var lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
        var maxC = r > g ? (r > b ? r : b) : (g > b ? g : b);
        var minC = r < g ? (r < b ? r : b) : (g < b ? g : b);
        var sat = maxC > 0 ? (maxC - minC) / maxC : 0;
        var gr = grain(x, y) * 10;
        var nr = r, ng = g, nb = b;
        if (kind === "props-tex") {
          if (u >= 0.32 && u <= 0.57 && v < 0.31) {
            if (v > 0.235) { nr = clamp255(238 + gr * 0.7); ng = clamp255(244 + gr * 0.7); nb = clamp255(252 + gr * 0.7); }
            else { nr = clamp255(156 + lum * 96 + gr * 0.5); ng = clamp255(16 + lum * 32); nb = clamp255(26 + lum * 36); }
          } else if (u >= 0.80 && u <= 0.89 && v >= 0.19 && v <= 0.39) {
            if (((x + y) % 10) < 5) { nr = 250; ng = 252; nb = 255; } else { nr = 216; ng = 22; nb = 36; }
          } else if (u >= 0.56 && v < 0.42) {
            if (r > 150 && g > 140 && b < 95) { nr = clamp255(224 + lum * 31); ng = clamp255(180 + lum * 64); nb = clamp255(40 + lum * 42); }
            else if (g > r + 15 && g > b + 15) { nr = clamp255(18 + lum * 38); ng = clamp255(98 + lum * 88); nb = clamp255(48 + lum * 54); }
            else if (b > r + 18) { nr = clamp255(178 + lum * 72); ng = clamp255(24 + lum * 36); nb = clamp255(36 + lum * 40); }
          } else if (u < 0.32 && v >= 0.11 && v <= 0.79) {
            if (b > r + 20 && b > g + 10) { nr = clamp255(162 + lum * 90); ng = clamp255(20 + lum * 36); nb = clamp255(34 + lum * 38); }
            else if (g > r + 15 && g > b + 15) { nr = clamp255(18 + lum * 36); ng = clamp255(96 + lum * 92); nb = clamp255(46 + lum * 52); }
          } else if (u >= 0.84 && v >= 0.64) {
            if (r > 180 && g > 150 && b < 90) { nr = 255; ng = 220; nb = 72; }
            else { nr = clamp255(16 + lum * 42); ng = clamp255(92 + lum * 88); nb = clamp255(48 + lum * 54); }
          } else if (u < 0.31 && v >= 0.79) {
            nr = clamp255(104 + lum * 116); ng = clamp255(18 + lum * 36); nb = clamp255(28 + lum * 40);
          } else if (u >= 0.31 && u <= 0.64 && v >= 0.79) {
            if (g > r + 15 && g > b + 15) { nr = clamp255(46 + lum * 56); ng = clamp255(194 + lum * 60); nb = clamp255(84 + lum * 50); }
            else { nr = clamp255(172 + lum * 80); ng = clamp255(24 + lum * 40); nb = clamp255(34 + lum * 38); }
          }
        } else if (kind === "enemies") {
          if (u >= 0.37 && u <= 0.76 && v < 0.155) {
            if (v > 0.115) { nr = 242; ng = 246; nb = 254; }
            else { nr = clamp255(154 + lum * 96); ng = clamp255(16 + lum * 30); nb = clamp255(26 + lum * 34); }
          } else if (u >= 0.43 && v >= 0.28 && v <= 0.735) {
            if (v > 0.68) { nr = 242; ng = 246; nb = 254; }
            else if (b > r + 6 || lum > 0.26) { nr = clamp255(146 + lum * 104); ng = clamp255(16 + lum * 34); nb = clamp255(26 + lum * 36); }
          } else if (u >= 0.43 && v > 0.735) {
            if (v < 0.79) { nr = clamp255(r * 0.82); ng = clamp255(g * 0.82); nb = clamp255(b * 0.82); }
            else if (sat < 0.35 && lum < 0.24) { nr = clamp255(126 + lum * 134); ng = clamp255(18 + lum * 42); nb = clamp255(26 + lum * 44); }
          } else if (u < 0.42 && v >= 0.46) {
            if (u >= 0.13 && u <= 0.35 && v >= 0.49 && v <= 0.67 && r > g + 22) { nr = 235; ng = 22; nb = 38; }
            else if (v < 0.87 && sat < 0.35 && lum > 0.35 && lum < 0.82) { nr = clamp255(r * 0.96 + 18); ng = clamp255(g * 0.76); nb = clamp255(b * 0.56); }
          }
        } else if (kind === "jake-tex") {
          if (u >= 0.58 && v < 0.68) {
          } else if (u >= 0.25 && u <= 0.64 && v >= 0.32 && v <= 0.67 && b > r + 8) {
            if (lum > 0.62) { nr = 248; ng = 250; nb = 255; }
            else { nr = clamp255(142 + lum * 108); ng = clamp255(18 + lum * 34); nb = clamp255(28 + lum * 38); }
          } else if (u < 0.28 && v >= 0.32 && v <= 0.82 && b > r + 8) {
            nr = clamp255(18 + lum * 36); ng = clamp255(78 + lum * 88); nb = clamp255(48 + lum * 54);
          } else if (u < 0.60 && v < 0.32 && sat < 0.30) {
            nr = clamp255(212 + lum * 42); ng = clamp255(218 + lum * 36); nb = clamp255(228 + lum * 26);
          }
        } else if (kind === "board-hoverboard-tex") {
          if (v < 0.52) { nr = clamp255(168 + lum * 84); ng = clamp255(22 + lum * 34); nb = clamp255(34 + lum * 36); }
          else if (u < 0.38) { nr = clamp255(18 + lum * 38); ng = clamp255(108 + lum * 94); nb = clamp255(48 + lum * 52); }
          else if (u < 0.64) { nr = 248; ng = 250; nb = 255; }
          else { nr = clamp255(228 + lum * 27); ng = clamp255(180 + lum * 62); nb = clamp255(42 + lum * 42); }
        }
        d[idx] = nr; d[idx + 1] = ng; d[idx + 2] = nb;
      }
    }
    c.putImageData(img, 0, 0);
    if (kind === "props-tex") {
      c.save();
      c.fillStyle = "#facc15"; c.fillRect(W * 0.91, H * 0.65, W * 0.032, H * 0.35); c.fillRect(W * 0.845, H * 0.81, W * 0.155, H * 0.032);
      c.fillStyle = "#f8fbff";
      for (var fi = 0; fi < 7; fi++) { c.beginPath(); c.arc(W * (0.34 + fi * 0.034), H * 0.27, W * 0.022, 0, Math.PI * 2); c.fill(); }
      c.strokeStyle = "#fde047"; c.lineWidth = Math.max(2, W * 0.012); c.strokeRect(W * 0.43, H * 0.14, W * 0.055, H * 0.045);
      c.restore();
    } else if (kind === "enemies") {
      c.save();
      c.fillStyle = "#f8fbff"; c.fillRect(W * 0.44, H * 0.682, W * 0.55, H * 0.048); c.fillRect(W * 0.38, H * 0.118, W * 0.37, H * 0.036);
      c.strokeStyle = "#facc15"; c.lineWidth = Math.max(2, W * 0.014); c.strokeRect(W * 0.66, H * 0.735, W * 0.075, H * 0.048);
      c.fillStyle = "#facc15"; c.beginPath(); c.arc(W * 0.24, H * 0.58, Math.max(3, W * 0.025), 0, Math.PI * 2); c.fill();
      c.restore();
    } else if (kind === "jake-tex") {
      c.save();
      c.fillStyle = "#f8fbff"; c.fillRect(W * 0.26, H * 0.615, W * 0.36, H * 0.032);
      c.fillStyle = "#dc2626"; c.fillRect(0, H * 0.285, W * 0.58, H * 0.024);
      c.restore();
    }
    return out;
  }
  function replaceTexInTree(node, oldTex, newTex, depth) {
    if (!node || typeof node !== "object" || depth > 12) return;
    try {
      var mat = node.view3d && node.view3d.material;
      if (mat) {
        if (mat.diffuseMap === oldTex) mat.diffuseMap = newTex;
        if (mat.map === oldTex) mat.map = newTex;
        if (mat.uniforms && mat.uniforms.uMap === oldTex) mat.uniforms.uMap = newTex;
      }
      var ch = (node.container && node.container.children) || node.children;
      if (Array.isArray(ch)) { for (var i = 0; i < ch.length; i++) replaceTexInTree(ch[i], oldTex, newTex, depth + 1); }
    } catch (e) {}
  }
  function ensureHoliday3DTextures() {
    if (state.allReskinned || state.isRunning) return;
    var app = state.app || (state.game && state.game.app);
    var PIXI = getPIXI();
    if (!app || !app.library || !app.library.maps || !PIXI) return;
    var now = performance.now();
    if (now - state.lastTexCheckTs < 900) return;
    state.lastTexCheckTs = now;
    state._texCheckTries = (state._texCheckTries || 0) + 1;
    if (state._texCheckTries > 14) { state.allReskinned = true; return; }
    var targets = ["props-tex", "enemies", "jake-tex", "board-hoverboard-tex"];
    var done = 0;
    for (var i = 0; i < targets.length; i++) {
      var key = targets[i];
      if (state.reskinnedMaps[key]) { done++; continue; }
      var orig = app.library.maps[key];
      if (!orig) continue;
      var cnv = buildHolidayTextureCanvas(key, orig);
      if (!cnv) continue;
      var newTex = PIXI.Texture.from(cnv);
      try {
        if (orig.baseTexture && newTex.baseTexture) {
          newTex.baseTexture.scaleMode = orig.baseTexture.scaleMode;
          newTex.baseTexture.wrapMode = orig.baseTexture.wrapMode;
        }
      } catch (e) {}
      app.library.maps[key] = newTex;
      state.reskinnedMaps[key] = newTex;
      done++;
      if (state.game && state.game.container && state.game.container.root) replaceTexInTree(state.game.container.root, orig, newTex, 0);
      if (app.library.scenes) { for (var sk in app.library.scenes) replaceTexInTree(app.library.scenes[sk], orig, newTex, 0); }
    }
    if (done === targets.length) state.allReskinned = true;
  }
  function refillDeck() {
    var items = [
      { kind: "add", pct: 0.10 }, { kind: "add", pct: 0.10 }, { kind: "add", pct: 0.10 }, { kind: "add", pct: 0.10 },
      { kind: "add", pct: 0.10 }, { kind: "add", pct: 0.10 }, { kind: "add", pct: 0.10 },
      { kind: "add", pct: 0.25 }, { kind: "add", pct: 0.25 }, { kind: "add", pct: 0.25 }, { kind: "add", pct: 0.25 },
      { kind: "add", pct: 0.25 }, { kind: "add", pct: 0.25 },
      { kind: "add", pct: 0.50 }, { kind: "add", pct: 0.50 }, { kind: "add", pct: 0.50 }, { kind: "add", pct: 0.50 },
      { kind: "add", pct: 0.50 },
      { kind: "add", pct: 1.00 }, { kind: "add", pct: 1.00 },
      { kind: "div2" }, { kind: "div2" },
      { kind: "mul2" }, { kind: "mul2" }, { kind: "mul2" }
    ];
    for (var i = items.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = items[i]; items[i] = items[j]; items[j] = tmp;
    }
    state.deck = items;
  }
  function nextBalancedPick(allowSpecial) {
    if (!state.deck.length) refillDeck();
    var mustBeAdd = !allowSpecial || state.runPickupCounter === 0;
    var pickIdx = -1;
    for (var i = 0; i < state.deck.length; i++) {
      var cand = state.deck[i];
      if (mustBeAdd && cand.kind !== "add") continue;
      if (cand.kind === "div2" && state.lastDeckKind === "div2") continue;
      if (cand.kind === "mul2" && state.lastDeckKind === "mul2") continue;
      pickIdx = i;
      break;
    }
    if (pickIdx < 0) pickIdx = 0;
    var chosen = state.deck.splice(pickIdx, 1)[0];
    state.lastDeckKind = chosen.kind;
    state.runPickupCounter++;
    if (chosen.kind === "add") {
      return { kind: "add", pct: chosen.pct, amount: calcPercentAmount(state.runBaseBalance, chosen.pct) };
    }
    return { kind: chosen.kind };
  }
  function refillAerialDeck() {
    var items = [
      { kind: "add", pct: 0.10 }, { kind: "add", pct: 0.10 }, { kind: "add", pct: 0.10 }, { kind: "add", pct: 0.10 },
      { kind: "add", pct: 0.25 }, { kind: "add", pct: 0.25 }, { kind: "add", pct: 0.25 }, { kind: "add", pct: 0.25 }, { kind: "add", pct: 0.25 },
      { kind: "add", pct: 0.50 }, { kind: "add", pct: 0.50 }, { kind: "add", pct: 0.50 }, { kind: "add", pct: 0.50 },
      { kind: "add", pct: 1.00 }, { kind: "add", pct: 1.00 },
      { kind: "div2" }, { kind: "div2" }, { kind: "div2" },
      { kind: "mul2" }
    ];
    for (var i = items.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = items[i]; items[i] = items[j]; items[j] = tmp;
    }
    state.aerialDeck = items;
  }
  function nextAerialPick() {
    if (!state.aerialDeck || !state.aerialDeck.length) refillAerialDeck();
    var pickIdx = -1;
    for (var i = 0; i < state.aerialDeck.length; i++) {
      var cand = state.aerialDeck[i];
      if (cand.kind === "div2" && state.lastAerialKind === "div2") continue;
      if (cand.kind === "mul2" && state.lastAerialKind === "mul2") continue;
      pickIdx = i;
      break;
    }
    if (pickIdx < 0) pickIdx = 0;
    var chosen = state.aerialDeck.splice(pickIdx, 1)[0];
    state.lastAerialKind = chosen.kind;
    if (chosen.kind === "add") {
      return { kind: "add", pct: chosen.pct, amount: calcPercentAmount(state.runBaseBalance, chosen.pct) };
    }
    return { kind: chosen.kind };
  }
  function isSpotNearExisting(x, z, sameLaneDist, anyLaneDist) {
    var lists = [state.activePickups, state.activeStars];
    for (var li = 0; li < lists.length; li++) {
      var arr = lists[li];
      for (var i = arr.length - 1; i >= 0; i--) {
        var e = arr[i];
        if (!e || !e.active || !e.parent) { arr.splice(i, 1); continue; }
        var p = getEntPos(e);
        var dz = Math.abs(p.z - z);
        if (dz < anyLaneDist) return true;
        if (Math.abs(p.x - x) < 12 && dz < sameLaneDist) return true;
      }
    }
    return false;
  }
  function hideOriginalMeshes(ent) {
    var Tools = window.__WM_TOOLS;
    if (!Tools || !ent) return;
    try {
      var ch = Tools.entityChildren(ent);
      for (var i = 0; i < ch.length; i++) { if (ch[i] && !ch[i]._wmVisual) Tools.toggleRenderable(ch[i], false, true); }
      if (ent.model && !ent.model._wmVisual) Tools.toggleRenderable(ent.model, false, true);
      if (ent.shadow) { ent.shadow.visible = false; ent.shadow.renderable = false; if (ent.shadow.active !== undefined) ent.shadow.active = false; }
      if (ent.halo) { ent.halo.visible = false; ent.halo.renderable = false; }
      if (ent.shine) { ent.shine.visible = false; ent.shine.renderable = false; }
    } catch (e) {}
  }
   function clearEntityVisual(ent) {
    if (!ent) return;
    var Tools = window.__WM_TOOLS;
    if (ent._wmPlane) {
      var oldP = ent._wmPlane;
      ent._wmPlane = null;
      try { if (Tools) Tools.toggleRenderable(oldP, false, true); if (ent.removeChild) ent.removeChild(oldP); } catch (e) {}
      releaseWorldSpritePlane(oldP);
    }
    if (ent._wmStarGlow) {
      var oldG = ent._wmStarGlow;
      ent._wmStarGlow = null;
      try { if (Tools) Tools.toggleRenderable(oldG, false, true); if (ent.removeChild) ent.removeChild(oldG); } catch (e) {}
      releaseWorldSpritePlane(oldG);
    }
    ent._wmData = null;
    ent._wmIsStarX2 = false;
    ent._wmNoMagnet = false;
  }
  function discardSkippedCoin(coin) {
    if (!coin) return;
    clearEntityVisual(coin);
    coin.active = false;
    coin.visible = false;
    try { coin.y = -9999; coin.z = 99999; if (coin.body) { coin.body.y = -9999; coin.body.z = 99999; } } catch (e) {}
    var idx = state.activePickups.indexOf(coin);
    if (idx !== -1) state.activePickups.splice(idx, 1);
  }
  function wrapCollectHandler(ent, mode) {
    if (ent._wmCollectWrapped) return;
    ent._wmCollectWrapped = true;
    var orig = typeof ent.onCollect === "function" ? ent.onCollect : null;
    ent.onCollect = function (hero) {
      var pPos = getEntPos(ent);
      var addFxSize = Math.round(Math.max(30, Math.min(40, state.lastBaseSize * 0.94)));
      var divFxSize = Math.round(Math.max(36, Math.min(48, state.lastBaseSize * 1.14)));
      if (mode === "coin") {
        if (!ent._wmData) { discardSkippedCoin(ent); return; }
        var d = ent._wmData; ent._wmData = null;
        clearEntityVisual(ent); ent.active = false; ent.visible = false;
        var idx = state.activePickups.indexOf(ent); if (idx !== -1) state.activePickups.splice(idx, 1);
        var sidx = state.activeStars.indexOf(ent); if (sidx !== -1) state.activeStars.splice(sidx, 1);
        if (d.kind === "add") {
          state.balance = Math.round(state.balance + d.amount);
          flashHero("green", COL_NUM_GREEN, COL_STROKE_GREEN, 500, 0.14, false);
          addScreenFX({ text: "+" + formatInt(d.amount), kind: "add", size: addFxSize, life: 520, pos: pPos });
          try { state.game && state.game.sfx && state.game.sfx.play("pickup-coin"); } catch (e) {}
        } else if (d.kind === "div2") {
          state.balance = Math.max(0, Math.floor(state.balance / 2));
          flashHero("red", COL_NUM_RED, COL_STROKE_RED, 560, 0.14, true);
          addScreenFX({ text: "\u00f72", kind: "div2", size: divFxSize, life: 520, pos: pPos });
          try { state.game && state.game.sfx && state.game.sfx.play("hero-stumble"); } catch (e) {}
        } else if (d.kind === "mul2") {
          state.balance = Math.round(state.balance * 2);
          flashHero("gold", COL_NUM_GOLD, COL_STROKE_GOLD, 620, 0.2, false);
          addScreenFX({ text: "\u00d72", kind: "mul2", size: divFxSize, life: 540, pos: pPos });
          try { state.game && state.game.sfx && state.game.sfx.play("pickup-powerup"); } catch (e) {}
        }
        try { if (state.game && state.game.hero && state.game.hero.pop && state.game.hero.pop.play) state.game.hero.pop.play(); } catch (e) {}
        try { if (state.game && state.game.stats) state.game.stats.coins = state.balance; } catch (e) {}
        return;
      }
      if (mode === "star" && ent._wmIsStarX2) {
        ent._wmIsStarX2 = false; clearEntityVisual(ent);
        var sidx2 = state.activeStars.indexOf(ent); if (sidx2 !== -1) state.activeStars.splice(sidx2, 1);
        state.balance = Math.round(state.balance * 2);
        flashHero("gold", COL_NUM_GOLD, COL_STROKE_GOLD, 620, 0.2, false);
        addScreenFX({ text: "\u00d72", kind: "mul2", size: divFxSize, life: 540, pos: pPos });
        try { state.game && state.game.sfx && state.game.sfx.play("pickup-powerup"); } catch (e) {}
        try { if (state.game && state.game.stats) state.game.stats.coins = state.balance; } catch (e) {}
        if (orig) return orig.call(this, hero);
        return;
      }
      if (orig) return orig.call(this, hero);
    };
  }
  function attachPickupPlane(coin, data) {
    clearEntityVisual(coin);
    getWorldMatCtor(coin);
    hideOriginalMeshes(coin);
    coin._wmData = data;
    coin._wmPhase = Math.random() * Math.PI * 2;
    coin._wmNoMagnet = (data.kind === "div2");
    if (data.kind === "div2" && coin.attractable) {
      try { coin.attractable.active = false; coin.attractable.enabled = false; } catch (e) {}
    }
    var tex, pw, ph, baseY, pKey;
    if (data.kind === "div2") {
      pKey = "div2";
      tex = getCachedTex("div2", 512, 512, drawDiv2ToCanvas, 0);
      pw = 15.0; ph = 15.0; baseY = 1.5;
    } else if (data.kind === "mul2") {
      pKey = "star_x2";
      tex = getCachedTex("star_x2", 512, 512, drawStarX2ToCanvas, 0);
      pw = 15.8; ph = 15.8; baseY = 1.5;
    } else {
      pKey = "add_" + data.amount;
      tex = getCachedTex(pKey, 512, 256, function (cnv) { drawAddNominalCanvas(cnv, data.amount); }, data.amount);
      var boost = data.pct >= 1 ? 1.12 : (data.pct >= 0.5 ? 1.06 : 1.0);
      pw = 25.5 * boost; ph = 13.7 * boost; baseY = 0.6;
    }
    var plane = createWorldSpritePlane(pw, ph, tex, coin, false, pKey);
    if (!plane) return;
    coin._wmBaseY = baseY;
    coin.active = true;
    coin.visible = true;
    coin.addChild(plane);
    coin._wmPlane = plane;
    ensurePlaneVisibleInScene(coin, plane);
    plane.x = 0; plane.y = baseY; plane.z = 0;
        if (data.kind === "mul2") {
      coin._wmIsStarX2 = true;
      ensureStarGlowAndNoSpin(coin);
      if (state.activeStars.indexOf(coin) === -1) state.activeStars.push(coin);
    }
    wrapCollectHandler(coin, "coin");
    if (state.activePickups.indexOf(coin) === -1) state.activePickups.push(coin);
  }
  function isWinterPointClearForGroundPickup(game, x, z) {
    var list = (game && game.physics && Array.isArray(game.physics.entities)) ? game.physics.entities : [];
    for (var i = 0; i < list.length; i++) {
      var ent = list[i];
      if (!ent || !ent.body || ent.collectible || ent._wmVisual || ent.body.trigger || ent.body.deco) continue;
      var b = ent.body;
      if (Math.abs(b.x - x) > 12) continue;
      var isTrain = !!(Array.isArray(ent.wagons) || (b.depth && b.depth >= 40));
      if (isTrain) {
        var tb = getWinterTrainBounds(ent);
        if (tb && z >= tb.front - 18 && z <= tb.back + 18) return false;
      } else if (ent.ramp) {
        if (Math.abs(b.z - z) < 42) return false;
      } else {
        if (Math.abs(b.z - z) < 22) return false;
      }
    }
    return true;
  }
  function seedWinterOpeningCorridor() {
    var g = state.game;
    var CoinCtor = window.__WM_COIN_CTOR;
    if (!g || !g.pool || !CoinCtor || !g.hero) return;
    var hp = getEntPos(g.hero);
    var hz = hp.z || 0;
    var nearCount = 0;
    for (var i = 0; i < state.activePickups.length; i++) {
      var c = state.activePickups[i];
      if (c && c.active) {
        var cp = getEntPos(c);
        if (cp.z <= hz - 150 && cp.z >= hz - 640) nearCount++;
      }
    }
    if (nearCount >= 5) return;
    var slots = [
      { z: hz - 190, x: 0 },
      { z: hz - 275, x: -20 },
      { z: hz - 360, x: 20 },
      { z: hz - 445, x: -20 },
      { z: hz - 535, x: 0 }
    ];
    for (var k = 0; k < slots.length; k++) {
      var sz = slots[k].z;
      var sx = slots[k].x;
      if (isSpotNearExisting(sx, sz, 68, 18)) continue;
      if (!isWinterPointClearForGroundPickup(g, sx, sz)) continue;
      try {
        var coin = g.pool.get(CoinCtor);
        if (!coin || !coin.body) continue;
        coin.body.x = sx;
        coin.body.bottom = 0;
        coin.body.z = sz;
        coin.arc = 0;
        if (coin.movable && coin.movable.reset) coin.movable.reset();
        if (coin.attractable && coin.attractable.reset) coin.attractable.reset();
        if (coin.body.velocity && coin.body.velocity.reset) coin.body.velocity.reset();
        coin.body.movable = false;
        coin.active = true;
        clearEntityVisual(coin);
        hideOriginalMeshes(coin);
        coin._wmSeeded = true;
        g.addChild(coin);
        var data = nextBalancedPick(k >= 1);
        if (data.kind === "mul2") data = { kind: "add", pct: 0.25, amount: calcPercentAmount(state.runBaseBalance, 0.25) };
        attachPickupPlane(coin, data);
      } catch (e) {}
    }
  }
  function processPendingCoins() {
    if (!state.pendingCoins.length) return;
    if (!state.isRunning) {
      state.runBaseBalance = Math.round(state.settings.startBalance);
      state.balance = state.runBaseBalance;
    }
    var queue = state.pendingCoins.splice(0, state.pendingCoins.length);
    var pogoActive = !!(state.game && state.game.hero && state.game.hero.pogo && typeof state.game.hero.pogo.isOn === "function" && state.game.hero.pogo.isOn());
    // Shuffle coins in the same batch slightly so multi-lane rows (pogo / parallel tracks) scatter across random lanes
    for (var qi = queue.length - 1; qi > 0; qi--) {
      var qj = Math.floor(Math.random() * (qi + 1));
      var qTmp = queue[qi]; queue[qi] = queue[qj]; queue[qj] = qTmp;
    }
    for (var i = 0; i < queue.length; i++) {
      var coin = queue[i];
      if (!coin || !coin.active) continue;
      clearEntityVisual(coin);
      hideOriginalMeshes(coin);
      var pos = getEntPos(coin);
      if (pos.z > -90) { discardSkippedCoin(coin); continue; }
      var isAerial = pos.y > 52;
      var sameDist = isAerial ? (pogoActive ? 52 : 56) : 68;
      var anyDist = isAerial ? (pogoActive ? 24 : 28) : 18;
      if (isSpotNearExisting(pos.x, pos.z, sameDist, anyDist)) { discardSkippedCoin(coin); continue; }
      var allowSpecial = !isAerial && pos.z <= -210;
      var data = isAerial ? nextAerialPick() : nextBalancedPick(allowSpecial);
      if (isAerial) {
        var curLane = Math.max(-1, Math.min(1, Math.round(pos.x / 20)));
        if (data.kind === "div2") {
          var targetLane = curLane;
          if (state.lastAerialDivLane === curLane || Math.random() < 0.55) {
            var laneChoices = [-1, 0, 1].filter(function (ln) { return ln !== state.lastAerialDivLane && ln !== curLane; });
            if (!laneChoices.length) laneChoices = [-1, 0, 1].filter(function (ln) { return ln !== state.lastAerialDivLane; });
            targetLane = laneChoices[Math.floor(Math.random() * laneChoices.length)];
          }
          var newX = targetLane * 20;
          if (coin.body) coin.body.x = newX;
          coin.x = newX;
          state.lastAerialDivLane = targetLane;
        } else if (data.kind === "add" && Math.random() < 0.35) {
          var addChoices = [-1, 0, 1].filter(function (ln) { return ln !== curLane; });
          var addLane = addChoices[Math.floor(Math.random() * addChoices.length)];
          var addX = addLane * 20;
          if (coin.body) coin.body.x = addX;
          coin.x = addX;
        }
      } else if (data.kind === "mul2") {
        var gLane = Math.max(-1, Math.min(1, Math.round(pos.x / 20)));
        if (pos.y <= 14 && (state.lastGroundMulLane === gLane || Math.random() < 0.45)) {
          var gChoices = [-1, 0, 1].filter(function (ln) { return ln !== state.lastGroundMulLane && ln !== gLane; });
          if (!gChoices.length) gChoices = [-1, 0, 1].filter(function (ln) { return ln !== state.lastGroundMulLane; });
          for (var gi = gChoices.length - 1; gi > 0; gi--) {
            var gj = Math.floor(Math.random() * (gi + 1));
            var gTmp = gChoices[gi]; gChoices[gi] = gChoices[gj]; gChoices[gj] = gTmp;
          }
          for (var gc = 0; gc < gChoices.length; gc++) {
            var candLane = gChoices[gc];
            var candX = candLane * 20;
            if (!isSpotNearExisting(candX, pos.z, 68, 18) && isWinterPointClearForGroundPickup(state.game, candX, pos.z)) {
              if (coin.body) coin.body.x = candX;
              coin.x = candX;
              gLane = candLane;
              break;
            }
          }
        }
        state.lastGroundMulLane = gLane;
      }
      attachPickupPlane(coin, data);
      if (!state.isRunning && pos.z > -260) {
        coin.visible = false;
        if (coin._wmPlane) coin._wmPlane.visible = false;
      }
    }
  }
  function setupPowerupEntity(ent) {
    if (!ent) return;
    var t = String(ent.type || "").toLowerCase();
    if (t === "key" || t === "mysterybox" || t === "letter") {
      clearEntityVisual(ent);
      hideOriginalMeshes(ent);
      ent.active = false;
      ent.visible = false;
      try { ent.y = -9999; if (ent.body) ent.body.y = -9999; } catch (e) {}
      return;
    }
    if (t === "jetpack" || t === "pogo" || t === "sneakers" || t === "magnet") {
      ent.visible = true;
      try {
        var Tools = window.__WM_TOOLS;
        if (Tools && ent.model) Tools.toggleRenderable(ent.model, true, true);
      } catch (e) {}
      return;
    }
    var hint = (t + " " + String(ent.name || "")).toLowerCase();
    if (hint.indexOf("multiplier") === -1 && hint.indexOf("2x") === -1) return;
    clearEntityVisual(ent);
    getWorldMatCtor(ent);
    hideOriginalMeshes(ent);
    var tex = getCachedTex("star_x2", 512, 512, drawStarX2ToCanvas, 0);
    var plane = createWorldSpritePlane(15.8, 15.8, tex, ent);
    if (!plane) return;
    ent._wmBaseY = 1.5;
    ent.active = true; ent.visible = true;
    ent.addChild(plane); ent._wmPlane = plane; ent._wmIsStarX2 = true;
    ensurePlaneVisibleInScene(ent, plane);
    plane.x = 0; plane.y = 1.5; plane.z = 0;
    ensureStarGlowAndNoSpin(ent);
    wrapCollectHandler(ent, "star");
    if (state.activeStars.indexOf(ent) === -1) state.activeStars.push(ent);
  }
  function stopCameraShake() {
    var g = state.game;
    if (!g) return;
    try {
      var cam = g.camera;
      if (cam) {
        if ("shakeTime" in cam) cam.shakeTime = 0;
        if ("shakeDuration" in cam) cam.shakeDuration = 0;
        if ("shakeAmount" in cam) cam.shakeAmount = 0;
        if ("shaking" in cam) cam.shaking = false;
        if (cam.shake && typeof cam.shake === "object") { cam.shake.time = 0; cam.shake.amount = 0; cam.shake.active = false; }
      }
    } catch (e) {}
  }
    function drawPortalGlowCanvas(cnv) {
    var W = cnv.width, H = cnv.height, cx = W * 0.5, cy = H * 0.5, maxR = cx - 2;
    var c = cnv.getContext("2d");
    c.clearRect(0, 0, W, H);
    var aura = c.createRadialGradient(cx, cy, maxR * 0.24, cx, cy, maxR);
    aura.addColorStop(0.00, "rgba(18, 128, 48, 0.52)");
    aura.addColorStop(0.32, "rgba(22, 148, 56, 0.58)");
    aura.addColorStop(0.56, "rgba(14, 92, 36, 0.32)");
    aura.addColorStop(0.78, "rgba(10, 62, 24, 0.14)");
    aura.addColorStop(1.00, "rgba(6, 28, 12, 0.00)");
    c.fillStyle = aura;
    c.beginPath(); c.arc(cx, cy, maxR, 0, Math.PI * 2); c.fill();
  }
  function updateExitBtnUI() {
    if (!dom.exitBtn) return;
    var ready = !state.portalEntity && state.exitDelayLeft <= 0 && state.exitCooldown <= 0 && !state.isPaused;
    dom.exitBtn.classList.toggle("mm-gray", !ready);
    dom.exitBtn.disabled = !ready;
    dom.exitBtn.style.opacity = ready ? "1" : "0.78";
    dom.exitBtn.style.pointerEvents = ready ? "auto" : "none";
  }
  function removePortal3D() {
    if (state.game) {
      if (state.portalEntity) { try { state.game.removeChild(state.portalEntity); } catch (e) {} }
      if (state.portalGlow)   { try { state.game.removeChild(state.portalGlow); } catch (e) {} }
      if (state.portalArrow)  { try { state.game.removeChild(state.portalArrow); } catch (e) {} }
    }
    state.portalEntity = null;
    state.portalGlow = null;
    state.portalArrow = null;
    updateExitBtnUI();
  }
  function requestExitPortal() {
    if (!state.game || !state.isRunning || state.isPaused || state.settingsOpen || state.cashoutOpen || state.gameoverOpen) return;
    if (state.portalEntity || state.exitDelayLeft > 0 || state.exitCooldown > 0) return;
    state.exitDelayLeft = 3.0 + Math.random() * 4.0;
    updateExitBtnUI();
  }
  function getWinterTrainBounds(ent) {
    if (!ent || !ent.body) return null;
    var b = ent.body;
    var depth = b.depth || (b.size && b.size.z) || 58;
    var height = b.height || (b.size && b.size.y) || 29;
    var front = typeof b.front === "number" ? b.front : (b.z - depth * 0.5);
    var back = typeof b.back === "number" ? b.back : (b.z + depth * 0.5);
    var top = typeof b.top === "number" ? b.top : ((typeof b.bottom === "number" ? b.bottom : b.y) + height);
    return { x: b.x, front: Math.min(front, back), back: Math.max(front, back), top: top };
  }
  function evaluateWinterPortalSpot(game, laneX, pz, heroZ, heroSpeed) {
    var list = (game && game.physics && Array.isArray(game.physics.entities)) ? game.physics.entities : [];
    var distToPortal = Math.max(0, heroZ - pz);
    var framesToReach = distToPortal / Math.max(1.5, heroSpeed || 2.2);
    var roofY = null;

    for (var i = 0; i < list.length; i++) {
      var ent = list[i];
      if (!ent || !ent.body || ent.collectible || ent._wmVisual || ent.body.trigger || ent.body.deco) continue;
      var b = ent.body;
      var ex = typeof b.x === "number" ? b.x : (Number(ent.x) || 0);
      var ez = typeof b.z === "number" ? b.z : (Number(ent.z) || 0);
      if (Math.abs(ex - laneX) > 13) continue;

      var isRamp = !!(ent.ramp || (ent.modelName && /ramp/i.test(ent.modelName)));
      if (isRamp) {
        if (Math.abs(ez - pz) < 62) return null;
        continue;
      }
      var isTrain = !!(Array.isArray(ent.wagons) || (b.depth && b.depth >= 40) || (ent.modelName && /train|wagon/i.test(ent.modelName)));
      if (isTrain) {
        var tb = getWinterTrainBounds(ent);
        if (!tb) continue;
        var vz = (b.velocity && typeof b.velocity.z === "number") ? b.velocity.z : 0;
        var mvSpd = (ent.movable && typeof ent.movable.speed === "number") ? ent.movable.speed : 0;
        var isMoving = Math.abs(vz) > 0.01 || Math.abs(mvSpd) > 0.01;
        if (isMoving) {
          var spd = Math.abs(vz || mvSpd || 2);
          var projBack = tb.back + spd * framesToReach;
          if (pz >= tb.front - 42 && pz <= projBack + 42) return null;
          continue;
        }
        var insideTrain = (pz >= tb.front - 28 && pz <= tb.back + 28);
        if (insideTrain) {
          var safelyOnRoof = (pz >= tb.front + 16 && pz <= tb.back - 16);
          if (!safelyOnRoof) return null;
          roofY = Math.max(29, tb.top);
        }
        continue;
      }
      var obsHalf = Math.max(12, ((b.depth || 12) * 0.5));
      if (Math.abs(ez - pz) < obsHalf + 34) return null;
    }

    if (roofY !== null) return { x: laneX, y: roofY, z: pz, onTrain: true };
    return { x: laneX, y: 0, z: pz, onTrain: false };
  }
  function findBestWinterPortalSpot(game, heroZ, heroSpeed, offsets) {
    var lanes = [-20, 0, 20];
    for (var s = lanes.length - 1; s > 0; s--) {
      var r = Math.floor(Math.random() * (s + 1));
      var tmp = lanes[s]; lanes[s] = lanes[r]; lanes[r] = tmp;
    }
    var railCand = null, roofCand = null;
    for (var oi = 0; oi < offsets.length && !railCand; oi++) {
      var pz = heroZ - offsets[oi];
      for (var li = 0; li < lanes.length; li++) {
        var spot = evaluateWinterPortalSpot(game, lanes[li], pz, heroZ, heroSpeed);
        if (!spot) continue;
        if (!spot.onTrain) { railCand = spot; break; }
        else if (!roofCand) roofCand = spot;
      }
    }
    return railCand && roofCand ? (Math.random() < 0.72 ? railCand : roofCand) : (railCand || roofCand);
  }
  function spawnExitPortal() {
    if (!state.game || !state.isRunning || state.portalEntity) return;
    var hero = state.game.hero;
    if (!hero) return;
    var hp = getEntPos(hero);
    var heroSpeed = (state.game.stats && state.game.stats.speed) || 2.4;
    var chosen = findBestWinterPortalSpot(state.game, hp.z, heroSpeed, [840, 900, 960, 790, 1020]);
    if (!chosen) {
      state.exitDelayLeft = 0.25;
      return;
    }

    var glowTex = getCachedTex("wm_portal_glow_v71", 256, 256, drawPortalGlowCanvas, 0);
    var archTex = getCachedTex("wm_portal_wreath_v71", 512, 512, drawPortalWreathCanvas, 0);
    var glow = createWorldSpritePlane(44.0, 44.0, glowTex, null, false);
    var arch = createWorldSpritePlane(34.5, 34.5, archTex, null, false);
    if (!arch) return;

    state.portalLaneX = chosen.x;
    state.portalZ = chosen.z;
    state.portalFloorY = chosen.y;
    state.portalBaseY = chosen.y + 13.8;
    state.portalOnTrain = !!chosen.onTrain;
    state.portalBorn = performance.now();
    state.portalLastSafeCheckTs = state.portalBorn;

    if (glow) {
      glow.x = chosen.x; glow.y = state.portalBaseY - 2.4; glow.z = chosen.z - 1.2;
      setNodeScale(glow, 0.001);
      try { state.game.addChild(glow); } catch (e) {}
      state.portalGlow = glow;
    }
    arch.x = chosen.x; arch.y = state.portalBaseY; arch.z = chosen.z;
    setNodeScale(arch, 0.001);
    try { state.game.addChild(arch); } catch (e) {}
    state.portalEntity = arch;
    updateExitBtnUI();
  }
  function updatePortalClassic(game, now, dt) {
    if (!game || !state.isRunning || state.isPaused || state.settingsOpen || state.cashoutOpen || state.gameoverOpen) return;
    if (state.exitCooldown > 0) {
      state.exitCooldown = Math.max(0, state.exitCooldown - dt);
      if (state.exitCooldown === 0) updateExitBtnUI();
    }
    if (state.exitDelayLeft > 0) {
      state.exitDelayLeft -= dt;
      if (state.exitDelayLeft <= 0) {
        state.exitDelayLeft = 0;
        spawnExitPortal();
      }
    }
    if (!state.portalEntity || !game.hero) return;

    var hp = getEntPos(game.hero);
    var hx = hp.x;
    var hy = hp.bottom;
    var hz = hp.z;
    var dzAhead = hz - state.portalZ;

    if (dzAhead > 640 && now - state.portalLastSafeCheckTs > 120) {
      state.portalLastSafeCheckTs = now;
      var heroSpeed = (game.stats && game.stats.speed) || 2.4;
      var curSpot = evaluateWinterPortalSpot(game, state.portalLaneX, state.portalZ, hz, heroSpeed);
      var needMove = !curSpot || Math.abs(curSpot.y - (state.portalFloorY || 0)) > 1;
      if (needMove) {
        var nextSpot = curSpot || findBestWinterPortalSpot(game, hz, heroSpeed, [dzAhead, dzAhead + 65, dzAhead + 130]);
        if (nextSpot) {
          state.portalLaneX = nextSpot.x;
          state.portalZ = nextSpot.z;
          state.portalFloorY = nextSpot.y;
          state.portalBaseY = nextSpot.y + 13.8;
          state.portalOnTrain = !!nextSpot.onTrain;
        }
      }
    }

    var fadeRaw = Math.max(0, Math.min(1, (640 - dzAhead) / 140));
    var visAlpha = fadeRaw * fadeRaw * (3 - 2 * fadeRaw);
    var ph = (now - state.portalBorn) * 0.001;
    var wave = Math.sin(ph * 5.6);
    var pulseNorm = wave * 0.5 + 0.5;
    var pulseScale = 1.0 + wave * 0.13;

    if (visAlpha <= 0.005) {
      setNodeScale(state.portalEntity, 0.001);
      if (state.portalGlow) setNodeScale(state.portalGlow, 0.001);
    } else {
      var finalScale = pulseScale * (0.15 + 0.85 * visAlpha);
      var curY = state.portalBaseY + wave * 0.55;
      state.portalEntity.x = state.portalLaneX;
      state.portalEntity.y = curY;
      state.portalEntity.z = state.portalZ;
      setNodeScale(state.portalEntity, finalScale);
      if (state.portalEntity.view3d && state.portalEntity.view3d.material) {
        state.portalEntity.view3d.material.opacity = visAlpha;
      }
      if (state.portalGlow) {
        var glowScale = finalScale * (0.95 + pulseNorm * 0.12);
        state.portalGlow.x = state.portalLaneX;
        state.portalGlow.y = curY - 2.4 * finalScale;
        state.portalGlow.z = state.portalZ - 1.2;
        setNodeScale(state.portalGlow, glowScale);
        if (state.portalGlow.view3d && state.portalGlow.view3d.material) {
          state.portalGlow.view3d.material.opacity = visAlpha * (0.35 + 0.65 * pulseNorm);
        }
      }
    }

    var dxP = Math.abs(hx - state.portalLaneX);
    var floorY = state.portalFloorY || 0;
    var yMatch = state.portalOnTrain ? (hy >= floorY - 6 && hy <= floorY + 26) : (hy < 26);
    if (dzAhead <= 8 && dzAhead >= -18 && dxP < 11 && yMatch) {
      triggerCashout();
      return;
    }
    if (dzAhead < -36) {
      removePortal3D();
      state.exitCooldown = 5;
      updateExitBtnUI();
    }
  }
  function layoutCashoutCard(r) {
    if (!dom.cashoutModal || !r) return;
    var card = dom.cashoutModal.querySelector("#mm-win-card, .mm-win-card");
    var valEl = dom.cashoutModal.querySelector("#mm-win-val, .mm-win-val");
    var btnEl = dom.cashoutModal.querySelector("#mm-win-again, .mm-win-btn");
    dom.cashoutModal.style.left = r.left + "px";
    dom.cashoutModal.style.top = r.top + "px";
    dom.cashoutModal.style.width = r.width + "px";
    dom.cashoutModal.style.height = r.height + "px";
    if (!card || !valEl || !btnEl) return;

    var isLandscape = r.width >= r.height;
    var cardW = isLandscape
      ? Math.round(Math.max(245, Math.min(390, r.width * 0.255)))
      : Math.round(Math.max(220, Math.min(340, r.width * 0.80)));

    card.style.width = cardW + "px";
    card.style.padding =
      Math.round(cardW * 0.105) + "px " +
      Math.round(cardW * 0.065) + "px " +
      Math.round(cardW * 0.095) + "px";

    var curLen = (state.settings.currency || "").length;
    var sampleLen = formatInt(state.balance).length + (curLen ? curLen + 1 : 0);
    var scaleFactor = sampleLen > 12 ? 0.095 : (sampleLen > 10 ? 0.106 : 0.118);
    valEl.style.fontSize = Math.round(Math.max(22, cardW * scaleFactor)) + "px";
    valEl.style.marginBottom = Math.round(cardW * 0.068) + "px";
    btnEl.style.fontSize = Math.round(Math.max(14, Math.min(18, cardW * 0.056))) + "px";
    btnEl.style.padding = Math.round(cardW * 0.04) + "px " + Math.round(cardW * 0.05) + "px";
  }
  function renderCashoutValue(el, amountInt) {
    if (!el) return;
    var cur = (state.settings.currency || "").trim();
    var numStr = formatInt(amountInt);
    if (!cur) { el.textContent = numStr; return; }
    if (isAsciiText(cur)) {
      el.textContent = numStr + " " + cur;
    } else {
      el.innerHTML = numStr + ' <span class="mm-win-cur-cyr">' + cur.replace(/</g, "&lt;") + "</span>";
    }
  }
  function closeAllModals() {
    state.settingsOpen = false; state.cashoutOpen = false; state.gameoverOpen = false; state.isPaused = false;
    state.exitDelayLeft = 0; state.exitCooldown = 0; state.crashTs = 0;
    if (state.gameoverTimer) { clearTimeout(state.gameoverTimer); state.gameoverTimer = null; }
    [dom.settingsModal, dom.pauseModal, dom.cashoutModal].forEach(function (m) {
      if (m) { m.classList.remove("mm-open"); m.classList.remove("wm-open"); }
    });
  }
  function closeExtraWinterPopups(app) {
    if (!app) return;
    try { if (app.saveme && app.saveme.close) app.saveme.close(); } catch (e) {}
    try { if (app.highScoreScreen && app.highScoreScreen.close) app.highScoreScreen.close(); } catch (e) {}
    try { if (app.prizeScreen && app.prizeScreen.close) app.prizeScreen.close(); } catch (e) {}
    try { if (app.boostPanel && app.boostPanel.close) app.boostPanel.close(); } catch (e) {}
    try { if (app.buyBoards && app.buyBoards.close) app.buyBoards.close(); } catch (e) {}
    try { if (state.game && state.game.hud && state.game.hud.paused && state.game.hud.paused.close) state.game.hud.paused.close(); } catch (e) {}
  }
  function emitWinterSync(event, extra) {
    if (state._wmSuppressSync) return;
    if (window.parent && window.parent !== window) {
      var payload = { type: "mm_sync_event", source: "ny", event: event };
      if (extra) {
        if (typeof extra.score === "number") payload.score = extra.score;
        if (typeof extra.balance === "number") payload.balance = extra.balance;
      }
      try { window.parent.postMessage(payload, "*"); } catch (err) {}
    }
  }
  function cancelWinterIntro(game) {
    if (!game || !game.intro) return;
    try {
      game.intro.playing = false;
      game.intro.time = 0;
      if (game.intro.step1) game.intro.step1.playing = false;
      if (game.intro.step2) game.intro.step2.playing = false;
      if (game.intro.step3) game.intro.step3.playing = false;
    } catch (e) {}
  }
  function forceIdleCameraPose(game) {
    if (!game || !game.camera) return;
    var camSys = game.camera;
    try {
      if (!camSys.rig && typeof camSys.setup === "function") camSys.setup();
      camSys.running = false;
      camSys._controlled = false;
      camSys._animating = false;
      camSys.suspend = false;
      camSys.tunnel = false;
      camSys._shakePower = 0;
      var rig = camSys.rig;
      if (rig) {
        if (typeof rig.resetLevel === "function") rig.resetLevel("_tunnel");
        rig.x = 0; rig.y = 0; rig.z = 0;
        rig.rx = 0; rig.ry = 0; rig.rz = 0;
        rig.idleX = -21.94232;
        rig.idleY = -13.06444;
        rig.idleZ = 11.95625;
        rig.idleRotX = 16.37991 * (Math.PI / 180);
        rig.idleRotY = 59.09998 * (Math.PI / 180);
        rig.mainX = 0;
        rig.mainY = 33.8;
        rig.mainZ = 33;
        rig.mainRotX = -0.375;
        rig.mainRotY = 0;
        rig.fov = 71.99513;
      }
      if (typeof camSys.updateIdle === "function") camSys.updateIdle(0);
    } catch (e) {}
  }
  function pinHeroAtIdleSpot(game) {
    if (!game || !game.hero) return;
    var h = game.hero;
    try {
      if (h.lane) { h.lane.reset(); h.lane.turnOff(); }
      if (h.jump && typeof h.jump.turnOff === "function") h.jump.turnOff();
      if (h.roll && typeof h.roll.turnOff === "function") h.roll.turnOff();
      if (h.jetpack && typeof h.jetpack.turnOff === "function" && h.jetpack.isOn && h.jetpack.isOn()) h.jetpack.turnOff(false);
      if (h.pogo && typeof h.pogo.turnOff === "function" && h.pogo.isOn && h.pogo.isOn()) h.pogo.turnOff();
      if (h.sneakers && typeof h.sneakers.turnOff === "function" && h.sneakers.isOn && h.sneakers.isOn()) h.sneakers.turnOff(false);
      if (h.hoverboard && typeof h.hoverboard.turnOff === "function") h.hoverboard.turnOff();
      if (h.body) {
        if (h.body.velocity && typeof h.body.velocity.reset === "function") h.body.velocity.reset();
        h.body.x = 1.2;
        h.body.z = 0;
        h.body.bottom = 0;
        h.body.lane = 0;
        h.body.ghost = false;
      }
      h.x = 1.2;
      h.z = 0;
      h.ry = 0;
      if (h.body && typeof h.body.y === "number") h.y = h.body.y;
      if (typeof h.resetModel === "function") h.resetModel();
      if (h.state && h.state.params) {
        h.state.params.playing = false;
        h.state.params.dead = false;
        h.state.params.special = false;
        h.state.params.hoverboard = false;
      }
      if (h.state && typeof h.state.set === "function" && (!h.state.current || h.state.current !== "idle")) {
        h.state.set("idle");
      }
    } catch (e) {}
  }
  function enforceMenuTrainView(game) {
    if (!game || state.isRunning || state.gameoverOpen || state.cashoutOpen) return;
    if (game.intro && game.intro.playing) return;
    forceIdleCameraPose(game);
    pinHeroAtIdleSpot(game);
  }
  function goToMenuInstant(fromSync) {
    stopCameraShake(); closeAllModals(); state.isRunning = false; state.syncedPose = null; removePortal3D();
    var g = state.game;
    try {
      if (g) {
        g.timeScale = 1;
        g.reseted = false;
        cancelWinterIntro(g);
        if (g.camera) {
          g.camera._controlled = false;
          g.camera._animating = false;
          g.camera.suspend = false;
          g.camera.running = false;
          g.camera.tunnel = false;
          g.camera._shakePower = 0;
          if (g.camera.rig && typeof g.camera.rig.reset === "function") g.camera.rig.reset();
        }
        // Гарантируем, что game.idle() не пропустит сброс уровня/камеры, если state уже был 0 (IDLE)
        if (g.state === 0) g.state = -1;
      }
    } catch (e) {}
    if (!fromSync) emitWinterSync("title", { score: 0, balance: Math.round(state.settings.startBalance) });
    var app = state.app;
    try {
      closeExtraWinterPopups(app);
      if (app && app.gameover && app.gameover.close) app.gameover.close();
      if (app && app.nav && typeof app.nav.toTitleScreen === "function") {
        app.nav.toTitleScreen();
      } else if (g && typeof g.idle === "function") {
        g.idle();
      }
      if (g) {
        cancelWinterIntro(g);
        enforceMenuTrainView(g);
        setTimeout(function () { enforceMenuTrainView(state.game); }, 45);
        setTimeout(function () { enforceMenuTrainView(state.game); }, 140);
        setTimeout(function () { enforceMenuTrainView(state.game); }, 300);
      }
    } catch (e) {}
  }
  function playAgainInstant() {
    stopCameraShake(); closeAllModals(); state.syncedPose = null; removePortal3D();
    try { if (state.game) state.game.timeScale = 1; } catch (e) {}
    var app = state.app;
    try {
      closeExtraWinterPopups(app);
      if (app && app.gameover && app.gameover.close) app.gameover.close();
      if (app && app.nav && typeof app.nav.toGame === "function") { app.nav.toGame(); return; }
      if (state.game && typeof state.game.runWithIntro === "function") state.game.runWithIntro();
    } catch (e) {}
  }
  function triggerCashout(fromSync) {
    if (state.cashoutOpen || state.gameoverOpen) return;
    state.cashoutOpen = true; state.isRunning = false; state.isPaused = false;
    state.exitDelayLeft = 0; state.syncedPose = null;
    stopCameraShake(); removePortal3D();
    closeExtraWinterPopups(state.app);
    if (!fromSync) {
      try { if (state.game && state.game.sfx) state.game.sfx.play("pickup-powerup"); } catch (e) {}
      emitWinterSync("cashout", { score: Math.max(0, Math.round((state.game && state.game.stats && state.game.stats.score) || state.runScore || 0)), balance: Math.round(state.balance) });
    }
    try { if (state.game && state.game.hud && state.game.hud.close) state.game.hud.close(); } catch (e) {}

    var target = Math.round(state.balance);
    var dur = fromSync ? 1 : 950;
    var t0 = performance.now();
    var valEl = dom.cashoutModal && dom.cashoutModal.querySelector("#mm-win-val, .mm-win-val");
    var btnEl = dom.cashoutModal && dom.cashoutModal.querySelector("#mm-win-again, .mm-win-btn");
    if (btnEl) btnEl.textContent = tr("newRunBtn");
    positionBars();
    layoutCashoutCard(state.overlayRect);
    renderCashoutValue(valEl, fromSync ? target : 0);
    if (dom.cashoutModal) {
      dom.cashoutModal.classList.remove("mm-open");
      void dom.cashoutModal.offsetWidth;
      dom.cashoutModal.classList.add("mm-open");
    }

    function stepCount(now) {
      if (!state.cashoutOpen) return;
      var p = Math.min(1, (now - t0) / dur);
      var eased = 1 - Math.pow(1 - p, 3);
      renderCashoutValue(valEl, p >= 1 ? target : Math.round(target * eased));
      if (p < 1) requestAnimationFrame(stepCount);
    }
    if (!fromSync) requestAnimationFrame(stepCount);
  }
  function mapRankName(name) {
    if (!name || typeof name !== "string") return "";
    return MM_RANK_NAME_MAP[name.trim().toLowerCase()] || name;
  }
  function makeClassicRectComp(PIXI, wBorder, hBorder, ox, oy, wInner, hInner, fillColor, round) {
    var box = new PIXI.Container();
    try {
      var tex = PIXI.Texture.from("box-border-grey.png");
      if (tex && tex.valid && PIXI.NineSlicePlane) {
        var border = new PIXI.NineSlicePlane(tex, 24, 24, 24, 24);
        border.width = wBorder;
        border.height = hBorder;
        border.x = -wBorder * 0.5 + ox;
        border.y = -hBorder * 0.5 + oy;
        box.addChild(border);
      }
    } catch (e) {}
    var g = new PIXI.Graphics();
    g.beginFill(fillColor, 1);
    g.drawRoundedRect(-wInner * 0.5, -hInner * 0.5, wInner, hInner, round);
    g.endFill();
    box.addChild(g);
    return box;
  }
  function styleClassicGameoverUI() {
    var app = state.app;
    var go = app && app.gameover;
    var PIXI = getPIXI();
    if (!go || !PIXI || !go.opened) return;
    try {
      var sc = Math.max(0, Math.round(state.runScore || (state.game && state.game.stats && state.game.stats.score) || 0));
      var balStr = fmtMoney(state.balance);

      if (go.panel) { go.panel.visible = false; go.panel.renderable = false; }
      if (go.doubleUpButton) { go.doubleUpButton.visible = false; go.doubleUpButton.interactive = false; }
      if (go.currencies) { go.currencies.visible = false; go.currencies.renderable = false; }
      if (go.leaderboard) { go.leaderboard.visible = false; go.leaderboard.renderable = false; }

      if (!go._wmClassicView) {
        var root = new PIXI.Container();
        go.addChild(root);

        var card = makeClassicRectComp(PIXI, 712, 1024, 5, 6, 690, 1000, 0xeeeeee, 16);
        card.x = 0;
        card.y = -90;
        root.addChild(card);

        var content = new PIXI.Container();
        content.x = 0;
        content.y = -427;
        root.addChild(content);

        var cTag = new PIXI.Container();
        cTag.x = 130;
        cTag.y = -80;
        var cSh = new PIXI.Graphics();
        cSh.beginFill(0x000000, 1);
        cSh.drawRoundedRect(-75 + 1.4, -17.5 + 1.4, 150, 35, 10);
        cSh.endFill();
        var cBg = new PIXI.Graphics();
        cBg.beginFill(0x524f4f, 1);
        cBg.drawRoundedRect(-75, -17.5, 150, 35, 10);
        cBg.endFill();
        var cTxt = new PIXI.Text("0", {
          fontFamily: "Lilita One, Rubik, sans-serif",
          fontSize: 30,
          fill: 0xf6f6f6,
          align: "center",
          dropShadow: true,
          dropShadowDistance: 1
        });
        cTxt.anchor.set(0.5, 0.5);
        cTag.addChild(cSh, cBg, cTxt);
        content.addChild(cTag);

        var rkBox = new PIXI.Container();
        rkBox.x = 0;
        rkBox.y = 306;
        content.addChild(rkBox);
        var rkRows = [];
        for (var ri = 0; ri < 10; ri++) {
          var row = new PIXI.Container();
          row.y = ri * 52;
          var rBg = new PIXI.Graphics();
          var rStyle = {
            fontFamily: "Lilita One, Rubik, sans-serif",
            fontSize: 25,
            fill: 0x0a2b53,
            align: "center",
            dropShadow: false
          };
          var tIdx = new PIXI.Text("", rStyle);
          tIdx.anchor.set(1, 0.5);
          tIdx.x = -250;
          var tName = new PIXI.Text("", rStyle);
          tName.anchor.set(0, 0.5);
          tName.x = -220;
          var tScore = new PIXI.Text("", rStyle);
          tScore.anchor.set(1, 0.5);
          tScore.x = 290;
          row.addChild(rBg, tIdx, tName, tScore);
          rkBox.addChild(row);
          rkRows.push({ box: row, bg: rBg, idx: tIdx, name: tName, score: tScore });
        }

        var menu = new PIXI.Container();
        menu.x = 0;
        menu.y = 577;
        root.addChild(menu);

        var btnBack = new PIXI.Container();
        btnBack.x = -270;
        btnBack.y = -12;
        btnBack.interactive = true;
        btnBack.buttonMode = true;
        btnBack.addChild(makeClassicRectComp(PIXI, 166, 120, 5, 6, 142, 94, 0x383838, 12));
        try {
          var houseIcon = PIXI.Sprite.from("icon-white-house.png");
          houseIcon.anchor.set(0.5);
          btnBack.addChild(houseIcon);
        } catch (e) {}
        var backLbl = new PIXI.Text("Menu", {
          fontFamily: "Lilita One, Rubik, sans-serif",
          fontSize: 28,
          fill: 0xffffff,
          align: "center",
          dropShadow: true,
          dropShadowDistance: 2,
          dropShadowAlpha: 0.5
        });
        backLbl.anchor.set(0.5);
        backLbl.y = 75;
        btnBack.addChild(backLbl);
        btnBack.on("pointertap", function () {
          try { if (state.app && state.app.sound) state.app.sound.play("gui-tap"); } catch (e) {}
          goToMenuInstant(false);
        });
        menu.addChild(btnBack);

        var btnPlay = new PIXI.Container();
        btnPlay.x = 180;
        btnPlay.y = -12;
        btnPlay.interactive = true;
        btnPlay.buttonMode = true;
        btnPlay.addChild(makeClassicRectComp(PIXI, 346, 120, 5, 6, 322, 94, 0x41972a, 12));
        var playLbl = new PIXI.Text("PLAY", {
          fontFamily: "Lilita One, Rubik, sans-serif",
          fontSize: 50,
          fill: 0xffffff,
          align: "center",
          dropShadow: false
        });
        playLbl.anchor.set(0.5);
        btnPlay.addChild(playLbl);
        btnPlay.on("pointertap", function () {
          try { if (state.app && state.app.sound) state.app.sound.play("gui-tap"); } catch (e) {}
          playAgainInstant();
        });
        menu.addChild(btnPlay);

        go._wmClassicView = { root: root, content: content, cTxt: cTxt, rkRows: rkRows, backLbl: backLbl, playLbl: playLbl };
      }

      var cv = go._wmClassicView;
      cv.root.visible = true;

      var isRuGo = state.settings.lang !== "en";
      var goFont = isRuGo ? "Rubik, sans-serif" : "Lilita One, Rubik, sans-serif";
      if (cv.backLbl) {
        cv.backLbl.text = tr("menu");
        if (cv.backLbl.style) {
          cv.backLbl.style.fontFamily = goFont;
          cv.backLbl.style.fontWeight = isRuGo ? "800" : "normal";
        }
      }
      if (cv.playLbl) {
        cv.playLbl.text = tr("playAgain");
        if (cv.playLbl.style) {
          cv.playLbl.style.fontFamily = goFont;
          cv.playLbl.style.fontWeight = isRuGo ? "900" : "normal";
        }
        cv.playLbl.scale.set(1);
        if (cv.playLbl.width > 290) cv.playLbl.scale.set(290 / cv.playLbl.width);
      }

      if (go.character) {
        if (go.character.parent !== cv.content) cv.content.addChild(go.character);
        go.character.visible = true;
        // _0x57ade4 sprite has size=400, scale.y=-1, anchor(0.5,0) -> extends UPWARD from y by 400*scale.
        // Card inner bounds in content space: X [-345..345], Y [-163..837], ranking starts at Y=280.
        // Place character cleanly inside left-top area X [-335..0], Y [-100..246] matching classic jake.png.
        var charSc = 0.84;
        if (go.character.sprite && go.character.sprite.texture && go.character.sprite.texture.height > 50) {
          var th = go.character.sprite.texture.height;
          charSc = Math.max(0.68, Math.min(0.86, 336 / th));
        }
        if (go.character.scale) go.character.scale.set(charSc);
        go.character.x = -168;
        go.character.y = 246;
      }
      if (go.scoreboard) {
        if (go.scoreboard.parent !== cv.content) cv.content.addChild(go.scoreboard);
        go.scoreboard.visible = true;
        go.scoreboard.x = 130;
        go.scoreboard.y = 130;
        if (go.scoreboard.scale) go.scoreboard.scale.set(1);
        if (go.scoreboard.icon) go.scoreboard.icon.visible = false;
        if (go.scoreboard.title) {
          var scTitleTxt = tr("goScore");
          try {
            var tDisp = go.scoreboard.title.display || go.scoreboard.title._text || go.scoreboard.title;
            if (tDisp && tDisp.style) {
              tDisp.style.fontFamily = isRuGo ? "Rubik, sans-serif" : "Titan One";
              tDisp.style.fontWeight = isRuGo ? "900" : "normal";
              tDisp.style.fontSize = isRuGo ? 46 : 60;
            }
            var goTitleSig = scTitleTxt + "|" + (isRuGo ? "ru" : "en");
            if (go.scoreboard.title._wmTitleSig !== goTitleSig) {
              go.scoreboard.title._wmTitleSig = goTitleSig;
              if ("text" in go.scoreboard.title) go.scoreboard.title.text = scTitleTxt;
              if (tDisp && "text" in tDisp) tDisp.text = scTitleTxt;
              if (tDisp && typeof tDisp.updateText === "function") tDisp.updateText(true);
            }
            var tw = (tDisp && tDisp.width) || 160;
            if (go.scoreboard.starL) go.scoreboard.starL.x = -tw * 0.5 - 22;
            if (go.scoreboard.starR) go.scoreboard.starR.x = tw * 0.5 + 22;
          } catch (eT) {}
        }
        if (go.scoreboard.score) {
          go.scoreboard.score.text = String(sc);
          if (go.scoreboard.score._text) go.scoreboard.score._text.text = String(sc);
        }
        if (go.scoreboard.coins) {
          go.scoreboard.coins.x = 0;
          go.scoreboard.coins.text = balStr;
          if (go.scoreboard.coins._text) {
            go.scoreboard.coins._text.text = balStr;
            if (go.scoreboard.coins._text.anchor) go.scoreboard.coins._text.anchor.set(0.5, 0.5);
          }
        }
      }

      cv.cTxt.text = balStr;
      cv.cTxt.scale.set(1);
      if (cv.cTxt.width > 134) cv.cTxt.scale.set(134 / cv.cTxt.width);

      var list = RANK_PLAYERS.slice(0, 9);
      list.push({ name: tr("you"), score: sc, me: true });
      list.sort(function (a, b) { return b.score - a.score; });
      if (list.length > 10) list.length = 10;
      for (var i = 0; i < 10; i++) {
        var item = list[i];
        var r = cv.rkRows[i];
        if (!item || !r) continue;
        var rankNum = i + 1;
        var col = item.me ? 0xfff155 : (rankNum % 2 ? 0xcadae4 : 0xadc7d8);
        r.bg.clear();
        r.bg.beginFill(col, 1);
        r.bg.drawRect(-320, -26, 640, 52);
        r.bg.endFill();
        r.idx.text = String(rankNum);
        r.name.text = item.name;
        if (r.name.style) {
          r.name.style.fontFamily = (item.me && isRuGo) ? "Rubik, sans-serif" : "Lilita One, Rubik, sans-serif";
          r.name.style.fontWeight = (item.me && isRuGo) ? "800" : "normal";
        }
        r.score.text = String(item.score);
      }

      var vh = go.viewportHeight || 1000;
      var vw = go.viewportWidth || 1000;
      var fitScale = Math.min((vh - 28) / 1350, (vw - 20) / 760);
      cv.root.scale.set(fitScale);
      cv.root.x = 0;
      cv.root.y = 0;
      go.visible = true;
    } catch (e) { try { console.error("styleClassicGameoverUI err:", e); } catch (e2) {} }
  }
  function openGameoverScreen(fromSync) {
    if (state.cashoutOpen || (state.gameoverOpen && !fromSync)) return;
    state.gameoverOpen = true; state.isRunning = false; state.isPaused = false;
    state.syncedPose = null;
    stopCameraShake();
    if (dom.pauseModal) { dom.pauseModal.classList.remove("mm-open"); dom.pauseModal.classList.remove("wm-open"); }
    removePortal3D();
    var app = state.app;
    closeExtraWinterPopups(app);
    var sc = Math.max(0, Math.round(state.runScore || (state.game && state.game.stats && state.game.stats.score) || 0));
    state.runScore = sc;
    if (!fromSync) {
      emitWinterSync("gameover", { score: sc, balance: Math.round(state.balance) });
    }
    try {
      if (app && app.gameover && typeof app.gameover.open === "function") {
        if (!app.gameover._wmHooked) {
          app.gameover._wmHooked = true;
          var origHome = app.gameover.onTapHome;
          if (typeof origHome === "function") {
            app.gameover.onTapHome = function () {
              goToMenuInstant(false);
            };
          }
          var origPlay = app.gameover.onTapPlay;
          if (typeof origPlay === "function") {
            app.gameover.onTapPlay = function () {
              state.gameoverOpen = false;
              return origPlay.apply(this, arguments);
            };
          }
          var origResize = app.gameover.onResize;
          if (typeof origResize === "function") {
            app.gameover.onResize = function () {
              var rr = origResize.apply(this, arguments);
              styleClassicGameoverUI();
              return rr;
            };
          }
          var origClose = app.gameover.onClose;
          if (typeof origClose === "function") {
            app.gameover.onClose = function () {
              state.gameoverOpen = false;
              return origClose.apply(this, arguments);
            };
          }
        }
        try { if (app.title && app.title.opened && typeof app.title.close === "function") app.title.close(); } catch (e0) {}
        if (state.game && state.game.stats) {
          if (state.game.stats.data) state.game.stats.data.score = sc * 10;
          try { state.game.stats.coins = Math.round(state.balance); } catch (e0) {}
        }
        app.gameover.open();
        app.gameover.visible = true;
        styleClassicGameoverUI();
        setTimeout(styleClassicGameoverUI, 80);
        setTimeout(styleClassicGameoverUI, 300);
      }
    } catch (e) { try { console.error("openGameoverScreen err:", e); } catch (e2) {} }
  }
  function applyIncomingWinterSync(sync) {
    if (!sync || sync.source === "ny") return;
    if (sync.runId && sync.runId === state._wmLastSyncRunId) return;
    state._wmLastSyncRunId = sync.runId || 0;
    state._wmSuppressSync = true;
    try {
      if (sync.screen === "gameover") {
        var sc = Math.max(0, Math.round(Number(sync.score) || 0));
        var bal = (typeof sync.balance === "number" && isFinite(sync.balance)) ? Math.round(sync.balance) : state.balance;
        state.runScore = sc;
        state.balance = bal;
        if (state.game && state.game.stats) {
          if (state.game.stats.data) state.game.stats.data.score = sc * 10;
          try { state.game.stats.coins = bal; } catch (e0) {}
        }
        state.cashoutOpen = false;
        if (dom.cashoutModal) dom.cashoutModal.classList.remove("mm-open");
        openGameoverScreen(true);
      } else if (sync.screen === "cashout") {
        if (typeof sync.balance === "number" && isFinite(sync.balance)) state.balance = Math.round(sync.balance);
        if (state.gameoverOpen && state.app && state.app.gameover && state.app.gameover.close) state.app.gameover.close();
        state.gameoverOpen = false;
        if (!state.cashoutOpen) triggerCashout(true);
      } else if (sync.screen === "title" || sync.screen === "running") {
        goToMenuInstant(true);
      }
    } catch (e) {}
    setTimeout(function () { state._wmSuppressSync = false; }, 120);
  }
  function tryBuyHoverboard(hb) {
    var cost = Math.round(state.settings.hoverboardCost);
    if (cost <= 0) return true;
    if (state.balance < cost) {
      state.hoverboardErrorUntil = performance.now() + 750;
      flashHero("red", COL_NUM_RED, COL_STROKE_RED, 520, 0.11, true);
      try { if (state.game && state.game.sfx) state.game.sfx.play("hero-stumble"); } catch (e) {}
      return false;
    }
    state.balance = Math.max(0, Math.round(state.balance - cost));
    flashHero("blue", COL_NUM_BLUE, COL_STROKE_BLUE, 380, 0.11, false);
    return true;
  }
  window.WinterMod = { tryBuyHoverboard: tryBuyHoverboard };
  function triggerHoverboard() {
    var g = state.game;
    if (!g || !state.isRunning || state.isPaused || state.settingsOpen || state.cashoutOpen || state.gameoverOpen || state.elapsed < 0.25) return;
    var now = performance.now();
    if (now - state.lastHbTapTs < 280) return;
    state.lastHbTapTs = now;
    var hb = g.hero && g.hero.hoverboard;
    if (!hb || (typeof hb.isOn === "function" && hb.isOn())) return;
    try {
      if (state.app && state.app.user && state.app.user.boosts && state.app.user.boosts.consumables) {
        state.app.user.boosts.consumables.hoverboard = 99;
      }
      if (typeof hb.turnOn === "function") hb.turnOn();
      else if (typeof hb.start === "function") hb.start();
    } catch (e) {}
  }
  function hookGameInstance(game) {
    if (!game || state.hooked) return;
    state.hooked = true;
    state.game = game;
    state.app = game.app;
    try { if (game.tutorial) game.tutorial.enabled = false; } catch (e) {}
    try {
      if (window.snowParticles && window.snowParticles.data) {
        window.snowParticles.data.velocityXMod = [-4, -7];
        if (IS_TOUCH) window.snowParticles.data.rate = 0.18;
        else if (IS_LOW_END) window.snowParticles.data.rate = 0.35;
      }
    } catch (e) {}
    try {
      var rnd = state.app && state.app.stage && state.app.stage.renderer;
      var capDpr = CAP_DPR;
      if (rnd && rnd.resolution > capDpr) { rnd.resolution = capDpr; }
      if (rnd && typeof rnd.on === "function" && !rnd._wmPostRenderHooked) {
        rnd._wmPostRenderHooked = true;
        rnd.on("postrender", function () {
          if (rnd.renderingToScreen === false || (rnd.renderTexture && rnd.renderTexture.current)) return;
          state._wmLastPostRenderTs = performance.now();
          renderOverlayFrame(state._wmLastPostRenderTs);
        });
      }
    } catch (e) {}
        function scheduleGameoverAfterCatch() {
      if (state.gameoverOpen || state.cashoutOpen) return;
      if (state.gameoverTimer) clearTimeout(state.gameoverTimer);
      var elapsedSinceCrash = state.crashTs ? (performance.now() - state.crashTs) : 0;
      var waitMs = Math.max(250, 1750 - elapsedSinceCrash);
      state.gameoverTimer = setTimeout(function () {
        state.gameoverTimer = null;
        if (!state.cashoutOpen && !state.gameoverOpen) openGameoverScreen(false);
      }, waitMs);
    }
    try {
      if (state.app) {
        if (state.app.saveme && typeof state.app.saveme.open === "function") {
          state.app.saveme.open = function () { scheduleGameoverAfterCatch(); };
        }
        if (state.app.highScoreScreen && typeof state.app.highScoreScreen.open === "function") {
          state.app.highScoreScreen.open = function () { openGameoverScreen(); };
        }
        if (state.app.prizeScreen && typeof state.app.prizeScreen.open === "function") {
          state.app.prizeScreen.open = function () {};
        }
        if (state.app.buyBoards && typeof state.app.buyBoards.open === "function") {
          state.app.buyBoards.open = function () {};
        }
        if (state.app.boostPanel && typeof state.app.boostPanel.open === "function") {
          state.app.boostPanel.open = function () {};
        }
        if (state.app.nav && typeof state.app.nav.toGameover === "function") {
          state.app.nav.toGameover = function () { openGameoverScreen(); };
        }
        if (state.app.notification) {
          state.app.notification.visible = false;
          state.app.notification.renderable = false;
          if (typeof state.app.notification.append === "function") state.app.notification.append = function () {};
        }
      }
      if (typeof game.onBlur === "function") {
        game.onBlur = function () {
          if (state.isRunning && !state.isPaused && !state.cashoutOpen && !state.gameoverOpen) togglePause();
        };
      }
    } catch (e) {}
    if (typeof game.addChild === "function") {
      var origAdd = game.addChild.bind(game);
      game.addChild = function (ent) {
        var res = origAdd(ent);
        if (ent && !ent._wmVisual && !ent._wmSeeded) {
          var isPickup = !!(ent.type && typeof ent.type === "string");
          if (ent.collectible && !isPickup) {
            clearEntityVisual(ent);
            hideOriginalMeshes(ent);
            if (state.pendingCoins.indexOf(ent) === -1) state.pendingCoins.push(ent);
          } else if (ent.collectible && isPickup) {
            setupPowerupEntity(ent);
          }
        }
        if (ent && ent._wmSeeded) ent._wmSeeded = false;
        return res;
      };
    }
    if (typeof game.removeChild === "function") {
      var origRem = game.removeChild.bind(game);
      game.removeChild = function (ent) {
        if (ent) {
          clearEntityVisual(ent);
          var i0 = state.pendingCoins.indexOf(ent); if (i0 !== -1) state.pendingCoins.splice(i0, 1);
          var i1 = state.activePickups.indexOf(ent); if (i1 !== -1) state.activePickups.splice(i1, 1);
          var i2 = state.activeStars.indexOf(ent); if (i2 !== -1) state.activeStars.splice(i2, 1);
        }
        return origRem(ent);
      };
    }
    function markRunStart() {
      stopCameraShake();
      try { if (game.tutorial) game.tutorial.enabled = false; } catch (e) {}
      try { game.timeScale = 1; } catch (e) {}
      closeAllModals();
      state.isRunning = true; state.elapsed = 0; state.runScore = 0;
      state.runPickupCounter = 0; state.lastDeckKind = null; state.deck.length = 0;
      state.fx.length = 0;
      state.runBaseBalance = Math.round(state.settings.startBalance);
      state.balance = state.runBaseBalance; if (dom.timerTxt) dom.timerTxt.textContent = "00:00";
      state.balCacheKey = ""; state.heroFlashFill = null; state.heroFlashStroke = null; state.heroFlashTag = "base";
      state.heroPopStart = -9999; state.heroShakeUntil = 0; state.smoothHeadOff = null; state.smoothBalX = null; state.smoothBalY = null;
      removePortal3D(); ensureHoliday3DTextures(); prewarmWinterTextures();
      try { if (state.app && state.app.user && state.app.user.boosts && state.app.user.boosts.consumables) state.app.user.boosts.consumables.hoverboard = 99; } catch (e) {}
      processPendingCoins();
      for (var ri = 0; ri < state.activePickups.length; ri++) {
        var ap = state.activePickups[ri];
        if (!ap || !ap.active) continue;
        ap.visible = true;
        if (ap._wmPlane) ensurePlaneVisibleInScene(ap, ap._wmPlane);
        if (ap._wmData && ap._wmData.kind === "add") {
          var newAmt = calcPercentAmount(state.runBaseBalance, ap._wmData.pct);
          if (newAmt !== ap._wmData.amount) {
            ap._wmData.amount = newAmt;
            attachPickupPlane(ap, ap._wmData);
          }
        }
      }
      for (var si = 0; si < state.activeStars.length; si++) {
        var as = state.activeStars[si];
        if (as && as.active) {
          as.visible = true;
          if (as._wmPlane) ensurePlaneVisibleInScene(as, as._wmPlane);
          if (as._wmStarGlow) ensurePlaneVisibleInScene(as, as._wmStarGlow);
        }
      }
      seedWinterOpeningCorridor();
      setTimeout(seedWinterOpeningCorridor, 220);
      emitWinterSync("running", { score: 0, balance: Math.round(state.balance) });
    }
    if (game.controller && !game.controller._wmTouchPatched) {
      game.controller._wmTouchPatched = true;
      game.controller.doubleTapUpdate = function () {};
    }
    if (typeof game.idle === "function") {
      var origIdle = game.idle.bind(game);
      game.idle = function () {
        cancelWinterIntro(game);
        if (game.camera) {
          game.camera._controlled = false;
          game.camera._animating = false;
          game.camera.suspend = false;
          game.camera.running = false;
          game.camera.tunnel = false;
        }
        var resIdle = origIdle.apply(this, arguments);
        if (!state.isRunning && !(game.intro && game.intro.playing)) {
          forceIdleCameraPose(game);
          pinHeroAtIdleSpot(game);
        }
        return resIdle;
      };
    }
    if (typeof game.runWithIntro === "function") {
      var origRWI = game.runWithIntro.bind(game);
      game.runWithIntro = function () {
        try {
          if (game.tutorial) game.tutorial.enabled = false;
          cancelWinterIntro(game);
          if (game.camera) {
            game.camera._controlled = false;
            game.camera._animating = false;
            game.camera.running = false;
          }
          forceIdleCameraPose(game);
        } catch (e) {}
        return origRWI.apply(this, arguments);
      };
    }
    if (typeof game.runFromIntro === "function") {
      var origRFI = game.runFromIntro.bind(game);
      game.runFromIntro = function () { var r = origRFI.apply(this, arguments); markRunStart(); return r; };
    }
    if (typeof game.run === "function") {
      var origRun = game.run.bind(game);
      game.run = function () { var r = origRun.apply(this, arguments); markRunStart(); return r; };
    }
    if (typeof game.reset === "function") {
      var origReset = game.reset.bind(game);
      game.reset = function () {
        state.pendingCoins.length = 0; state.activePickups.length = 0; state.activeStars.length = 0;
        state.deck.length = 0; state.fx.length = 0; removePortal3D();
        return origReset.apply(this, arguments);
      };
    }
        if (typeof game.gameover === "function") {
      var origGO = game.gameover.bind(game);
      game.gameover = function () {
        if (state.cashoutOpen) return;
        var r = origGO.apply(this, arguments);
        state.crashTs = performance.now();
        scheduleGameoverAfterCatch();
        return r;
      };
    }
    if (typeof game.update === "function") {
      var origUpd = game.update.bind(game);
      game.update = function () {
        if (!state.frameVisible) return;
        if (state.cashoutOpen || state.gameoverOpen || state.isPaused) { stopCameraShake(); return; }
        var r = origUpd.apply(this, arguments); applyDesktopMenuProportions(game); captureSyncedBalancePose(game);
        if (state.pendingCoins.length) processPendingCoins();
        var now = performance.now();
        if (state.isRunning && !state.isPaused && !state.cashoutOpen && !state.gameoverOpen) {
          if (game.stats && typeof game.stats.score === "number") state.runScore = game.stats.score;
          for (var i = state.activePickups.length - 1; i >= 0; i--) {
            var pk = state.activePickups[i];
            if (!pk || !pk.active || !pk._wmPlane) { state.activePickups.splice(i, 1); continue; }
            var pl = pk._wmPlane;
            if (!pl._worldActive || !pl.scene || (pl.view3d && (!pl.view3d.renderable || !pl.view3d.group))) {
              ensurePlaneVisibleInScene(pk, pl);
            }
            pl.y = (pk._wmBaseY || 0.6) + Math.sin(now * 0.005 + (pk._wmPhase || 0)) * 0.45;
          }
          for (var s = state.activeStars.length - 1; s >= 0; s--) {
            var st = state.activeStars[s];
            if (!st || !st._wmPlane || !st.active) { state.activeStars.splice(s, 1); continue; }
            ensureStarGlowAndNoSpin(st);
          }
        }
        return r;
      };
    }
    ensureHoliday3DTextures();
    state.readyFrames = 0;
  }
  var dom = {};
  var overlayCnv = null, overlayCtx = null, flakes = [];
  function stopEvt(e) { if (e && e.stopPropagation) e.stopPropagation(); }
  function makeWinterBadgeDataURL() {
    try {
      var c = document.createElement("canvas"); c.width = 96; c.height = 96;
      var x = c.getContext("2d");
      var g = x.createLinearGradient(0, 0, 0, 96);
      g.addColorStop(0, "#0b1a40"); g.addColorStop(0.55, "#174ea6"); g.addColorStop(1, "#38bdf8");
      x.fillStyle = g; x.fillRect(0, 0, 96, 96);
      x.fillStyle = "#e0f2fe"; x.beginPath(); x.ellipse(48, 92, 60, 18, 0, 0, Math.PI * 2); x.fill();
      x.fillStyle = "#78350f"; x.fillRect(42, 72, 12, 16);
      x.fillStyle = "#15803d"; x.beginPath(); x.moveTo(48, 20); x.lineTo(76, 52); x.lineTo(64, 52); x.lineTo(82, 76); x.lineTo(14, 76); x.lineTo(32, 52); x.lineTo(20, 52); x.closePath(); x.fill();
      x.fillStyle = "#22c55e"; x.beginPath(); x.moveTo(48, 22); x.lineTo(69, 48); x.lineTo(59, 48); x.lineTo(74, 72); x.lineTo(22, 72); x.lineTo(37, 48); x.lineTo(27, 48); x.closePath(); x.fill();
      x.fillStyle = "#fde047"; x.beginPath();
      for (var i = 0; i < 10; i++) { var a = -Math.PI / 2 + i * Math.PI / 5, r = i % 2 === 0 ? 11 : 4.6; x[i === 0 ? "moveTo" : "lineTo"](48 + Math.cos(a) * r, 18 + Math.sin(a) * r); }
      x.closePath(); x.fill();
      var orbs = [[38, 46, "#ef4444"], [58, 49, "#fde047"], [34, 66, "#fde047"], [50, 62, "#ef4444"], [64, 68, "#38bdf8"]];
      for (var j = 0; j < orbs.length; j++) { x.fillStyle = orbs[j][2]; x.beginPath(); x.arc(orbs[j][0], orbs[j][1], 4.2, 0, Math.PI * 2); x.fill(); }
      return c.toDataURL("image/png");
    } catch (e) { return ""; }
  }
  function getClassicDoc() {
    try {
      if (window.parent && window.parent !== window) {
        var fc = window.parent.document.getElementById("frame-classic");
        if (fc && fc.contentDocument && fc.contentDocument.getElementById("mm-top-bar")) return fc.contentDocument;
      }
    } catch (e) {}
    return null;
  }
  function applyDesktopMenuProportions(game) {
    var ttl = window.__WM_TITLE || (state.app && state.app.title);
    var isIdleMenu = !!(ttl && ttl.opened && !state.isRunning && !state.cashoutOpen && !state.gameoverOpen);
    if (!isIdleMenu) return;

    var w = window.innerWidth || 1;
    var h = window.innerHeight || 1;
    var aspect = w / h;
    var isWide = aspect > 1.15;

    if (ttl.btnPlay) {
      try {
        var bp = ttl.btnPlay;
        if (!bp._wmNoWobble && typeof bp.updateTransform === "function") {
          var origUT = bp.updateTransform;
          bp._wmNoWobble = true;
          bp.updateTransform = function () {
            origUT.call(this);
            if (this.label) this.label.rotation = 0.15;
          };
        }
        var targetTxt = IS_TOUCH ? tr("startPromptSingleMob") : tr("startPromptSinglePC");
        var isRu = state.settings.lang !== "en";
        var lenScale = targetTxt.length > 24 ? 0.72 : (targetTxt.length > 18 ? 0.80 : 0.88);
        var targetFontSize = Math.round(50 * lenScale);
        var lbl = bp.label || bp;
        var txtObj = (lbl && lbl._text) || (lbl && lbl.display) || lbl;
        if (lbl) {
          lbl.rotation = 0.15;
          if ("text" in lbl && lbl.text !== targetTxt) lbl.text = targetTxt;
        }
        var vw = ttl.viewportWidth || w;
        var vh = ttl.viewportHeight || h;
        var bpSig = targetTxt + "|" + (isRu ? "ru" : "en") + "|" + Math.round(vw) + "|" + Math.round(vh);
        var needTxtUpd = (bp._wmBtnSig !== bpSig);
        if (txtObj && txtObj.style) {
          var st = txtObj.style;
          var wantFont = isRu ? CYR_FONT : "Titan One";
          var wantWeight = isRu ? "800" : "normal";
          if (st.fontFamily !== wantFont) { st.fontFamily = wantFont; needTxtUpd = true; }
          if (st.fontWeight !== wantWeight) { st.fontWeight = wantWeight; needTxtUpd = true; }
          if (st.fontSize !== targetFontSize) { st.fontSize = targetFontSize; needTxtUpd = true; }
          if (needTxtUpd) {
            st.fill = 0xffffff;
            st.align = "center";
            st.lineJoin = "round";
            st.dropShadow = false;
          }
        }
        if (txtObj && "text" in txtObj && txtObj.text !== targetTxt) { txtObj.text = targetTxt; needTxtUpd = true; }
        if (needTxtUpd && txtObj && typeof txtObj.updateText === "function") txtObj.updateText(true);

        if (needTxtUpd || !bp._wmCachedScale) {
          var baseScale = isWide ? Math.max(0.76, Math.min(0.96, 1.38 / aspect)) : 0.96;
          bp.scale.set(baseScale);
          if (typeof bp.getLocalBounds === "function") {
            var lb = bp.getLocalBounds();
            var renderedW = (lb && lb.width ? lb.width : 0) * baseScale;
            if (renderedW > vw * 0.88 && renderedW > 10) {
              baseScale = Math.max(0.32, baseScale * ((vw * 0.88) / renderedW));
              bp.scale.set(baseScale);
            }
          }
          bp._wmCachedScale = baseScale;
          bp._wmBtnSig = bpSig;
        } else {
          bp.scale.set(bp._wmCachedScale);
        }
        bp.position.x = vw * 0.5;
        bp.position.y = vh * (isWide ? 0.835 : 0.805);
      } catch (e) {}
    }

    var introPlaying = !!(game && game.intro && game.intro.playing);
    if (game && !state.isRunning && !introPlaying) {
      forceIdleCameraPose(game);
      pinHeroAtIdleSpot(game);
    }
  }
  var cachedGameCanvas = null;
  function getGameCanvasEl() {
    if (cachedGameCanvas && cachedGameCanvas.isConnected) return cachedGameCanvas;
    cachedGameCanvas = document.querySelector("canvas:not(#wm-overlay)");
    return cachedGameCanvas;
  }
  function positionBars() {
    var gc = getGameCanvasEl();
    var vv = window.visualViewport;
    var fb = vv ? { left: vv.offsetLeft, top: vv.offsetTop, width: vv.width, height: vv.height } : { left: 0, top: 0, width: window.innerWidth, height: window.innerHeight };
    var r = gc ? gc.getBoundingClientRect() : fb;
    if (!r || r.width < 50 || r.height < 50) r = fb;
    state.overlayRect = { left: r.left, top: r.top, width: r.width, height: r.height };
    if (overlayCnv) {
      overlayCnv.style.left = r.left + "px";
      overlayCnv.style.top = r.top + "px";
      overlayCnv.style.width = r.width + "px";
      overlayCnv.style.height = r.height + "px";
    }
    if (dom.topBar) {
      dom.topBar.style.left = (Math.max(0, r.left) + 10) + "px";
      dom.topBar.style.top = (Math.max(0, r.top) + 10) + "px";
    }
    if (dom.themeSwitch) {
      dom.themeSwitch.style.right = (Math.max(0, window.innerWidth - (r.left + r.width)) + 10) + "px";
      dom.themeSwitch.style.top = (Math.max(0, r.top) + 10) + "px";
    }
    if (dom.pauseModal) {
      dom.pauseModal.style.left = r.left + "px"; dom.pauseModal.style.top = r.top + "px";
      dom.pauseModal.style.width = r.width + "px"; dom.pauseModal.style.height = r.height + "px";
      dom.pauseModal.classList.toggle("mm-pause-mobile", r.height > r.width);
    }
        if (dom.gameoverModal) {
      dom.gameoverModal.style.left = r.left + "px"; dom.gameoverModal.style.top = r.top + "px";
      dom.gameoverModal.style.width = r.width + "px"; dom.gameoverModal.style.height = r.height + "px";
    }
    if (state.cashoutOpen && typeof layoutCashoutCard === "function") layoutCashoutCard(state.overlayRect);
    applyDesktopMenuProportions(state.game);
  }
  function setLabelTextSafe(el, txt) {
    if (!el) return;
    if (el.children && el.children.length > 0) {
      for (var i = 0; i < el.childNodes.length; i++) {
        if (el.childNodes[i].nodeType === 3 && el.childNodes[i].nodeValue.trim()) {
          el.childNodes[i].nodeValue = txt;
          return;
        }
      }
    }
    el.textContent = txt;
  }
  function applyLocalization() {
    var sm = dom.settingsModal;
    if (sm) {
      var map = {
        "#mm-t-title": "settingsTitle",
        "#mm-t-sub": "settingsSub",
        "#mm-t-lang-sec": "langSection",
        "#mm-t-bal-sec": "balanceSection",
        "#mm-t-cur-lbl": "currencyLabel",
        "#mm-t-bal-lbl": "startBalanceLabel",
        "#mm-t-brd-lbl": "boardCostLabel",
        "#mm-save-btn": "saveBtn",
        "#mm-t-how": "howToEnd",
        "#mm-t-rblue-h": "ruleBlueTitle",
        "#mm-t-rblue-p": "ruleBlueText",
        "#mm-t-rgray-h": "ruleGrayTitle",
        "#mm-t-rgray-p": "ruleGrayText"
      };
      for (var sel in map) {
        var el = sm.querySelector(sel);
        if (el) el.textContent = tr(map[sel]);
      }
      var rFoot = sm.querySelector("#mm-t-rfoot");
      if (rFoot) rFoot.textContent = IS_TOUCH ? tr("ruleFootMobile") : tr("ruleFootPC");
      if (dom.inCur) dom.inCur.placeholder = tr("currencyPlaceholder");
    }
    if (dom.langBtns && dom.langBtns.length) {
      for (var li = 0; li < dom.langBtns.length; li++) {
        var isAct = dom.langBtns[li]._wmLangCode === state.settings.lang;
        dom.langBtns[li].classList.toggle("mm-active", isAct);
        dom.langBtns[li].classList.toggle("active", isAct);
      }
    }
    if (dom.savedMsg && dom.savedMsg.textContent.trim()) {
      dom.savedMsg.textContent = tr("savedMsg");
    }
    if (dom.backBtn) dom.backBtn.title = tr("backTitle");
    if (dom.gearBtn) dom.gearBtn.title = tr("gearTitle");
    if (dom.exitBtn) dom.exitBtn.title = tr("exitTitle");
    var brdBadge = document.getElementById("mm-board-badge");
    if (brdBadge) {
      brdBadge.title = tr("boardTitle");
      var brdVal = document.getElementById("mm-board-val");
      if (brdVal) brdVal.textContent = state.settings.hoverboardCost > 0 ? fmtMoney(state.settings.hoverboardCost) : tr("freeLabel");
    }
    if (dom.pauseModal) {
      var pt = dom.pauseModal.querySelector("#mm-pause-title, .mm-pause-title, h2");
      if (pt) pt.textContent = tr("pause");
      var pr = dom.pauseModal.querySelector("#mm-pause-resume-btn");
      if (pr) pr.textContent = tr("resume");
      var pml = dom.pauseModal.querySelector("#mm-pause-menu-lbl, .mm-pause-menu-lbl");
      if (pml) pml.textContent = tr("menu");
      var pmb = dom.pauseModal.querySelector("#mm-pause-menu-btn");
      if (pmb) pmb.title = tr("menu");
    }
    if (dom.cashoutModal) {
      var winBtn = dom.cashoutModal.querySelector("#mm-win-again, .mm-win-btn");
      if (winBtn) winBtn.textContent = tr("newRunBtn");
    }
    if (dom.gameoverModal) {
      if (dom.goTitleEl) dom.goTitleEl.textContent = tr("goTitle");
      var pills = dom.gameoverModal.querySelectorAll(".wm-go-pill span");
      if (pills[0]) pills[0].textContent = tr("goScore");
      if (pills[1]) pills[1].textContent = tr("goBal");
      var rkh = dom.gameoverModal.querySelector(".wm-rk-hdr");
      if (rkh) rkh.textContent = tr("topRun");
      var ga = document.getElementById("wm-go-again");
      if (ga) ga.textContent = tr("playAgain");
      var gmBtn = document.getElementById("wm-go-menu");
      if (gmBtn) gmBtn.title = tr("menu");
    }
    var tsc = document.getElementById("wm-ts-classic");
    var tsn = document.getElementById("wm-ts-ny");
    if (tsc) tsc.title = tr("classicTip");
    if (tsn) tsn.title = tr("nyTip");
    if (state.texCache && state.texCache.portal_wreath) {
      delete state.texCache.portal_wreath;
    }
    if (typeof updateNomPreview === "function") updateNomPreview();

    try {
      var i18n = state.app && state.app.i18n;
      if (i18n) {
        var dicts = [i18n.dict, i18n._dict, i18n.data, i18n.strings, i18n.entries, i18n.languages && i18n.languages.en];
        var isRuL = state.settings.lang !== "en";
        var nativeMap = {
          score: tr("goScore"),
          coins: tr("goBal"),
          play: tr("playAgain"),
          menu: tr("menu"),
          home: tr("menu"),
          pause: tr("pause"),
          paused: tr("pause"),
          resume: tr("resume"),
          gameover: tr("goTitle"),
          toprun: tr("topRun"),
          tap_to_play: tr("startPromptSingleMob"),
          tap_to_play_desktop: tr("startPromptSinglePC"),
          high_score: isRuL ? "Рекорд" : "High Score",
          new_high_score: isRuL ? "Новый рекорд!" : "New High Score!"
        };
        for (var di = 0; di < dicts.length; di++) {
          var dObj = dicts[di];
          if (!dObj || typeof dObj !== "object") continue;
          for (var nk in nativeMap) {
            if (typeof dObj[nk] === "string") dObj[nk] = nativeMap[nk];
          }
        }
      }
    } catch (eI) {}

    try {
      if (state.app && state.app.gameover && state.app.gameover._wmClassicView) {
        styleClassicGameoverUI();
      }
    } catch (eG) {}

    try {
      var ttl = window.__WM_TITLE || (state.app && state.app.title);
      if (ttl) {
        var promptTxt = IS_TOUCH ? tr("startPromptSingleMob") : tr("startPromptSinglePC");
        (function walk(node, d) {
          if (!node || typeof node !== "object" || d > 7) return;
          if (typeof node.text === "string" && /tap\s+to\s+play|press\s+.*play|нажмите/i.test(node.text)) {
            node.text = promptTxt;
          }
          if (Array.isArray(node.children)) { for (var k = 0; k < node.children.length; k++) walk(node.children[k], d + 1); }
        })(ttl, 0);
        applyDesktopMenuProportions(state.game);
      }
    } catch (e) {}
  }
  function updateNomPreview() {
    if (!dom.nomPreview || !dom.inBal || !dom.inCur) return;
    var bal = Math.max(1, Math.round(Number(dom.inBal.value) || state.settings.startBalance));
    var cur = String(dom.inCur.value || "").trim().slice(0, 6);
    var list = [0.1, 0.25, 0.5, 1].map(function (p) {
      var amt = formatInt(calcPercentAmount(bal, p));
      return "+" + (cur ? (amt + " " + cur) : amt);
    });
    dom.nomPreview.textContent = tr("nomPreview") + list.join("  •  ");
  }

  function applyAndSaveSettings() {
    if (dom.inBal) {
      var balVal = Math.round(Number(dom.inBal.value));
      state.settings.startBalance = (isFinite(balVal) && balVal >= 1) ? balVal : defaults.startBalance;
      dom.inBal.value = state.settings.startBalance;
    }
    if (dom.inCur) {
      state.settings.currency = String(dom.inCur.value || "").trim().slice(0, 6);
      dom.inCur.value = state.settings.currency;
    }
    if (dom.inTmr) {
      var tVal = Math.round(Number(dom.inTmr.value));
      state.settings.timerSec = (isFinite(tVal) && tVal >= 10) ? tVal : defaults.timerSec;
    }
    if (dom.inHb) {
      var hbVal = Math.round(Number(dom.inHb.value));
      state.settings.hoverboardCost = (isFinite(hbVal) && hbVal >= 0) ? hbVal : 0;
      dom.inHb.value = state.settings.hoverboardCost;
    }
    if (dom.inLng) {
      var lv = String(dom.inLng.value || "").toLowerCase();
      state.settings.lang = lv.indexOf("en") === 0 ? "en" : "ru";
    } else if (state._pendingLang) {
      state.settings.lang = state._pendingLang;
    }
    saveSettings(state.settings);
    state.runBaseBalance = state.settings.startBalance;
    if (!state.isRunning) {
      state.balance = state.runBaseBalance;
      state.timeLeft = state.settings.timerSec;
    }
    state.balCacheKey = "";
    state.fxCache = {};
    for (var i = 0; i < state.activePickups.length; i++) {
      var pk = state.activePickups[i];
      if (pk && pk.active && pk._wmData && pk._wmData.kind === "add") {
        var newAmt = calcPercentAmount(state.runBaseBalance, pk._wmData.pct);
        if (pk._wmData.amount !== newAmt) { pk._wmData.amount = newAmt; attachPickupPlane(pk, pk._wmData); }
      }
    }
    updateNomPreview();
    applyLocalization();
    if (window.parent && window.parent !== window) {
      try { window.parent.postMessage({ type: "mm_broadcast_settings" }, "*"); } catch (err) {}
    }
    if (dom.savedMsg) dom.savedMsg.textContent = tr("savedMsg");
  }

  function bindClonedUIEvents() {
    var tb = dom.topBar, sm = dom.settingsModal, cm = dom.cashoutModal, pm = dom.pauseModal, sw = dom.themeSwitch, gm = dom.gameoverModal, eb = dom.exitBtn;
    [tb, sw, sm, pm, cm, gm, eb].forEach(function (el) {
      if (!el) return;
      el.addEventListener("pointerdown", stopEvt);
      el.addEventListener("touchstart", stopEvt, { passive: true });
      el.addEventListener("mousedown", stopEvt);
    });
    dom.backBtn = document.getElementById("mm-back-btn") || (tb && tb.querySelector("button"));
    dom.gearBtn = document.getElementById("mm-gear-btn");
    dom.timerTxt = document.getElementById("mm-timer-txt");
    dom.exitBtn = document.getElementById("mm-exit-btn");
    if (dom.backBtn) {
      dom.backBtn.addEventListener("click", function (e) {
        stopEvt(e);
        if (state.isRunning) togglePause(); else goToMenuInstant();
      });
    }
    if (dom.gearBtn) {
      dom.gearBtn.addEventListener("click", function (e) {
        stopEvt(e);
        openSettings();
      });
    }
    if (dom.exitBtn) {
      dom.exitBtn.addEventListener("click", function (e) {
        stopEvt(e);
        requestExitPortal();
      });
    }
    if (sm) {
      var form = sm.querySelector("form");
      if (form) form.addEventListener("submit", function (e) { e.preventDefault(); stopEvt(e); applyAndSaveSettings(); });

      dom.inBal = sm.querySelector("#mm-in-bal, #mm-in-balance, #mm-balance-input");
      dom.inCur = sm.querySelector("#mm-in-cur, #mm-in-currency, #mm-currency-input");
      dom.inHb  = sm.querySelector("#mm-in-brd, #mm-in-board, #mm-board-input, #mm-hoverboard-input");
      dom.inTmr = sm.querySelector("#mm-in-timer, #mm-timer-input");
      dom.inLng = sm.querySelector("#mm-in-lang, #mm-lang-select, select");
      dom.nomPreview = sm.querySelector("#mm-nom-preview");
      dom.savedMsg = sm.querySelector("#mm-saved-msg, [id*='saved']");

      [dom.inBal, dom.inCur, dom.inHb, dom.inTmr].forEach(function (inp) {
        if (!inp) return;
        inp.removeAttribute("readonly");
        inp.disabled = false;
        inp.addEventListener("input", function () {
          if (dom.savedMsg) dom.savedMsg.textContent = "";
          updateNomPreview();
        });
      });

      var setBack = sm.querySelector("#mm-set-back");
      var setClose = sm.querySelector("#mm-set-close");
      if (setBack) setBack.addEventListener("click", function (e) { stopEvt(e); closeSettings(); });
      if (setClose) setClose.addEventListener("click", function (e) { stopEvt(e); closeSettings(); });

      dom.langBtns = [];
      var langRu = sm.querySelector("#mm-lang-ru");
      var langEn = sm.querySelector("#mm-lang-en");
      function bindLangBtn(btnEl, code) {
        if (!btnEl) return;
        btnEl._wmLangCode = code;
        dom.langBtns.push(btnEl);
        btnEl.addEventListener("click", function (e) {
          stopEvt(e);
          state._pendingLang = code;
          state.settings.lang = code;
          if (dom.inLng) dom.inLng.value = code;
          saveSettings(state.settings);
          for (var k = 0; k < dom.langBtns.length; k++) {
            dom.langBtns[k].classList.toggle("mm-active", dom.langBtns[k]._wmLangCode === code);
            dom.langBtns[k].classList.toggle("active", dom.langBtns[k]._wmLangCode === code);
          }
          updateNomPreview();
          applyLocalization();
          if (window.parent && window.parent !== window) {
            try { window.parent.postMessage({ type: "mm_broadcast_settings" }, "*"); } catch (err) {}
          }
        });
      }
      bindLangBtn(langRu, "ru");
      bindLangBtn(langEn, "en");

      dom.saveBtn = sm.querySelector("#mm-save-btn");
      if (dom.saveBtn) {
        dom.saveBtn.addEventListener("click", function (e) {
          e.preventDefault();
          stopEvt(e);
          applyAndSaveSettings();
        });
      }
    }
    if (cm) {
      dom.cashoutAmount = cm.querySelector("#mm-cashout-amount, #mm-co-amount, [id*='amount'], [id*='sum'], [id*='val']");
      var cBtns = cm.querySelectorAll("button");
      for (var ci = 0; ci < cBtns.length; ci++) {
        var cb = cBtns[ci], cid = (cb.id || "").toLowerCase(), ctxt = (cb.textContent || "").trim();
        cb.addEventListener("click", function (e) { stopEvt(e); goToMenuInstant(); });
      }
    }
    if (pm) {
      var pMenu = pm.querySelector("#mm-pause-menu-btn");
      var pRes  = pm.querySelector("#mm-pause-resume-btn");
      if (pMenu) pMenu.addEventListener("click", function (e) { stopEvt(e); goToMenuInstant(); });
      if (pRes)  pRes.addEventListener("click", function (e) { stopEvt(e); resumeGame(); });
    }
  }

  function injectStandaloneClassicUI() {
    var SVG_BACK = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5"/><path d="M12 19l-7-7 7-7"/></svg>';
    var SVG_GEAR = '<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l-.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.6.85 1 1.51 1H21a2 2 0 1 1 0 4h-.09c-.66 0-1.25.4-1.51 1z"/></svg>';
    var SVG_EXIT = '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="14 17 19 12 14 7"/><line x1="19" y1="12" x2="9" y2="12"/></svg>';
    var SVG_BOARD = '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="9" width="20" height="6" rx="3"/><circle cx="7" cy="18" r="1.5"/><circle cx="17" cy="18" r="1.5"/></svg>';
    if (!document.getElementById("mm-styles-v15")) {
      var st = document.createElement("style");
      st.id = "mm-styles-v15";
      st.textContent =
        "#mm-top-bar{position:fixed;display:flex;flex-direction:column;align-items:flex-start;gap:6px;z-index:45;padding-top:env(safe-area-inset-top,0px);padding-left:env(safe-area-inset-left,0px);user-select:none;-webkit-user-select:none;touch-action:manipulation;font-family:" + CYR_FONT + ";}" +
        ".mm-row{display:flex;align-items:center;gap:6px;}" +
        ".mm-sq-btn{width:38px;height:38px;border-radius:10px;border:1.5px solid rgba(255,255,255,.22);background:rgba(15,20,34,.84);color:#fff;display:inline-flex;align-items:center;justify-content:center;cursor:pointer;padding:0;box-shadow:0 2px 8px rgba(0,0,0,.35);transition:transform .08s,background .15s;}" +
        ".mm-sq-btn:active{transform:scale(.93);}" +
        ".mm-gear-pill{height:38px;border-radius:10px;border:1.5px solid rgba(255,255,255,.22);background:rgba(15,20,34,.84);color:#fff;display:inline-flex;align-items:center;gap:6px;padding:0 10px;cursor:pointer;box-shadow:0 2px 8px rgba(0,0,0,.35);font-size:15px;font-weight:800;letter-spacing:.2px;}" +
        ".mm-gear-pill.mm-compact{width:38px;padding:0;justify-content:center;}" +
        ".mm-exit-btn{width:40px;height:38px;border-radius:10px;border:2px solid #93c5fd;background:linear-gradient(180deg,#3b82f6,#1d4ed8);color:#fff;display:inline-flex;align-items:center;justify-content:center;cursor:pointer;padding:0;box-shadow:0 3px 10px rgba(37,99,235,.55);transition:transform .08s,background .15s,opacity .15s;}" +
        ".mm-exit-btn:active{transform:scale(.93);}" +
        ".mm-exit-btn.mm-gray{background:rgba(100,116,139,.56);border-color:rgba(255,255,255,.32);box-shadow:none;opacity:.82;cursor:default;}" +
        ".mm-board-badge{display:none!important;}" +
        "#mm-top-bar.mm-in-run #mm-gear-btn svg{display:none!important;}" +
        "#mm-top-bar.mm-in-run #mm-gear-btn{width:auto!important;min-width:56px;padding:0 12px!important;justify-content:center;overflow:visible!important;pointer-events:none;cursor:default;}" +
        "#mm-top-bar.mm-in-run #mm-timer-txt{display:inline-block!important;white-space:nowrap!important;overflow:visible!important;font-variant-numeric:tabular-nums;line-height:1;}" +
        "@media (max-width:540px) and (orientation:portrait),(max-aspect-ratio:3/4){.mm-sq-btn,.mm-gear-pill.mm-compact{width:42px;height:42px;border-radius:11px;}.mm-gear-pill{height:42px;font-size:15px;}.mm-exit-btn{width:44px;height:42px;border-radius:11px;}}" +
        "@media (max-width:375px){.mm-sq-btn,.mm-gear-pill.mm-compact{width:38px;height:38px;}.mm-gear-pill{height:38px;font-size:14px;padding:0 9px;}.mm-exit-btn{width:40px;height:38px;}.mm-row{gap:5px;}}" +
        "#mm-settings-modal{position:fixed;inset:0;background:#090c14;z-index:60;display:none;flex-direction:column;color:#f1f5f9;font-family:" + CYR_FONT + ";overflow-y:auto;-webkit-overflow-scrolling:touch;touch-action:pan-y;overscroll-behavior:contain;}" +
        "#mm-settings-modal.mm-open{display:flex;}" +
        ".mm-set-inner{width:100%;max-width:440px;margin:0 auto;padding:calc(18px + env(safe-area-inset-top,0px)) 18px calc(32px + env(safe-area-inset-bottom,0px));box-sizing:border-box;}" +
        ".mm-set-head{display:flex;align-items:center;justify-content:space-between;margin-bottom:20px;}" +
        ".mm-set-title-wrap{display:flex;align-items:center;gap:12px;}" +
        ".mm-set-title{font-size:20px;font-weight:800;color:#fff;margin:0;}" +
        ".mm-set-sub{font-size:11px;font-weight:700;letter-spacing:1.1px;color:#64748b;text-transform:uppercase;margin-top:2px;}" +
        ".mm-icon-circle{width:40px;height:40px;border-radius:50%;border:1px solid rgba(255,255,255,.12);background:rgba(255,255,255,.06);color:#e2e8f0;display:inline-flex;align-items:center;justify-content:center;cursor:pointer;font-size:18px;}" +
        ".mm-sec-title{font-size:17px;font-weight:800;color:#fff;margin:0 0 12px;}" +
        ".mm-lang-switch{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:18px;}" +
        ".mm-lang-btn{padding:12px;border-radius:12px;border:1.5px solid #262e42;background:#111624;color:#94a3b8;font-family:inherit;font-size:15px;font-weight:800;cursor:pointer;transition:border-color .15s,background .15s,color .15s;}" +
        ".mm-lang-btn.mm-active{border-color:#6366f1;background:rgba(99,102,241,.22);color:#fff;box-shadow:0 0 0 1px rgba(99,102,241,.35);}" +
        ".mm-fld{margin-bottom:14px;}" +
        ".mm-fld label{display:block;font-size:13px;font-weight:700;color:#94a3b8;margin-bottom:6px;}" +
        ".mm-fld input{width:100%;box-sizing:border-box;padding:13px 14px;border-radius:12px;border:1.5px solid #262e42;background:#111624;color:#fff;font-size:16px;font-weight:700;font-family:inherit;outline:none;transition:border-color .15s;-webkit-user-select:text;user-select:text;}" +
        ".mm-fld input:focus{border-color:#6366f1;}" +
        ".mm-nom-preview{font-size:12px;font-weight:700;color:#94a3b8;margin-top:6px;line-height:1.35;}" +
        ".mm-save-wide{width:100%;padding:14px;border-radius:13px;border:none;background:linear-gradient(90deg,#6d6af8,#5451e8);color:#fff;font-size:16px;font-weight:800;font-family:inherit;cursor:pointer;margin-top:4px;box-shadow:0 6px 20px rgba(99,102,241,.35);}" +
        ".mm-save-wide:active{opacity:.9;transform:scale(.99);}" +
        ".mm-saved-msg{font-size:13px;font-weight:700;color:#4ade80;margin-top:10px;min-height:18px;}" +
        ".mm-divider{height:1px;background:rgba(255,255,255,.08);margin:20px 0;}" +
        ".mm-rule-item{display:flex;align-items:flex-start;gap:12px;margin-bottom:16px;}" +
        ".mm-rule-icon{width:38px;height:38px;min-width:38px;border-radius:10px;display:flex;align-items:center;justify-content:center;color:#fff;}" +
        ".mm-rule-icon.blue{background:linear-gradient(180deg,#3b82f6,#1d4ed8);border:1.5px solid #93c5fd;}" +
        ".mm-rule-icon.gray{background:rgba(100,116,139,.45);border:1.5px solid rgba(255,255,255,.25);color:rgba(255,255,255,.8);}" +
        ".mm-rule-h{font-size:14px;font-weight:800;color:#fff;margin-bottom:4px;}" +
        ".mm-rule-p{font-size:13px;font-weight:700;color:#94a3b8;line-height:1.42;}" +
        ".mm-rule-foot{font-size:12px;font-weight:700;color:#64748b;margin-top:8px;line-height:1.4;}" +
        "#mm-cashout-modal{position:fixed;background:rgba(42,16,48,.72);z-index:40;display:none;align-items:center;justify-content:center;box-sizing:border-box;touch-action:manipulation;}" +
        "#mm-cashout-modal.mm-open{display:flex;animation:mmVeilIn .2s ease-out forwards;}" +
        "@keyframes mmVeilIn{0%{opacity:0}100%{opacity:1}}" +
        ".mm-win-card{box-sizing:border-box;background:linear-gradient(180deg,#172844 0%,#122038 100%);border:1.5px solid rgba(92,130,184,.42);border-radius:16px;text-align:center;box-shadow:0 16px 42px rgba(4,8,20,.65);display:flex;flex-direction:column;align-items:center;justify-content:center;}" +
        ".mm-win-val{font-family:" + NUM_FONT + ";font-weight:400;color:#ffd52e;text-shadow:0 2.5px 0 rgba(8,14,28,.68);line-height:1.1;white-space:nowrap;letter-spacing:.4px;}" +
        ".mm-win-cur-cyr{font-family:" + CYR_FONT + ";font-weight:800;font-size:.88em;}" +
        ".mm-win-btn{display:inline-flex;align-items:center;justify-content:center;width:66%;border-radius:10px;border:1.5px solid #ffeb80;background:linear-gradient(180deg,#ffe03d 0%,#f5c00e 100%);color:#0d1526;font-family:" + CYR_FONT + ";font-weight:800;cursor:pointer;box-shadow:0 0 0 2.5px #14233d,0 0 0 4.5px #54a2ff,0 6px 18px rgba(45,125,255,.28);transition:transform .08s,filter .12s;white-space:nowrap;}" +
        ".mm-win-btn:active{transform:scale(.96);filter:brightness(.95);}" +
        "#mm-pause-modal{position:fixed;display:none;flex-direction:column;justify-content:flex-end;align-items:center;background:rgba(10,14,24,0.44);box-sizing:border-box;pointer-events:auto;user-select:none;-webkit-user-select:none;}" +
        "#mm-pause-modal.mm-open{display:flex;}" +
        "#mm-pause-title{position:absolute;left:50%;top:49%;transform:translate(-50%,-50%);font-family:'Rubik','Lilita One',system-ui,sans-serif;font-weight:900;font-size:clamp(34px,5.2vw,48px);color:#ffffff;letter-spacing:1.2px;text-transform:uppercase;text-shadow:0 4px 0 rgba(0,0,0,0.68),0 6px 18px rgba(0,0,0,0.5);pointer-events:none;white-space:nowrap;}" +
        "#mm-pause-modal.mm-pause-mobile #mm-pause-title{font-size:clamp(34px,10.5vw,46px);}" +
        "#mm-pause-actions{width:100%;display:flex;justify-content:center;align-items:flex-start;gap:clamp(54px,9%,118px);padding:0 18px 18px;box-sizing:border-box;}" +
        "#mm-pause-modal.mm-pause-mobile #mm-pause-actions{justify-content:space-between;gap:14px;padding:0 16px max(18px,env(safe-area-inset-bottom,18px));}" +
        ".mm-pause-menu-wrap{display:flex;flex-direction:column;align-items:center;gap:5px;}" +
        ".mm-pause-menu-btn{width:76px;height:52px;border-radius:10px;border:2.5px solid #ffffff;background:linear-gradient(180deg,#44474d 0%,#292b2f 100%);box-shadow:0 4px 12px rgba(0,0,0,0.58),inset 0 1px 0 rgba(255,255,255,0.2);display:inline-flex;align-items:center;justify-content:center;cursor:pointer;padding:0;outline:none;-webkit-tap-highlight-color:transparent;transition:transform .08s,filter .12s;}" +
        ".mm-pause-menu-btn svg{width:30px;height:30px;fill:#ffffff;display:block;}" +
        ".mm-pause-menu-lbl{font-family:'Rubik',system-ui,sans-serif;font-weight:800;font-size:14px;color:#ffffff;text-shadow:0 2px 4px rgba(0,0,0,0.9);line-height:1.1;pointer-events:none;}" +
        ".mm-pause-resume-btn{height:52px;min-width:176px;padding:0 18px;border-radius:10px;border:2.5px solid #ffffff;background:linear-gradient(180deg,#4fd42d 0%,#30aa16 58%,#238d0e 100%);box-shadow:0 4px 12px rgba(0,0,0,0.58),inset 0 2px 0 rgba(255,255,255,0.34);color:#ffffff;font-family:'Rubik','Lilita One',system-ui,sans-serif;font-weight:900;font-size:19px;letter-spacing:0.3px;text-transform:uppercase;text-shadow:0 2px 3px rgba(0,0,0,0.52);display:inline-flex;align-items:center;justify-content:center;cursor:pointer;outline:none;white-space:nowrap;-webkit-tap-highlight-color:transparent;transition:transform .08s,filter .12s;}" +
        "#mm-pause-modal.mm-pause-mobile .mm-pause-menu-btn{width:clamp(74px,23vw,98px);height:clamp(48px,13.5vw,60px);}" +
        "#mm-pause-modal.mm-pause-mobile .mm-pause-resume-btn{height:clamp(48px,13.5vw,60px);min-width:clamp(150px,48vw,210px);max-width:62vw;padding:0 14px;font-size:clamp(16px,4.8vw,22px);}" +
        ".mm-pause-menu-btn:hover,.mm-pause-resume-btn:hover{filter:brightness(1.08);}.mm-pause-menu-btn:active,.mm-pause-resume-btn:active{transform:scale(0.96);}";
      document.head.appendChild(st);
    }
    if (!document.getElementById("mm-top-bar")) {
      var tb = document.createElement("div");
      tb.id = "mm-top-bar";
      tb.innerHTML =
        '<div class="mm-row">' +
          '<button class="mm-sq-btn" id="mm-back-btn">' + SVG_BACK + '</button>' +
          '<button class="mm-gear-pill mm-compact" id="mm-gear-btn">' + SVG_GEAR + '<span id="mm-timer-txt" style="display:none;">:00</span></button>' +
          '<button class="mm-exit-btn" id="mm-exit-btn" style="display:none;">' + SVG_EXIT + '</button>' +
        '</div>' +
        '<div class="mm-board-badge" id="mm-board-badge" style="display:none;">' + SVG_BOARD + '<span id="mm-board-val"></span></div>';
      document.body.appendChild(tb);
    }
    if (!document.getElementById("mm-settings-modal")) {
      var sm = document.createElement("div");
      sm.id = "mm-settings-modal";
      sm.innerHTML =
        '<div class="mm-set-inner">' +
          '<div class="mm-set-head">' +
            '<div class="mm-set-title-wrap">' +
              '<button class="mm-icon-circle" id="mm-set-back">' + SVG_BACK + '</button>' +
              '<div><div class="mm-set-title" id="mm-t-title"></div><div class="mm-set-sub" id="mm-t-sub"></div></div>' +
            '</div>' +
            '<button class="mm-icon-circle" id="mm-set-close">✕</button>' +
          '</div>' +
          '<div class="mm-sec-title" id="mm-t-lang-sec"></div>' +
          '<div class="mm-lang-switch">' +
            '<button type="button" class="mm-lang-btn" id="mm-lang-ru">Русский</button>' +
            '<button type="button" class="mm-lang-btn" id="mm-lang-en">English</button>' +
          '</div>' +
          '<div class="mm-sec-title" id="mm-t-bal-sec"></div>' +
          '<div class="mm-fld"><label for="mm-in-cur" id="mm-t-cur-lbl"></label><input id="mm-in-cur" type="text" maxlength="6" /></div>' +
          '<div class="mm-fld"><label for="mm-in-bal" id="mm-t-bal-lbl"></label><input id="mm-in-bal" type="number" min="1" step="1" /><div class="mm-nom-preview" id="mm-nom-preview"></div></div>' +
          '<div class="mm-fld"><label for="mm-in-brd" id="mm-t-brd-lbl"></label><input id="mm-in-brd" type="number" min="0" step="1" /></div>' +
          '<button class="mm-save-wide" id="mm-save-btn"></button>' +
          '<div class="mm-saved-msg" id="mm-saved-msg"></div>' +
          '<div class="mm-divider"></div>' +
          '<div class="mm-sec-title" id="mm-t-how"></div>' +
          '<div class="mm-rule-item"><div class="mm-rule-icon blue">' + SVG_EXIT + '</div><div><div class="mm-rule-h" id="mm-t-rblue-h"></div><div class="mm-rule-p" id="mm-t-rblue-p"></div></div></div>' +
          '<div class="mm-rule-item"><div class="mm-rule-icon gray">' + SVG_EXIT + '</div><div><div class="mm-rule-h" id="mm-t-rgray-h"></div><div class="mm-rule-p" id="mm-t-rgray-p"></div></div></div>' +
          '<div class="mm-rule-foot" id="mm-t-rfoot"></div>' +
        '</div>';
      document.body.appendChild(sm);
    }
    if (!document.getElementById("mm-cashout-modal")) {
      var cm = document.createElement("div");
      cm.id = "mm-cashout-modal";
      cm.innerHTML =
        '<div class="mm-win-card" id="mm-win-card">' +
          '<div class="mm-win-val" id="mm-win-val">0</div>' +
          '<button class="mm-win-btn" id="mm-win-again"></button>' +
        '</div>';
      document.body.appendChild(cm);
    }
    if (!document.getElementById("mm-pause-modal")) {
      var pm = document.createElement("div");
      pm.id = "mm-pause-modal";
      pm.innerHTML =
        '<div id="mm-pause-title"></div>' +
        '<div id="mm-pause-actions">' +
          '<div class="mm-pause-menu-wrap">' +
            '<button type="button" class="mm-pause-menu-btn" id="mm-pause-menu-btn"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3L2.5 10.8h2.6V20h5v-5.5h3.8V20h5v-9.2h2.6L18 7.9V4.5h-2.4v1.4L12 3z"/></svg></button>' +
            '<div class="mm-pause-menu-lbl" id="mm-pause-menu-lbl"></div>' +
          '</div>' +
          '<button type="button" class="mm-pause-resume-btn" id="mm-pause-resume-btn"></button>' +
        '</div>';
      document.body.appendChild(pm);
    }
  }

  function mountClassicUI() {
    if (state.uiMounted) return;
    var cDoc = getClassicDoc();
    state.uiMounted = true;
    if (cDoc) {
      var styles = cDoc.head.querySelectorAll("style");
      for (var si = 0; si < styles.length; si++) {
        if (styles[si].textContent && styles[si].textContent.indexOf("#mm-") !== -1) {
          var stCopy = document.createElement("style");
          stCopy.textContent = styles[si].textContent;
          document.head.appendChild(stCopy);
        }
      }
      var ids = ["mm-top-bar", "mm-exit-btn", "mm-settings-modal", "mm-cashout-modal", "mm-pause-modal"];
      for (var ii = 0; ii < ids.length; ii++) {
        if (document.getElementById(ids[ii])) continue;
        var origEl = cDoc.getElementById(ids[ii]);
        if (origEl) {
          var clone = document.importNode(origEl, true);
          clone.classList.remove("mm-open");
          clone.classList.remove("mm-in-run");
          document.body.appendChild(clone);
        }
      }
    } else {
      injectStandaloneClassicUI();
    }
    var extraCss = document.createElement("style");
    extraCss.textContent =
      "canvas{touch-action:none;-webkit-user-select:none;user-select:none;}" +
      "#wm-overlay{position:fixed;left:0;top:0;width:100%;height:100%;pointer-events:none;z-index:25;}" +
      "#mm-top-bar{z-index:99990!important;}" +
      "#mm-settings-modal,#mm-cashout-modal{z-index:99999!important;}#mm-settings-modal input,#mm-settings-modal select{-webkit-user-select:text!important;user-select:text!important;pointer-events:auto!important;cursor:text!important;}" +
      "#mm-cashout-modal.mm-open > div{animation:wmPopIn .26s cubic-bezier(.22,1.28,.36,1) both;}" +
      "@keyframes wmPopIn{0%{opacity:0;transform:scale(.82) translateY(16px);}100%{opacity:1;transform:scale(1) translateY(0);}}" +
      "#mm-pause-modal{z-index:99985!important;}" +
      "#mm-theme-switch{position:fixed;right:10px;top:10px;z-index:99990;padding-top:env(safe-area-inset-top,0px);padding-right:env(safe-area-inset-right,0px);user-select:none;touch-action:manipulation;}" +
      "@media (max-width:540px) and (orientation:portrait),(max-aspect-ratio:3/4){.mm-ts-box{height:42px;border-radius:11px;}.mm-ts-btn{width:42px;height:42px;}.mm-ts-img{width:32px;height:32px;}}" +
      "@media (max-width:375px){.mm-ts-box{height:38px;border-radius:10px;}.mm-ts-btn{width:38px;height:38px;}.mm-ts-img{width:28px;height:28px;}}" +
      "#mm-theme-switch.mm-in-run{display:none!important;}" +
      ".mm-ts-box{display:inline-flex;align-items:center;height:38px;border-radius:10px;border:1.5px solid rgba(255,255,255,.30);background:rgba(15,20,34,.88);box-shadow:0 2px 10px rgba(0,0,0,.44);overflow:hidden;}" +
      ".mm-ts-btn{width:38px;height:38px;border:0;background:transparent;padding:0;display:inline-flex;align-items:center;justify-content:center;cursor:pointer;opacity:.52;filter:saturate(.65);transition:all .15s;}" +
      ".mm-ts-btn:hover{opacity:.88;}.mm-ts-btn.mm-active{opacity:1;filter:none;background:rgba(255,255,255,.16);box-shadow:inset 0 0 0 1.5px rgba(255,255,255,.36);}" +
      ".mm-ts-img{width:30px;height:30px;border-radius:6px;object-fit:cover;display:block;}" +
      ".mm-ts-div{width:1.5px;height:24px;background:rgba(255,255,255,.26);}" +
      "";
    document.head.appendChild(extraCss);
    dom.topBar = document.getElementById("mm-top-bar");
    dom.exitBtn = document.getElementById("mm-exit-btn");
    dom.settingsModal = document.getElementById("mm-settings-modal");
    dom.cashoutModal = document.getElementById("mm-cashout-modal");
    dom.pauseModal = document.getElementById("mm-pause-modal");
    var nyIcon = "../WinterIcon.png?v=94";
    var sw = document.createElement("div");
    sw.id = "mm-theme-switch";
    sw.innerHTML =
      '<div class="mm-ts-box">' +
        '<button type="button" class="mm-ts-btn" id="wm-ts-classic" title="' + tr("classicTip") + '"><img src="../NewYorkIcon.png" alt="Classic" class="mm-ts-img"/></button>' +
        '<div class="mm-ts-div"></div>' +
        '<button type="button" class="mm-ts-btn mm-active" id="wm-ts-ny" title="' + tr("nyTip") + '"><img src="' + nyIcon + '" alt="Winter" class="mm-ts-img"/></button>' +
      '</div>';
    document.body.appendChild(sw);
    dom.themeSwitch = sw;
    document.getElementById("wm-ts-classic").addEventListener("click", function (e) {
      stopEvt(e);
      try { saveSettings(state.settings); localStorage.setItem(THEME_KEY, "normal"); } catch (err) {}
      if (window.parent && window.parent !== window) {
        try { window.parent.postMessage({ type: "mm_switch_theme", theme: "normal" }, "*"); return; } catch (err) {}
      }
      location.href = "../classic.html?v=94";
    });
    dom.gameoverModal = null;
    overlayCnv = document.createElement("canvas");
    overlayCnv.id = "wm-overlay";
    document.body.appendChild(overlayCnv);
    overlayCtx = overlayCnv.getContext("2d");
    for (var i = 0; i < (IS_TOUCH ? 14 : (IS_LOW_END ? 20 : 28)); i++) {
      var fa = 0.25 + Math.random() * 0.40; flakes.push({ x: Math.random(), y: Math.random(), r: 1.4 + Math.random() * 2.2, vx: -(20 + Math.random() * 22), vy: 20 + Math.random() * 24, a: fa, fill: "rgba(255,255,255," + fa.toFixed(2) + ")", ph: Math.random() * 6.28 });
    }
    bindClonedUIEvents();
    applyLocalization();
    positionBars();
    bindInputs();
    window.addEventListener("resize", positionBars);
    window.addEventListener("orientationchange", function () { setTimeout(positionBars, 120); });
    if (window.visualViewport) window.visualViewport.addEventListener("resize", positionBars);
    window.addEventListener("message", function (ev) {
      if (!ev || !ev.data) return;
      if (ev.data.type === "mm_sync_settings") {
        state.settings = loadSettings();
        if (!state.isRunning && !state.gameoverOpen) { state.runBaseBalance = state.settings.startBalance; state.balance = state.runBaseBalance; if (dom.timerTxt) dom.timerTxt.textContent = "00:00"; state.balCacheKey = ""; }
        applyLocalization();
        if (state.gameoverOpen) styleClassicGameoverUI();
      } else if (ev.data.type === "mm_apply_sync") {
        applyIncomingWinterSync(ev.data.state);
      } else if (ev.data.type === "mm_active") {
        state.frameVisible = !!ev.data.active;
        var PIXI = getPIXI();
        if (state.frameVisible) {
          try { if (PIXI && PIXI.Ticker && PIXI.Ticker.shared) PIXI.Ticker.shared.start(); } catch (err) {}
          try { if (state.app && state.app.stage && state.app.stage.ticker) state.app.stage.ticker.start(); } catch (err) {}
          try { if (state.app && state.app.sound && state.app.sound.volume) state.app.sound.volume(0.25); } catch (err) {}
          try { positionBars(); window.dispatchEvent(new Event("resize")); } catch (err) {}
          if (ev.data.syncState) applyIncomingWinterSync(ev.data.syncState);
        } else if (state.hooked) {
          try { if (state.app && state.app.sound && state.app.sound.volume) state.app.sound.volume(0); } catch (err) {}
          try { if (PIXI && PIXI.Ticker && PIXI.Ticker.shared) PIXI.Ticker.shared.stop(); } catch (err) {}
          try { if (state.app && state.app.stage && state.app.stage.ticker) state.app.stage.ticker.stop(); } catch (err) {}
        }
      }
    });
    requestAnimationFrame(renderOverlayLoop);
  }
    function openSettings() {
    state.settings = loadSettings();
    state.settingsOpen = true;
    state._pendingLang = state.settings.lang;
    if (state.isRunning && !state.isPaused && !state.cashoutOpen && !state.gameoverOpen) {
      state.pausedBySettings = true;
      state.isPaused = true;
    }
    if (dom.inBal) dom.inBal.value = state.settings.startBalance;
    if (dom.inCur) dom.inCur.value = state.settings.currency;
    if (dom.inTmr) dom.inTmr.value = state.settings.timerSec;
    if (dom.inHb)  dom.inHb.value  = state.settings.hoverboardCost;
    if (dom.inLng) dom.inLng.value = state.settings.lang;
    if (dom.langBtns && dom.langBtns.length) {
      for (var k = 0; k < dom.langBtns.length; k++) {
        dom.langBtns[k].classList.toggle("mm-active", dom.langBtns[k]._wmLangCode === state.settings.lang);
        dom.langBtns[k].classList.toggle("active", dom.langBtns[k]._wmLangCode === state.settings.lang);
      }
    }
    if (dom.savedMsg) dom.savedMsg.textContent = "";
    updateNomPreview();
    applyLocalization();
    if (dom.settingsModal) dom.settingsModal.classList.add("mm-open");
  }

  function closeSettings() {
    state.settingsOpen = false;
    if (dom.settingsModal) dom.settingsModal.classList.remove("mm-open");
    if (state.pausedBySettings) {
      state.pausedBySettings = false;
      state.isPaused = false;
    }
  }

  function togglePause() {
    if (!state.game || !state.isRunning || state.cashoutOpen || state.gameoverOpen) return;
    if (state.isPaused) { resumeGame(); return; }
    state.isPaused = true;
    if (dom.pauseModal) dom.pauseModal.classList.add("mm-open");
  }
  function resumeGame() {
    if (!state.game) return;
    state.isPaused = false;
    if (dom.pauseModal) dom.pauseModal.classList.remove("mm-open");
  }
    function bindInputs() {
    function isUI(t) {
      var el = t && t.nodeType === 3 ? t.parentElement : t;
      return !!(el && el.closest && el.closest("#mm-top-bar,#mm-exit-btn,#mm-theme-switch,#mm-settings-modal,#mm-cashout-modal,#mm-pause-modal,button,input,select,textarea"));
    }
    function blockGameKeysInModal(e) {
      var tg = e.target && e.target.tagName;
      var inField = (tg === "INPUT" || tg === "TEXTAREA" || tg === "SELECT");
      if (state.settingsOpen || inField) {
        if (e.type === "keydown" && e.code === "Escape" && state.settingsOpen) {
          e.preventDefault();
          e.stopPropagation();
          closeSettings();
          return;
        }
        if (e.type === "keydown" && e.code === "Enter" && state.settingsOpen && inField) {
          e.preventDefault();
          e.stopPropagation();
          applyAndSaveSettings();
          return;
        }
        e.stopPropagation();
      }
    }
    document.addEventListener("keydown", blockGameKeysInModal, false);
    document.addEventListener("keyup", blockGameKeysInModal, false);
    document.addEventListener("keypress", blockGameKeysInModal, false);

    window.addEventListener("keydown", function (e) {
      if (state.settingsOpen) return;
      if ((e.code === "Escape" || e.code === "KeyP") && state.isRunning && !state.cashoutOpen && !state.gameoverOpen) {
        e.preventDefault(); togglePause();
      } else if (e.code === "KeyC" && state.isRunning && !state.isPaused && !state.cashoutOpen && !state.gameoverOpen) {
                requestExitPortal();
      } else if (e.code === "Space" && !e.repeat && state.gameoverOpen && !state.cashoutOpen && !state.settingsOpen) {
        e.preventDefault();
        e.stopImmediatePropagation();
        playAgainInstant();
      } else if (e.code === "Space" && !e.repeat && state.isRunning && !state.isPaused && !state.cashoutOpen && !state.gameoverOpen) {
        e.preventDefault();
        e.stopImmediatePropagation();
        triggerHoverboard();
      }
    }, true);
    window.addEventListener("dblclick", function (e) {
      if (!IS_TOUCH && !isUI(e.target) && state.isRunning && !state.isPaused && !state.settingsOpen && !state.cashoutOpen && !state.gameoverOpen) {
        triggerHoverboard();
      }
    }, true);

    // Точная механика свайпов и двойного тапа из обычной версии (js/money-mod.js):
    // свайпы никогда не вызывают ховерборд, ховерборд — только прямой чистый двойной тап без движения!
    var activeId = null;
    var startX = 0, startY = 0;
    var anchorX = 0, anchorY = 0;
    var startTs = 0;
    var movedMax = 0;
    var swiped = false;
    var lastSwipeDir = null;
    var lastSwipeTs = 0;
    var lastTapTs = 0;
    var lastTapX = 0, lastTapY = 0;

    function fireDirection(dir) {
      var g = state.game;
      var ctrl = g && g.controller;
      if (!ctrl) return;
      try {
        if (dir === "left") {
          if (ctrl.onSwipeHorizontal && typeof ctrl.onSwipeHorizontal.dispatch === "function") ctrl.onSwipeHorizontal.dispatch(-1);
          else ctrl.horizontal = -1;
        } else if (dir === "right") {
          if (ctrl.onSwipeHorizontal && typeof ctrl.onSwipeHorizontal.dispatch === "function") ctrl.onSwipeHorizontal.dispatch(1);
          else ctrl.horizontal = 1;
        } else if (dir === "up") {
          if (ctrl.onSwipeVertical && typeof ctrl.onSwipeVertical.dispatch === "function") ctrl.onSwipeVertical.dispatch(1);
          else ctrl.vertical = 1;
        } else if (dir === "down") {
          if (ctrl.onSwipeVertical && typeof ctrl.onSwipeVertical.dispatch === "function") ctrl.onSwipeVertical.dispatch(-1);
          else ctrl.vertical = -1;
        }
      } catch (err) {}
    }

    function findTouch(list, id) {
      if (!list) return null;
      for (var i = 0; i < list.length; i++) {
        if (list[i].identifier === id) return list[i];
      }
      return null;
    }

    function isActiveTouchRun() {
      return !!(state.isRunning && !state.isPaused && !state.settingsOpen && !state.cashoutOpen && !state.gameoverOpen);
    }

    window.addEventListener("touchstart", function (e) {
      if (isUI(e.target)) return;
      if (!isActiveTouchRun()) {
        activeId = null;
        lastTapTs = 0;
        return;
      }
      var t = e.changedTouches && e.changedTouches[0];
      if (!t) return;

      // Во время активного бега перехватываем тач полностью -> мгновенные свайпы без дублирования и ложного ховерборда!
      if (e.cancelable) e.preventDefault();
      e.stopImmediatePropagation();

      activeId = t.identifier;
      startX = anchorX = t.clientX;
      startY = anchorY = t.clientY;
      startTs = performance.now();
      movedMax = 0;
      swiped = false;
      lastSwipeDir = null;
    }, { capture: true, passive: false });

    window.addEventListener("touchmove", function (e) {
      if (isUI(e.target)) return;
      if (state.settingsOpen) return;

      // Блокируем системный скролл / pull-to-refresh на игровой области
      if (e.cancelable) e.preventDefault();

      if (activeId === null || !isActiveTouchRun()) return;
      var t = findTouch(e.changedTouches, activeId) || findTouch(e.touches, activeId);
      if (!t) return;

      e.stopImmediatePropagation();

      var cx = t.clientX;
      var cy = t.clientY;
      var distFromStart = Math.hypot(cx - startX, cy - startY);
      if (distFromStart > movedMax) movedMax = distFromStart;
      if (movedMax >= 16) lastTapTs = 0;

      var dx = cx - anchorX;
      var dy = cy - anchorY;
      var adx = Math.abs(dx);
      var ady = Math.abs(dy);
      var threshold = swiped ? 36 : 22;

      if (adx < threshold && ady < threshold) return;

      var dir = adx >= ady ? (dx < 0 ? "left" : "right") : (dy < 0 ? "up" : "down");
      var now = performance.now();

      // Повтор того же направления одним пальцем ограничиваем 220мс, смену направления (вверх->вниз и т.д.) — сразу!
      var minGap = dir === lastSwipeDir ? 220 : 35;
      if (swiped && now - lastSwipeTs < minGap) return;

      fireDirection(dir);
      swiped = true;
      lastTapTs = 0;
      lastSwipeDir = dir;
      lastSwipeTs = now;
      anchorX = cx;
      anchorY = cy;
    }, { capture: true, passive: false });

    function onTouchFinish(e) {
      if (activeId === null) return;
      var t = findTouch(e.changedTouches, activeId);
      if (!t) return;

      activeId = null;
      if (isUI(e.target) || !isActiveTouchRun()) {
        lastTapTs = 0;
        return;
      }

      if (e.cancelable) e.preventDefault();
      e.stopImmediatePropagation();

      var now = performance.now();
      var dur = now - startTs;
      // Чистый короткий тап без сдвига -> проверяем двойной тап для ховерборда
      if (!swiped && movedMax < 16 && dur < 280) {
        var tapDist = Math.hypot(t.clientX - lastTapX, t.clientY - lastTapY);
        if (now - lastTapTs < 330 && tapDist < 80) {
          lastTapTs = 0;
          triggerHoverboard();
        } else {
          lastTapTs = now;
          lastTapX = t.clientX;
          lastTapY = t.clientY;
        }
      } else {
        lastTapTs = 0;
      }
    }

    window.addEventListener("touchend", onTouchFinish, { capture: true, passive: false });
    window.addEventListener("touchcancel", onTouchFinish, { capture: true, passive: false });
  }

  function getNodeText(node) {
    if (!node || typeof node !== "object") return "";
    if (typeof node.text === "string") return node.text;
    if (typeof node._text === "string") return node._text;
    if (node._text && typeof node._text.text === "string") return node._text.text;
    if (node.display && typeof node.display.text === "string") return node.display.text;
    return "";
  }

  function isStartBtnBranch(node, ttl) {
    var cur = node;
    var go = state.app && state.app.gameover;
    for (var d = 0; cur && d < 8; d++) {
      if (ttl && (cur === ttl.btnPlay || cur === ttl.tapArea)) return true;
      if (go && cur === go) return true;
      var t = getNodeText(cur);
      if (t && /tap\s+to\s+play|press\s+.*play|нажмите/i.test(t)) return true;
      cur = cur.parent;
    }
    return false;
  }

  function hideScoreNodes(node, depth, ttl) {
    if (!node || typeof node !== "object" || depth > 10) return;
    if (node === state.game || node.view3d || (state.game && (node === state.game.view3d || node === state.game.container))) return;
    if (state.app && state.app.gameover && node === state.app.gameover) return;
    if (isStartBtnBranch(node, ttl)) return;
    try {
      var txt = getNodeText(node).trim();
      var isScoreLabel = !!(txt && /(high\s*score|highscore|top\s*score|best\s*score|\bscore\b|рекорд|сч[её]т|очк)/i.test(txt));
      var isPureNumber = !!(!state.isRunning && txt && /^(?:x\s*\d+|[\d\s,.'’]+)$/i.test(txt));

      if (isScoreLabel || isPureNumber) {
        node.visible = false;
        node.alpha = 0;
        var p = node.parent;
        if (p && p !== ttl && p.parent && Array.isArray(p.children) && p.children.length <= 8 && !isStartBtnBranch(p, ttl)) {
          var hasStartInside = false;
          for (var j = 0; j < p.children.length; j++) {
            if (isStartBtnBranch(p.children[j], ttl)) { hasStartInside = true; break; }
          }
          if (!hasStartInside) {
            p.visible = false;
            p.alpha = 0;
          }
        }
      }

      if (Array.isArray(node.children)) {
        for (var i = 0; i < node.children.length; i++) hideScoreNodes(node.children[i], depth + 1, ttl);
      }
    } catch (e) {}
  }

  function cleanNativeWinterUI(now) {
    var interval = state.isRunning ? 1000 : 180;
    if (now - state.lastUiCleanTs < interval) return;
    state.lastUiCleanTs = now;

    var app = state.app;
    var goOpen = !!(app && app.gameover && app.gameover.opened);
    if (goOpen) {
      state.gameoverOpen = true;
      state.isRunning = false;
      styleClassicGameoverUI();
    } else if (state.gameoverOpen && app && app.gameover && !app.gameover.visible) {
      state.gameoverOpen = false;
    }

    var ttl = window.__WM_TITLE || (app && app.title);
    if (ttl && (!state.isRunning || ttl.opened)) {
      if (ttl.opened) { state.isRunning = false; state.gameoverOpen = false; }
      var hideKeys = [
        "btnSettings", "btnSound", "btnBoards", "btnMyTour", "bottomMenu", "freeStuffButton",
        "score", "highScore", "highscore", "bestScore", "scoreBox", "scorePanel", "scoreBar", "topBar"
      ];
      for (var i = 0; i < hideKeys.length; i++) {
        var n = ttl[hideKeys[i]];
        if (n) { try { n.visible = false; n.interactive = false; } catch (e) {} }
      }
      if (!goOpen && !state.isRunning) {
        hideScoreNodes(ttl, 0, ttl);
      }
    }

    var g = state.game;
    if (g && g.hud) {
      try {
        var hudHide = ["btnPause", "pauseBtn", "distance", "coins", "multiplier", "ranking", "boosts", "boostGauge", "wordDropDownPanel", "missionDropDownPanel"];
        for (var hi = 0; hi < hudHide.length; hi++) {
          var hn = g.hud[hudHide[hi]];
          if (hn) { hn.visible = false; hn.renderable = false; hn.interactive = false; hn.alpha = 0; }
        }
        if (g.hud.paused && g.hud.paused.visible) {
          g.hud.paused.visible = false;
          if (typeof g.hud.paused.close === "function") g.hud.paused.close();
        }
      } catch (e) {}
    }
    if (app) {
      try {
        if (app.notification) app.notification.visible = false;
        if (app.saveme && app.saveme.visible) app.saveme.close();
        if (app.highScoreScreen && app.highScoreScreen.visible) app.highScoreScreen.close();
        if (app.prizeScreen && app.prizeScreen.visible) app.prizeScreen.close();
      } catch (e) {}
    }
  }

  function renderOverlayLoop(now) {
    requestAnimationFrame(renderOverlayLoop);
    if (!state.hooked && window.game) hookGameInstance(window.game);
    if (!state.readyNotified && state.hooked && window.parent && window.parent !== window) {
      var hasCanvas = !!getGameCanvasEl();
      var ttlReady = !!(window.__WM_TITLE && window.__WM_TITLE.opened) || !!(state.app && state.app.title && state.app.title.opened);
      if (hasCanvas && ttlReady) {
        state.readyFrames = (state.readyFrames || 0) + 1;
        if (state.readyFrames >= 4) {
          state.readyNotified = true;
          try { window.parent.postMessage({ type: "mm_winter_ready" }, "*"); } catch (e) {}
        }
      }
    }
    if (!state.frameVisible) { state.lastFrameTs = now; return; }
    ensureHoliday3DTextures();
    if (state._wmLastPostRenderTs && (now - state._wmLastPostRenderTs) < 140) return;
    renderOverlayFrame(now);
  }
  function renderOverlayFrame(now) {
    if (!state.frameVisible) { state.lastFrameTs = now; return; }
    cleanNativeWinterUI(now);
    var dt = state.lastFrameTs ? Math.min(0.05, Math.max(0, (now - state.lastFrameTs) * 0.001)) : 0.016;
    state.lastFrameTs = now;
    if (!overlayCnv || !overlayCtx) return;
    if (!state._lastBoundsCheckTs || now - state._lastBoundsCheckTs > 1500) {
      state._lastBoundsCheckTs = now;
      var gcNow = getGameCanvasEl();
      if (gcNow) {
        var gr = gcNow.getBoundingClientRect();
        if (gr && gr.width > 50 && (Math.abs(gr.left - state.overlayRect.left) > 0.5 || Math.abs(gr.top - state.overlayRect.top) > 0.5 || Math.abs(gr.width - state.overlayRect.width) > 0.5 || Math.abs(gr.height - state.overlayRect.height) > 0.5)) {
          positionBars();
        }
      }
    }
    var w = Math.max(1, state.overlayRect.width), h = Math.max(1, state.overlayRect.height);
    var dpr = CAP_DPR;
    var pw = Math.floor(w * dpr), ph = Math.floor(h * dpr);
    if (overlayCnv.width !== pw || overlayCnv.height !== ph) {
      overlayCnv.width = pw; overlayCnv.height = ph;
    }
    overlayCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    overlayCtx.clearRect(0, 0, w, h);
    var frozen = !!(state.isPaused || state.settingsOpen || state.cashoutOpen || state.gameoverOpen);
    for (var i = 0; i < flakes.length; i++) {
      var f = flakes[i];
      if (!f._init) { f.px = f.x * w; f.py = f.y * h; f._init = true; }
      if (!frozen) {
        f.px += (f.vx + Math.sin(now * 0.001 + f.ph) * 5) * dt;
        f.py += f.vy * dt;
        if (f.px < -10 || f.py > h + 10) {
          if (Math.random() < 0.65) { f.px = Math.random() * (w + 100); f.py = -8; }
          else { f.px = w + 8; f.py = Math.random() * h * 0.85; }
        }
      }
      overlayCtx.fillStyle = f.fill;
      overlayCtx.beginPath(); overlayCtx.arc(f.px, f.py, f.r, 0, Math.PI * 2); overlayCtx.fill();
    }
    var inRun = !!(state.isRunning || state.cashoutOpen);
    if (inRun !== state._lastInRun) {
      state._lastInRun = inRun;
      if (dom.topBar) dom.topBar.classList.toggle("mm-in-run", inRun);
      if (dom.themeSwitch) dom.themeSwitch.classList.toggle("mm-in-run", inRun);
    }
    if (dom.exitBtn) {
      var showExit = !!(state.isRunning && !state.cashoutOpen && !state.gameoverOpen);
      if (showExit !== state._lastShowExit) {
        state._lastShowExit = showExit;
        dom.exitBtn.style.display = showExit ? "inline-flex" : "none";
      }
      if (showExit) updateExitBtnUI();
    }
    if (state.isRunning && !state.isPaused && !state.cashoutOpen && !state.gameoverOpen) {
      state.elapsed += dt;
      var mm = Math.floor(state.elapsed / 60), ss = Math.floor(state.elapsed % 60);
      var tStr = (mm < 10 ? "0" : "") + mm + ":" + (ss < 10 ? "0" : "") + ss;
      if (tStr !== state._lastTimerStr && dom.timerTxt) {
        state._lastTimerStr = tStr;
        dom.timerTxt.textContent = tStr;
      }
    }
    if (state.game) {
      updatePortalClassic(state.game, now, dt);
      drawHeroBalance2D(state.game, w, h, now, dt);
      drawScreenFX2D(now);
    }
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", function () { mountClassicUI(0); });
  else mountClassicUI(0);
})();
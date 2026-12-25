/*
 * Cozy Spin-a-Yarn — Complete Application Logic
 * Official App: The cozy fun holiday visual spin-a-yarn game by Subin Khullar 🤔
 * ©️ Copyright 2026 Subin Khullar. All rights reserved.
 */

(() => {
  'use strict';

  const DATA = window.COZY_DATA || {};
  const MANDATORY_COPYRIGHT = '©️ Copyright 2026 Subin Khullar. All rights reserved.';
  const APP_FULL_NAME = 'The cozy fun holiday visual spin-a-yarn game by Subin Khullar 🤔';

  const SLIDER_DEFINITIONS = [
    { key: 'comedy', label: 'Comedy', tip: 'Lighthearted wit, funny mishaps, and cheerful humour.', color: '#D4A843' },
    { key: 'romance', label: 'Romance', tip: 'Warm affection, sweet moments, and heartfelt connection.', color: '#D94B70' },
    { key: 'mystery', label: 'Mystery', tip: 'Clues, secrets, riddles, and puzzling discoveries.', color: '#4A7C9B' },
    { key: 'suspense', label: 'Suspense', tip: 'Ticking clocks, tension, and edge-of-your-seat stakes.', color: '#9E1B32' },
    { key: 'fantasy', label: 'Fantasy', tip: 'Spells, enchanted worlds, and whimsical creatures.', color: '#7C4DFF' },
    { key: 'scifi', label: 'Science Fiction', tip: 'Robots, starships, futuristic tech, and cosmic wonders.', color: '#00897B' },
    { key: 'drama', label: 'Drama', tip: 'Emotional depth, meaningful choices, and personal growth.', color: '#8D5524' },
    { key: 'emotionalWarmth', label: 'Emotional Warmth', tip: 'Kindness, family bonds, and cosy fireside heart.', color: '#E07A5F' },
    { key: 'action', label: 'Action', tip: 'Dynamic rescues, movement, chases, and physical daring.', color: '#C62828' },
    { key: 'dialogue', label: 'Dialogue', tip: 'Balance of lively character conversations vs. narration.', color: '#2E7D32' },
    { key: 'description', label: 'Description', tip: 'Sensory imagery, atmosphere, and rich world details.', color: '#1B4D3E' },
    { key: 'pace', label: 'Story Pace', tip: 'Slow reflective rhythm vs. snappy fast-moving scenes.', color: '#D84315' },
    { key: 'complexity', label: 'Plot Complexity', tip: 'Simple linear tale vs. layered twists and subplots.', color: '#5C6BC0' },
    { key: 'twistIntensity', label: 'Twist Intensity', tip: 'Gentle surprises vs. dramatic story-shifting turns.', color: '#AD1457' },
    { key: 'characterDev', label: 'Character Development', tip: 'Focus on inner feelings, growth, and relationships.', color: '#6D4C41' },
    { key: 'storyLength', label: 'Story Length Detail', tip: 'Fine-tunes paragraph richness within your length tier.', color: '#455A64' },
    { key: 'titleCreativity', label: 'Title Creativity', tip: '0 = simple descriptive titles; 100 = whimsical titles.', color: '#B8862D' }
  ];

  const DEFAULT_SLIDERS = {
    comedy: 60, romance: 20, mystery: 50, suspense: 40, fantasy: 65,
    scifi: 25, drama: 45, emotionalWarmth: 85, action: 50, dialogue: 60,
    description: 65, pace: 55, complexity: 50, twistIntensity: 60,
    characterDev: 70, storyLength: 60, titleCreativity: 55
  };

  /* ==================== UTILITY & SECURITY HELPERS ==================== */
  const Utils = {
    $(id) {
      return document.getElementById(id);
    },

    uid(prefix = 'id') {
      return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
    },

    clamp(num, min = 0, max = 100) {
      const n = Number(num);
      return Number.isFinite(n) ? Math.min(max, Math.max(min, Math.round(n))) : min;
    },

    escapeHTML(str) {
      return String(str ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
    },

    mulberry32(seed) {
      let a = seed >>> 0;
      return () => {
        a |= 0;
        a = (a + 0x6D2B79F5) | 0;
        let t = Math.imul(a ^ (a >>> 15), 1 | a);
        t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
      };
    },

    pick(arr, rng = Math.random) {
      if (!Array.isArray(arr) || arr.length === 0) return '';
      return arr[Math.floor(rng() * arr.length)];
    },

    wordCount(text) {
      const trimmed = String(text || '').trim();
      return trimmed ? trimmed.split(/\s+/).length : 0;
    },

    formatDate(iso) {
      try {
        return new Date(iso).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' });
      } catch {
        return '';
      }
    },

    sanitizeSVG(rawSvg) {
      if (!rawSvg || typeof rawSvg !== 'string') return '';
      const parser = new DOMParser();
      const doc = parser.parseFromString(rawSvg, 'image/svg+xml');
      const svgEl = doc.documentElement;
      if (!svgEl || svgEl.nodeName.toLowerCase() !== 'svg' || doc.querySelector('parsererror')) {
        return '';
      }
      const allowedTags = new Set([
        'svg', 'rect', 'circle', 'ellipse', 'line', 'polyline', 'polygon',
        'path', 'g', 'text', 'defs', 'lineargradient', 'radialgradient', 'stop', 'title', 'desc'
      ]);
      const cleanNode = (node) => {
        const children = Array.from(node.children || []);
        children.forEach((child) => {
          const tag = child.nodeName.toLowerCase();
          if (!allowedTags.has(tag)) {
            child.remove();
            return;
          }
          Array.from(child.attributes).forEach((attr) => {
            const name = attr.name.toLowerCase();
            const val = attr.value.trim().toLowerCase();
            if (name.startsWith('on') || name === 'href' || name === 'xlink:href' || val.includes('javascript:')) {
              child.removeAttribute(attr.name);
            }
          });
          cleanNode(child);
        });
      };
      Array.from(svgEl.attributes).forEach((attr) => {
        if (attr.name.toLowerCase().startsWith('on')) {
          svgEl.removeAttribute(attr.name);
        }
      });
      cleanNode(svgEl);
      return new XMLSerializer().serializeToString(svgEl);
    },

    resizeImageFile(file, maxSize = 640) {
      return new Promise((resolve, reject) => {
        if (!file || !file.type.startsWith('image/')) {
          reject(new Error('Please select a valid image file.'));
          return;
        }
        const reader = new FileReader();
        reader.onerror = () => reject(new Error('Could not read the selected image.'));
        reader.onload = () => {
          const img = new Image();
          img.onerror = () => reject(new Error('Invalid image format.'));
          img.onload = () => {
            const scale = Math.min(1, maxSize / Math.max(img.width, img.height));
            const canvas = document.createElement('canvas');
            canvas.width = Math.max(1, Math.round(img.width * scale));
            canvas.height = Math.max(1, Math.round(img.height * scale));
            const ctx = canvas.getContext('2d');
            ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
            resolve(canvas.toDataURL('image/jpeg', 0.82));
          };
          img.src = reader.result;
        };
        reader.readAsDataURL(file);
      });
    },

    toast(message, durationMs = 3400) {
      const region = Utils.$('toast-region');
      if (!region) return;
      const el = document.createElement('div');
      el.className = 'toast';
      el.textContent = message;
      region.appendChild(el);
      setTimeout(() => el.remove(), durationMs);
    },

    confirm(title, message) {
      return new Promise((resolve) => {
        const modal = Utils.$('confirm-modal');
        const titleEl = Utils.$('confirm-title');
        const msgEl = Utils.$('confirm-message');
        const okBtn = Utils.$('confirm-ok-btn');
        const cancelBtn = Utils.$('confirm-cancel-btn');
        if (!modal || !okBtn || !cancelBtn) {
          resolve(window.confirm(message));
          return;
        }
        titleEl.textContent = title;
        msgEl.textContent = message;
        modal.classList.remove('hidden');
        okBtn.focus();

        const cleanup = (result) => {
          modal.classList.add('hidden');
          okBtn.removeEventListener('click', onOk);
          cancelBtn.removeEventListener('click', onCancel);
          document.removeEventListener('keydown', onKey);
          resolve(result);
        };
        const onOk = () => cleanup(true);
        const onCancel = () => cleanup(false);
        const onKey = (e) => {
          if (e.key === 'Escape') cleanup(false);
        };
        okBtn.addEventListener('click', onOk);
        cancelBtn.addEventListener('click', onCancel);
        document.addEventListener('keydown', onKey);
      });
    }
  };

  /* ==================== APPLICATION STATE ==================== */
  const State = {
    currentView: 'home',
    activeProfileId: 'profile-default',
    profiles: [],
    stories: [],
    storybooks: [],
    dnaPresets: [],
    customPrompts: [],
    favouritePromptIds: new Set(),
    customIngredients: {},
    customTwists: [],

    settings: {
      theme: 'light',
      season: 'christmas',
      highContrast: false,
      reducedMotion: false,
      textSize: '1',
      ageFilter: 'all',
      ttsRate: 1,
      ttsPitch: 1,
      ttsVolume: 1,
      sfxEnabled: true,
      sfxVolume: 0.7,
      musicEnabled: false,
      musicTrack: 'cosy-fireplace',
      musicVolume: 0.45,
      aiProvider: 'offline',
      aiProxyUrl: '',
      aiConsent: false
    },
    sessionBearerToken: '',

    studio: {
      selectedGenres: [],
      searchQuery: '',
      ageFilter: 'all',
      favOnly: false,
      activePromptId: null,
      sliders: { ...DEFAULT_SLIDERS },
      lockedSliders: new Set(),
      mixer: {
        mainCharacter: '',
        supportingCharacter: '',
        storyWorld: '',
        specialObject: '',
        centralProblem: '',
        emotionalTone: '',
        unexpectedEvent: '',
        storyGoal: '',
        resolutionStyle: ''
      },
      lockedMixer: new Set(),
      selectedTwist: null,
      acceptedTwist: null,
      twistLocked: false,
      wheelRotation: 0,
      dnaEstimated: false,
      titleLocked: false
    },

    editor: {
      storyId: null,
      title: '',
      body: '',
      origin: 'Original Draft',
      genres: ['christmas', 'family'],
      illustrationId: 'winter-cabin',
      paletteKey: 'festive',
      proceduralSvg: '',
      isProcedural: false,
      locks: { title: false, characters: false, setting: false, opening: false, ending: false },
      isDirty: false,
      isUserWritten: false,
      lastAnalysis: null,
      seed: 123456
    },

    circle: {
      mode: 'guided',
      timerSeconds: 0,
      players: ['Player One', 'Player Two'],
      contributions: [],
      currentTurnIndex: 0,
      round: 1,
      activeChallenge: '',
      timerInterval: null,
      remainingSeconds: 0
    },

    storybook: {
      id: null,
      title: 'Our Cozy Winter Family Treasury',
      authors: '',
      dedication: 'For everyone gathered around the table sharing warmth, imagination, and laughter.',
      coverSvgId: 'christmas-tree',
      coverPhotoDataUrl: '',
      chapters: []
    },

    deferredInstallPrompt: null,
    autosaveTimer: null
  };

  /* ==================== INDEXEDDB STORAGE MANAGER ==================== */
  const StorageManager = {
    DB_NAME: 'CozySpinAYarnDB',
    DB_VERSION: 1,
    db: null,
    fallbackMode: false,

    async init() {
      if (!('indexedDB' in window)) {
        this.fallbackMode = true;
        return false;
      }
      return new Promise((resolve) => {
        try {
          const req = window.indexedDB.open(this.DB_NAME, this.DB_VERSION);
          req.onupgradeneeded = (event) => {
            const db = event.target.result;
            const stores = [
              { name: 'profiles', keyPath: 'id' },
              { name: 'stories', keyPath: 'id', indexes: ['updatedAt', 'profileId'] },
              { name: 'storyVersions', keyPath: 'versionId', indexes: ['storyId'] },
              { name: 'dnaPresets', keyPath: 'id' },
              { name: 'customPrompts', keyPath: 'id', indexes: ['category'] },
              { name: 'storybooks', keyPath: 'id', indexes: ['updatedAt'] },
              { name: 'settings', keyPath: 'key' }
            ];
            stores.forEach((s) => {
              if (!db.objectStoreNames.contains(s.name)) {
                const store = db.createObjectStore(s.name, { keyPath: s.keyPath });
                (s.indexes || []).forEach((idx) => store.createIndex(idx, idx, { unique: false }));
              }
            });
          };
          req.onsuccess = (event) => {
            this.db = event.target.result;
            resolve(true);
          };
          req.onerror = () => {
            this.fallbackMode = true;
            resolve(false);
          };
        } catch {
          this.fallbackMode = true;
          resolve(false);
        }
      });
    },

    _lsKey(storeName) {
      return `cozy_fallback_${storeName}`;
    },

    async getAll(storeName) {
      if (this.fallbackMode || !this.db) {
        try {
          return JSON.parse(localStorage.getItem(this._lsKey(storeName)) || '[]');
        } catch {
          return [];
        }
      }
      return new Promise((resolve) => {
        try {
          const tx = this.db.transaction(storeName, 'readonly');
          const req = tx.objectStore(storeName).getAll();
          req.onsuccess = () => resolve(req.result || []);
          req.onerror = () => resolve([]);
        } catch {
          resolve([]);
        }
      });
    },

    async put(storeName, value) {
      if (this.fallbackMode || !this.db) {
        try {
          const all = await this.getAll(storeName);
          const keyField = storeName === 'settings' ? 'key' : storeName === 'storyVersions' ? 'versionId' : 'id';
          const idx = all.findIndex((item) => item[keyField] === value[keyField]);
          if (idx >= 0) all[idx] = value;
          else all.push(value);
          localStorage.setItem(this._lsKey(storeName), JSON.stringify(all));
          return true;
        } catch {
          Utils.toast('Storage warning: could not save locally. Consider exporting a JSON backup.');
          return false;
        }
      }
      return new Promise((resolve) => {
        try {
          const tx = this.db.transaction(storeName, 'readwrite');
          tx.objectStore(storeName).put(value);
          tx.oncomplete = () => resolve(true);
          tx.onerror = () => {
            Utils.toast('Storage error while saving. Please export a JSON backup if disk space is low.');
            resolve(false);
          };
        } catch {
          resolve(false);
        }
      });
    },

    async delete(storeName, key) {
      if (this.fallbackMode || !this.db) {
        const all = await this.getAll(storeName);
        const keyField = storeName === 'settings' ? 'key' : storeName === 'storyVersions' ? 'versionId' : 'id';
        const filtered = all.filter((item) => item[keyField] !== key);
        localStorage.setItem(this._lsKey(storeName), JSON.stringify(filtered));
        return true;
      }
      return new Promise((resolve) => {
        try {
          const tx = this.db.transaction(storeName, 'readwrite');
          tx.objectStore(storeName).delete(key);
          tx.oncomplete = () => resolve(true);
          tx.onerror = () => resolve(false);
        } catch {
          resolve(false);
        }
      });
    },

    async clearAll() {
      const storeNames = ['profiles', 'stories', 'storyVersions', 'dnaPresets', 'customPrompts', 'storybooks', 'settings'];
      if (this.fallbackMode || !this.db) {
        storeNames.forEach((s) => localStorage.removeItem(this._lsKey(s)));
        return true;
      }
      return Promise.all(
        storeNames.map(
          (name) =>
            new Promise((resolve) => {
              try {
                const tx = this.db.transaction(name, 'readwrite');
                tx.objectStore(name).clear();
                tx.oncomplete = () => resolve(true);
                tx.onerror = () => resolve(false);
              } catch {
                resolve(false);
              }
            })
        )
      );
    },

    setAutosaveStatus(label, stateClass = 'saved') {
      const pill = Utils.$('autosave-status-pill');
      if (!pill) return;
      pill.textContent = label;
      pill.className = `status-pill ${stateClass}`;
    },

    scheduleDraftAutosave() {
      this.setAutosaveStatus('Unsaved...', 'saving');
      clearTimeout(State.autosaveTimer);
      State.autosaveTimer = setTimeout(async () => {
        const draftPayload = {
          key: 'activeDraft',
          updatedAt: new Date().toISOString(),
          editor: {
            storyId: State.editor.storyId,
            title: State.editor.title,
            body: State.editor.body,
            origin: State.editor.origin,
            genres: State.editor.genres,
            illustrationId: State.editor.illustrationId,
            paletteKey: State.editor.paletteKey,
            isProcedural: State.editor.isProcedural,
            proceduralSvg: State.editor.proceduralSvg,
            isUserWritten: State.editor.isUserWritten
          },
          sliders: State.studio.sliders,
          mixer: State.studio.mixer
        };
        const ok = await this.put('settings', draftPayload);
        this.setAutosaveStatus(ok ? 'Saved' : 'Save issue', ok ? 'saved' : 'offline');
        Router.refreshResumeCard(draftPayload);
      }, 900);
    }
  };

  /* ==================== THEME, SETTINGS & PWA MANAGER ==================== */
  const ThemeManager = {
    apply() {
      const root = document.documentElement;
      root.setAttribute('data-theme', State.settings.theme);
      root.setAttribute('data-season', State.settings.season);
      root.setAttribute('data-contrast', State.settings.highContrast ? 'high' : 'normal');
      root.setAttribute('data-motion', State.settings.reducedMotion ? 'reduced' : 'normal');
      root.style.setProperty('--font-scale', State.settings.textSize || '1');

      const themeMeta = document.querySelector('meta[name="theme-color"]');
      if (themeMeta) {
        themeMeta.setAttribute('content', State.settings.theme === 'dark' ? '#131B2E' : '#9E1B32');
      }
    },

    syncControlsFromState() {
      const s = State.settings;
      if (Utils.$('setting-theme-select')) Utils.$('setting-theme-select').value = s.theme;
      if (Utils.$('setting-season-select')) Utils.$('setting-season-select').value = s.season;
      if (Utils.$('setting-textsize-select')) Utils.$('setting-textsize-select').value = String(s.textSize);
      if (Utils.$('setting-agefilter-select')) Utils.$('setting-agefilter-select').value = s.ageFilter;
      if (Utils.$('setting-contrast-chk')) Utils.$('setting-contrast-chk').checked = Boolean(s.highContrast);
      if (Utils.$('setting-motion-chk')) Utils.$('setting-motion-chk').checked = Boolean(s.reducedMotion);
      if (Utils.$('setting-tts-rate')) {
        Utils.$('setting-tts-rate').value = s.ttsRate;
        Utils.$('setting-tts-rate-val').textContent = Number(s.ttsRate).toFixed(1);
      }
      if (Utils.$('setting-tts-pitch')) {
        Utils.$('setting-tts-pitch').value = s.ttsPitch;
        Utils.$('setting-tts-pitch-val').textContent = Number(s.ttsPitch).toFixed(1);
      }
      if (Utils.$('setting-tts-volume')) {
        Utils.$('setting-tts-volume').value = s.ttsVolume;
        Utils.$('setting-tts-volume-val').textContent = Math.round(Number(s.ttsVolume) * 100);
      }
      if (Utils.$('ai-provider-select')) Utils.$('ai-provider-select').value = s.aiProvider;
      if (Utils.$('ai-proxy-url-input')) Utils.$('ai-proxy-url-input').value = s.aiProxyUrl || '';
      if (Utils.$('ai-consent-chk')) Utils.$('ai-consent-chk').checked = Boolean(s.aiConsent);
      if (Utils.$('ai-adapter-status')) {
        Utils.$('ai-adapter-status').textContent = s.aiProvider === 'offline'
          ? 'Active adapter: Built-In Offline Engine (100% private).'
          : `Active adapter: ${s.aiProvider} (${s.aiProxyUrl || 'no proxy URL configured'}).`;
      }
      SoundEngine.syncUI();
    },

    async saveSettings() {
      await StorageManager.put('settings', { key: 'appSettings', value: State.settings });
      this.apply();
      this.syncControlsFromState();
    },

    bindEvents() {
      const bindChange = (id, key, transform = (v) => v) => {
        const el = Utils.$(id);
        if (!el) return;
        el.addEventListener('change', () => {
          State.settings[key] = transform(el.type === 'checkbox' ? el.checked : el.value);
          this.saveSettings();
        });
      };

      bindChange('setting-theme-select', 'theme');
      bindChange('setting-season-select', 'season');
      bindChange('setting-textsize-select', 'textSize');
      bindChange('setting-agefilter-select', 'ageFilter', (val) => {
        State.studio.ageFilter = val;
        if (Utils.$('prompt-age-filter')) Utils.$('prompt-age-filter').value = val;
        PromptManager.renderPrompts();
        return val;
      });
      bindChange('setting-contrast-chk', 'highContrast', Boolean);
      bindChange('setting-motion-chk', 'reducedMotion', Boolean);

      const bindTtsRange = (id, valId, key, mult = 1, decimals = 1) => {
        const el = Utils.$(id);
        if (!el) return;
        el.addEventListener('input', () => {
          State.settings[key] = Number(el.value);
          Utils.$(valId).textContent = mult === 1 ? Number(el.value).toFixed(decimals) : Math.round(Number(el.value) * mult);
          this.saveSettings();
        });
      };
      bindTtsRange('setting-tts-rate', 'setting-tts-rate-val', 'ttsRate', 1, 1);
      bindTtsRange('setting-tts-pitch', 'setting-tts-pitch-val', 'ttsPitch', 1, 1);
      bindTtsRange('setting-tts-volume', 'setting-tts-volume-val', 'ttsVolume', 100, 0);
    }
  };

  /* ==================== PROCEDURAL SOUND EFFECTS & COZY MUSIC ENGINE ==================== */
  const SoundEngine = {
    ctx: null,
    sfxBus: null,
    musicBus: null,
    reverbSend: null,
    isPlayingMusic: false,
    isDucked: false,
    schedulerId: null,
    stepIndex: 0,
    wheelTickTimer: null,

    tracks: {
      'cosy-fireplace': {
        name: 'Cosy Fireside Music Box',
        bpm: 76,
        wave: 'sine',
        crackle: true,
        notes: [65, 69, 72, 77, 76, 72, 69, 65, 67, 71, 74, 79, 77, 74, 71, 67, 65, 69, 72, 81, 79, 77, 72, 69, 64, 67, 72, 76, 74, 72, 67, 64],
        bass:  [53, null, null, null, 48, null, null, null, 55, null, null, null, 48, null, null, null, 53, null, null, null, 50, null, null, null, 48, null, null, null, 48, null, null, null]
      },
      'winter-wonder': {
        name: 'Snowy Winter Waltz',
        bpm: 94,
        wave: 'triangle',
        crackle: false,
        notes: [67, 71, 74, 79, 74, 71, 69, 72, 76, 81, 76, 72, 71, 74, 78, 83, 78, 74, 72, 76, 79, 76, 72, 67],
        bass:  [55, null, null, 55, null, null, 57, null, null, 57, null, null, 59, null, null, 59, null, null, 48, null, null, 50, null, null]
      },
      'magical-quest': {
        name: 'Whimsical Storybook Adventure',
        bpm: 108,
        wave: 'triangle',
        crackle: false,
        notes: [62, 66, 69, 74, 73, 69, 66, 62, 64, 67, 71, 76, 74, 71, 67, 64, 66, 69, 74, 78, 76, 74, 71, 69, 67, 71, 74, 79, 78, 74, 69, 66],
        bass:  [50, null, 57, null, 50, null, 57, null, 52, null, 59, null, 52, null, 59, null, 54, null, 61, null, 54, null, 61, null, 55, null, 62, null, 57, null, 50, null]
      },
      'bedtime-lullaby': {
        name: 'Starlight Bedtime Lullaby',
        bpm: 56,
        wave: 'sine',
        crackle: false,
        notes: [72, 76, 79, 76, 77, 74, 72, null, 72, 76, 79, 84, 83, 79, 76, null, 69, 72, 76, 79, 77, 74, 71, null, 72, 74, 76, 72, 67, 71, 72, null],
        bass:  [48, null, null, null, 55, null, null, null, 48, null, null, null, 52, null, null, null, 57, null, null, null, 53, null, null, null, 55, null, null, null, 48, null, null, null]
      }
    },

    isSupported() {
      return Boolean(window.AudioContext || window.webkitAudioContext);
    },

    ensureContext() {
      if (!this.isSupported()) return null;
      if (!this.ctx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        this.ctx = new AudioCtx();

        this.sfxBus = this.ctx.createGain();
        this.musicBus = this.ctx.createGain();

        const masterFilter = this.ctx.createBiquadFilter();
        masterFilter.type = 'lowpass';
        masterFilter.frequency.value = 5800;

        const delay = this.ctx.createDelay(0.5);
        delay.delayTime.value = 0.22;
        const feedback = this.ctx.createGain();
        feedback.gain.value = 0.26;
        const echoFilter = this.ctx.createBiquadFilter();
        echoFilter.type = 'lowpass';
        echoFilter.frequency.value = 2100;
        const wetGain = this.ctx.createGain();
        wetGain.gain.value = 0.34;

        this.reverbSend = this.ctx.createGain();
        this.reverbSend.gain.value = 0.45;
        this.reverbSend.connect(delay);
        delay.connect(echoFilter);
        echoFilter.connect(feedback);
        feedback.connect(delay);
        echoFilter.connect(wetGain);
        wetGain.connect(masterFilter);

        this.sfxBus.connect(masterFilter);
        this.musicBus.connect(masterFilter);
        masterFilter.connect(this.ctx.destination);
      }

      if (this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }
      this.applyVolumes();
      return this.ctx;
    },

    midiToFreq(midi) {
      return 440 * Math.pow(2, (midi - 69) / 12);
    },

    applyVolumes() {
      if (!this.ctx) return;
      const now = this.ctx.currentTime;
      const sfxGain = State.settings.sfxEnabled ? Number(State.settings.sfxVolume ?? 0.7) : 0;
      const baseMusic = State.settings.musicEnabled ? Number(State.settings.musicVolume ?? 0.45) : 0;
      const finalMusic = this.isDucked ? baseMusic * 0.2 : baseMusic;

      this.sfxBus?.gain.setTargetAtTime(sfxGain * 0.55, now, 0.03);
      this.musicBus?.gain.setTargetAtTime(finalMusic * 0.38, now, 0.15);
    },

    setDucking(ducked) {
      this.isDucked = Boolean(ducked);
      this.applyVolumes();
    },

    playTone({ freq = 523.25, duration = 0.25, type = 'sine', gain = 0.3, bus = 'sfx', delayOffset = 0, slideTo = null, reverb = true }) {
      const ctx = this.ensureContext();
      if (!ctx) return;
      const targetBus = bus === 'music' ? this.musicBus : this.sfxBus;
      const start = ctx.currentTime + delayOffset;

      const osc = ctx.createOscillator();
      const env = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, start);
      if (slideTo) {
        osc.frequency.exponentialRampToValueAtTime(Math.max(40, slideTo), start + duration);
      }

      env.gain.setValueAtTime(0.0001, start);
      env.gain.linearRampToValueAtTime(Math.max(0.001, gain), start + 0.015);
      env.gain.exponentialRampToValueAtTime(0.0001, start + duration);

      osc.connect(env);
      env.connect(targetBus);
      if (reverb && this.reverbSend) {
        const sendTap = ctx.createGain();
        sendTap.gain.value = bus === 'music' ? 0.5 : 0.32;
        env.connect(sendTap);
        sendTap.connect(this.reverbSend);
      }

      osc.start(start);
      osc.stop(start + duration + 0.04);
    },

    playFiresideCrackle() {
      const ctx = this.ensureContext();
      if (!ctx || !this.musicBus) return;
      const bufSize = Math.floor(ctx.sampleRate * 0.045);
      const buffer = ctx.createBuffer(1, bufSize, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufSize; i += 1) {
        data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufSize * 0.25));
      }
      const src = ctx.createBufferSource();
      src.buffer = buffer;
      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.value = 1100 + Math.random() * 1400;
      filter.Q.value = 2.2;
      const g = ctx.createGain();
      g.gain.value = 0.055;
      src.connect(filter);
      filter.connect(g);
      g.connect(this.musicBus);
      src.start();
    },

    playSfx(kind = 'tap') {
      if (!State.settings.sfxEnabled || !this.isSupported()) return;
      switch (kind) {
        case 'tap':
          this.playTone({ freq: 420, slideTo: 540, duration: 0.06, type: 'sine', gain: 0.16, reverb: false });
          break;
        case 'nav':
          this.playTone({ freq: 480, slideTo: 620, duration: 0.09, type: 'triangle', gain: 0.14 });
          break;
        case 'save':
          this.playTone({ freq: 659.25, duration: 0.16, type: 'sine', gain: 0.25, delayOffset: 0 });
          this.playTone({ freq: 880, duration: 0.28, type: 'sine', gain: 0.28, delayOffset: 0.09 });
          break;
        case 'mixer':
          [392, 493.88, 587.33, 783.99, 987.77].forEach((f, idx) => {
            this.playTone({ freq: f, slideTo: f * 1.04, duration: 0.22, type: 'triangle', gain: 0.22, delayOffset: idx * 0.07 });
          });
          break;
        case 'wheelTick':
          this.playTone({ freq: 920, slideTo: 580, duration: 0.032, type: 'triangle', gain: 0.2, reverb: false });
          break;
        case 'wheelWin':
          [523.25, 659.25, 783.99, 1046.5, 1318.5].forEach((f, idx) => {
            this.playTone({ freq: f, duration: 0.36, type: 'sine', gain: 0.28, delayOffset: idx * 0.075 });
          });
          break;
        case 'storyReady':
          [523.25, 587.33, 659.25, 783.99, 1046.5].forEach((f, idx) => {
            this.playTone({ freq: f, duration: 0.38, type: 'triangle', gain: 0.24, delayOffset: idx * 0.08 });
          });
          break;
        case 'badge':
          [523.25, 659.25, 783.99, 987.77, 1174.66].forEach((f, idx) => {
            this.playTone({ freq: f, duration: 0.42, type: 'sine', gain: 0.28, delayOffset: idx * 0.07 });
          });
          break;
        case 'sparkle':
          [783.99, 987.77, 1174.66].forEach((f, idx) => {
            this.playTone({ freq: f, duration: 0.24, type: 'sine', gain: 0.2, delayOffset: idx * 0.06 });
          });
          break;
        case 'timerChime':
          this.playTone({ freq: 880, duration: 0.35, type: 'sine', gain: 0.26, delayOffset: 0 });
          this.playTone({ freq: 659.25, duration: 0.45, type: 'sine', gain: 0.24, delayOffset: 0.22 });
          break;
      }
    },

    playWheelSpinTicks(durationMs = 3800) {
      this.stopWheelTicks();
      if (!State.settings.sfxEnabled || State.settings.reducedMotion) return;
      const start = performance.now();
      const scheduleTick = () => {
        const elapsed = performance.now() - start;
        if (elapsed >= durationMs - 120) return;
        this.playSfx('wheelTick');
        const progress = elapsed / durationMs;
        const nextDelay = 65 + Math.pow(progress, 2.2) * 320;
        this.wheelTickTimer = setTimeout(scheduleTick, nextDelay);
      };
      scheduleTick();
    },

    stopWheelTicks() {
      clearTimeout(this.wheelTickTimer);
      this.wheelTickTimer = null;
    },

    startMusic(trackId) {
      if (!this.isSupported()) {
        Utils.toast('Web Audio music is not supported on this device.');
        return;
      }
      if (trackId) State.settings.musicTrack = trackId;
      this.stopMusic(false);
      this.ensureContext();
      this.isPlayingMusic = true;
      State.settings.musicEnabled = true;
      this.applyVolumes();
      this.stepIndex = 0;

      const scheduleStep = () => {
        if (!this.isPlayingMusic || !State.settings.musicEnabled) return;
        const track = this.tracks[State.settings.musicTrack] || this.tracks['cosy-fireplace'];
        const noteMidi = track.notes[this.stepIndex % track.notes.length];
        const bassMidi = track.bass[this.stepIndex % track.bass.length];
        const stepSec = 60 / track.bpm / 2;

        if (noteMidi) {
          this.playTone({
            freq: this.midiToFreq(noteMidi),
            duration: stepSec * 1.45,
            type: track.wave,
            gain: 0.24,
            bus: 'music'
          });
        }
        if (bassMidi) {
          this.playTone({
            freq: this.midiToFreq(bassMidi),
            duration: stepSec * 3.2,
            type: 'sine',
            gain: 0.2,
            bus: 'music',
            reverb: false
          });
        }
        if (track.crackle && Math.random() < 0.35) {
          this.playFiresideCrackle();
        }
        this.stepIndex += 1;
      };

      const activeTrack = this.tracks[State.settings.musicTrack] || this.tracks['cosy-fireplace'];
      const intervalMs = Math.round((60 / activeTrack.bpm / 2) * 1000);
      scheduleStep();
      this.schedulerId = setInterval(scheduleStep, intervalMs);
      this.syncUI();
    },

    stopMusic(updateSetting = true) {
      clearInterval(this.schedulerId);
      this.schedulerId = null;
      this.isPlayingMusic = false;
      if (updateSetting) State.settings.musicEnabled = false;
      this.applyVolumes();
      this.syncUI();
    },

    syncUI() {
      const s = State.settings;
      const trackMeta = this.tracks[s.musicTrack] || this.tracks['cosy-fireplace'];

      if (Utils.$('setting-sfx-chk')) Utils.$('setting-sfx-chk').checked = Boolean(s.sfxEnabled);
      if (Utils.$('setting-sfx-volume')) {
        Utils.$('setting-sfx-volume').value = s.sfxVolume;
        Utils.$('setting-sfx-volume-val').textContent = Math.round(Number(s.sfxVolume) * 100);
      }
      if (Utils.$('setting-music-chk')) Utils.$('setting-music-chk').checked = Boolean(s.musicEnabled);
      if (Utils.$('setting-music-track')) Utils.$('setting-music-track').value = s.musicTrack;
      if (Utils.$('setting-music-volume')) {
        Utils.$('setting-music-volume').value = s.musicVolume;
        Utils.$('setting-music-volume-val').textContent = Math.round(Number(s.musicVolume) * 100);
      }
      if (Utils.$('setting-music-toggle-btn')) {
        Utils.$('setting-music-toggle-btn').textContent = this.isPlayingMusic ? '⏸ Pause Cozy Music' : '▶ Start Cozy Music';
      }
      if (Utils.$('setting-audio-status')) {
        Utils.$('setting-audio-status').textContent = !this.isSupported()
          ? 'Audio synthesis is unavailable in this browser.'
          : `SFX: ${s.sfxEnabled ? 'On' : 'Muted'} (${Math.round(s.sfxVolume * 100)}%) · Music: ${this.isPlayingMusic ? `Playing "${trackMeta.name}"` : 'Paused'}`;
      }

      const hdrBtn = Utils.$('header-audio-btn');
      const hdrIcon = Utils.$('header-audio-icon');
      const hdrLabel = Utils.$('header-audio-label');
      if (hdrBtn && hdrIcon && hdrLabel) {
        hdrBtn.classList.toggle('music-playing', this.isPlayingMusic);
        hdrBtn.classList.toggle('audio-muted', !s.sfxEnabled && !this.isPlayingMusic);
        hdrBtn.setAttribute('aria-pressed', String(this.isPlayingMusic));
        hdrIcon.textContent = this.isPlayingMusic ? '🎵' : s.sfxEnabled ? '🔊' : '🔇';
        hdrLabel.textContent = this.isPlayingMusic ? 'Music' : s.sfxEnabled ? 'Audio' : 'Muted';
      }
    },

    applyProfileAudio(profile) {
      if (!profile) return;
      if (typeof profile.sfxEnabled === 'boolean') State.settings.sfxEnabled = profile.sfxEnabled;
      if (typeof profile.sfxVolume === 'number') State.settings.sfxVolume = profile.sfxVolume;
      if (typeof profile.musicTrack === 'string') State.settings.musicTrack = profile.musicTrack;
      if (typeof profile.musicVolume === 'number') State.settings.musicVolume = profile.musicVolume;
      if (typeof profile.musicEnabled === 'boolean') {
        State.settings.musicEnabled = profile.musicEnabled;
        if (profile.musicEnabled) this.startMusic(State.settings.musicTrack);
        else this.stopMusic(true);
      } else {
        this.applyVolumes();
        this.syncUI();
      }
      ThemeManager.saveSettings();
    },

    bindEvents() {
      const unlockOnce = () => {
        this.ensureContext();
        if (State.settings.musicEnabled && !this.isPlayingMusic) {
          this.startMusic(State.settings.musicTrack);
        }
        document.removeEventListener('pointerdown', unlockOnce);
        document.removeEventListener('keydown', unlockOnce);
      };
      document.addEventListener('pointerdown', unlockOnce, { passive: true });
      document.addEventListener('keydown', unlockOnce, { passive: true });

      Utils.$('header-audio-btn')?.addEventListener('click', () => {
        if (this.isPlayingMusic) {
          this.stopMusic(true);
          Utils.toast('Background music paused (SFX still active).');
        } else if (State.settings.sfxEnabled) {
          State.settings.sfxEnabled = false;
          this.applyVolumes();
          Utils.toast('All audio muted.');
        } else {
          State.settings.sfxEnabled = true;
          this.startMusic(State.settings.musicTrack);
          this.playSfx('sparkle');
          Utils.toast('Cozy Music & Sound Effects enabled!');
        }
        ThemeManager.saveSettings();
        this.syncUI();
      });

      Utils.$('setting-sfx-chk')?.addEventListener('change', (e) => {
        State.settings.sfxEnabled = e.target.checked;
        this.applyVolumes();
        if (e.target.checked) this.playSfx('sparkle');
        ThemeManager.saveSettings();
        this.syncUI();
      });

      Utils.$('setting-sfx-volume')?.addEventListener('input', (e) => {
        State.settings.sfxVolume = Number(e.target.value);
        Utils.$('setting-sfx-volume-val').textContent = Math.round(State.settings.sfxVolume * 100);
        this.applyVolumes();
        ThemeManager.saveSettings();
        this.syncUI();
      });

      Utils.$('setting-test-sfx-btn')?.addEventListener('click', () => {
        if (!State.settings.sfxEnabled) {
          State.settings.sfxEnabled = true;
          if (Utils.$('setting-sfx-chk')) Utils.$('setting-sfx-chk').checked = true;
        }
        this.playSfx('badge');
        this.syncUI();
      });

      Utils.$('setting-music-chk')?.addEventListener('change', (e) => {
        if (e.target.checked) this.startMusic(State.settings.musicTrack);
        else this.stopMusic(true);
        ThemeManager.saveSettings();
      });

      Utils.$('setting-music-track')?.addEventListener('change', (e) => {
        State.settings.musicTrack = e.target.value;
        if (this.isPlayingMusic || State.settings.musicEnabled) {
          this.startMusic(State.settings.musicTrack);
        }
        ThemeManager.saveSettings();
        this.syncUI();
      });

      Utils.$('setting-music-volume')?.addEventListener('input', (e) => {
        State.settings.musicVolume = Number(e.target.value);
        Utils.$('setting-music-volume-val').textContent = Math.round(State.settings.musicVolume * 100);
        this.applyVolumes();
        ThemeManager.saveSettings();
        this.syncUI();
      });

      Utils.$('setting-music-toggle-btn')?.addEventListener('click', () => {
        if (this.isPlayingMusic) this.stopMusic(true);
        else this.startMusic(State.settings.musicTrack);
        ThemeManager.saveSettings();
      });

      Utils.$('setting-audio-sync-profile-btn')?.addEventListener('click', async () => {
        const active = ProfileManager.getActiveProfile();
        if (!active) return;
        active.sfxEnabled = State.settings.sfxEnabled;
        active.sfxVolume = State.settings.sfxVolume;
        active.musicEnabled = State.settings.musicEnabled;
        active.musicTrack = State.settings.musicTrack;
        active.musicVolume = State.settings.musicVolume;
        await StorageManager.put('profiles', active);
        ProfileManager.render();
        this.playSfx('save');
        Utils.toast(`Saved audio preferences to profile "${active.displayName}"!`);
      });

      Utils.$('profile-sfx-volume')?.addEventListener('input', (e) => {
        Utils.$('profile-sfx-volume-val').textContent = Math.round(Number(e.target.value) * 100);
      });

      Utils.$('profile-music-volume')?.addEventListener('input', (e) => {
        Utils.$('profile-music-volume-val').textContent = Math.round(Number(e.target.value) * 100);
      });

      Utils.$('profile-test-sfx-btn')?.addEventListener('click', () => {
        const prevEnabled = State.settings.sfxEnabled;
        const prevVol = State.settings.sfxVolume;
        State.settings.sfxEnabled = Utils.$('profile-sfx-chk')?.checked ?? true;
        State.settings.sfxVolume = Number(Utils.$('profile-sfx-volume')?.value ?? 0.7);
        this.applyVolumes();
        this.playSfx('sparkle');
        setTimeout(() => {
          if (!Utils.$('profile-edit-id').value || Utils.$('profile-edit-id').value !== State.activeProfileId) {
            State.settings.sfxEnabled = prevEnabled;
            State.settings.sfxVolume = prevVol;
            this.applyVolumes();
          }
        }, 700);
      });

      Utils.$('profile-preview-music-btn')?.addEventListener('click', () => {
        const track = Utils.$('profile-music-track')?.value || 'cosy-fireplace';
        const vol = Number(Utils.$('profile-music-volume')?.value ?? 0.45);
        if (this.isPlayingMusic && State.settings.musicTrack === track) {
          this.stopMusic(true);
        } else {
          State.settings.musicVolume = vol;
          this.startMusic(track);
        }
      });

      this.syncUI();
    }
  };

  const PWAManager = {
    init() {
      this.updateOnlinePill();
      window.addEventListener('online', () => this.updateOnlinePill());
      window.addEventListener('offline', () => this.updateOnlinePill());

      window.addEventListener('beforeinstallprompt', (e) => {
        e.preventDefault();
        State.deferredInstallPrompt = e;
        Utils.$('install-pwa-btn')?.classList.remove('hidden');
        Utils.$('setting-install-btn')?.classList.remove('hidden');
      });

      const triggerInstall = async () => {
        if (!State.deferredInstallPrompt) return;
        State.deferredInstallPrompt.prompt();
        const choice = await State.deferredInstallPrompt.userChoice;
        if (choice && choice.outcome === 'accepted') {
          Utils.toast('Installing Cozy Spin-a-Yarn on your device!');
        }
        State.deferredInstallPrompt = null;
        Utils.$('install-pwa-btn')?.classList.add('hidden');
        Utils.$('setting-install-btn')?.classList.add('hidden');
      };

      Utils.$('install-pwa-btn')?.addEventListener('click', triggerInstall);
      Utils.$('setting-install-btn')?.addEventListener('click', triggerInstall);

      const pwaStatusEl = Utils.$('setting-pwa-status');
      const isLocalhost = ['localhost', '127.0.0.1'].includes(window.location.hostname);
      const isSecure = window.location.protocol === 'https:' || isLocalhost;

      if ('serviceWorker' in navigator && isSecure) {
        navigator.serviceWorker.register('./service-worker.js')
          .then((reg) => {
            if (pwaStatusEl) {
              pwaStatusEl.textContent = 'Offline caching active (Service Worker registered). Works offline after shell assets cache.';
            }
            reg.addEventListener('updatefound', () => {
              const newWorker = reg.installing;
              if (!newWorker) return;
              newWorker.addEventListener('statechange', () => {
                if (newWorker.state === 'installed' && navigator.serviceWorker.controller) {
                  newWorker.postMessage({ type: 'SKIP_WAITING' });
                  Utils.toast('Updated version ready! Refresh whenever convenient.');
                }
              });
            });
          })
          .catch(() => {
            if (pwaStatusEl) pwaStatusEl.textContent = 'Service Worker registration skipped or unavailable.';
          });
      } else if (pwaStatusEl) {
        pwaStatusEl.textContent = window.location.protocol === 'file:'
          ? 'Opened via file:// — offline PWA caching requires serving over http://localhost or https://.'
          : 'Service Worker requires a secure HTTPS or localhost origin.';
      }
    },

    updateOnlinePill() {
      const online = navigator.onLine;
      const pill = Utils.$('network-status-pill');
      const text = Utils.$('network-status-text');
      if (pill) {
        pill.classList.toggle('online', online);
        pill.classList.toggle('offline', !online);
      }
      if (text) text.textContent = online ? 'Online' : 'Offline Ready';
    }
  };

  /* ==================== ROUTER & NAVIGATION ==================== */
  const Router = {
    validViews: ['home', 'studio', 'editor', 'library', 'circle', 'storybook', 'profiles', 'help', 'about', 'settings'],

    go(viewName, updateHash = true) {
      const target = this.validViews.includes(viewName) ? viewName : 'home';
      const changed = State.currentView !== target;
      State.currentView = target;

      document.querySelectorAll('.app-view').forEach((sec) => {
        sec.classList.toggle('active', sec.dataset.view === target);
      });
      document.querySelectorAll('.nav-link').forEach((btn) => {
        btn.classList.toggle('active', btn.dataset.nav === target);
      });

      const nav = Utils.$('primary-nav');
      const toggle = Utils.$('mobile-nav-toggle');
      if (nav && toggle && nav.classList.contains('open')) {
        nav.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      }

      if (updateHash && window.location.hash !== `#${target}`) {
        history.replaceState(null, '', `#${target}`);
      }

      if (changed) SoundEngine.playSfx('nav');
      if (target === 'library') StoryLibrary.render();
      if (target === 'storybook') StorybookBuilder.refreshDropdownsAndPreview();
      if (target === 'profiles') ProfileManager.render();
      if (target === 'studio') StoryDNA.render();
      window.scrollTo({ top: 0, behavior: State.settings.reducedMotion ? 'auto' : 'smooth' });
    },

    switchStudioTab(tabName) {
      SoundEngine.playSfx('tap');
      document.querySelectorAll('[data-studio-tab]').forEach((btn) => {
        const active = btn.dataset.studioTab === tabName;
        btn.classList.toggle('active', active);
        btn.setAttribute('aria-selected', String(active));
      });
      document.querySelectorAll('[data-studio-panel]').forEach((panel) => {
        panel.classList.toggle('active', panel.dataset.studioPanel === tabName);
      });
    },

    refreshResumeCard(draftObj) {
      const card = Utils.$('continue-story-card');
      const titleEl = Utils.$('continue-story-title');
      const prevEl = Utils.$('continue-story-preview');
      if (!card || !draftObj || !draftObj.editor) return;
      const hasContent = Boolean((draftObj.editor.title || '').trim() || (draftObj.editor.body || '').trim());
      card.classList.toggle('hidden', !hasContent);
      if (hasContent) {
        titleEl.textContent = draftObj.editor.title || 'Untitled Draft';
        prevEl.textContent = (draftObj.editor.body || '').slice(0, 130) + ((draftObj.editor.body || '').length > 130 ? '...' : '');
      }
    },

    bindEvents() {
      document.addEventListener('click', (e) => {
        const navTrigger = e.target.closest('[data-nav]');
        if (navTrigger) {
          e.preventDefault();
          this.go(navTrigger.dataset.nav);
          return;
        }
        const tabTrigger = e.target.closest('[data-studio-tab]');
        if (tabTrigger) {
          this.switchStudioTab(tabTrigger.dataset.studioTab);
        }
      });

      const mobileToggle = Utils.$('mobile-nav-toggle');
      const nav = Utils.$('primary-nav');
      mobileToggle?.addEventListener('click', () => {
        const isOpen = nav.classList.toggle('open');
        mobileToggle.setAttribute('aria-expanded', String(isOpen));
      });

      window.addEventListener('hashchange', () => {
        const hash = window.location.hash.replace('#', '');
        if (this.validViews.includes(hash)) this.go(hash, false);
      });

      Utils.$('home-start-story-btn')?.addEventListener('click', () => { this.go('studio'); this.switchStudioTab('prompts'); });
      Utils.$('launch-studio-btn')?.addEventListener('click', () => { this.go('studio'); this.switchStudioTab('prompts'); });
      Utils.$('launch-mixer-btn')?.addEventListener('click', () => { this.go('studio'); this.switchStudioTab('mixer'); });
      Utils.$('launch-wheel-btn')?.addEventListener('click', () => { this.go('studio'); this.switchStudioTab('wheel'); });
      Utils.$('launch-circle-btn')?.addEventListener('click', () => this.go('circle'));
      Utils.$('launch-storybook-btn')?.addEventListener('click', () => this.go('storybook'));
      Utils.$('launch-library-btn')?.addEventListener('click', () => this.go('library'));

      const openBlankEditor = () => {
        EditorManager.startNewBlank();
        this.go('editor');
      };
      Utils.$('home-write-own-btn')?.addEventListener('click', openBlankEditor);
      Utils.$('launch-write-btn')?.addEventListener('click', openBlankEditor);

      const resumePrevious = () => {
        if ((State.editor.body || '').trim() || (State.editor.title || '').trim()) {
          this.go('editor');
        } else if (State.stories.length > 0) {
          StoryLibrary.loadIntoEditor(State.stories[0].id);
        } else {
          Utils.toast('No previous story found yet—let’s start a fresh one!');
          this.go('studio');
        }
      };
      Utils.$('continue-story-btn')?.addEventListener('click', resumePrevious);
      Utils.$('launch-continue-btn')?.addEventListener('click', resumePrevious);
    }
  };

  /* ==================== USER PROFILES & FRIENDLY BADGES ==================== */
  const ProfileManager = {
    pendingPhotoDataUrl: '',

    async loadAll() {
      let profiles = await StorageManager.getAll('profiles');
      if (!profiles.length) {
        const defaultProfile = {
          id: 'profile-default',
          displayName: 'Family Storyteller',
          isChildManaged: false,
          ageGroup: 'all',
          genderOptional: '',
          pronounsOptional: '',
          placeOptional: 'Cosy Living Room',
          photoDataUrl: '',
          favouriteGenres: ['christmas', 'family', 'comedy'],
          preferredLength: 'medium',
          sfxEnabled: true,
          sfxVolume: 0.7,
          musicEnabled: false,
          musicTrack: 'cosy-fireplace',
          musicVolume: 0.45,
          badges: [],
          createdAt: new Date().toISOString()
        };
        await StorageManager.put('profiles', defaultProfile);
        profiles = [defaultProfile];
      }
      State.profiles = profiles;

      const activeSetting = (await StorageManager.getAll('settings')).find((s) => s.key === 'activeProfileId');
      if (activeSetting && profiles.some((p) => p.id === activeSetting.value)) {
        State.activeProfileId = activeSetting.value;
      } else {
        State.activeProfileId = profiles[0].id;
      }
      this.syncHeader();
      this.renderGenreCheckboxes();
      this.render();
    },

    getActiveProfile() {
      return State.profiles.find((p) => p.id === State.activeProfileId) || State.profiles[0];
    },

    syncHeader() {
      const p = this.getActiveProfile();
      if (p && Utils.$('header-profile-name')) {
        Utils.$('header-profile-name').textContent = p.displayName;
      }
      if (p && Utils.$('home-welcome-msg')) {
        Utils.$('home-welcome-msg').textContent = `Welcome back, ${p.displayName}! Pull up a chair by the fire and spin unforgettable tales together with imagination and playful twists.`;
      }
    },

    async awardBadge(badgeId) {
      const p = this.getActiveProfile();
      if (!p) return;
      p.badges = Array.isArray(p.badges) ? p.badges : [];
      if (p.badges.includes(badgeId)) return;
      p.badges.push(badgeId);
      await StorageManager.put('profiles', p);
      const badgeMeta = (DATA.BADGES || []).find((b) => b.id === badgeId);
      if (badgeMeta) {
        SoundEngine.playSfx('badge');
        Utils.toast(`🏅 Badge Unlocked: ${badgeMeta.icon} ${badgeMeta.name}!`);
      }
      this.renderBadges();
    },

    renderGenreCheckboxes(selected = []) {
      const box = Utils.$('profile-fav-genres-box');
      if (!box || !DATA.GENRES) return;
      box.innerHTML = '';
      DATA.GENRES.forEach((g) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'chip-toggle';
        btn.dataset.genreId = g.id;
        btn.setAttribute('aria-pressed', String(selected.includes(g.id)));
        btn.textContent = `${g.icon} ${g.name}`;
        btn.addEventListener('click', () => {
          const pressed = btn.getAttribute('aria-pressed') === 'true';
          btn.setAttribute('aria-pressed', String(!pressed));
        });
        box.appendChild(btn);
      });
    },

    render() {
      const grid = Utils.$('profiles-list-grid');
      if (!grid) return;
      grid.innerHTML = '';
      State.profiles.forEach((p) => {
        const card = document.createElement('article');
        card.className = `profile-card ${p.id === State.activeProfileId ? 'active-profile' : ''}`;

        const topRow = document.createElement('div');
        topRow.className = 'actions-row';
        if (p.photoDataUrl) {
          const img = document.createElement('img');
          img.src = p.photoDataUrl;
          img.alt = `${p.displayName} avatar`;
          img.className = 'profile-avatar';
          topRow.appendChild(img);
        }
        const info = document.createElement('div');
        const nameEl = document.createElement('h3');
        nameEl.textContent = p.displayName;
        const metaEl = document.createElement('p');
        metaEl.className = 'muted small-note';
        const trackName = (SoundEngine.tracks[p.musicTrack] || SoundEngine.tracks['cosy-fireplace']).name;
        const audioLabel = `${p.sfxEnabled !== false ? '🔊 SFX' : '🔇 SFX'} · ${p.musicEnabled ? `🎵 ${trackName}` : 'Music Off'}`;
        const extras = [p.ageGroup.toUpperCase(), p.pronounsOptional, p.placeOptional].filter(Boolean).join(' · ');
        metaEl.textContent = `${p.isChildManaged ? 'Parent-Managed · ' : ''}${extras} · ${audioLabel}`;
        info.append(nameEl, metaEl);
        topRow.appendChild(info);

        const actions = document.createElement('div');
        actions.className = 'actions-row';

        const switchBtn = document.createElement('button');
        switchBtn.type = 'button';
        switchBtn.className = p.id === State.activeProfileId ? 'btn btn-secondary btn-sm' : 'btn btn-primary btn-sm';
        switchBtn.textContent = p.id === State.activeProfileId ? '✓ Active' : 'Switch';
        switchBtn.addEventListener('click', async () => {
          State.activeProfileId = p.id;
          await StorageManager.put('settings', { key: 'activeProfileId', value: p.id });
          if (p.ageGroup === 'kids' || p.ageGroup === 'tweens') {
            State.studio.ageFilter = p.ageGroup;
            if (Utils.$('prompt-age-filter')) Utils.$('prompt-age-filter').value = p.ageGroup;
          }
          if (Utils.$('bp-length-tier')) Utils.$('bp-length-tier').value = p.preferredLength || 'medium';
          this.syncHeader();
          SoundEngine.applyProfileAudio(p);
          if (!State.storybook.id) {
            State.storybook.authors = p.displayName;
          }
          this.render();
          PromptManager.renderPrompts();
          Utils.toast(`Switched profile to ${p.displayName}`);
        });

        const editBtn = document.createElement('button');
        editBtn.type = 'button';
        editBtn.className = 'btn btn-outline btn-sm';
        editBtn.textContent = 'Edit';
        editBtn.addEventListener('click', () => this.loadIntoForm(p));

        actions.append(switchBtn, editBtn);

        if (State.profiles.length > 1) {
          const delBtn = document.createElement('button');
          delBtn.type = 'button';
          delBtn.className = 'btn btn-danger btn-sm';
          delBtn.textContent = 'Delete';
          delBtn.addEventListener('click', async () => {
            const ok = await Utils.confirm('Delete Profile', `Remove profile "${p.displayName}"? Saved stories remain in Library.`);
            if (!ok) return;
            await StorageManager.delete('profiles', p.id);
            State.profiles = State.profiles.filter((x) => x.id !== p.id);
            if (State.activeProfileId === p.id) {
              State.activeProfileId = State.profiles[0].id;
              await StorageManager.put('settings', { key: 'activeProfileId', value: State.activeProfileId });
              SoundEngine.applyProfileAudio(this.getActiveProfile());
            }
            this.syncHeader();
            this.render();
          });
          actions.appendChild(delBtn);
        }

        card.append(topRow, actions);
        grid.appendChild(card);
      });

      this.renderBadges();
    },

    renderBadges() {
      const grid = Utils.$('badges-grid');
      if (!grid || !DATA.BADGES) return;
      const active = this.getActiveProfile();
      const earned = new Set(active?.badges || []);
      grid.innerHTML = '';
      DATA.BADGES.forEach((b) => {
        const isEarned = earned.has(b.id);
        const card = document.createElement('div');
        card.className = `badge-card ${isEarned ? 'earned' : 'locked'}`;
        card.innerHTML = `
          <div><strong>${Utils.escapeHTML(b.icon)} ${Utils.escapeHTML(b.name)}</strong> <span class="badge-pill">${isEarned ? 'Unlocked' : 'Waiting'}</span></div>
          <p class="muted small-note">${Utils.escapeHTML(b.description)}</p>
        `;
        grid.appendChild(card);
      });
    },

    loadIntoForm(p) {
      Utils.$('profile-edit-id').value = p.id;
      Utils.$('profile-name-input').value = p.displayName;
      Utils.$('profile-age-select').value = p.ageGroup || 'all';
      Utils.$('profile-child-managed-chk').checked = Boolean(p.isChildManaged);
      Utils.$('profile-gender-input').value = p.genderOptional || '';
      Utils.$('profile-pronouns-input').value = p.pronounsOptional || '';
      Utils.$('profile-place-input').value = p.placeOptional || '';
      Utils.$('profile-length-select').value = p.preferredLength || 'medium';

      if (Utils.$('profile-sfx-chk')) Utils.$('profile-sfx-chk').checked = p.sfxEnabled !== false;
      if (Utils.$('profile-sfx-volume')) {
        const sv = typeof p.sfxVolume === 'number' ? p.sfxVolume : 0.7;
        Utils.$('profile-sfx-volume').value = sv;
        Utils.$('profile-sfx-volume-val').textContent = Math.round(sv * 100);
      }
      if (Utils.$('profile-music-chk')) Utils.$('profile-music-chk').checked = Boolean(p.musicEnabled);
      if (Utils.$('profile-music-track')) Utils.$('profile-music-track').value = p.musicTrack || 'cosy-fireplace';
      if (Utils.$('profile-music-volume')) {
        const mv = typeof p.musicVolume === 'number' ? p.musicVolume : 0.45;
        Utils.$('profile-music-volume').value = mv;
        Utils.$('profile-music-volume-val').textContent = Math.round(mv * 100);
      }

      this.pendingPhotoDataUrl = p.photoDataUrl || '';
      this.renderGenreCheckboxes(p.favouriteGenres || []);
      Utils.$('profile-form-heading').textContent = `✏️ Editing: ${p.displayName}`;
    },

    resetForm() {
      Utils.$('profile-form')?.reset();
      Utils.$('profile-edit-id').value = '';
      this.pendingPhotoDataUrl = '';
      if (Utils.$('profile-sfx-chk')) Utils.$('profile-sfx-chk').checked = true;
      if (Utils.$('profile-sfx-volume')) Utils.$('profile-sfx-volume').value = 0.7;
      if (Utils.$('profile-sfx-volume-val')) Utils.$('profile-sfx-volume-val').textContent = '70';
      if (Utils.$('profile-music-chk')) Utils.$('profile-music-chk').checked = false;
      if (Utils.$('profile-music-track')) Utils.$('profile-music-track').value = 'cosy-fireplace';
      if (Utils.$('profile-music-volume')) Utils.$('profile-music-volume').value = 0.45;
      if (Utils.$('profile-music-volume-val')) Utils.$('profile-music-volume-val').textContent = '45';
      this.renderGenreCheckboxes([]);
      Utils.$('profile-form-heading').textContent = '➕ Create / Edit Profile';
    },

    bindEvents() {
      Utils.$('profile-photo-input')?.addEventListener('change', async (e) => {
        const file = e.target.files?.[0];
        if (!file) return;
        try {
          this.pendingPhotoDataUrl = await Utils.resizeImageFile(file, 260);
          Utils.toast('Avatar photo prepared locally.');
        } catch (err) {
          Utils.toast(err.message);
        }
      });

      Utils.$('profile-clear-photo-btn')?.addEventListener('click', () => {
        this.pendingPhotoDataUrl = '';
        if (Utils.$('profile-photo-input')) Utils.$('profile-photo-input').value = '';
        Utils.toast('Avatar photo cleared.');
      });

      Utils.$('profile-reset-form-btn')?.addEventListener('click', () => this.resetForm());

      Utils.$('profile-form')?.addEventListener('submit', async (e) => {
        e.preventDefault();
        const name = Utils.$('profile-name-input').value.trim();
        if (!name) return;
        const editId = Utils.$('profile-edit-id').value;
        const existing = State.profiles.find((p) => p.id === editId);
        const favGenres = Array.from(document.querySelectorAll('#profile-fav-genres-box .chip-toggle[aria-pressed="true"]'))
          .map((btn) => btn.dataset.genreId);

        const profileObj = {
          id: existing ? existing.id : Utils.uid('prof'),
          displayName: name,
          isChildManaged: Utils.$('profile-child-managed-chk').checked,
          ageGroup: Utils.$('profile-age-select').value,
          genderOptional: Utils.$('profile-gender-input').value.trim(),
          pronounsOptional: Utils.$('profile-pronouns-input').value.trim(),
          placeOptional: Utils.$('profile-place-input').value.trim(),
          preferredLength: Utils.$('profile-length-select').value,
          photoDataUrl: this.pendingPhotoDataUrl || (existing ? existing.photoDataUrl : ''),
          favouriteGenres: favGenres,
          sfxEnabled: Utils.$('profile-sfx-chk')?.checked ?? true,
          sfxVolume: Number(Utils.$('profile-sfx-volume')?.value ?? 0.7),
          musicEnabled: Utils.$('profile-music-chk')?.checked ?? false,
          musicTrack: Utils.$('profile-music-track')?.value || 'cosy-fireplace',
          musicVolume: Number(Utils.$('profile-music-volume')?.value ?? 0.45),
          badges: existing ? existing.badges || [] : [],
          createdAt: existing ? existing.createdAt : new Date().toISOString()
        };

        await StorageManager.put('profiles', profileObj);
        const idx = State.profiles.findIndex((p) => p.id === profileObj.id);
        if (idx >= 0) State.profiles[idx] = profileObj;
        else State.profiles.push(profileObj);

        State.activeProfileId = profileObj.id;
        await StorageManager.put('settings', { key: 'activeProfileId', value: profileObj.id });
        this.syncHeader();
        SoundEngine.applyProfileAudio(profileObj);
        SoundEngine.playSfx('save');
        this.render();
        this.resetForm();
        Utils.toast(`Profile "${profileObj.displayName}" saved locally!`);
      });
    }
  };

  /* ==================== INTERACTIVE TUTORIAL ==================== */
  const TutorialEngine = {
    stepIndex: 0,
    steps: [
      {
        title: 'Welcome to Cozy Spin-a-Yarn! 🎄',
        body: 'This playground helps children, parents, and grandparents invent stories together. Everything saves privately on your own device and works offline!',
        view: 'home'
      },
      {
        title: 'Step 1: Explore 500+ Original Prompts 📝',
        body: 'Inside Story Studio, pick from 25 genres, filter by age, star favourites, or write custom prompts. Tap "Use Prompt" on any card to load it.',
        view: 'studio',
        tab: 'prompts'
      },
      {
        title: 'Step 2: Mix Ingredients & Spin the Plot Twist Wheel 🥣🎡',
        body: 'Visit Magical Mixer to combine quirky characters and enchanted objects, or spin the Plot Twist Wheel to inject a surprise turn right into your story!',
        view: 'studio',
        tab: 'mixer'
      },
      {
        title: 'Step 3: Shape Story DNA & Generate 🧬',
        body: 'Slide any of the 17 Story DNA dials (Comedy, Mystery, Warmth, Suspense...) or lock favourites before generating a coherent multi-part story.',
        view: 'studio',
        tab: 'dna'
      },
      {
        title: 'Step 4: Edit, Analyse, Illustrate & Read Aloud ✍️🎨🔊',
        body: 'In the Story Editor, write freely or tweak generated drafts, run "Analyse My Story", customise SVG illustrations, listen via Read Aloud, or export a PDF.',
        view: 'editor'
      },
      {
        title: 'Step 5: Family Story Circle, Storybooks & Cozy Audio 👨‍👩‍👧‍👦📖🎵',
        body: 'Pass the screen around in Family Story Circle, bundle tales into a Family Storybook PDF, and tune playful Sound Effects & Cozy Music in Profiles or Settings!',
        view: 'circle'
      }
    ],

    open() {
      this.stepIndex = 0;
      this.renderStep();
      Utils.$('tutorial-modal')?.classList.remove('hidden');
    },

    close() {
      Utils.$('tutorial-modal')?.classList.add('hidden');
    },

    renderStep() {
      const step = this.steps[this.stepIndex];
      Utils.$('tutorial-step-badge').textContent = `Step ${this.stepIndex + 1} of ${this.steps.length}`;
      Utils.$('tutorial-title').textContent = step.title;
      Utils.$('tutorial-body').textContent = step.body;
      Utils.$('tutorial-prev-btn').disabled = this.stepIndex === 0;
      Utils.$('tutorial-next-btn').textContent = this.stepIndex === this.steps.length - 1 ? 'Finish 🎉' : 'Next →';
      Router.go(step.view);
      if (step.tab) Router.switchStudioTab(step.tab);
    },

    bindEvents() {
      Utils.$('home-tutorial-btn')?.addEventListener('click', () => this.open());
      Utils.$('help-launch-tutorial-btn')?.addEventListener('click', () => this.open());
      Utils.$('tutorial-close-btn')?.addEventListener('click', () => this.close());
      Utils.$('tutorial-prev-btn')?.addEventListener('click', () => {
        if (this.stepIndex > 0) {
          this.stepIndex -= 1;
          this.renderStep();
        }
      });
      Utils.$('tutorial-next-btn')?.addEventListener('click', () => {
        if (this.stepIndex < this.steps.length - 1) {
          this.stepIndex += 1;
          this.renderStep();
        } else {
          this.close();
          Router.go('home');
        }
      });
    }
  };
  /* ==================== 500+ PROMPT LIBRARY MANAGER ==================== */
  const PromptManager = {
    showLimit: 60,

    initUI() {
      const chipBox = Utils.$('genre-chip-container');
      const customCat = Utils.$('custom-prompt-category');
      if (chipBox && DATA.GENRES) {
        chipBox.innerHTML = '';
        DATA.GENRES.forEach((g) => {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'genre-chip';
          btn.dataset.genreId = g.id;
          btn.setAttribute('aria-pressed', 'false');
          btn.textContent = `${g.icon} ${g.name}`;
          btn.title = g.description;
          btn.addEventListener('click', () => {
            const idx = State.studio.selectedGenres.indexOf(g.id);
            if (idx >= 0) State.studio.selectedGenres.splice(idx, 1);
            else State.studio.selectedGenres.push(g.id);
            SoundEngine.playSfx('tap');
            this.syncGenreChips();
            this.showLimit = 60;
            this.renderPrompts();
            StoryDNA.render();
          });
          chipBox.appendChild(btn);

          if (customCat) {
            const opt = document.createElement('option');
            opt.value = g.id;
            opt.textContent = `${g.icon} ${g.name}`;
            customCat.appendChild(opt);
          }
        });
      }
      this.renderPrompts();
    },

    syncGenreChips() {
      document.querySelectorAll('#genre-chip-container .genre-chip').forEach((btn) => {
        const active = State.studio.selectedGenres.includes(btn.dataset.genreId);
        btn.classList.toggle('selected', active);
        btn.setAttribute('aria-pressed', String(active));
      });
    },

    getAllPrompts() {
      return [...(DATA.PROMPTS || []), ...(State.customPrompts || [])];
    },

    getFilteredPrompts() {
      const q = (State.studio.searchQuery || '').trim().toLowerCase();
      const ageFilter = State.studio.ageFilter || 'all';
      const genres = State.studio.selectedGenres;
      const favOnly = State.studio.favOnly;

      return this.getAllPrompts().filter((p) => {
        if (genres.length > 0 && !genres.includes(p.category)) return false;
        if (favOnly && !State.favouritePromptIds.has(p.id)) return false;
        if (ageFilter === 'kids' && p.age !== 'kids' && p.age !== 'all') return false;
        if (ageFilter === 'tweens' && p.age === 'teens') return false;
        if (q) {
          const hay = `${p.text} ${p.category} ${(p.tags || []).join(' ')}`.toLowerCase();
          if (!hay.includes(q)) return false;
        }
        return true;
      });
    },

    renderPrompts() {
      const list = Utils.$('prompt-list');
      const countEl = Utils.$('prompt-match-count');
      if (!list) return;

      const filtered = this.getFilteredPrompts();
      if (countEl) countEl.textContent = String(filtered.length);
      list.innerHTML = '';

      if (filtered.length === 0) {
        const empty = document.createElement('p');
        empty.className = 'muted';
        empty.textContent = 'No prompts match these filters. Try clearing a genre or creating a custom prompt!';
        list.appendChild(empty);
        return;
      }

      const slice = filtered.slice(0, this.showLimit);
      slice.forEach((p) => {
        const genreMeta = (DATA.GENRES || []).find((g) => g.id === p.category);
        const isFav = State.favouritePromptIds.has(p.id);
        const isActive = State.studio.activePromptId === p.id;

        const card = document.createElement('article');
        card.className = `prompt-card ${isActive ? 'active-prompt' : ''}`;

        const meta = document.createElement('div');
        meta.className = 'prompt-card-meta';
        meta.innerHTML = `<span>${Utils.escapeHTML(genreMeta ? `${genreMeta.icon} ${genreMeta.name}` : p.category)}</span><span>Age: ${Utils.escapeHTML(p.age.toUpperCase())}${p.isCustom ? ' · Custom' : ''}</span>`;

        const body = document.createElement('p');
        body.textContent = p.text;

        const actions = document.createElement('div');
        actions.className = 'actions-row';

        const useBtn = document.createElement('button');
        useBtn.type = 'button';
        useBtn.className = isActive ? 'btn btn-secondary btn-sm' : 'btn btn-primary btn-sm';
        useBtn.textContent = isActive ? '✓ Selected' : 'Use Prompt';
        useBtn.addEventListener('click', () => this.selectPrompt(p));

        const favBtn = document.createElement('button');
        favBtn.type = 'button';
        favBtn.className = 'btn btn-outline btn-sm';
        favBtn.textContent = isFav ? '★ Saved' : '☆ Fav';
        favBtn.setAttribute('aria-pressed', String(isFav));
        favBtn.addEventListener('click', () => this.toggleFavourite(p.id));

        actions.append(useBtn, favBtn);

        if (p.isCustom) {
          const editBtn = document.createElement('button');
          editBtn.type = 'button';
          editBtn.className = 'btn btn-outline btn-sm';
          editBtn.textContent = 'Edit';
          editBtn.addEventListener('click', () => {
            Utils.$('custom-prompt-edit-id').value = p.id;
            Utils.$('custom-prompt-category').value = p.category;
            Utils.$('custom-prompt-age').value = p.age;
            Utils.$('custom-prompt-text').value = p.text;
            Utils.$('custom-prompt-cancel-btn').classList.remove('hidden');
            Utils.$('custom-prompt-text').closest('details').open = true;
            Utils.$('custom-prompt-text').focus();
          });
          actions.appendChild(editBtn);
        }

        card.append(meta, body, actions);
        list.appendChild(card);
      });

      if (filtered.length > this.showLimit) {
        const moreWrap = document.createElement('div');
        moreWrap.className = 'actions-row center full-span';
        const moreBtn = document.createElement('button');
        moreBtn.type = 'button';
        moreBtn.className = 'btn btn-outline';
        moreBtn.textContent = `Show More (${filtered.length - this.showLimit} remaining)`;
        moreBtn.addEventListener('click', () => {
          this.showLimit += 80;
          this.renderPrompts();
        });
        moreWrap.appendChild(moreBtn);
        list.appendChild(moreWrap);
      }
    },

    selectPrompt(p) {
      State.studio.activePromptId = p.id;
      if (!State.studio.selectedGenres.includes(p.category)) {
        State.studio.selectedGenres = [p.category];
        this.syncGenreChips();
      }
      const genreMeta = (DATA.GENRES || []).find((g) => g.id === p.category);
      if (genreMeta && genreMeta.dnaBias) {
        Object.entries(genreMeta.dnaBias).forEach(([k, v]) => {
          if (!State.studio.lockedSliders.has(k) && k in State.studio.sliders) {
            State.studio.sliders[k] = v;
          }
        });
      }
      if (Utils.$('bp-premise')) Utils.$('bp-premise').value = p.text;
      if (Utils.$('summary-prompt-text')) Utils.$('summary-prompt-text').textContent = p.text;
      StoryDNA.render();
      this.renderPrompts();
      SoundEngine.playSfx('tap');
      Utils.toast('Prompt loaded into Story Studio!');
    },

    async toggleFavourite(id) {
      if (State.favouritePromptIds.has(id)) State.favouritePromptIds.delete(id);
      else State.favouritePromptIds.add(id);
      SoundEngine.playSfx('tap');
      await StorageManager.put('settings', {
        key: 'favouritePromptIds',
        value: Array.from(State.favouritePromptIds)
      });
      this.renderPrompts();
    },

    bindEvents() {
      Utils.$('prompt-search-input')?.addEventListener('input', (e) => {
        State.studio.searchQuery = e.target.value;
        this.showLimit = 60;
        this.renderPrompts();
      });

      Utils.$('prompt-age-filter')?.addEventListener('change', (e) => {
        State.studio.ageFilter = e.target.value;
        this.showLimit = 60;
        this.renderPrompts();
      });

      Utils.$('prompt-fav-only-btn')?.addEventListener('click', (e) => {
        State.studio.favOnly = !State.studio.favOnly;
        e.currentTarget.setAttribute('aria-pressed', String(State.studio.favOnly));
        this.renderPrompts();
      });

      Utils.$('prompt-clear-genres-btn')?.addEventListener('click', () => {
        State.studio.selectedGenres = [];
        this.syncGenreChips();
        this.renderPrompts();
      });

      Utils.$('prompt-random-btn')?.addEventListener('click', () => {
        const pool = this.getFilteredPrompts();
        if (!pool.length) {
          Utils.toast('No matching prompts available to pick from.');
          return;
        }
        const chosen = Utils.pick(pool);
        this.selectPrompt(chosen);
      });

      Utils.$('custom-prompt-cancel-btn')?.addEventListener('click', () => {
        Utils.$('custom-prompt-form')?.reset();
        Utils.$('custom-prompt-edit-id').value = '';
        Utils.$('custom-prompt-cancel-btn').classList.add('hidden');
      });

      Utils.$('custom-prompt-form')?.addEventListener('submit', async (e) => {
        e.preventDefault();
        const text = Utils.$('custom-prompt-text').value.trim();
        if (!text) return;
        const editId = Utils.$('custom-prompt-edit-id').value;
        const category = Utils.$('custom-prompt-category').value;
        const age = Utils.$('custom-prompt-age').value;
        const promptObj = {
          id: editId || Utils.uid('cprompt'),
          category,
          age,
          tags: ['custom'],
          text,
          isCustom: true
        };
        await StorageManager.put('customPrompts', promptObj);
        const idx = State.customPrompts.findIndex((p) => p.id === promptObj.id);
        if (idx >= 0) State.customPrompts[idx] = promptObj;
        else State.customPrompts.unshift(promptObj);

        Utils.$('custom-prompt-form').reset();
        Utils.$('custom-prompt-edit-id').value = '';
        Utils.$('custom-prompt-cancel-btn').classList.add('hidden');
        SoundEngine.playSfx('save');
        this.selectPrompt(promptObj);
        Utils.toast('Custom prompt saved!');
      });
    }
  };

  /* ==================== MAGICAL STORY MIXER ==================== */
  const StoryMixer = {
    slotMeta: [
      { key: 'mainCharacter', label: '1. Main Character', icon: '🧙' },
      { key: 'supportingCharacter', label: '2. Supporting Character', icon: '🦜' },
      { key: 'storyWorld', label: '3. Story World', icon: '🏰' },
      { key: 'specialObject', label: '4. Magical / Tech Object', icon: '❄️' },
      { key: 'centralProblem', label: '5. Central Problem', icon: '⚡' },
      { key: 'emotionalTone', label: '6. Emotional Tone', icon: '💖' },
      { key: 'unexpectedEvent', label: '7. Unexpected Event', icon: '✨' },
      { key: 'storyGoal', label: '8. Story Goal', icon: '🎯' },
      { key: 'resolutionStyle', label: '9. Resolution Style', icon: '🎉' }
    ],

    init() {
      this.slotMeta.forEach(({ key }) => {
        if (!State.studio.mixer[key]) {
          State.studio.mixer[key] = Utils.pick(this.getPool(key));
        }
      });
      this.render();
    },

    getPool(slotKey) {
      const base = (DATA.MIXER_INGREDIENTS && DATA.MIXER_INGREDIENTS[slotKey]) || [];
      const custom = (State.customIngredients && State.customIngredients[slotKey]) || [];
      return [...custom, ...base];
    },

    shuffleUnlocked() {
      SoundEngine.playSfx('tap');
      this.slotMeta.forEach(({ key }) => {
        if (!State.studio.lockedMixer.has(key)) {
          State.studio.mixer[key] = Utils.pick(this.getPool(key));
        }
      });
      this.render();
    },

    mixIngredients(andGenerate = false) {
      const stage = Utils.$('mixer-cauldron');
      const msg = Utils.$('mixer-stage-message');
      if (stage && !State.settings.reducedMotion) {
        stage.classList.remove('mixing');
        void stage.offsetWidth;
        stage.classList.add('mixing');
      }
      SoundEngine.playSfx('mixer');
      const m = State.studio.mixer;

      if (Utils.$('bp-hero-name') && !State.editor.locks.characters) {
        const cleanHero = m.mainCharacter.replace(/^A\s+|^An\s+/i, '');
        Utils.$('bp-hero-type').value = cleanHero;
      }
      if (Utils.$('bp-world') && !State.editor.locks.setting) {
        Utils.$('bp-world').value = m.storyWorld;
      }
      if (Utils.$('bp-object')) {
        Utils.$('bp-object').value = m.specialObject;
      }
      if (Utils.$('bp-issue')) {
        Utils.$('bp-issue').value = m.centralProblem;
      }
      if (Utils.$('bp-solution')) {
        Utils.$('bp-solution').value = m.storyGoal;
      }
      if (Utils.$('bp-premise')) {
        Utils.$('bp-premise').value = `${m.mainCharacter} teams up with ${m.supportingCharacter} inside ${m.storyWorld} when ${m.centralProblem}, guided by ${m.specialObject}.`;
      }
      if (Utils.$('summary-prompt-text')) {
        Utils.$('summary-prompt-text').textContent = `Mixer Recipe: ${m.mainCharacter} + ${m.specialObject} in ${m.storyWorld}`;
      }

      const toneText = `${m.emotionalTone} ${m.specialObject} ${m.unexpectedEvent}`.toLowerCase();
      if (!State.studio.lockedSliders.has('comedy') && /silly|laugh|goose|robot|cat/.test(toneText)) {
        State.studio.sliders.comedy = Math.max(State.studio.sliders.comedy, 75);
      }
      if (!State.studio.lockedSliders.has('fantasy') && /wizard|magic|dragon|enchanted|snow globe/.test(toneText)) {
        State.studio.sliders.fantasy = Math.max(State.studio.sliders.fantasy, 80);
      }
      if (!State.studio.lockedSliders.has('scifi') && /robot|spaceship|clock|hologram/.test(toneText)) {
        State.studio.sliders.scifi = Math.max(State.studio.sliders.scifi, 75);
      }
      if (!State.studio.lockedSliders.has('mystery') && /secret|mysterious|backwards|hidden/.test(toneText)) {
        State.studio.sliders.mystery = Math.max(State.studio.sliders.mystery, 75);
      }
      StoryDNA.render();
      ProfileManager.awardBadge('magical-mixer');

      if (msg) {
        msg.innerHTML = `<strong>Mixed!</strong> ${Utils.escapeHTML(m.mainCharacter)} &amp; ${Utils.escapeHTML(m.supportingCharacter)} in ${Utils.escapeHTML(m.storyWorld)} with ${Utils.escapeHTML(m.specialObject)}.`;
      }
      Utils.toast('Magical Story Mixer recipe blended into your story!');

      if (andGenerate) {
        StoryEngine.generateAndOpen();
      }
    },

    render() {
      const grid = Utils.$('mixer-grid');
      if (!grid) return;
      grid.innerHTML = '';

      this.slotMeta.forEach(({ key, label, icon }) => {
        const isLocked = State.studio.lockedMixer.has(key);
        const card = document.createElement('div');
        card.className = `mixer-slot-card ${isLocked ? 'locked' : ''}`;

        const header = document.createElement('div');
        header.className = 'mixer-slot-header';
        header.innerHTML = `<strong>${icon} ${Utils.escapeHTML(label)}</strong>`;

        const btnRow = document.createElement('div');
        btnRow.className = 'actions-row';

        const lockBtn = document.createElement('button');
        lockBtn.type = 'button';
        lockBtn.className = 'btn btn-outline btn-sm';
        lockBtn.textContent = isLocked ? '🔒 Locked' : '🔓 Lock';
        lockBtn.setAttribute('aria-pressed', String(isLocked));
        lockBtn.addEventListener('click', () => {
          SoundEngine.playSfx('tap');
          if (isLocked) State.studio.lockedMixer.delete(key);
          else State.studio.lockedMixer.add(key);
          this.render();
        });

        const swapBtn = document.createElement('button');
        swapBtn.type = 'button';
        swapBtn.className = 'btn btn-outline btn-sm';
        swapBtn.textContent = '🔀 Replace';
        swapBtn.addEventListener('click', () => {
          SoundEngine.playSfx('tap');
          const pool = this.getPool(key).filter((x) => x !== State.studio.mixer[key]);
          State.studio.mixer[key] = Utils.pick(pool.length ? pool : this.getPool(key));
          this.render();
        });

        btnRow.append(lockBtn, swapBtn);
        header.appendChild(btnRow);

        const select = document.createElement('select');
        select.setAttribute('aria-label', label);
        const pool = this.getPool(key);
        if (!pool.includes(State.studio.mixer[key])) pool.unshift(State.studio.mixer[key]);
        pool.forEach((item) => {
          const opt = document.createElement('option');
          opt.value = item;
          opt.textContent = item;
          if (item === State.studio.mixer[key]) opt.selected = true;
          select.appendChild(opt);
        });
        select.addEventListener('change', (e) => {
          State.studio.mixer[key] = e.target.value;
          SoundEngine.playSfx('tap');
        });

        card.append(header, select);
        grid.appendChild(card);
      });
    },

    bindEvents() {
      Utils.$('mixer-shuffle-btn')?.addEventListener('click', () => this.shuffleUnlocked());
      Utils.$('mixer-mix-btn')?.addEventListener('click', () => this.mixIngredients(false));
      Utils.$('mixer-mix-generate-btn')?.addEventListener('click', () => this.mixIngredients(true));

      Utils.$('custom-ingredient-form')?.addEventListener('submit', async (e) => {
        e.preventDefault();
        const slot = Utils.$('custom-ingredient-slot').value;
        const val = Utils.$('custom-ingredient-value').value.trim();
        if (!val) return;
        State.customIngredients[slot] = State.customIngredients[slot] || [];
        State.customIngredients[slot].unshift(val);
        State.studio.mixer[slot] = val;
        await StorageManager.put('settings', { key: 'customIngredients', value: State.customIngredients });
        Utils.$('custom-ingredient-value').value = '';
        SoundEngine.playSfx('save');
        this.render();
        Utils.toast('Added custom ingredient!');
      });
    }
  };

  /* ==================== PLOT TWIST WHEEL ==================== */
  const PlotTwistWheel = {
    wheelSlices: 12,
    sliceColors: ['#9E1B32', '#1B4D3E', '#D4A843', '#4A7C9B', '#6F4E37', '#7C4DFF'],
    spinning: false,

    getAllTwists() {
      return [...(State.customTwists || []), ...(DATA.PLOT_TWISTS || [])];
    },

    renderWheelSVG() {
      const svg = Utils.$('plot-twist-wheel-svg');
      if (!svg) return;
      const twists = this.getAllTwists().slice(0, this.wheelSlices);
      const count = twists.length || 12;
      const cx = 180;
      const cy = 180;
      const r = 166;
      let markup = '';

      for (let i = 0; i < count; i += 1) {
        const startDeg = (i * 360) / count - 90;
        const endDeg = ((i + 1) * 360) / count - 90;
        const startRad = (startDeg * Math.PI) / 180;
        const endRad = (endDeg * Math.PI) / 180;
        const x1 = cx + r * Math.cos(startRad);
        const y1 = cy + r * Math.sin(startRad);
        const x2 = cx + r * Math.cos(endRad);
        const y2 = cy + r * Math.sin(endRad);
        const largeArc = endDeg - startDeg > 180 ? 1 : 0;
        const fill = this.sliceColors[i % this.sliceColors.length];
        const midDeg = startDeg + (endDeg - startDeg) / 2;
        const label = twists[i]?.text.split(' ').slice(0, 3).join(' ') || `Twist ${i + 1}`;

        markup += `<path d="M${cx},${cy} L${x1.toFixed(2)},${y1.toFixed(2)} A${r},${r} 0 ${largeArc},1 ${x2.toFixed(2)},${y2.toFixed(2)} Z" fill="${fill}" stroke="#FDF8F0" stroke-width="2"/>`;
        markup += `<text x="${cx + 62}" y="${cy + 4}" fill="#FFFFFF" font-size="10.5" font-weight="bold" transform="rotate(${midDeg} ${cx} ${cy})">${Utils.escapeHTML(label)}</text>`;
      }
      svg.innerHTML = `<circle cx="${cx}" cy="${cy}" r="${r + 4}" fill="none" stroke="#D4A843" stroke-width="6"/>${markup}`;
    },

    spin() {
      if (this.spinning) return;
      if (State.studio.twistLocked && State.studio.selectedTwist) {
        Utils.toast('Plot twist is locked! Unlock it to spin a new twist.');
        return;
      }

      const pool = this.getAllTwists();
      const chosen = Utils.pick(pool);
      const slicePool = pool.slice(0, this.wheelSlices);
      const sliceIndex = Math.max(0, slicePool.findIndex((t) => t.id === chosen.id));
      const sliceAngle = 360 / Math.max(1, slicePool.length);

      const finishReveal = () => {
        this.spinning = false;
        SoundEngine.stopWheelTicks();
        SoundEngine.playSfx('wheelWin');
        State.studio.selectedTwist = chosen;
        Utils.$('wheel-selected-title').textContent = chosen.text;
        Utils.$('wheel-selected-effect').textContent = chosen.effect;
        Utils.toast(`Plot Twist landed: ${chosen.text}`);
      };

      if (State.settings.reducedMotion) {
        finishReveal();
        return;
      }

      this.spinning = true;
      const targetAngle = 360 - (sliceIndex * sliceAngle + sliceAngle / 2);
      const extraSpins = 360 * (4 + Math.floor(Math.random() * 2));
      State.studio.wheelRotation += extraSpins + ((targetAngle - (State.studio.wheelRotation % 360) + 360) % 360);

      const rotator = Utils.$('wheel-rotator');
      if (rotator) {
        rotator.style.transform = `rotate(${State.studio.wheelRotation}deg)`;
      }
      SoundEngine.playWheelSpinTicks(3850);
      setTimeout(finishReveal, 3850);
    },

    acceptTwist(twistObj) {
      const twist = twistObj || State.studio.selectedTwist;
      if (!twist) {
        Utils.toast('Spin the wheel or enter a custom twist first!');
        return;
      }
      State.studio.acceptedTwist = twist;
      if (Utils.$('summary-twist-text')) Utils.$('summary-twist-text').textContent = twist.text;
      SoundEngine.playSfx('sparkle');
      ProfileManager.awardBadge('plot-twist-master');

      if ((State.editor.body || '').trim().length > 40) {
        StoryVariations.applyTwistToEditor(twist);
      } else {
        Utils.toast(`Accepted Twist: "${twist.text}" — Ready when you generate!`);
      }
    },

    bindEvents() {
      this.renderWheelSVG();
      Utils.$('spin-wheel-btn')?.addEventListener('click', () => this.spin());
      Utils.$('spin-wheel-primary-btn')?.addEventListener('click', () => this.spin());
      Utils.$('spin-again-btn')?.addEventListener('click', () => this.spin());
      Utils.$('accept-twist-btn')?.addEventListener('click', () => this.acceptTwist());

      Utils.$('lock-twist-btn')?.addEventListener('click', (e) => {
        State.studio.twistLocked = !State.studio.twistLocked;
        e.currentTarget.setAttribute('aria-pressed', String(State.studio.twistLocked));
        e.currentTarget.textContent = State.studio.twistLocked ? '🔒 Twist Locked' : '🔓 Lock Twist';
        SoundEngine.playSfx('tap');
      });

      Utils.$('clear-twist-btn')?.addEventListener('click', () => {
        State.studio.selectedTwist = null;
        State.studio.acceptedTwist = null;
        State.studio.twistLocked = false;
        Utils.$('lock-twist-btn').setAttribute('aria-pressed', 'false');
        Utils.$('lock-twist-btn').textContent = '🔓 Lock Twist';
        Utils.$('wheel-selected-title').textContent = 'Ready to spin!';
        Utils.$('wheel-selected-effect').textContent = 'Tap Spin to pick a surprise development.';
        Utils.$('summary-twist-text').textContent = 'None';
      });

      Utils.$('custom-twist-form')?.addEventListener('submit', async (e) => {
        e.preventDefault();
        const text = Utils.$('custom-twist-input').value.trim();
        if (!text) return;
        const twist = {
          id: Utils.uid('ctwist'),
          text,
          category: 'custom',
          effect: 'Custom family plot twist introduced directly at the story’s turning point.'
        };
        State.customTwists.unshift(twist);
        await StorageManager.put('settings', { key: 'customTwists', value: State.customTwists });
        State.studio.selectedTwist = twist;
        Utils.$('wheel-selected-title').textContent = twist.text;
        Utils.$('wheel-selected-effect').textContent = twist.effect;
        Utils.$('custom-twist-input').value = '';
        this.renderWheelSVG();
        this.acceptTwist(twist);
      });
    }
  };

  /* ==================== STORY DNA & 17 SLIDERS ==================== */
  const StoryDNA = {
    coreBarKeys: ['comedy', 'mystery', 'fantasy', 'romance', 'suspense', 'emotionalWarmth', 'twistIntensity'],

    render() {
      this.renderBars();
      this.renderMetaCards();
      this.renderSliders();
      const readout = Utils.$('bp-creativity-readout');
      if (readout) readout.textContent = String(State.studio.sliders.titleCreativity);
    },

    renderBars() {
      const container = Utils.$('dna-bars-container');
      if (!container) return;
      container.innerHTML = '';
      this.coreBarKeys.forEach((key) => {
        const def = SLIDER_DEFINITIONS.find((s) => s.key === key);
        const val = Utils.clamp(State.studio.sliders[key]);
        const row = document.createElement('div');
        row.className = 'dna-bar-row';
        row.innerHTML = `
          <span>${Utils.escapeHTML(def.label)}</span>
          <div class="dna-bar-track"><div class="dna-bar-fill" style="width:${val}%;background:${def.color};"></div></div>
          <strong>${val}</strong>
        `;
        container.appendChild(row);
      });
      const note = Utils.$('dna-estimate-note');
      if (note) {
        note.textContent = State.studio.dnaEstimated
          ? 'Estimated Story DNA inferred from written text — feel free to tune manually.'
          : 'Live visual genome guiding story synthesis. Save reusable presets or remix!';
      }
    },

    renderMetaCards() {
      const gBox = Utils.$('dna-genre-chips');
      const cBox = Utils.$('dna-character-cards');
      const pBox = Utils.$('dna-plot-descriptors');
      if (gBox) {
        const genres = State.studio.selectedGenres.length ? State.studio.selectedGenres : ['christmas', 'family'];
        gBox.innerHTML = genres.map((id) => {
          const g = (DATA.GENRES || []).find((x) => x.id === id);
          return `<span class="badge-pill">${Utils.escapeHTML(g ? `${g.icon} ${g.name}` : id)}</span>`;
        }).join('');
      }
      if (cBox) {
        const hero = Utils.$('bp-hero-name')?.value || 'Clara';
        const ally = Utils.$('bp-ally-name')?.value || 'Milo';
        cBox.innerHTML = `<span class="badge-pill">🌟 ${Utils.escapeHTML(hero)}</span><span class="badge-pill">🤝 ${Utils.escapeHTML(ally)}</span>`;
      }
      if (pBox) {
        const s = State.studio.sliders;
        const tags = [
          s.pace >= 65 ? 'Fast-Paced' : s.pace <= 35 ? 'Gentle & Cosy' : 'Balanced Pace',
          s.emotionalWarmth >= 70 ? 'Heartwarming' : 'Adventurous Tone',
          s.dialogue >= 65 ? 'Chatty & Lively' : 'Rich Narration'
        ];
        if (State.studio.acceptedTwist) tags.push('Plot Twist Active');
        pBox.innerHTML = tags.map((t) => `<span class="badge-pill">${Utils.escapeHTML(t)}</span>`).join('');
      }
    },

    renderSliders() {
      const grid = Utils.$('sliders-grid');
      if (!grid) return;
      grid.innerHTML = '';

      SLIDER_DEFINITIONS.forEach((def) => {
        const val = Utils.clamp(State.studio.sliders[def.key]);
        const isLocked = State.studio.lockedSliders.has(def.key);

        const card = document.createElement('div');
        card.className = 'slider-card';

        const top = document.createElement('div');
        top.className = 'slider-card-top';
        const label = document.createElement('label');
        label.htmlFor = `slider-${def.key}`;
        label.textContent = def.label;
        label.title = def.tip;

        const right = document.createElement('div');
        right.className = 'actions-row';
        const badge = document.createElement('span');
        badge.className = 'slider-value-badge';
        badge.id = `slider-val-${def.key}`;
        badge.textContent = String(val);

        const lockBtn = document.createElement('button');
        lockBtn.type = 'button';
        lockBtn.className = 'btn btn-outline btn-sm';
        lockBtn.textContent = isLocked ? '🔒' : '🔓';
        lockBtn.setAttribute('aria-label', `Lock ${def.label}`);
        lockBtn.setAttribute('aria-pressed', String(isLocked));
        lockBtn.addEventListener('click', () => {
          SoundEngine.playSfx('tap');
          if (isLocked) State.studio.lockedSliders.delete(def.key);
          else State.studio.lockedSliders.add(def.key);
          this.renderSliders();
        });
        right.append(badge, lockBtn);
        top.append(label, right);

        const range = document.createElement('input');
        range.type = 'range';
        range.id = `slider-${def.key}`;
        range.min = '0';
        range.max = '100';
        range.value = String(val);
        range.addEventListener('input', (e) => {
          const nextVal = Utils.clamp(e.target.value);
          State.studio.sliders[def.key] = nextVal;
          State.studio.dnaEstimated = false;
          badge.textContent = String(nextVal);
          this.renderBars();
          this.renderMetaCards();
          if (def.key === 'titleCreativity' && Utils.$('bp-creativity-readout')) {
            Utils.$('bp-creativity-readout').textContent = String(nextVal);
          }
        });

        const tip = document.createElement('small');
        tip.className = 'muted';
        tip.textContent = def.tip;

        card.append(top, range, tip);
        grid.appendChild(card);
      });
    },

    refreshPresetDropdown() {
      const sel = Utils.$('dna-load-preset-select');
      if (!sel) return;
      sel.innerHTML = '<option value="">Load saved DNA preset...</option>';
      State.dnaPresets.forEach((p) => {
        const opt = document.createElement('option');
        opt.value = p.id;
        opt.textContent = p.name;
        sel.appendChild(opt);
      });
    },

    applyPreset(preset) {
      if (!preset) return;
      Object.keys(DEFAULT_SLIDERS).forEach((k) => {
        if (!State.studio.lockedSliders.has(k) && typeof preset.sliders[k] === 'number') {
          State.studio.sliders[k] = Utils.clamp(preset.sliders[k]);
        }
      });
      if (Array.isArray(preset.genres) && preset.genres.length) {
        State.studio.selectedGenres = [...preset.genres];
        PromptManager.syncGenreChips();
      }
      State.studio.dnaEstimated = false;
      this.render();
      SoundEngine.playSfx('sparkle');
      Utils.toast(`Applied Story DNA "${preset.name}"!`);
    },

    bindEvents() {
      Utils.$('dna-remix-btn')?.addEventListener('click', () => {
        SLIDER_DEFINITIONS.forEach(({ key }) => {
          if (!State.studio.lockedSliders.has(key)) {
            const delta = Math.floor(Math.random() * 45) - 22;
            State.studio.sliders[key] = Utils.clamp(State.studio.sliders[key] + delta);
          }
        });
        State.studio.dnaEstimated = false;
        this.render();
        SoundEngine.playSfx('sparkle');
        ProfileManager.awardBadge('dna-alchemist');
        Utils.toast('Remixed unlocked Story DNA traits!');
      });

      Utils.$('dna-randomise-btn')?.addEventListener('click', () => {
        SLIDER_DEFINITIONS.forEach(({ key }) => {
          if (!State.studio.lockedSliders.has(key)) {
            State.studio.sliders[key] = Math.floor(Math.random() * 101);
          }
        });
        State.studio.dnaEstimated = false;
        this.render();
        SoundEngine.playSfx('tap');
      });

      Utils.$('dna-reset-btn')?.addEventListener('click', () => {
        SLIDER_DEFINITIONS.forEach(({ key }) => {
          if (!State.studio.lockedSliders.has(key)) {
            State.studio.sliders[key] = DEFAULT_SLIDERS[key];
          }
        });
        State.studio.dnaEstimated = false;
        this.render();
      });

      Utils.$('dna-copy-btn')?.addEventListener('click', async () => {
        const text = `Story DNA (${State.studio.selectedGenres.join(', ') || 'Cosy'}): ` +
          this.coreBarKeys.map((k) => `${k}: ${State.studio.sliders[k]}`).join(' | ');
        try {
          await navigator.clipboard.writeText(text);
          Utils.toast('Story DNA copied to clipboard!');
        } catch {
          Utils.toast(text);
        }
      });

      Utils.$('dna-save-preset-btn')?.addEventListener('click', async () => {
        const name = Utils.$('dna-preset-name-input').value.trim() || `Story DNA ${State.dnaPresets.length + 1}`;
        const preset = {
          id: Utils.uid('dna'),
          name,
          sliders: { ...State.studio.sliders },
          genres: [...State.studio.selectedGenres],
          createdAt: new Date().toISOString()
        };
        await StorageManager.put('dnaPresets', preset);
        State.dnaPresets.unshift(preset);
        Utils.$('dna-preset-name-input').value = '';
        this.refreshPresetDropdown();
        SoundEngine.playSfx('save');
        ProfileManager.awardBadge('dna-alchemist');
        Utils.toast(`Saved Story DNA preset "${name}"!`);
      });

      Utils.$('dna-load-preset-btn')?.addEventListener('click', () => {
        const id = Utils.$('dna-load-preset-select').value;
        const found = State.dnaPresets.find((p) => p.id === id);
        if (found) this.applyPreset(found);
      });
    }
  };

  /* ==================== BLUEPRINT STRUCTURED CONTROLS ==================== */
  const BlueprintManager = {
    init() {
      const s = DATA.STRUCTURES || {};
      const fillSelect = (id, items, mapFn = (x) => ({ value: x, label: x })) => {
        const el = Utils.$(id);
        if (!el || !Array.isArray(items)) return;
        el.innerHTML = '';
        items.forEach((item) => {
          const { value, label } = mapFn(item);
          const opt = document.createElement('option');
          opt.value = value;
          opt.textContent = label;
          el.appendChild(opt);
        });
      };

      fillSelect('bp-hero-type', s.characterTypes);
      fillSelect('bp-hero-traits', s.characterAttributes);
      fillSelect('bp-relationship', s.relationships);
      fillSelect('bp-world-rule', s.worldRules);
      fillSelect('bp-ending', s.endingStyles);
      fillSelect('bp-structure', s.plotStructures, (x) => ({ value: x.id, label: x.name }));
      fillSelect('bp-perspective', s.perspectives, (x) => ({ value: x.id, label: x.name }));

      const worldList = Utils.$('world-suggestions');
      if (worldList && Array.isArray(s.storyWorlds)) {
        worldList.innerHTML = s.storyWorlds.map((w) => `<option value="${Utils.escapeHTML(w)}">`).join('');
      }
    },

    readConfig() {
      return {
        heroName: Utils.$('bp-hero-name')?.value.trim() || 'Clara',
        heroType: Utils.$('bp-hero-type')?.value || 'Curious Kid Inventor',
        heroTraits: Utils.$('bp-hero-traits')?.value || 'resourceful and optimistic',
        allyName: Utils.$('bp-ally-name')?.value.trim() || 'Milo',
        relationship: Utils.$('bp-relationship')?.value || 'lifelong best friends',
        perspective: Utils.$('bp-perspective')?.value || 'third-limited',
        world: Utils.$('bp-world')?.value.trim() || 'Snowy Lantern Village',
        worldRule: Utils.$('bp-world-rule')?.value || 'Kindness makes lanterns glow brighter.',
        object: Utils.$('bp-object')?.value.trim() || 'mysterious snow globe',
        premise: Utils.$('bp-premise')?.value.trim() || '',
        issue: Utils.$('bp-issue')?.value.trim() || 'the winter lights suddenly flicker out',
        structure: Utils.$('bp-structure')?.value || 'classic-arc',
        solution: Utils.$('bp-solution')?.value.trim() || 'teamwork and honest courage',
        endingStyle: Utils.$('bp-ending')?.value || 'Heartwarming & Hopeful',
        lengthTier: Utils.$('bp-length-tier')?.value || 'medium'
      };
    }
  };

  /* ==================== OFFLINE 10-BEAT STORY ENGINE & TITLE GENERATOR ==================== */
  const StoryEngine = {
    fillTemplate(tpl, ctx) {
      return String(tpl || '')
        .replace(/\{hero\}/g, ctx.heroName)
        .replace(/\{ally\}/g, ctx.allyName)
        .replace(/\{world\}/g, ctx.world)
        .replace(/\{object\}/g, ctx.object)
        .replace(/\{genre\}/g, ctx.genreLabel);
    },

    generateTitle(creativity, seed = Date.now()) {
      const rng = Utils.mulberry32(seed);
      const cfg = BlueprintManager.readConfig();
      const gId = State.studio.selectedGenres[0] || 'christmas';
      const gMeta = (DATA.GENRES || []).find((g) => g.id === gId);
      const ctx = {
        heroName: cfg.heroName,
        allyName: cfg.allyName,
        world: cfg.world,
        object: cfg.object.replace(/^a\s+|^an\s+|^the\s+/i, ''),
        genreLabel: gMeta ? gMeta.name : 'Winter'
      };
      const patterns = DATA.NARRATIVE_TEMPLATES?.titlePatterns || {};
      const tier = creativity <= 33 ? patterns.low : creativity <= 66 ? patterns.medium : patterns.high;
      const chosen = Utils.pick(tier, rng) || '{hero} and the {object}';
      return this.fillTemplate(chosen, ctx)
        .replace(/\b\w/g, (c) => c.toUpperCase())
        .replace(/\b(And|Of|The|In|To|For|A|An)\b/g, (w, _, offset) => (offset === 0 ? w : w.toLowerCase()));
    },

    applyPerspective(text, perspective, heroName) {
      if (perspective !== 'first-person') return text;
      const escHero = heroName.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      return text
        .replace(new RegExp(`\\b${escHero}'s\\b`, 'g'), 'my')
        .replace(new RegExp(`\\b${escHero}’s\\b`, 'g'), 'my')
        .replace(new RegExp(`\\b${escHero}\\b`, 'g'), 'I');
    },

    synthesizeStory(customSeed) {
      const seed = customSeed || Math.floor(Math.random() * 1000000);
      const rng = Utils.mulberry32(seed);
      const cfg = BlueprintManager.readConfig();
      const sliders = State.studio.sliders;
      const mixer = State.studio.mixer;
      const activePrompt = PromptManager.getAllPrompts().find((p) => p.id === State.studio.activePromptId);
      const twist = State.studio.acceptedTwist;
      const tpls = DATA.NARRATIVE_TEMPLATES;

      const gId = activePrompt?.category || State.studio.selectedGenres[0] || 'christmas';
      const gMeta = (DATA.GENRES || []).find((g) => g.id === gId);
      const ctx = {
        heroName: cfg.heroName,
        allyName: cfg.allyName,
        world: cfg.world,
        object: cfg.object,
        genreLabel: gMeta ? gMeta.name : 'Winter'
      };

      const existingParas = (State.editor.body || '').split(/\n\s*\n/).filter(Boolean);

      let openingPool = tpls.openings.warm;
      if (sliders.comedy >= 72) openingPool = tpls.openings.funny;
      else if (sliders.mystery >= 72) openingPool = tpls.openings.mystery;
      else if (sliders.action >= 72 || sliders.suspense >= 72) openingPool = tpls.openings.action;
      else if (sliders.pace <= 35 && sliders.suspense <= 25) openingPool = tpls.openings.bedtime;

      const beat1 = (State.editor.locks.opening && existingParas[0])
        ? existingParas[0]
        : this.fillTemplate(Utils.pick(openingPool, rng), ctx);

      const beat2 = `${cfg.heroName}, a ${cfg.heroTraits} ${cfg.heroType.toLowerCase()}, rarely set out looking for trouble—though ${cfg.allyName}, known as ${mixer.supportingCharacter || 'a loyal companion'}, usually made sure life stayed interesting. The two were ${cfg.relationship}, sharing a warm unspoken pact to look after each other whenever adventure knocked.`;

      const beat3 = sliders.description >= 50
        ? `Around them stretched ${cfg.world}, glowing gently with winter promise and quiet wonder. Everyone there respected one simple truth: ${cfg.worldRule} ${sliders.fantasy >= 60 ? 'Even ordinary shadows seemed to shimmer with friendly enchantment.' : 'Every lantern and cobblestone held a story worth remembering.'}`
        : `They stood together in ${cfg.world}, where one rule held true: ${cfg.worldRule}`;

      const incidentCore = activePrompt ? activePrompt.text : (cfg.premise || `${cfg.heroName} discovered ${cfg.object} right as ${cfg.issue}.`);
      const beat4 = `Everything shifted the moment it began: ${incidentCore}`;

      let dialPool = tpls.dialogueLines.warm;
      if (sliders.comedy >= 70) dialPool = tpls.dialogueLines.comedy;
      else if (sliders.mystery >= 70) dialPool = tpls.dialogueLines.mystery;
      else if (sliders.action >= 70) dialPool = tpls.dialogueLines.adventure;

      const dial1 = this.fillTemplate(Utils.pick(dialPool, rng), ctx);
      const beat5 = sliders.dialogue >= 55
        ? `${Utils.pick(tpls.transitions, rng)} ${dial1} Determined to pursue ${mixer.storyGoal || cfg.solution}, they tucked ${cfg.object} safely under one arm and stepped forward.`
        : `${Utils.pick(tpls.transitions, rng)} ${cfg.heroName} and ${cfg.allyName} mapped out their clues carefully, determined to achieve ${mixer.storyGoal || cfg.solution} before the night grew late.`;

      const romanceBeat = sliders.romance >= 60
        ? ` For a quiet heartbeat, their hands brushed beside the lantern glow, turning nervousness into shared warmth.`
        : '';
      const scifiBeat = sliders.scifi >= 65
        ? ` Tiny holographic sparks flickered across ${cfg.object}, blinking out urgent readings in the frosty air.`
        : '';
      const beat6 = `Yet the central hurdle loomed larger than expected: ${cfg.issue}.${romanceBeat}${scifiBeat} ${sliders.suspense >= 65 ? 'Every ticking second raised the stakes higher.' : 'Even so, neither friend thought of giving up.'}`;

      const beat7 = twist
        ? `Then came the astonishing turning point: ${twist.text} ${twist.effect}`
        : `Just when the path seemed completely tangled, ${mixer.unexpectedEvent || 'an unexpected clue shimmered right in front of them'}, flipping their understanding upside down.`;

      const dial2 = this.fillTemplate(Utils.pick(dialPool, rng), ctx);
      const beat8 = `At the decisive moment, ${cfg.heroName} trusted ${cfg.solution}. ${sliders.dialogue >= 45 ? dial2 + ' ' : ''}Working hand in hand with ${cfg.allyName}, they aligned ${cfg.object} with steady heart and quick wit—and felt the whole tension snap cleanly into harmony.`;

      const beat9 = `Piece by piece, ${cfg.issue} faded into relief, giving way to ${mixer.resolutionStyle || 'a joyful shared celebration'}. ${sliders.emotionalWarmth >= 70 ? 'Laughter and warm relief filled every corner of the room.' : 'Order and calm settled gently across the scene.'}`;

      const endPool = (tpls.endings && tpls.endings[cfg.endingStyle]) || tpls.endings['Heartwarming & Hopeful'];
      const beat10 = (State.editor.locks.ending && existingParas.length > 1)
        ? existingParas[existingParas.length - 1]
        : this.fillTemplate(Utils.pick(endPool, rng), ctx);

      let paragraphs = [];
      if (cfg.lengthTier === 'short') {
        paragraphs = [`${beat1} ${beat2}`, `${beat4} ${beat6}`, `${beat7} ${beat8}`, `${beat9} ${beat10}`];
      } else if (cfg.lengthTier === 'long') {
        const extraScene1 = `Along the way through ${cfg.world}, they paused to help a startled neighbour gather scattered parcels, proving that small kindnesses mattered just as much as grand plans. "${cfg.worldRule}" ${cfg.allyName} reminded everyone with a grin.`;
        const extraScene2 = `Before reaching the final doorway, they tested three different ideas—two of which resulted in harmless bursts of peppermint sparks and delighted laughter—before spotting the exact detail hidden in plain sight.`;
        paragraphs = [beat1, beat2, beat3, beat4, beat5, extraScene1, beat6, extraScene2, beat7, beat8, beat9, beat10];
      } else {
        paragraphs = [beat1, `${beat2} ${beat3}`, beat4, `${beat5} ${beat6}`, `${beat7} ${beat8}`, `${beat9} ${beat10}`];
      }

      const fullText = paragraphs
        .map((p) => this.applyPerspective(p, cfg.perspective, cfg.heroName))
        .join('\n\n');

      return { text: fullText, seed, genreId: gId };
    },

    async generateAndOpen() {
      if (State.editor.isUserWritten && State.editor.isDirty && (State.editor.body || '').trim()) {
        const ok = await Utils.confirm(
          'Replace Current Draft?',
          'You have manual edits in the Story Editor. Generating a new story will open the new draft. Continue?'
        );
        if (!ok) return;
      }

      if (State.settings.aiProvider !== 'offline' && State.settings.aiProxyUrl) {
        const aiResult = await AIAdapter.tryExternalGenerate();
        if (aiResult) {
          EditorManager.loadGenerated(aiResult.title, aiResult.text, 'AI-Assisted Draft', aiResult.seed);
          SoundEngine.playSfx('storyReady');
          Router.go('editor');
          return;
        }
      }

      const { text, seed, genreId } = this.synthesizeStory();
      const title = (State.editor.locks.title && State.editor.title)
        ? State.editor.title
        : this.generateTitle(State.studio.sliders.titleCreativity, seed);

      EditorManager.loadGenerated(title, text, 'Generated Story', seed, genreId);
      SoundEngine.playSfx('storyReady');
      ProfileManager.awardBadge('story-explorer');
      if (genreId === 'mystery' || genreId === 'detective' || genreId === 'humorous-mysteries') {
        ProfileManager.awardBadge('mystery-maker');
      }
      if (genreId === 'comedy' || genreId === 'humorous-mysteries') {
        ProfileManager.awardBadge('comedy-champion');
      }
      Router.go('editor');
    },

    bindEvents() {
      Utils.$('studio-generate-btn')?.addEventListener('click', () => this.generateAndOpen());
      Utils.$('blueprint-generate-btn')?.addEventListener('click', () => this.generateAndOpen());

      Utils.$('studio-surprise-all-btn')?.addEventListener('click', () => {
        const pool = PromptManager.getFilteredPrompts();
        if (pool.length) PromptManager.selectPrompt(Utils.pick(pool));
        StoryMixer.shuffleUnlocked();
        SLIDER_DEFINITIONS.forEach(({ key }) => {
          if (!State.studio.lockedSliders.has(key)) {
            State.studio.sliders[key] = Utils.clamp(25 + Math.floor(Math.random() * 68));
          }
        });
        StoryDNA.render();
        SoundEngine.playSfx('mixer');
        Utils.toast('Surprise recipe prepared across Prompts, Mixer & Story DNA!');
      });

      Utils.$('bp-gen-title-btn')?.addEventListener('click', () => {
        if (State.editor.locks.title) {
          Utils.toast('Title is locked!');
          return;
        }
        const t = this.generateTitle(State.studio.sliders.titleCreativity);
        Utils.$('bp-title-input').value = t;
        State.editor.title = t;
        if (Utils.$('editor-title-input')) Utils.$('editor-title-input').value = t;
        SoundEngine.playSfx('sparkle');
      });

      Utils.$('bp-lock-title-btn')?.addEventListener('click', () => EditorManager.toggleTitleLock());
    }
  };

  /* ==================== TRANSPARENT STORY ANALYSER ==================== */
  const StoryAnalyser = {
    analyse(rawText, currentTitle = '') {
      const text = String(rawText || '').trim();
      if (!text) return null;
      const lower = text.toLowerCase();
      const words = text.split(/\s+/).filter(Boolean);
      const wordTotal = words.length;

      const quoteMatches = text.match(/["“”][^"“”]{2,}["“”]/g) || [];
      const quoteWords = quoteMatches.join(' ').split(/\s+/).filter(Boolean).length;
      const dialogueScore = Utils.clamp(Math.round((quoteWords / Math.max(1, wordTotal)) * 220) + (quoteMatches.length > 0 ? 15 : 5));

      const sentences = text.split(/[.!?]+/).filter((s) => s.trim().length > 2);
      const avgWordsPerSent = wordTotal / Math.max(1, sentences.length);
      const exclamations = (text.match(/[!?]/g) || []).length;
      const paceScore = Utils.clamp(85 - avgWordsPerSent * 2.2 + exclamations * 2);

      const genreScores = (DATA.GENRES || []).map((g) => {
        let hits = 0;
        (g.keywords || []).forEach((kw) => {
          if (lower.includes(kw)) hits += 1;
        });
        return { id: g.id, name: g.name, icon: g.icon, hits };
      }).sort((a, b) => b.hits - a.hits);

      const topGenres = genreScores.filter((g) => g.hits > 0).slice(0, 3);
      if (!topGenres.length) topGenres.push({ id: 'family', name: 'Family', icon: '🏡', hits: 1 });

      const stopWords = new Set(['The', 'And', 'But', 'Then', 'Once', 'When', 'Where', 'They', 'There', 'This', 'That', 'With', 'Into', 'After', 'Before', 'Every', 'Inside', 'Outside', 'Suddenly', 'However', 'Meanwhile', 'Christmas', 'Winter', 'January', 'December', 'Tuesday', 'Monday', 'Saturday']);
      const nameCounts = {};
      const capMatches = text.match(/\b[A-Z][a-z]{2,15}\b/g) || [];
      capMatches.forEach((w) => {
        if (!stopWords.has(w)) nameCounts[w] = (nameCounts[w] || 0) + 1;
      });
      const detectedChars = Object.entries(nameCounts)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 4)
        .map(([n]) => n);

      const scoreKeywords = (kws, base = 20) => {
        let count = 0;
        kws.forEach((kw) => { if (lower.includes(kw)) count += 1; });
        return Utils.clamp(base + count * 14);
      };

      const estimatedSliders = {
        ...State.studio.sliders,
        comedy: scoreKeywords(['laugh', 'funny', 'giggle', 'silly', 'joke', 'smile', 'clumsy', 'pancake'], 22),
        romance: scoreKeywords(['love', 'heart', 'blush', 'kiss', 'hold hands', 'affection', 'sweet'], 12),
        mystery: scoreKeywords(['clue', 'secret', 'mystery', 'hidden', 'riddle', 'missing', 'whisper'], 20),
        suspense: Utils.clamp(scoreKeywords(['rush', 'alarm', 'countdown', 'escape', 'dark', 'shadow', 'urgent'], 18) + exclamations * 3),
        fantasy: scoreKeywords(['magic', 'wizard', 'dragon', 'spell', 'enchanted', 'fairy', 'castle', 'wand'], 18),
        scifi: scoreKeywords(['robot', 'spaceship', 'planet', 'laser', 'starship', 'circuit', 'future'], 15),
        drama: scoreKeywords(['truth', 'forgive', 'choice', 'tears', 'courage', 'hope', 'promise'], 30),
        emotionalWarmth: scoreKeywords(['warm', 'cosy', 'cozy', 'family', 'friend', 'kind', 'cocoa', 'hug', 'home'], 45),
        action: scoreKeywords(['ran', 'sprint', 'leap', 'climbed', 'chase', 'rescue', 'dash'], 25),
        dialogue: dialogueScore,
        description: Utils.clamp(35 + Math.round(avgWordsPerSent * 2.1)),
        pace: paceScore,
        complexity: Utils.clamp(30 + Math.min(45, sentences.length * 2)),
        twistIntensity: scoreKeywords(['suddenly', 'actually', 'revealed', 'secretly', 'surprise', 'twist'], 28),
        characterDev: Utils.clamp(40 + detectedChars.length * 10),
        storyLength: Utils.clamp(Math.round((wordTotal / 1200) * 100), 15, 98),
        titleCreativity: State.studio.sliders.titleCreativity
      };

      const settingMatch = text.match(/\b(?:in|at|inside|across|near)\s+(?:the\s+|a\s+)?([A-Z][a-z]+(?:\s+[A-Z]?[a-z]+){0,2})/);
      const suggestedSetting = settingMatch ? settingMatch[1] : 'Cosy Story Setting';
      const suggestedPremise = sentences[0] ? sentences[0].trim() : text.slice(0, 140);
      const conflictSent = sentences.find((s) => /problem|lost|missing|broken|suddenly|storm|locked|trouble|until|but/i.test(s));
      const suggestedConflict = conflictSent ? conflictSent.trim() : 'Characters face an unexpected challenge together.';
      const suggestedTitle = currentTitle.trim() || `${detectedChars[0] || 'Winter'} and the ${topGenres[0].name} Yarn`;

      const illusId = IllustrationEngine.findBestMatchId(text, topGenres.map((g) => g.id));

      return {
        suggestedTitle,
        genres: topGenres,
        characters: detectedChars.length ? detectedChars : ['Narrator / Protagonist'],
        setting: suggestedSetting,
        premise: suggestedPremise,
        conflict: suggestedConflict,
        resolution: sentences.length > 2 ? sentences[sentences.length - 1].trim() : 'Resolution still unfolding.',
        plotStructure: wordTotal > 650 ? 'Layered Multi-Scene Arc' : 'Concise Story Arc',
        estimatedSliders,
        illustrationId: illusId
      };
    },

    renderResults(res) {
      const card = Utils.$('analysis-results-card');
      const body = Utils.$('analysis-results-body');
      if (!card || !body || !res) return;
      card.classList.remove('hidden');

      body.innerHTML = `
        <div class="analysis-item"><strong>Suggested Title (Est.):</strong><br>${Utils.escapeHTML(res.suggestedTitle)}</div>
        <div class="analysis-item"><strong>Likely Genres (Est.):</strong><br>${res.genres.map((g) => `${Utils.escapeHTML(g.icon)} ${Utils.escapeHTML(g.name)}`).join(', ')}</div>
        <div class="analysis-item"><strong>Detected Characters (Est.):</strong><br>${Utils.escapeHTML(res.characters.join(', '))}</div>
        <div class="analysis-item"><strong>Inferred Setting (Est.):</strong><br>${Utils.escapeHTML(res.setting)}</div>
        <div class="analysis-item"><strong>Premise Summary (Est.):</strong><br>${Utils.escapeHTML(res.premise)}</div>
        <div class="analysis-item"><strong>Conflict &amp; Structure (Est.):</strong><br>${Utils.escapeHTML(res.conflict)} (${Utils.escapeHTML(res.plotStructure)})</div>
        <div class="analysis-item"><strong>Estimated Tone &amp; DNA:</strong><br>Humour ${res.estimatedSliders.comedy} · Mystery ${res.estimatedSliders.mystery} · Fantasy ${res.estimatedSliders.fantasy} · Suspense ${res.estimatedSliders.suspense} · Warmth ${res.estimatedSliders.emotionalWarmth}</div>
        <div class="analysis-item"><strong>Matched Illustration:</strong><br>${Utils.escapeHTML(res.illustrationId)}</div>
      `;
    }
  };
  /* ==================== SVG ILLUSTRATION ENGINE ==================== */
  const IllustrationEngine = {
    init() {
      const tplSel = Utils.$('illus-template-select');
      const coverSel = Utils.$('storybook-cover-svg-select');
      const palSel = Utils.$('illus-palette-select');

      if (DATA.SVG_ILLUSTRATIONS) {
        [tplSel, coverSel].forEach((sel) => {
          if (!sel) return;
          sel.innerHTML = '';
          DATA.SVG_ILLUSTRATIONS.forEach((ill) => {
            const opt = document.createElement('option');
            opt.value = ill.id;
            opt.textContent = `${ill.category} — ${ill.name}`;
            sel.appendChild(opt);
          });
        });
      }

      if (palSel && DATA.SVG_PALETTES) {
        palSel.innerHTML = '';
        Object.entries(DATA.SVG_PALETTES).forEach(([key, pal]) => {
          const opt = document.createElement('option');
          opt.value = key;
          opt.textContent = pal.label;
          palSel.appendChild(opt);
        });
      }
      this.renderActive();
    },

    getRenderedMarkup(templateId, paletteKey = 'festive') {
      const ill = (DATA.SVG_ILLUSTRATIONS || []).find((x) => x.id === templateId) || DATA.SVG_ILLUSTRATIONS?.[0];
      const pal = (DATA.SVG_PALETTES && DATA.SVG_PALETTES[paletteKey]) || DATA.SVG_PALETTES?.festive || {
        sky: '#131B2E', primary: '#9E1B32', secondary: '#1B4D3E', accent: '#D4A843', snow: '#FDF8F0'
      };
      if (!ill) return this.generateProceduralSVG(Date.now(), paletteKey);
      const colored = ill.markup
        .replace(/\{sky\}/g, pal.sky)
        .replace(/\{primary\}/g, pal.primary)
        .replace(/\{secondary\}/g, pal.secondary)
        .replace(/\{accent\}/g, pal.accent)
        .replace(/\{snow\}/g, pal.snow);
      return Utils.sanitizeSVG(colored);
    },

    findBestMatchId(text = '', genres = []) {
      const lower = String(text).toLowerCase();
      let bestId = 'winter-cabin';
      let bestScore = -1;

      (DATA.SVG_ILLUSTRATIONS || []).forEach((ill) => {
        let score = 0;
        (ill.genres || []).forEach((g) => {
          if (genres.includes(g)) score += 3;
        });
        (ill.keywords || []).forEach((kw) => {
          if (lower.includes(kw)) score += 2;
        });
        if (score > bestScore) {
          bestScore = score;
          bestId = ill.id;
        }
      });
      return bestId;
    },

    generateProceduralSVG(seed = Date.now(), paletteKey = 'festive') {
      const rng = Utils.mulberry32(seed);
      const pal = (DATA.SVG_PALETTES && DATA.SVG_PALETTES[paletteKey]) || {
        sky: '#131B2E', primary: '#9E1B32', secondary: '#1B4D3E', accent: '#D4A843', snow: '#FDF8F0'
      };
      let stars = '';
      for (let i = 0; i < 18; i += 1) {
        const cx = Math.round(16 + rng() * 328);
        const cy = Math.round(14 + rng() * 115);
        const r = (1.4 + rng() * 2.4).toFixed(1);
        stars += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${i % 3 === 0 ? pal.accent : pal.snow}" opacity="${(0.5 + rng() * 0.45).toFixed(2)}"/>`;
      }
      const peakX = Math.round(90 + rng() * 180);
      const peakY = Math.round(78 + rng() * 34);
      const moonX = Math.round(52 + rng() * 250);
      const moonY = Math.round(34 + rng() * 34);
      const raw = `<svg viewBox="0 0 360 220" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Procedural storybook illustration">
        <rect width="360" height="220" rx="14" fill="${pal.sky}"/>
        ${stars}
        <circle cx="${moonX}" cy="${moonY}" r="22" fill="${pal.accent}" opacity="0.9"/>
        <polygon points="0,188 ${peakX},${peakY} 360,188" fill="${pal.secondary}" opacity="0.82"/>
        <path d="M0,168 Q90,${144 + Math.round(rng() * 16)} 180,166 T360,162 L360,220 L0,220 Z" fill="${pal.primary}" opacity="0.88"/>
        <path d="M0,184 Q120,170 240,186 T360,180 L360,220 L0,220 Z" fill="${pal.snow}"/>
        <circle cx="180" cy="142" r="24" fill="${pal.accent}" opacity="0.22"/>
        <polygon points="180,124 185,137 199,138 188,146 192,160 180,152 168,160 172,146 161,138 175,137" fill="${pal.accent}"/>
      </svg>`;
      return Utils.sanitizeSVG(raw);
    },

    renderActive() {
      const box = Utils.$('editor-svg-preview');
      const badge = Utils.$('illus-mode-badge');
      if (!box) return;
      const svg = State.editor.isProcedural && State.editor.proceduralSvg
        ? State.editor.proceduralSvg
        : this.getRenderedMarkup(State.editor.illustrationId, State.editor.paletteKey);
      box.innerHTML = svg;
      if (badge) badge.textContent = State.editor.isProcedural ? 'Procedural SVG' : 'Curated SVG';
      if (Utils.$('illus-template-select')) Utils.$('illus-template-select').value = State.editor.illustrationId;
      if (Utils.$('illus-palette-select')) Utils.$('illus-palette-select').value = State.editor.paletteKey;
    },

    bindEvents() {
      Utils.$('illus-template-select')?.addEventListener('change', (e) => {
        State.editor.illustrationId = e.target.value;
        State.editor.isProcedural = false;
        this.renderActive();
        SoundEngine.playSfx('tap');
        StorageManager.scheduleDraftAutosave();
      });

      Utils.$('illus-palette-select')?.addEventListener('change', (e) => {
        State.editor.paletteKey = e.target.value;
        if (State.editor.isProcedural) {
          State.editor.proceduralSvg = this.generateProceduralSVG(Date.now(), State.editor.paletteKey);
        }
        this.renderActive();
        SoundEngine.playSfx('tap');
        StorageManager.scheduleDraftAutosave();
      });

      Utils.$('illus-automatch-btn')?.addEventListener('click', () => {
        State.editor.illustrationId = this.findBestMatchId(`${State.editor.title} ${State.editor.body}`, State.editor.genres);
        State.editor.isProcedural = false;
        this.renderActive();
        SoundEngine.playSfx('sparkle');
        Utils.toast('Matched illustration to your story!');
      });

      Utils.$('illus-procedural-btn')?.addEventListener('click', () => {
        State.editor.isProcedural = true;
        State.editor.proceduralSvg = this.generateProceduralSVG(Date.now(), State.editor.paletteKey);
        this.renderActive();
        SoundEngine.playSfx('sparkle');
        Utils.toast('Generated fresh procedural SVG art!');
      });

      Utils.$('illus-download-btn')?.addEventListener('click', () => {
        const raw = State.editor.isProcedural && State.editor.proceduralSvg
          ? State.editor.proceduralSvg
          : this.getRenderedMarkup(State.editor.illustrationId, State.editor.paletteKey);
        const clean = Utils.sanitizeSVG(raw);
        if (!clean) return;
        const blob = new Blob([clean], { type: 'image/svg+xml;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `${(State.editor.title || 'cozy-story').toLowerCase().replace(/[^a-z0-9]+/g, '-')}.svg`;
        a.click();
        SoundEngine.playSfx('save');
        setTimeout(() => URL.revokeObjectURL(url), 1000);
      });
    }
  };

  /* ==================== TEXT-TO-SPEECH MANAGER ==================== */
  const TTSManager = {
    voices: [],
    chunks: [],
    chunkIndex: 0,
    isPlaying: false,
    isPaused: false,

    init() {
      const supported = 'speechSynthesis' in window && typeof SpeechSynthesisUtterance !== 'undefined';
      if (!supported) {
        Utils.$('tts-unavailable-msg')?.classList.remove('hidden');
        Utils.$('tts-controls-box')?.classList.add('hidden');
        return;
      }

      const loadVoices = () => {
        this.voices = window.speechSynthesis.getVoices() || [];
        const sel = Utils.$('tts-voice-select');
        if (!sel) return;
        const current = sel.value;
        sel.innerHTML = '';
        if (!this.voices.length) {
          const opt = document.createElement('option');
          opt.value = '';
          opt.textContent = 'Default Browser Voice';
          sel.appendChild(opt);
          return;
        }
        this.voices.forEach((v, i) => {
          const opt = document.createElement('option');
          opt.value = String(i);
          opt.textContent = `${v.name} (${v.lang})`;
          if (v.default && !current) opt.selected = true;
          sel.appendChild(opt);
        });
        if (current) sel.value = current;
      };

      loadVoices();
      if (typeof window.speechSynthesis.addEventListener === 'function') {
        window.speechSynthesis.addEventListener('voiceschanged', loadVoices);
      } else {
        window.speechSynthesis.onvoiceschanged = loadVoices;
      }
      this.syncSlidersFromSettings();
    },

    syncSlidersFromSettings() {
      if (Utils.$('tts-rate-slider')) {
        Utils.$('tts-rate-slider').value = State.settings.ttsRate;
        Utils.$('tts-rate-val').textContent = Number(State.settings.ttsRate).toFixed(1);
      }
      if (Utils.$('tts-pitch-slider')) {
        Utils.$('tts-pitch-slider').value = State.settings.ttsPitch;
        Utils.$('tts-pitch-val').textContent = Number(State.settings.ttsPitch).toFixed(1);
      }
      if (Utils.$('tts-volume-slider')) {
        Utils.$('tts-volume-slider').value = State.settings.ttsVolume;
        Utils.$('tts-volume-val').textContent = Math.round(Number(State.settings.ttsVolume) * 100);
      }
    },

    splitIntoChunks(text) {
      const sentences = String(text || '').match(/[^.!?]+[.!?]*\s*/g) || [text];
      const chunks = [];
      let buffer = '';
      sentences.forEach((s) => {
        if ((buffer + s).length > 190 && buffer.trim()) {
          chunks.push(buffer.trim());
          buffer = s;
        } else {
          buffer += s;
        }
      });
      if (buffer.trim()) chunks.push(buffer.trim());
      return chunks.filter(Boolean);
    },

    speak(textToRead) {
      if (!('speechSynthesis' in window)) {
        Utils.toast('Speech narration is unavailable in this browser.');
        return;
      }
      const cleanText = String(textToRead || '').trim();
      if (!cleanText) {
        Utils.toast('Write or generate a story before playing narration.');
        return;
      }

      this.stop();
      this.chunks = this.splitIntoChunks(cleanText);
      this.chunkIndex = 0;
      this.isPlaying = true;
      this.isPaused = false;
      SoundEngine.setDucking(true);
      this.speakNextChunk();
    },

    speakNextChunk() {
      if (!this.isPlaying || this.chunkIndex >= this.chunks.length) {
        this.isPlaying = false;
        SoundEngine.setDucking(false);
        this.setStatus('Finished reading story.');
        return;
      }
      const utter = new SpeechSynthesisUtterance(this.chunks[this.chunkIndex]);
      const voiceIdx = Utils.$('tts-voice-select')?.value;
      if (voiceIdx !== '' && this.voices[Number(voiceIdx)]) {
        utter.voice = this.voices[Number(voiceIdx)];
      }
      utter.rate = Number(Utils.$('tts-rate-slider')?.value || State.settings.ttsRate || 1);
      utter.pitch = Number(Utils.$('tts-pitch-slider')?.value || State.settings.ttsPitch || 1);
      utter.volume = Number(Utils.$('tts-volume-slider')?.value || State.settings.ttsVolume || 1);

      utter.onstart = () => this.setStatus(`Reading part ${this.chunkIndex + 1} of ${this.chunks.length}...`);
      utter.onend = () => {
        if (this.isPlaying && !this.isPaused) {
          this.chunkIndex += 1;
          this.speakNextChunk();
        }
      };
      utter.onerror = () => {
        this.isPlaying = false;
        SoundEngine.setDucking(false);
        this.setStatus('Narration interrupted or unavailable.');
      };
      window.speechSynthesis.speak(utter);
    },

    setStatus(msg) {
      if (Utils.$('tts-status-text')) Utils.$('tts-status-text').textContent = msg;
    },

    stop() {
      this.isPlaying = false;
      this.isPaused = false;
      if ('speechSynthesis' in window) window.speechSynthesis.cancel();
      SoundEngine.setDucking(false);
      this.setStatus('Stopped.');
    },

    bindEvents() {
      this.init();
      Utils.$('tts-play-btn')?.addEventListener('click', () => {
        const title = State.editor.title ? `${State.editor.title}. ` : '';
        this.speak(`${title}${State.editor.body}`);
      });
      Utils.$('tts-pause-btn')?.addEventListener('click', () => {
        if ('speechSynthesis' in window && this.isPlaying) {
          this.isPaused = true;
          window.speechSynthesis.pause();
          SoundEngine.setDucking(false);
          this.setStatus('Paused.');
        }
      });
      Utils.$('tts-resume-btn')?.addEventListener('click', () => {
        if ('speechSynthesis' in window && this.isPaused) {
          this.isPaused = false;
          SoundEngine.setDucking(true);
          window.speechSynthesis.resume();
          this.setStatus(`Resumed part ${this.chunkIndex + 1} of ${this.chunks.length}...`);
        }
      });
      Utils.$('tts-stop-btn')?.addEventListener('click', () => this.stop());

      const bindPreviewRange = (id, valId, mult = 1, dec = 1) => {
        Utils.$(id)?.addEventListener('input', (e) => {
          Utils.$(valId).textContent = mult === 1 ? Number(e.target.value).toFixed(dec) : Math.round(Number(e.target.value) * mult);
        });
      };
      bindPreviewRange('tts-rate-slider', 'tts-rate-val', 1, 1);
      bindPreviewRange('tts-pitch-slider', 'tts-pitch-val', 1, 1);
      bindPreviewRange('tts-volume-slider', 'tts-volume-val', 100, 0);
    }
  };

  /* ==================== STORY VARIATIONS ("TWEAK MY STORY") ==================== */
  const StoryVariations = {
    async snapshotBeforeTweak(label) {
      if (!State.editor.body.trim()) return;
      if (!State.editor.storyId) {
        await EditorManager.saveStory(true, `Auto-snapshot before ${label}`);
      } else {
        await EditorManager.createVersionSnapshot(State.editor.storyId, State.editor.title, State.editor.body, `Before ${label}`);
      }
    },

    applyTwistToEditor(twist) {
      const paras = (State.editor.body || '').split(/\n\s*\n/).filter(Boolean);
      if (!paras.length) return;
      this.snapshotBeforeTweak('Plot Twist');
      const insertIdx = Math.max(1, Math.floor(paras.length * 0.6));
      paras.splice(insertIdx, 0, `Just then, an unexpected twist changed everything: ${twist.text} ${twist.effect}`);
      EditorManager.setBody(paras.join('\n\n'), `Twist: ${twist.text}`);
      Utils.toast('Wove accepted Plot Twist into your story!');
    },

    async tweak(action) {
      const raw = (State.editor.body || '').trim();
      if (!raw) {
        Utils.toast('Write or generate a story before tweaking it!');
        return;
      }

      await this.snapshotBeforeTweak(action);
      const paras = raw.split(/\n\s*\n/).filter(Boolean);
      const cfg = BlueprintManager.readConfig();
      const hero = cfg.heroName || 'Clara';
      const ally = cfg.allyName || 'Milo';
      const locks = State.editor.locks;
      let nextParas = [...paras];

      switch (action) {
        case 'funnier':
          State.studio.sliders.comedy = Utils.clamp(State.studio.sliders.comedy + 20);
          nextParas.splice(Math.min(1, nextParas.length), 0, `"Hold everything," chuckled ${ally}, balancing a runaway cinnamon bun on one finger. "Are we sure the instructions didn’t say upside down?" Everyone burst into unstoppable giggles.`);
          break;
        case 'suspense':
          State.studio.sliders.suspense = Utils.clamp(State.studio.sliders.suspense + 22);
          nextParas.splice(Math.max(1, nextParas.length - 1), 0, `Suddenly the lantern light flickered low. Footsteps echoed outside the frosty window, and every ticking second felt twice as loud while ${hero} held their breath.`);
          break;
        case 'mystery':
          State.studio.sliders.mystery = Utils.clamp(State.studio.sliders.mystery + 22);
          nextParas.splice(Math.min(2, nextParas.length), 0, `Tucked beneath the table edge, ${hero} spotted three faint silver markings and a folded riddle note nobody remembered writing.`);
          break;
        case 'magic':
          State.studio.sliders.fantasy = Utils.clamp(State.studio.sliders.fantasy + 24);
          nextParas.splice(Math.min(1, nextParas.length), 0, `With a soft chime like sleigh bells, tiny golden sparks drifted out of ${cfg.object}, gently lifting the teacups two inches off the table.`);
          break;
        case 'ending':
          if (locks.ending) { Utils.toast('Ending is locked! Unlock Ending to change it.'); return; }
          nextParas[nextParas.length - 1] = Utils.pick(DATA.NARRATIVE_TEMPLATES.endings['Clever & Surprising'])
            .replace(/\{hero\}/g, hero).replace(/\{ally\}/g, ally)
            .replace(/\{world\}/g, cfg.world).replace(/\{object\}/g, cfg.object);
          break;
        case 'setting':
          if (locks.setting) { Utils.toast('Setting is locked! Unlock Setting to change it.'); return; }
          nextParas = nextParas.map((p) => p.replace(new RegExp(cfg.world.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'gi'), 'the Starlight Observatory Express'));
          if (Utils.$('bp-world')) Utils.$('bp-world').value = 'the Starlight Observatory Express';
          break;
        case 'add-char':
          if (locks.characters) { Utils.toast('Characters are locked!'); return; }
          nextParas.splice(Math.min(1, nextParas.length), 0, `Right then, Professor Pippin—an eccentric clockmaker carrying three pockets full of peppermint whistles—popped in and insisted on lending a hand.`);
          break;
        case 'remove-char':
          if (locks.characters) { Utils.toast('Characters are locked!'); return; }
          nextParas = nextParas.map((p) => p.replace(/Professor Pippin[^.!?]*[.!?]/g, '')).filter(Boolean);
          break;
        case 'more-dialogue':
          State.studio.sliders.dialogue = Utils.clamp(State.studio.sliders.dialogue + 20);
          nextParas.splice(Math.max(1, Math.floor(nextParas.length / 2)), 0, `"Wait—did you hear that?" asked ${hero}. "Loud and clear," grinned ${ally}. "Let’s follow the chime before it fades!"`);
          break;
        case 'less-dialogue':
          State.studio.sliders.dialogue = Utils.clamp(State.studio.sliders.dialogue - 20);
          nextParas = nextParas.map((p) => p.replace(/["“”][^"“”]*["“”]\s*(?:asked|said|replied|whispered|called)?\s*[A-Za-z]*[.,!]?/g, '').trim()).filter(Boolean);
          break;
        case 'shorten':
          if (nextParas.length > 2) nextParas = [nextParas[0], nextParas[Math.floor(nextParas.length / 2)], nextParas[nextParas.length - 1]];
          break;
        case 'expand':
          nextParas.splice(Math.max(1, nextParas.length - 1), 0, `Along the snowy lane, warm amber light spilled from neighbouring cottages while ${hero} and ${ally} traded quiet memories and discovered a newfound confidence neither expected to find.`);
          break;
        case 'heartwarming':
          State.studio.sliders.emotionalWarmth = Utils.clamp(State.studio.sliders.emotionalWarmth + 20);
          nextParas.push(`Warmth wrapped around everyone like a soft knitted blanket—reminding them that the brightest magic in any season is simply showing up for one another.`);
          break;
        case 'perspective':
          if (/\bI\b/.test(raw)) {
            nextParas = nextParas.map((p) => p.replace(/\bI\b/g, hero).replace(/\bmy\b/gi, `${hero}’s`));
          } else {
            nextParas = nextParas.map((p) => StoryEngine.applyPerspective(p, 'first-person', hero));
          }
          break;
      }

      StoryDNA.render();
      SoundEngine.playSfx('sparkle');
      EditorManager.setBody(nextParas.join('\n\n'), `Tweaked (${action})`);
      Utils.toast(`Applied "${action}" variation (previous draft saved in Version History).`);
    }
  };

  /* ==================== STORY EDITOR & VERSION HISTORY ==================== */
  const EditorManager = {
    startNewBlank() {
      State.editor.storyId = null;
      State.editor.title = '';
      State.editor.body = '';
      State.editor.origin = 'Original User Story';
      State.editor.isUserWritten = true;
      State.editor.isDirty = false;
      State.editor.lastAnalysis = null;
      Utils.$('analysis-results-card')?.classList.add('hidden');
      this.syncUI();
    },

    loadGenerated(title, body, origin, seed, genreId) {
      State.editor.storyId = null;
      State.editor.title = title;
      State.editor.body = body;
      State.editor.origin = origin;
      State.editor.seed = seed || Date.now();
      State.editor.isUserWritten = false;
      State.editor.isDirty = true;
      if (genreId) State.editor.genres = [genreId];
      State.editor.illustrationId = IllustrationEngine.findBestMatchId(`${title} ${body}`, State.editor.genres);
      State.editor.isProcedural = false;
      IllustrationEngine.renderActive();
      this.syncUI();
      StorageManager.scheduleDraftAutosave();
    },

    setBody(newBody, originLabel) {
      State.editor.body = newBody;
      if (originLabel) State.editor.origin = originLabel;
      State.editor.isDirty = true;
      this.syncUI();
      StorageManager.scheduleDraftAutosave();
    },

    syncUI() {
      if (Utils.$('editor-title-input')) Utils.$('editor-title-input').value = State.editor.title;
      if (Utils.$('editor-body-textarea')) Utils.$('editor-body-textarea').value = State.editor.body;
      if (Utils.$('editor-origin-badge')) Utils.$('editor-origin-badge').textContent = State.editor.origin;
      this.updateWordStats();
      this.renderVersionList();
      IllustrationEngine.renderActive();
    },

    updateWordStats() {
      const wc = Utils.wordCount(State.editor.body);
      const mins = Math.max(1, Math.round(wc / 180));
      if (Utils.$('editor-meta-stats')) {
        Utils.$('editor-meta-stats').textContent = `${wc} words · ~${mins} min read`;
      }
    },

    toggleTitleLock() {
      State.editor.locks.title = !State.editor.locks.title;
      SoundEngine.playSfx('tap');
      ['editor-lock-title-btn', 'bp-lock-title-btn'].forEach((id) => {
        const btn = Utils.$(id);
        if (btn) {
          btn.setAttribute('aria-pressed', String(State.editor.locks.title));
          btn.textContent = State.editor.locks.title ? '🔒 Locked' : '🔓 Lock';
        }
      });
    },

    async createVersionSnapshot(storyId, title, body, note = 'Saved Version') {
      const version = {
        versionId: Utils.uid('ver'),
        storyId,
        title,
        body,
        note,
        savedAt: new Date().toISOString()
      };
      await StorageManager.put('storyVersions', version);
      await this.renderVersionList();
    },

    async renderVersionList() {
      const list = Utils.$('editor-version-list');
      if (!list) return;
      if (!State.editor.storyId) {
        list.innerHTML = '<p class="muted">Save this story to start tracking versions.</p>';
        return;
      }
      const allVersions = (await StorageManager.getAll('storyVersions'))
        .filter((v) => v.storyId === State.editor.storyId)
        .sort((a, b) => new Date(b.savedAt) - new Date(a.savedAt));

      if (!allVersions.length) {
        list.innerHTML = '<p class="muted">No saved versions yet.</p>';
        return;
      }
      list.innerHTML = '';
      allVersions.forEach((v) => {
        const row = document.createElement('div');
        row.className = 'version-row';
        const info = document.createElement('div');
        info.innerHTML = `<strong>${Utils.escapeHTML(v.note)}</strong><br><span class="muted">${Utils.escapeHTML(Utils.formatDate(v.savedAt))} · ${Utils.wordCount(v.body)}w</span>`;
        const restoreBtn = document.createElement('button');
        restoreBtn.type = 'button';
        restoreBtn.className = 'btn btn-outline btn-sm';
        restoreBtn.textContent = 'Restore';
        restoreBtn.addEventListener('click', () => {
          State.editor.title = v.title;
          State.editor.body = v.body;
          State.editor.origin = `Restored (${v.note})`;
          SoundEngine.playSfx('sparkle');
          this.syncUI();
          Utils.toast('Restored version into Editor!');
        });
        row.append(info, restoreBtn);
        list.appendChild(row);
      });
    },

    async saveStory(silent = false, versionNote = 'Saved Draft') {
      const title = (Utils.$('editor-title-input')?.value || State.editor.title || 'Untitled Story').trim();
      const body = (Utils.$('editor-body-textarea')?.value || State.editor.body || '').trim();
      if (!body) {
        if (!silent) Utils.toast('Please write or generate some story text before saving.');
        return null;
      }
      const now = new Date().toISOString();
      const existing = State.stories.find((s) => s.id === State.editor.storyId);
      const profile = ProfileManager.getActiveProfile();

      const storyObj = {
        id: existing ? existing.id : Utils.uid('story'),
        profileId: profile?.id || 'profile-default',
        authorName: profile?.displayName || 'Family Storyteller',
        title,
        body,
        origin: State.editor.origin,
        genres: State.studio.selectedGenres.length ? [...State.studio.selectedGenres] : [...State.editor.genres],
        dna: { ...State.studio.sliders },
        illustrationId: State.editor.illustrationId,
        paletteKey: State.editor.paletteKey,
        isProcedural: State.editor.isProcedural,
        proceduralSvg: State.editor.proceduralSvg,
        isFavourite: existing ? Boolean(existing.isFavourite) : false,
        isCircleStory: existing ? Boolean(existing.isCircleStory) : false,
        createdAt: existing ? existing.createdAt : now,
        updatedAt: now
      };

      await StorageManager.put('stories', storyObj);
      const idx = State.stories.findIndex((s) => s.id === storyObj.id);
      if (idx >= 0) State.stories[idx] = storyObj;
      else State.stories.unshift(storyObj);

      State.editor.storyId = storyObj.id;
      State.editor.title = title;
      State.editor.body = body;
      State.editor.isDirty = false;
      await this.createVersionSnapshot(storyObj.id, title, body, versionNote);
      StorageManager.setAutosaveStatus('Saved', 'saved');

      await ProfileManager.awardBadge('story-explorer');
      if (State.stories.length >= 5) await ProfileManager.awardBadge('imagination-wizard');

      if (!silent) {
        SoundEngine.playSfx('save');
        Utils.toast(`Saved "${title}" to your Story Library!`);
      }
      return storyObj;
    },

    bindEvents() {
      Utils.$('editor-title-input')?.addEventListener('input', (e) => {
        State.editor.title = e.target.value;
        State.editor.isDirty = true;
        StorageManager.scheduleDraftAutosave();
      });

      Utils.$('editor-body-textarea')?.addEventListener('input', (e) => {
        State.editor.body = e.target.value;
        State.editor.isDirty = true;
        State.editor.isUserWritten = true;
        this.updateWordStats();
        StorageManager.scheduleDraftAutosave();
      });

      Utils.$('editor-new-btn')?.addEventListener('click', () => this.startNewBlank());
      Utils.$('editor-save-btn')?.addEventListener('click', () => this.saveStory(false, 'Manual Save'));

      Utils.$('editor-duplicate-btn')?.addEventListener('click', async () => {
        State.editor.storyId = null;
        State.editor.title = `${State.editor.title || 'Story'} (Copy)`;
        await this.saveStory(false, 'Duplicated Copy');
      });

      const genTitle = () => {
        if (State.editor.locks.title) { Utils.toast('Title is locked!'); return; }
        const t = StoryEngine.generateTitle(State.studio.sliders.titleCreativity, Date.now());
        State.editor.title = t;
        Utils.$('editor-title-input').value = t;
        SoundEngine.playSfx('sparkle');
        StorageManager.scheduleDraftAutosave();
      };
      Utils.$('editor-gen-title-btn')?.addEventListener('click', genTitle);
      Utils.$('editor-regen-title-btn')?.addEventListener('click', genTitle);
      Utils.$('editor-lock-title-btn')?.addEventListener('click', () => this.toggleTitleLock());

      const bindLockChip = (id, key) => {
        Utils.$(id)?.addEventListener('click', (e) => {
          State.editor.locks[key] = !State.editor.locks[key];
          e.currentTarget.setAttribute('aria-pressed', String(State.editor.locks[key]));
          const label = key.charAt(0).toUpperCase() + key.slice(1);
          e.currentTarget.textContent = `${State.editor.locks[key] ? '🔒' : '🔓'} ${label}`;
          SoundEngine.playSfx('tap');
        });
      };
      bindLockChip('lock-chars-btn', 'characters');
      bindLockChip('lock-setting-btn', 'setting');
      bindLockChip('lock-opening-btn', 'opening');
      bindLockChip('lock-ending-btn', 'ending');

      Utils.$('editor-regenerate-btn')?.addEventListener('click', async () => {
        if (State.editor.isUserWritten) {
          const ok = await Utils.confirm(
            'Regenerate Story?',
            'This will snapshot your current written story in Version History (if saved) and create a fresh draft. Continue?'
          );
          if (!ok) return;
          if (State.editor.storyId) {
            await this.createVersionSnapshot(State.editor.storyId, State.editor.title, State.editor.body, 'Before Regenerate');
          }
        }
        const { text, seed } = StoryEngine.synthesizeStory();
        if (!State.editor.locks.title) {
          State.editor.title = StoryEngine.generateTitle(State.studio.sliders.titleCreativity, seed);
        }
        State.editor.body = text;
        State.editor.origin = 'Regenerated Draft';
        SoundEngine.playSfx('storyReady');
        this.syncUI();
      });

      Utils.$('editor-analyse-btn')?.addEventListener('click', () => {
        const res = StoryAnalyser.analyse(State.editor.body, State.editor.title);
        if (!res) {
          Utils.toast('Write or paste a story first so the analyser can read it.');
          return;
        }
        State.editor.lastAnalysis = res;
        StoryAnalyser.renderResults(res);
        SoundEngine.playSfx('sparkle');
        ProfileManager.awardBadge('dna-alchemist');
        Utils.toast('Story analysed! Review estimated DNA & genres below.');
      });

      Utils.$('apply-analysis-btn')?.addEventListener('click', () => {
        const res = State.editor.lastAnalysis;
        if (!res) return;
        Object.entries(res.estimatedSliders).forEach(([k, v]) => {
          if (!State.studio.lockedSliders.has(k)) State.studio.sliders[k] = v;
        });
        State.studio.selectedGenres = res.genres.map((g) => g.id);
        State.studio.dnaEstimated = true;
        PromptManager.syncGenreChips();
        if (Utils.$('bp-hero-name') && res.characters[0]) Utils.$('bp-hero-name').value = res.characters[0];
        if (Utils.$('bp-world')) Utils.$('bp-world').value = res.setting;
        if (Utils.$('bp-premise')) Utils.$('bp-premise').value = res.premise;
        if (Utils.$('bp-issue')) Utils.$('bp-issue').value = res.conflict;
        State.editor.illustrationId = res.illustrationId;
        State.editor.isProcedural = false;
        IllustrationEngine.renderActive();
        StoryDNA.render();
        SoundEngine.playSfx('save');
        Utils.toast('Estimated Story DNA & settings applied to Studio (original text preserved)!');
      });

      Utils.$('tweak-buttons-grid')?.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-tweak]');
        if (btn) StoryVariations.tweak(btn.dataset.tweak);
      });

      Utils.$('editor-pdf-btn')?.addEventListener('click', () => {
        const profile = ProfileManager.getActiveProfile();
        PDFExporter.exportSingleStory({
          title: State.editor.title || 'Untitled Story',
          body: State.editor.body,
          author: profile?.displayName || 'Family Storyteller',
          date: Utils.formatDate(new Date().toISOString()),
          genres: State.editor.genres,
          svgMarkup: State.editor.isProcedural && State.editor.proceduralSvg
            ? State.editor.proceduralSvg
            : IllustrationEngine.getRenderedMarkup(State.editor.illustrationId, State.editor.paletteKey)
        });
      });
    }
  };

  /* ==================== STORY LIBRARY & JSON BACKUP ==================== */
  const StoryLibrary = {
    loadIntoEditor(storyId) {
      const s = State.stories.find((x) => x.id === storyId);
      if (!s) return;
      State.editor.storyId = s.id;
      State.editor.title = s.title;
      State.editor.body = s.body;
      State.editor.origin = s.origin || 'Loaded Story';
      State.editor.genres = Array.isArray(s.genres) ? [...s.genres] : ['family'];
      State.editor.illustrationId = s.illustrationId || 'winter-cabin';
      State.editor.paletteKey = s.paletteKey || 'festive';
      State.editor.isProcedural = Boolean(s.isProcedural);
      State.editor.proceduralSvg = s.proceduralSvg || '';
      State.editor.isDirty = false;
      if (s.dna) {
        Object.assign(State.studio.sliders, s.dna);
        StoryDNA.render();
      }
      EditorManager.syncUI();
      Router.go('editor');
    },

    render() {
      const grid = Utils.$('library-stories-grid');
      const presetGrid = Utils.$('library-dna-presets-grid');
      if (!grid) return;

      const q = (Utils.$('library-search-input')?.value || '').trim().toLowerCase();
      const filter = Utils.$('library-filter-select')?.value || 'all';
      const sort = Utils.$('library-sort-select')?.value || 'newest';

      const list = [...State.stories].filter((s) => {
        if (filter === 'favourites' && !s.isFavourite) return false;
        if (filter === 'circle' && !s.isCircleStory) return false;
        if (filter === 'mine' && s.profileId !== State.activeProfileId) return false;
        if (q) {
          const hay = `${s.title} ${s.body} ${s.authorName} ${(s.genres || []).join(' ')}`.toLowerCase();
          if (!hay.includes(q)) return false;
        }
        return true;
      });

      if (sort === 'newest') list.sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt));
      else if (sort === 'oldest') list.sort((a, b) => new Date(a.updatedAt) - new Date(b.updatedAt));
      else if (sort === 'title') list.sort((a, b) => (a.title || '').localeCompare(b.title || ''));
      else if (sort === 'longest') list.sort((a, b) => Utils.wordCount(b.body) - Utils.wordCount(a.body));

      grid.innerHTML = '';
      if (!list.length) {
        grid.innerHTML = '<p class="muted">No saved stories match right now. Create a yarn in Story Studio or Editor!</p>';
      } else {
        list.forEach((s) => {
          const card = document.createElement('article');
          card.className = 'library-card';
          card.innerHTML = `
            <div class="actions-row between">
              <strong>${Utils.escapeHTML(s.title)}</strong>
              <span class="badge-pill">${s.isCircleStory ? 'Circle' : 'Story'}</span>
            </div>
            <p class="muted small-note">By ${Utils.escapeHTML(s.authorName || 'Family')} · ${Utils.escapeHTML(Utils.formatDate(s.updatedAt))} · ${Utils.wordCount(s.body)} words</p>
            <p class="small-note">${Utils.escapeHTML((s.body || '').slice(0, 120))}...</p>
          `;

          const actions = document.createElement('div');
          actions.className = 'actions-row';

          const openBtn = document.createElement('button');
          openBtn.type = 'button';
          openBtn.className = 'btn btn-primary btn-sm';
          openBtn.textContent = 'Open & Edit';
          openBtn.addEventListener('click', () => this.loadIntoEditor(s.id));

          const favBtn = document.createElement('button');
          favBtn.type = 'button';
          favBtn.className = 'btn btn-outline btn-sm';
          favBtn.textContent = s.isFavourite ? '★ Fav' : '☆ Fav';
          favBtn.addEventListener('click', async () => {
            s.isFavourite = !s.isFavourite;
            await StorageManager.put('stories', s);
            SoundEngine.playSfx('tap');
            this.render();
          });

          const dupBtn = document.createElement('button');
          dupBtn.type = 'button';
          dupBtn.className = 'btn btn-outline btn-sm';
          dupBtn.textContent = 'Duplicate';
          dupBtn.addEventListener('click', async () => {
            const copy = {
              ...s,
              id: Utils.uid('story'),
              title: `${s.title} (Copy)`,
              createdAt: new Date().toISOString(),
              updatedAt: new Date().toISOString()
            };
            await StorageManager.put('stories', copy);
            State.stories.unshift(copy);
            SoundEngine.playSfx('save');
            this.render();
            Utils.toast('Story duplicated!');
          });

          const delBtn = document.createElement('button');
          delBtn.type = 'button';
          delBtn.className = 'btn btn-danger btn-sm';
          delBtn.textContent = 'Delete';
          delBtn.addEventListener('click', async () => {
            const ok = await Utils.confirm('Delete Story?', `Permanently delete "${s.title}" from local storage?`);
            if (!ok) return;
            await StorageManager.delete('stories', s.id);
            State.stories = State.stories.filter((x) => x.id !== s.id);
            this.render();
          });

          actions.append(openBtn, favBtn, dupBtn, delBtn);
          card.appendChild(actions);
          grid.appendChild(card);
        });
      }

      if (presetGrid) {
        presetGrid.innerHTML = '';
        if (!State.dnaPresets.length) {
          presetGrid.innerHTML = '<p class="muted">No saved Story DNA presets yet. Save one in Story Studio → Story DNA!</p>';
        } else {
          State.dnaPresets.forEach((p) => {
            const card = document.createElement('div');
            card.className = 'preset-card';
            card.innerHTML = `<strong>🧬 ${Utils.escapeHTML(p.name)}</strong><p class="muted small-note">Comedy ${p.sliders.comedy} · Mystery ${p.sliders.mystery} · Fantasy ${p.sliders.fantasy} · Warmth ${p.sliders.emotionalWarmth}</p>`;
            const row = document.createElement('div');
            row.className = 'actions-row';
            const useBtn = document.createElement('button');
            useBtn.type = 'button';
            useBtn.className = 'btn btn-secondary btn-sm';
            useBtn.textContent = 'Apply DNA';
            useBtn.addEventListener('click', () => {
              StoryDNA.applyPreset(p);
              Router.go('studio');
              Router.switchStudioTab('dna');
            });
            const delBtn = document.createElement('button');
            delBtn.type = 'button';
            delBtn.className = 'btn btn-outline btn-sm';
            delBtn.textContent = 'Delete';
            delBtn.addEventListener('click', async () => {
              await StorageManager.delete('dnaPresets', p.id);
              State.dnaPresets = State.dnaPresets.filter((x) => x.id !== p.id);
              StoryDNA.refreshPresetDropdown();
              this.render();
            });
            row.append(useBtn, delBtn);
            card.appendChild(row);
            presetGrid.appendChild(card);
          });
        }
      }
    },

    async exportAllJSON() {
      const payload = {
        app: APP_FULL_NAME,
        exportedAt: new Date().toISOString(),
        profiles: await StorageManager.getAll('profiles'),
        stories: await StorageManager.getAll('stories'),
        storyVersions: await StorageManager.getAll('storyVersions'),
        dnaPresets: await StorageManager.getAll('dnaPresets'),
        customPrompts: await StorageManager.getAll('customPrompts'),
        storybooks: await StorageManager.getAll('storybooks')
      };
      const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `cozy-spin-a-yarn-backup-${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      SoundEngine.playSfx('save');
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      Utils.toast('Exported complete JSON backup!');
    },

    async importJSONFile(file) {
      if (!file) return;
      try {
        const text = await file.text();
        if (text.length > 15 * 1024 * 1024) throw new Error('Backup file is too large.');
        const data = JSON.parse(text);
        if (!data || typeof data !== 'object') throw new Error('Invalid backup structure.');

        const importStore = async (storeName, arr, keyField) => {
          if (!Array.isArray(arr)) return;
          for (const item of arr) {
            if (item && typeof item === 'object' && typeof item[keyField] === 'string') {
              await StorageManager.put(storeName, item);
            }
          }
        };

        await importStore('profiles', data.profiles, 'id');
        await importStore('stories', data.stories, 'id');
        await importStore('storyVersions', data.storyVersions, 'versionId');
        await importStore('dnaPresets', data.dnaPresets, 'id');
        await importStore('customPrompts', data.customPrompts, 'id');
        await importStore('storybooks', data.storybooks, 'id');

        await App.reloadDataStores();
        this.render();
        SoundEngine.playSfx('save');
        Utils.toast('Backup imported cleanly!');
      } catch (err) {
        Utils.toast(`Import failed: ${err.message}`);
      }
    },

    bindEvents() {
      Utils.$('library-search-input')?.addEventListener('input', () => this.render());
      Utils.$('library-filter-select')?.addEventListener('change', () => this.render());
      Utils.$('library-sort-select')?.addEventListener('change', () => this.render());
      Utils.$('library-export-json-btn')?.addEventListener('click', () => this.exportAllJSON());
      Utils.$('library-import-json-input')?.addEventListener('change', (e) => {
        this.importJSONFile(e.target.files?.[0]);
        e.target.value = '';
      });
    }
  };

  /* ==================== FAMILY STORY CIRCLE ==================== */
  const StoryCircle = {
    guidedPrompts: [
      'Round 1 — Choose or introduce a quirky main character!',
      'Round 2 — Describe the cosy or magical story world!',
      'Round 3 — Introduce an exciting problem or mystery!',
      'Round 4 — Add a surprising Plot Twist!',
      'Round 5 — Suggest a joyful or clever resolution!'
    ],

    renderPlayers() {
      const wrap = Utils.$('circle-players-list');
      if (!wrap) return;
      wrap.innerHTML = '';
      State.circle.players.forEach((name, idx) => {
        const chip = document.createElement('span');
        chip.className = 'badge-pill';
        chip.innerHTML = `👤 ${Utils.escapeHTML(name)} `;
        if (State.circle.players.length > 2) {
          const rm = document.createElement('button');
          rm.type = 'button';
          rm.className = 'btn btn-outline btn-sm';
          rm.style.minHeight = '26px';
          rm.style.padding = '0 0.4rem';
          rm.textContent = '×';
          rm.setAttribute('aria-label', `Remove ${name}`);
          rm.addEventListener('click', () => {
            State.circle.players.splice(idx, 1);
            this.renderPlayers();
          });
          chip.appendChild(rm);
        }
        wrap.appendChild(chip);
      });
    },

    startSession() {
      State.circle.mode = Utils.$('circle-mode-select').value;
      State.circle.timerSeconds = Number(Utils.$('circle-timer-select').value || 0);
      State.circle.contributions = [];
      State.circle.currentTurnIndex = 0;
      State.circle.round = 1;
      State.circle.activeChallenge = '';
      Utils.$('circle-challenge-text').textContent = 'Optional! Draw a playful card for extra inspiration.';
      Utils.$('circle-setup-card').classList.add('hidden');
      Utils.$('circle-compiled-card').classList.add('hidden');
      Utils.$('circle-play-card').classList.remove('hidden');
      SoundEngine.playSfx('sparkle');
      this.renderTurn();
    },

    startTurnTimer() {
      clearInterval(State.circle.timerInterval);
      const display = Utils.$('circle-timer-display');
      if (!State.circle.timerSeconds) {
        if (display) display.textContent = 'Relaxed Pace (No Timer)';
        return;
      }
      State.circle.remainingSeconds = State.circle.timerSeconds;
      if (display) display.textContent = `⏱️ ${State.circle.remainingSeconds}s`;
      State.circle.timerInterval = setInterval(() => {
        State.circle.remainingSeconds -= 1;
        if (State.circle.remainingSeconds <= 0) {
          clearInterval(State.circle.timerInterval);
          SoundEngine.playSfx('timerChime');
          if (display) display.textContent = '⏰ Time’s up—finish your thought or pass!';
        } else if (display) {
          display.textContent = `⏱️ ${State.circle.remainingSeconds}s`;
        }
      }, 1000);
    },

    renderTurn() {
      const c = State.circle;
      const player = c.players[c.currentTurnIndex % c.players.length];
      Utils.$('circle-round-badge').textContent = `Round ${c.round}`;
      Utils.$('circle-current-player-heading').textContent = `${player}’s Turn`;
      Utils.$('circle-turn-instruction').textContent = c.mode === 'guided'
        ? this.guidedPrompts[(c.round - 1) % this.guidedPrompts.length]
        : 'Add the next fun moment or sentence to our shared tale!';

      const hist = Utils.$('circle-history-list');
      hist.innerHTML = '';
      c.contributions.forEach((item) => {
        const li = document.createElement('li');
        li.innerHTML = `<strong>${Utils.escapeHTML(item.player)}</strong> (${Utils.escapeHTML(item.label)}): ${Utils.escapeHTML(item.text)}`;
        hist.appendChild(li);
      });
      this.startTurnTimer();
    },

    advanceTurn() {
      State.circle.currentTurnIndex += 1;
      if (State.circle.currentTurnIndex % State.circle.players.length === 0 || State.circle.mode === 'guided') {
        State.circle.round += 1;
      }
      State.circle.activeChallenge = '';
      Utils.$('circle-challenge-text').textContent = 'Optional! Draw a playful card for extra inspiration.';
      this.renderTurn();
    },

    compileStory() {
      clearInterval(State.circle.timerInterval);
      if (!State.circle.contributions.length) {
        Utils.toast('Add at least one contribution before compiling!');
        return;
      }
      const authors = Array.from(new Set(State.circle.contributions.map((x) => x.player)));
      const compiledBody = State.circle.contributions
        .map((c) => `[${c.player} — ${c.label}]\n${c.text}`)
        .join('\n\n');
      Utils.$('circle-credits-line').textContent = `Written together by: ${authors.join(', ')}`;
      Utils.$('circle-compiled-title').value = `The ${authors[0]} & Family Circle Yarn`;
      Utils.$('circle-compiled-text').value = compiledBody;

      Utils.$('circle-play-card').classList.add('hidden');
      Utils.$('circle-compiled-card').classList.remove('hidden');
      SoundEngine.playSfx('storyReady');
      ProfileManager.awardBadge('family-storyteller');
    },

    bindEvents() {
      this.renderPlayers();

      Utils.$('circle-add-player-btn')?.addEventListener('click', () => {
        const input = Utils.$('circle-add-player-input');
        const name = input.value.trim();
        if (!name) return;
        State.circle.players.push(name);
        input.value = '';
        SoundEngine.playSfx('tap');
        this.renderPlayers();
      });

      Utils.$('circle-import-profiles-btn')?.addEventListener('click', () => {
        const names = State.profiles.map((p) => p.displayName);
        if (names.length) {
          State.circle.players = names.length >= 2 ? names : [...names, 'Family Guest'];
          this.renderPlayers();
          SoundEngine.playSfx('sparkle');
          Utils.toast('Loaded local profiles into Story Circle!');
        }
      });

      Utils.$('circle-start-btn')?.addEventListener('click', () => this.startSession());

      Utils.$('circle-draw-challenge-btn')?.addEventListener('click', () => {
        const card = Utils.pick(DATA.CIRCLE_CHALLENGES);
        State.circle.activeChallenge = card;
        Utils.$('circle-challenge-text').textContent = card;
        SoundEngine.playSfx('sparkle');
      });

      Utils.$('circle-submit-turn-btn')?.addEventListener('click', () => {
        const txt = Utils.$('circle-contribution-input').value.trim();
        if (!txt) {
          Utils.toast('Type a contribution or press Pass Turn.');
          return;
        }
        const c = State.circle;
        const player = c.players[c.currentTurnIndex % c.players.length];
        const label = c.mode === 'guided' ? `Round ${c.round}` : `Turn ${c.contributions.length + 1}`;
        c.contributions.push({ player, label, text: txt, challenge: c.activeChallenge });
        Utils.$('circle-contribution-input').value = '';
        SoundEngine.playSfx('tap');
        this.advanceTurn();
      });

      Utils.$('circle-pass-btn')?.addEventListener('click', () => {
        SoundEngine.playSfx('tap');
        this.advanceTurn();
      });

      Utils.$('circle-undo-btn')?.addEventListener('click', () => {
        if (!State.circle.contributions.length) return;
        const removed = State.circle.contributions.pop();
        State.circle.currentTurnIndex = Math.max(0, State.circle.currentTurnIndex - 1);
        State.circle.round = Math.max(1, State.circle.round - 1);
        Utils.$('circle-contribution-input').value = removed.text;
        this.renderTurn();
      });

      Utils.$('circle-compile-btn')?.addEventListener('click', () => this.compileStory());

      Utils.$('circle-back-play-btn')?.addEventListener('click', () => {
        Utils.$('circle-compiled-card').classList.add('hidden');
        Utils.$('circle-play-card').classList.remove('hidden');
        this.renderTurn();
      });

      Utils.$('circle-save-story-btn')?.addEventListener('click', async () => {
        const title = Utils.$('circle-compiled-title').value.trim() || 'Family Circle Story';
        const body = Utils.$('circle-compiled-text').value.trim();
        if (!body) return;
        const authors = Array.from(new Set(State.circle.contributions.map((x) => x.player))).join(', ');
        const storyObj = {
          id: Utils.uid('story'),
          profileId: State.activeProfileId,
          authorName: authors || 'Family Circle',
          title,
          body,
          origin: 'Family Story Circle',
          genres: ['family', 'comedy'],
          dna: { ...State.studio.sliders },
          illustrationId: IllustrationEngine.findBestMatchId(body, ['family']),
          paletteKey: 'festive',
          isFavourite: false,
          isCircleStory: true,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString()
        };
        await StorageManager.put('stories', storyObj);
        State.stories.unshift(storyObj);
        SoundEngine.playSfx('save');
        Utils.toast(`Saved "${title}" to Story Library!`);
      });

      Utils.$('circle-tts-btn')?.addEventListener('click', () => {
        TTSManager.speak(`${Utils.$('circle-compiled-title').value}. ${Utils.$('circle-compiled-text').value}`);
      });

      Utils.$('circle-pdf-btn')?.addEventListener('click', () => {
        const authors = Array.from(new Set(State.circle.contributions.map((x) => x.player))).join(', ');
        const body = Utils.$('circle-compiled-text').value;
        PDFExporter.exportSingleStory({
          title: Utils.$('circle-compiled-title').value || 'Family Circle Story',
          body,
          author: authors || 'Family Story Circle',
          date: Utils.formatDate(new Date().toISOString()),
          genres: ['family', 'collaborative'],
          svgMarkup: IllustrationEngine.getRenderedMarkup(IllustrationEngine.findBestMatchId(body, ['family']), 'festive')
        });
      });
    }
  };



    
  /* ==================== MY FAMILY STORYBOOK BUILDER ==================== */
  const StorybookBuilder = {
    refreshDropdownsAndPreview() {
      const savedSel = Utils.$('storybook-saved-select');
      if (savedSel) {
        savedSel.innerHTML = '<option value="">Create new or pick saved storybook...</option>';
        State.storybooks.forEach((sb) => {
          const opt = document.createElement('option');
          opt.value = sb.id;
          opt.textContent = sb.title;
          if (sb.id === State.storybook.id) opt.selected = true;
          savedSel.appendChild(opt);
        });
      }

      const addSel = Utils.$('storybook-add-story-select');
      if (addSel) {
        addSel.innerHTML = '';
        if (!State.stories.length) {
          const opt = document.createElement('option');
          opt.value = '';
          opt.textContent = 'Save at least one story in Library first...';
          addSel.appendChild(opt);
        } else {
          State.stories.forEach((s) => {
            const opt = document.createElement('option');
            opt.value = s.id;
            opt.textContent = `${s.title} (${Utils.wordCount(s.body)}w)`;
            addSel.appendChild(opt);
          });
        }
      }

      if (!State.storybook.authors) {
        State.storybook.authors = ProfileManager.getActiveProfile()?.displayName || 'Family Storyteller';
      }

      this.syncInputsFromState();
      this.renderChaptersList();
      this.renderPreview();
    },

    syncInputsFromState() {
      const sb = State.storybook;
      if (Utils.$('storybook-title-input')) Utils.$('storybook-title-input').value = sb.title;
      if (Utils.$('storybook-authors-input')) Utils.$('storybook-authors-input').value = sb.authors;
      if (Utils.$('storybook-dedication-input')) Utils.$('storybook-dedication-input').value = sb.dedication;
      if (Utils.$('storybook-cover-svg-select')) Utils.$('storybook-cover-svg-select').value = sb.coverSvgId;
    },

    readInputsToState() {
      const activeUser = ProfileManager.getActiveProfile()?.displayName || 'Family Storyteller';
      State.storybook.title = Utils.$('storybook-title-input')?.value.trim() || 'Our Family Storybook';
      State.storybook.authors = Utils.$('storybook-authors-input')?.value.trim() || activeUser;
      State.storybook.dedication = Utils.$('storybook-dedication-input')?.value.trim() || '';
      State.storybook.coverSvgId = Utils.$('storybook-cover-svg-select')?.value || 'christmas-tree';
    },

    renderChaptersList() {
      const list = Utils.$('storybook-chapters-list');
      if (!list) return;
      list.innerHTML = '';
      if (!State.storybook.chapters.length) {
        list.innerHTML = '<p class="muted">No chapters added yet. Pick a saved story above and click Add Chapter.</p>';
        return;
      }

      State.storybook.chapters.forEach((ch, idx) => {
        const story = State.stories.find((s) => s.id === ch.storyId);
        const row = document.createElement('div');
        row.className = 'chapter-row';

        const titleInput = document.createElement('input');
        titleInput.type = 'text';
        titleInput.value = ch.chapterTitle || story?.title || `Chapter ${idx + 1}`;
        titleInput.setAttribute('aria-label', `Chapter ${idx + 1} title`);
        titleInput.addEventListener('input', (e) => {
          ch.chapterTitle = e.target.value;
          this.renderPreview();
        });

        const btns = document.createElement('div');
        btns.className = 'actions-row';

        const upBtn = document.createElement('button');
        upBtn.type = 'button';
        upBtn.className = 'btn btn-outline btn-sm';
        upBtn.textContent = '↑';
        upBtn.disabled = idx === 0;
        upBtn.addEventListener('click', () => {
          [State.storybook.chapters[idx - 1], State.storybook.chapters[idx]] = [State.storybook.chapters[idx], State.storybook.chapters[idx - 1]];
          this.renderChaptersList();
          this.renderPreview();
        });

        const downBtn = document.createElement('button');
        downBtn.type = 'button';
        downBtn.className = 'btn btn-outline btn-sm';
        downBtn.textContent = '↓';
        downBtn.disabled = idx === State.storybook.chapters.length - 1;
        downBtn.addEventListener('click', () => {
          [State.storybook.chapters[idx + 1], State.storybook.chapters[idx]] = [State.storybook.chapters[idx], State.storybook.chapters[idx + 1]];
          this.renderChaptersList();
          this.renderPreview();
        });

        const rmBtn = document.createElement('button');
        rmBtn.type = 'button';
        rmBtn.className = 'btn btn-danger btn-sm';
        rmBtn.textContent = 'Remove';
        rmBtn.addEventListener('click', () => {
          State.storybook.chapters.splice(idx, 1);
          this.renderChaptersList();
          this.renderPreview();
        });

        btns.append(upBtn, downBtn, rmBtn);
        row.append(titleInput, btns);
        list.appendChild(row);
      });
    },

    buildDocumentHTML(forPrint = false) {
      this.readInputsToState();
      const sb = State.storybook;
      const activeUser = ProfileManager.getActiveProfile()?.displayName || 'Family Storyteller';
      const bookOwner = sb.authors || activeUser;
      const bookCopyright = PDFExporter.getUserCopyrightNotice(bookOwner);

      const coverSvg = IllustrationEngine.getRenderedMarkup(sb.coverSvgId, 'festive');
      const photoHtml = sb.coverPhotoDataUrl
        ? `<img src="${sb.coverPhotoDataUrl}" alt="Family cover photograph" class="storybook-cover-photo">`
        : '';

      const chaptersData = sb.chapters
        .map((ch, idx) => {
          const st = State.stories.find((s) => s.id === ch.storyId);
          if (!st) return null;
          return {
            num: idx + 1,
            title: ch.chapterTitle || st.title,
            author: st.authorName || bookOwner,
            body: st.body,
            svg: st.isProcedural && st.proceduralSvg
              ? st.proceduralSvg
              : IllustrationEngine.getRenderedMarkup(st.illustrationId || 'winter-cabin', st.paletteKey || 'festive')
          };
        })
        .filter(Boolean);

      const pageClass = forPrint ? 'print-page' : 'storybook-page';
      const tocItems = chaptersData.map((c) => `<li>Chapter ${c.num}: ${Utils.escapeHTML(c.title)} <em>(by ${Utils.escapeHTML(c.author)})</em></li>`).join('');

      const chaptersHtml = chaptersData.map((c) => {
        const paras = c.body.split(/\n\s*\n/).filter(Boolean).map((p) => `<p>${Utils.escapeHTML(p)}</p>`).join('');
        const chapterCopyright = PDFExporter.getUserCopyrightNotice(c.author || bookOwner);
        return `
          <article class="${pageClass}">
            <p class="eyebrow">Chapter ${c.num}</p>
            <h2>${Utils.escapeHTML(c.title)}</h2>
            <p class="muted">Written by ${Utils.escapeHTML(c.author)}</p>
            <div class="print-illustration">${c.svg}</div>
            <div class="print-story-prose">${paras}</div>
            <p class="print-copyright">${Utils.escapeHTML(chapterCopyright)}</p>
          </article>
        `;
      }).join('');

      return `
        <section class="${pageClass} print-cover">
          <p class="eyebrow">Cozy Spin-a-Yarn · Family Storybook</p>
          <h1>${Utils.escapeHTML(sb.title)}</h1>
          <p><strong>Created by:</strong> ${Utils.escapeHTML(bookOwner)}</p>
          ${photoHtml}
          <div class="print-illustration">${coverSvg}</div>
          <p class="print-copyright">${Utils.escapeHTML(bookCopyright)}</p>
        </section>
        <section class="${pageClass}">
          <h2>Dedication</h2>
          <p>${Utils.escapeHTML(sb.dedication || 'For our family and friends.')}</p>
          <hr>
          <h2>Table of Contents</h2>
          <ol class="print-toc-list">${tocItems || '<li>No chapters selected yet.</li>'}</ol>
          <p class="print-copyright">${Utils.escapeHTML(bookCopyright)}</p>
        </section>
        ${chaptersHtml}
      `;
    },

    renderPreview() {
      const box = Utils.$('storybook-live-preview');
      if (box) box.innerHTML = this.buildDocumentHTML(false);
    },

    bindEvents() {
      ['storybook-title-input', 'storybook-authors-input', 'storybook-dedication-input', 'storybook-cover-svg-select'].forEach((id) => {
        Utils.$(id)?.addEventListener('input', () => this.renderPreview());
      });

      Utils.$('storybook-saved-select')?.addEventListener('change', (e) => {
        const found = State.storybooks.find((x) => x.id === e.target.value);
        if (!found) return;
        State.storybook = JSON.parse(JSON.stringify(found));
        this.refreshDropdownsAndPreview();
      });

      Utils.$('storybook-new-btn')?.addEventListener('click', () => {
        State.storybook = {
          id: null,
          title: 'Our Cozy Winter Family Treasury',
          authors: ProfileManager.getActiveProfile()?.displayName || 'Family Storyteller',
          dedication: 'For everyone gathered around the table sharing warmth, imagination, and laughter.',
          coverSvgId: 'christmas-tree',
          coverPhotoDataUrl: '',
          chapters: []
        };
        this.refreshDropdownsAndPreview();
      });

      Utils.$('storybook-photo-input')?.addEventListener('change', async (e) => {
        const file = e.target.files?.[0];
        if (!file) return;
        try {
          State.storybook.coverPhotoDataUrl = await Utils.resizeImageFile(file, 640);
          this.renderPreview();
          Utils.toast('Cover photo added locally.');
        } catch (err) {
          Utils.toast(err.message);
        }
      });

      Utils.$('storybook-clear-photo-btn')?.addEventListener('click', () => {
        State.storybook.coverPhotoDataUrl = '';
        if (Utils.$('storybook-photo-input')) Utils.$('storybook-photo-input').value = '';
        this.renderPreview();
      });

      Utils.$('storybook-add-chapter-btn')?.addEventListener('click', () => {
        const storyId = Utils.$('storybook-add-story-select')?.value;
        const st = State.stories.find((s) => s.id === storyId);
        if (!st) {
          Utils.toast('Save a story in the Editor first so you can add it to your Storybook.');
          return;
        }
        State.storybook.chapters.push({ storyId: st.id, chapterTitle: st.title });
        SoundEngine.playSfx('tap');
        this.renderChaptersList();
        this.renderPreview();
      });

      Utils.$('storybook-refresh-preview-btn')?.addEventListener('click', () => this.renderPreview());

      Utils.$('storybook-save-btn')?.addEventListener('click', async () => {
        this.readInputsToState();
        const sbObj = {
          ...State.storybook,
          id: State.storybook.id || Utils.uid('book'),
          updatedAt: new Date().toISOString()
        };
        await StorageManager.put('storybooks', sbObj);
        State.storybook = JSON.parse(JSON.stringify(sbObj));
        const idx = State.storybooks.findIndex((b) => b.id === sbObj.id);
        if (idx >= 0) State.storybooks[idx] = sbObj;
        else State.storybooks.unshift(sbObj);
        this.refreshDropdownsAndPreview();
        SoundEngine.playSfx('save');
        await ProfileManager.awardBadge('storybook-creator');
        Utils.toast(`Saved storybook "${sbObj.title}"!`);
      });

      Utils.$('storybook-export-pdf-btn')?.addEventListener('click', () => {
        PDFExporter.exportHTML(this.buildDocumentHTML(true));
      });
    }
  };

  /* ==================== PDF EXPORT ENGINE ==================== */
  const PDFExporter = {
    getUserCopyrightNotice(authorName) {
      const activeUser = ProfileManager.getActiveProfile()?.displayName || 'Family Storyteller';
      const owner = String(authorName || '').trim() || activeUser;
      const year = new Date().getFullYear();
      return `©️ Copyright ${year} ${owner}. All rights reserved.`;
    },

    exportSingleStory({ title, body, author, date, genres, svgMarkup }) {
      if (!String(body || '').trim()) {
        Utils.toast('There is no story text to export yet!');
        return;
      }
      const paras = String(body).split(/\n\s*\n/).filter(Boolean).map((p) => `<p>${Utils.escapeHTML(p)}</p>`).join('');
      const cleanSvg = Utils.sanitizeSVG(svgMarkup || '');
      const genreText = Array.isArray(genres) && genres.length ? genres.join(', ') : 'Family Story';
      const authorLabel = String(author || '').trim() || ProfileManager.getActiveProfile()?.displayName || 'Family Storyteller';
      const userCopyright = this.getUserCopyrightNotice(authorLabel);

      const html = `
        <article class="print-page">
          <p class="eyebrow">Cozy Spin-a-Yarn · Personal Story Edition</p>
          <h1>${Utils.escapeHTML(title)}</h1>
          <p><strong>Author:</strong> ${Utils.escapeHTML(authorLabel)} · <strong>Date:</strong> ${Utils.escapeHTML(date)} · <strong>Genre:</strong> ${Utils.escapeHTML(genreText)}</p>
          ${cleanSvg ? `<div class="print-illustration">${cleanSvg}</div>` : ''}
          <div class="print-story-prose">${paras}</div>
          <p class="print-copyright">${Utils.escapeHTML(userCopyright)}</p>
        </article>
      `;
      this.exportHTML(html);
    },

    exportHTML(html) {
      const sheet = Utils.$('print-sheet');
      if (!sheet) return;
      sheet.innerHTML = html;
      setTimeout(() => {
        window.print();
      }, 120);
    }
  };

  
  
  /* ==================== OPTIONAL AI & GOOGLE API ADAPTER ==================== */
  const AIAdapter = {
    async tryExternalGenerate() {
      const url = (State.settings.aiProxyUrl || '').trim();
      if (!url) return null;

      if (!State.settings.aiConsent) {
        const agreed = await Utils.confirm(
          'External AI Privacy Notice',
          `Send your story configuration to your configured proxy (${url})? Cancel to use the private Built-In Offline Engine instead.`
        );
        if (!agreed) return null;
      }

      try {
        const headers = { 'Content-Type': 'application/json' };
        if (State.sessionBearerToken) {
          headers.Authorization = `Bearer ${State.sessionBearerToken}`;
        }
        const resp = await fetch(url, {
          method: 'POST',
          headers,
          body: JSON.stringify({
            provider: State.settings.aiProvider,
            genres: State.studio.selectedGenres,
            sliders: State.studio.sliders,
            mixer: State.studio.mixer,
            blueprint: BlueprintManager.readConfig(),
            twist: State.studio.acceptedTwist
          })
        });
        if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
        const data = await resp.json();
        if (!data || typeof data.text !== 'string') throw new Error('Unexpected proxy response format.');
        return {
          title: data.title || StoryEngine.generateTitle(State.studio.sliders.titleCreativity),
          text: data.text,
          seed: Date.now()
        };
      } catch (err) {
        Utils.toast(`External adapter unavailable (${err.message}). Falling back to Built-In Offline Engine!`);
        return null;
      }
    },

    bindEvents() {
      Utils.$('ai-save-config-btn')?.addEventListener('click', async () => {
        State.settings.aiProvider = Utils.$('ai-provider-select').value;
        State.settings.aiProxyUrl = Utils.$('ai-proxy-url-input').value.trim();
        State.settings.aiConsent = Utils.$('ai-consent-chk').checked;
        State.sessionBearerToken = Utils.$('ai-direct-key-input').value.trim();
        await ThemeManager.saveSettings();
        SoundEngine.playSfx('save');
        Utils.toast('Adapter configuration updated (session tokens are never stored to disk).');
      });

      Utils.$('ai-test-adapter-btn')?.addEventListener('click', async () => {
        if (State.settings.aiProvider === 'offline') {
          Utils.$('ai-adapter-status').textContent = 'Built-In Offline Engine verified: ready with 500+ prompts and 10-beat generator.';
          Utils.toast('Built-In Offline Engine is active and ready!');
          return;
        }
        const url = Utils.$('ai-proxy-url-input').value.trim();
        if (!url) {
          Utils.$('ai-adapter-status').textContent = 'Please configure a valid HTTPS serverless proxy URL first.';
          return;
        }
        try {
          const resp = await fetch(url, { method: 'OPTIONS' });
          Utils.$('ai-adapter-status').textContent = `Proxy reachable (status ${resp.status}).`;
        } catch (err) {
          Utils.$('ai-adapter-status').textContent = `Could not reach proxy (${err.message}). App continues running offline safely.`;
        }
      });
    }
  };

  /* ==================== APPLICATION BOOTSTRAP ==================== */
  const App = {
    async reloadDataStores() {
      State.stories = (await StorageManager.getAll('stories')).sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt));
      State.storybooks = (await StorageManager.getAll('storybooks')).sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt));
      State.dnaPresets = await StorageManager.getAll('dnaPresets');
      State.customPrompts = await StorageManager.getAll('customPrompts');
      await ProfileManager.loadAll();
      StoryDNA.refreshPresetDropdown();
      PromptManager.renderPrompts();
      StoryLibrary.render();
      StorybookBuilder.refreshDropdownsAndPreview();
    },

    bindGlobalSettingsEvents() {
      Utils.$('setting-export-all-btn')?.addEventListener('click', () => StoryLibrary.exportAllJSON());
      Utils.$('setting-import-all-input')?.addEventListener('change', (e) => {
        StoryLibrary.importJSONFile(e.target.files?.[0]);
        e.target.value = '';
      });
      Utils.$('setting-clear-data-btn')?.addEventListener('click', async () => {
        const ok = await Utils.confirm(
          'Clear All Local Data?',
          'This removes all locally saved stories, profiles, storybooks, and presets from this device. Export a JSON backup first if you want to keep them.'
        );
        if (!ok) return;
        SoundEngine.stopMusic(true);
        await StorageManager.clearAll();
        State.stories = [];
        State.storybooks = [];
        State.dnaPresets = [];
        State.customPrompts = [];
        State.favouritePromptIds = new Set();
        await ProfileManager.loadAll();
        EditorManager.startNewBlank();
        StoryLibrary.render();
        Utils.toast('All local data cleared.');
      });
    },

    async init() {
      await StorageManager.init();

      const settingsRows = await StorageManager.getAll('settings');
      const savedSettings = settingsRows.find((r) => r.key === 'appSettings');
      if (savedSettings && savedSettings.value) {
        Object.assign(State.settings, savedSettings.value);
      } else if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        State.settings.reducedMotion = true;
      }

      const favRow = settingsRows.find((r) => r.key === 'favouritePromptIds');
      if (favRow && Array.isArray(favRow.value)) {
        State.favouritePromptIds = new Set(favRow.value);
      }

      const custIngRow = settingsRows.find((r) => r.key === 'customIngredients');
      if (custIngRow && custIngRow.value) State.customIngredients = custIngRow.value;

      const custTwistsRow = settingsRows.find((r) => r.key === 'customTwists');
      if (custTwistsRow && Array.isArray(custTwistsRow.value)) State.customTwists = custTwistsRow.value;

      ThemeManager.apply();
      ThemeManager.syncControlsFromState();

      if (Utils.$('setting-storage-status')) {
        Utils.$('setting-storage-status').textContent = StorageManager.fallbackMode
          ? 'Using browser localStorage fallback (IndexedDB unavailable in this browsing session).'
          : 'IndexedDB active (CozySpinAYarnDB) — local-first private storage.';
      }

      BlueprintManager.init();
      PromptManager.initUI();
      StoryMixer.init();
      IllustrationEngine.init();
      await this.reloadDataStores();

      const activeProf = ProfileManager.getActiveProfile();
      if (activeProf && typeof activeProf.sfxEnabled === 'boolean') {
        State.settings.sfxEnabled = activeProf.sfxEnabled;
        State.settings.sfxVolume = typeof activeProf.sfxVolume === 'number' ? activeProf.sfxVolume : 0.7;
        State.settings.musicEnabled = Boolean(activeProf.musicEnabled);
        State.settings.musicTrack = activeProf.musicTrack || 'cosy-fireplace';
        State.settings.musicVolume = typeof activeProf.musicVolume === 'number' ? activeProf.musicVolume : 0.45;
      }

      const draftRow = settingsRows.find((r) => r.key === 'activeDraft');
      if (draftRow && draftRow.editor) {
        Object.assign(State.editor, draftRow.editor);
        if (draftRow.sliders) Object.assign(State.studio.sliders, draftRow.sliders);
        if (draftRow.mixer) Object.assign(State.studio.mixer, draftRow.mixer);
        Router.refreshResumeCard(draftRow);
        EditorManager.syncUI();
        StoryMixer.render();
      }

      StoryDNA.render();

      Router.bindEvents();
      ThemeManager.bindEvents();
      SoundEngine.bindEvents();
      PWAManager.init();
      ProfileManager.bindEvents();
      TutorialEngine.bindEvents();
      PromptManager.bindEvents();
      StoryMixer.bindEvents();
      PlotTwistWheel.bindEvents();
      StoryDNA.bindEvents();
      StoryEngine.bindEvents();
      IllustrationEngine.bindEvents();
      TTSManager.bindEvents();
      EditorManager.bindEvents();
      StoryLibrary.bindEvents();
      StoryCircle.bindEvents();
      StorybookBuilder.bindEvents();
      AIAdapter.bindEvents();
      this.bindGlobalSettingsEvents();

      const initialHash = window.location.hash.replace('#', '');
      Router.go(Router.validViews.includes(initialHash) ? initialHash : 'home', false);
    }
  };

  document.addEventListener('DOMContentLoaded', () => {
    App.init();
  });
})();
  

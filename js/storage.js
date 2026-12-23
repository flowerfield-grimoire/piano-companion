// ============================================================
// storage.js — Version-Safe Local Persistence, Spaced Repetition,
// Lookup Capture, Temporary Queue, Songs & Free Sync (Clipboard + GitHub Gist)
// ============================================================

const STORAGE_KEY = 'pianoCompanion_v1';
const GIST_CFG_KEY = 'pianoCompanion_gist_cfg_v1';

const DAY_MS = 24 * 60 * 60 * 1000;

export const MASTERY_LEVELS = {
  unsteady: { id: 'unsteady', label: '未穩', icon: '🔴', days: 1,  desc: '1–2 天內再考' },
  learning: { id: 'learning', label: '記緊中', icon: '🟡', days: 5,  desc: '5 天後複習' },
  mastered: { id: 'mastered', label: '已長期記住', icon: '🟢', days: 30, desc: '30 天低頻保鮮' }
};

function defaultState() {
  return {
    schemaVersion: 1,
    updatedAt: Date.now(),
    prefs: {
      theme: 'light', // 'light' | 'dark'
      muted: false
    },
    // Mastery map keyed by itemId (e.g. 'key:Eb', 'key:C#m', 'chord:maj7', 'custom:C#m7b5')
    // Value: { level: 'unsteady'|'learning'|'mastered', nextReviewAt: ms, lastReviewedAt: ms, streak: number, label: string, category: string }
    mastery: {},
    // Lookup history map keyed by symbol/id -> { id, kind: 'chord'|'key', label, count, lastAt, addedToReview: boolean }
    lookups: {},
    // Extra user-captured review items from Dictionary lookups
    capturedReviewItems: [],
    // Pure Temporary Try-on-Piano Queue (completely separate from Songs!)
    tryQueue: [
      {
        id: 'welcome-try-1',
        title: '在 Korg C1 Air 試按 F/G（左手 G、右手 F）',
        hint: '感受這粒流行曲副歌前超常用嘅 Slash Chord（其實即係 G9sus4），再接去 C 大和弦！',
        source: '示範項目',
        chord: 'F/G',
        createdAt: Date.now()
      }
    ],
    // Long-term minimalist Song Records
    songs: [
      {
        id: 'sample-frieren',
        title: 'Time Flows Ever Onward（示範曲目，可修改或刪除）',
        key: 'Am',
        focusChords: ['Am', 'Fmaj7', 'G/B', 'Cadd9', 'E7'],
        status: '學習中', // '學習中' | '可彈完' | 'Ready'
        isCurrentFocus: true,
        tips: '左手分解和弦要輕柔流暢，右手旋律做少少呼吸感。\n卡關小節：中段轉去 E7 嗰度記得升 G#（Harmonic Minor）！',
        streetCard: '前奏：Am → Fmaj7 → C → G\n主歌：Am → Em/G → Fmaj7 → G/B\n副歌：Fmaj7 → G → Em7 → Am7 → Dm7 → E7 → Am',
        lastPlayedAt: Date.now() - 2 * DAY_MS,
        createdAt: Date.now()
      }
    ]
  };
}

class Store {
  constructor() {
    this.state = this.load();
    this.listeners = new Set();
    this.gistCfg = this.loadGistConfig();
  }

  load() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      const parsed = JSON.parse(raw);
      return this.migrate(parsed);
    } catch {
      return defaultState();
    }
  }

  // Always preserve user data across future app updates!
  migrate(data) {
    const base = defaultState();
    return {
      schemaVersion: 1,
      updatedAt: data.updatedAt || Date.now(),
      prefs: { ...base.prefs, ...(data.prefs || {}) },
      mastery: data.mastery && typeof data.mastery === 'object' ? data.mastery : {},
      lookups: data.lookups && typeof data.lookups === 'object' ? data.lookups : {},
      capturedReviewItems: Array.isArray(data.capturedReviewItems) ? data.capturedReviewItems : [],
      tryQueue: Array.isArray(data.tryQueue) ? data.tryQueue : [],
      songs: Array.isArray(data.songs) ? data.songs.map(s => ({
        ...s,
        // Migrate legacy status if ever present
        status: s.status === '街琴 Ready' ? 'Ready' : (s.status || '學習中')
      })) : []
    };
  }

  save({ skipGist = false } = {}) {
    this.state.updatedAt = Date.now();
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.state));
    } catch (e) {
      console.warn('localStorage save failed', e);
    }
    this.notify();
    if (!skipGist && this.gistCfg.autoSync && this.gistCfg.token && this.gistCfg.gistId) {
      this.scheduleGistPush();
    }
  }

  subscribe(fn) {
    this.listeners.add(fn);
    return () => this.listeners.delete(fn);
  }

  notify() {
    this.listeners.forEach(fn => fn(this.state));
  }

  // ---- Preferences ----
  setTheme(theme) {
    this.state.prefs.theme = theme;
    this.save();
  }

  setMuted(muted) {
    this.state.prefs.muted = !!muted;
    this.save();
  }

  // ---- Mastery / Anti-Forgetting Engine ----
  getMastery(itemId) {
    return this.state.mastery[itemId] || null;
  }

  setMastery(itemId, level, meta = {}) {
    const cfg = MASTERY_LEVELS[level] || MASTERY_LEVELS.learning;
    const prev = this.state.mastery[itemId] || {};
    const now = Date.now();
    this.state.mastery[itemId] = {
      level: cfg.id,
      lastReviewedAt: now,
      nextReviewAt: now + cfg.days * DAY_MS,
      streak: level === 'unsteady' ? 0 : (prev.streak || 0) + 1,
      label: meta.label || prev.label || itemId,
      category: meta.category || prev.category || 'core'
    };
    this.save();
  }

  isDue(itemId) {
    const m = this.state.mastery[itemId];
    if (!m) return true; // never reviewed yet -> due
    return Date.now() >= m.nextReviewAt;
  }

  // ---- Dictionary Lookup History Capture ----
  recordLookup(kind, id, label) {
    const key = `${kind}:${id}`;
    const prev = this.state.lookups[key] || { id, kind, label, count: 0, addedToReview: false };
    this.state.lookups[key] = {
      ...prev,
      label,
      count: prev.count + 1,
      lastAt: Date.now()
    };
    this.save();
  }

  addLookupToReview(kind, id, label) {
    const key = `${kind}:${id}`;
    if (this.state.lookups[key]) {
      this.state.lookups[key].addedToReview = true;
    }
    if (!this.state.capturedReviewItems.some(x => x.key === key)) {
      this.state.capturedReviewItems.unshift({ key, kind, id, label, addedAt: Date.now() });
    }
    // Mark as unsteady so it immediately appears as due in Review!
    this.setMastery(key, 'unsteady', { label, category: 'lookup' });
  }

  removeCapturedReview(key) {
    this.state.capturedReviewItems = this.state.capturedReviewItems.filter(x => x.key !== key);
    if (this.state.lookups[key]) {
      this.state.lookups[key].addedToReview = false;
    }
    this.save();
  }

  getRecentLookups(limit = 10) {
    return Object.values(this.state.lookups)
      .sort((a, b) => (b.lastAt || 0) - (a.lastAt || 0))
      .slice(0, limit);
  }

  // ---- Pure Temporary Try-on-Piano Queue ----
  addToTryQueue({ title, hint = '', source = '自訂', chord = '', keyId = '' }) {
    // Avoid exact duplicate title
    if (this.state.tryQueue.some(item => item.title === title)) {
      return false;
    }
    this.state.tryQueue.unshift({
      id: 'try-' + Date.now() + '-' + Math.random().toString(36).slice(2, 6),
      title,
      hint,
      source,
      chord,
      keyId,
      createdAt: Date.now()
    });
    this.save();
    return true;
  }

  completeTryItem(id) {
    const idx = this.state.tryQueue.findIndex(x => x.id === id);
    if (idx === -1) return null;
    const [removed] = this.state.tryQueue.splice(idx, 1);
    this.save();
    return removed;
  }

  restoreTryItem(item) {
    if (!item) return;
    this.state.tryQueue.unshift(item);
    this.save();
  }

  // ---- Minimalist Long-term Songs ----
  saveSong(songData) {
    if (songData.id) {
      const idx = this.state.songs.findIndex(s => s.id === songData.id);
      if (idx !== -1) {
        this.state.songs[idx] = { ...this.state.songs[idx], ...songData };
      }
    } else {
      this.state.songs.unshift({
        id: 'song-' + Date.now(),
        title: songData.title || '未命名曲目',
        key: songData.key || 'C',
        focusChords: songData.focusChords || [],
        status: songData.status || '學習中',
        isCurrentFocus: !!songData.isCurrentFocus,
        tips: songData.tips || '',
        streetCard: songData.streetCard || '',
        lastPlayedAt: Date.now(),
        createdAt: Date.now()
      });
    }
    this.save();
  }

  deleteSong(id) {
    this.state.songs = this.state.songs.filter(s => s.id !== id);
    this.save();
  }

  toggleSongFocus(id) {
    const song = this.state.songs.find(s => s.id === id);
    if (!song) return;
    song.isCurrentFocus = !song.isCurrentFocus;
    this.save();
  }

  markSongPlayed(id) {
    const song = this.state.songs.find(s => s.id === id);
    if (!song) return;
    song.lastPlayedAt = Date.now();
    this.save();
  }

  // ---- Universal Clipboard Sync Code (UTF-8 Safe Base64) ----
  exportSyncCode() {
    const json = JSON.stringify(this.state);
    const bytes = new TextEncoder().encode(json);
    let bin = '';
    bytes.forEach(b => { bin += String.fromCharCode(b); });
    return 'PIANO1:' + btoa(bin);
  }

  importSyncCode(code) {
    const trimmed = (code || '').trim();
    if (!trimmed.startsWith('PIANO1:')) {
      throw new Error('同步碼格式不正確（應以 PIANO1: 開頭）');
    }
    const b64 = trimmed.slice(7);
    const bin = atob(b64);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    const json = new TextDecoder().decode(bytes);
    const parsed = JSON.parse(json);
    this.state = this.migrate(parsed);
    this.save();
    return true;
  }

  exportJsonString() {
    return JSON.stringify(this.state, null, 2);
  }

  importJsonString(raw) {
    const parsed = JSON.parse(raw);
    this.state = this.migrate(parsed);
    this.save();
    return true;
  }

  // ---- Optional Free Private GitHub Secret Gist Sync ----
  loadGistConfig() {
    try {
      const raw = localStorage.getItem(GIST_CFG_KEY);
      return raw ? JSON.parse(raw) : { token: '', gistId: '', autoSync: false, lastSyncAt: 0 };
    } catch {
      return { token: '', gistId: '', autoSync: false, lastSyncAt: 0 };
    }
  }

  saveGistConfig(cfg) {
    this.gistCfg = { ...this.gistCfg, ...cfg };
    localStorage.setItem(GIST_CFG_KEY, JSON.stringify(this.gistCfg));
  }

  scheduleGistPush() {
    clearTimeout(this._gistTimer);
    this._gistTimer = setTimeout(() => {
      this.pushToGist().catch(() => {});
    }, 1800);
  }

  async pushToGist() {
    const { token, gistId } = this.gistCfg;
    if (!token) throw new Error('請先填寫 GitHub Personal Access Token');
    const payload = {
      description: 'Piano Companion Private Sync Data',
      public: false,
      files: {
        'piano-companion-data.json': {
          content: JSON.stringify(this.state, null, 2)
        }
      }
    };

    const url = gistId
      ? `https://api.github.com/gists/${gistId}`
      : 'https://api.github.com/gists';
    const method = gistId ? 'PATCH' : 'POST';

    const res = await fetch(url, {
      method,
      headers: {
        'Authorization': `Bearer ${token}`,
        'Accept': 'application/vnd.github+json',
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(payload)
    });
    if (!res.ok) {
      throw new Error(`GitHub 同步失敗 (${res.status})，請檢查 Token 是否有 Gist 權限`);
    }
    const data = await res.json();
    this.saveGistConfig({ gistId: data.id, lastSyncAt: Date.now() });
    return data.id;
  }

  async pullFromGist() {
    const { token, gistId } = this.gistCfg;
    if (!token || !gistId) throw new Error('請填寫 Token 同 Gist ID');
    const res = await fetch(`https://api.github.com/gists/${gistId}`, {
      headers: {
        'Authorization': `Bearer ${token}`,
        'Accept': 'application/vnd.github+json'
      }
    });
    if (!res.ok) {
      throw new Error(`讀取失敗 (${res.status})，請檢查 Gist ID 同 Token`);
    }
    const data = await res.json();
    const file = data.files && data.files['piano-companion-data.json'];
    if (!file || !file.content) throw new Error('Gist 內找不到備份檔案');
    const parsed = JSON.parse(file.content);
    this.state = this.migrate(parsed);
    this.saveGistConfig({ lastSyncAt: Date.now() });
    this.save({ skipGist: true });
    return true;
  }
}

export const store = new Store();

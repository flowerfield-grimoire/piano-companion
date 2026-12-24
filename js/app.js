// ============================================================
// app.js — Main 5-Tab Interactive Controller (v1.1)
// Tabs: 📘 教室 | ⚡ 複習 | 🎹 字典 | 📌 待試彈 | 🎵 曲目
// ============================================================

import {
  INTERVALS, MAJOR_KEYS, MINOR_KEYS, ALL_KEYS, CHORD_TYPES,
  POP_PROGRESSIONS, THEORY_CONCEPT_QUIZ, ROOT_OPTIONS,
  NOTE_TO_PC, BLACK_PCS, getKeyById, getDiatonicChords, getChordType,
  buildChord, parseChordSymbol, displayNote, pcToName, preferFlatsForRoot
} from './theory.js';
import { audio } from './audio.js';
import { renderKeyboard, chordToHighlights, keyToHighlights } from './keyboard.js';
import { store, MASTERY_LEVELS } from './storage.js';
import { LESSONS } from './lessons.js';
import { renderDiagram } from './diagrams.js';

// ---- Global UI State ----
const ui = {
  tab: 'lessons',
  lessonId: LESSONS[0].id,
  // Dictionary state
  dictMode: 'chord', // 'chord' | 'key'
  dictRoot: 'C',
  dictTier: 2,
  dictChordType: 'maj7',
  dictBass: '',
  dictInversion: 0,
  dictShowDegrees: true,
  dictKeyMode: 'major', // 'major' | 'minor'
  dictKeyId: 'Eb',
  dictHarmonic: false,
  dictDiatonic7: true,
  // Review state
  reviewTrack: 'core', // 'core' | 'song'
  reviewTopic: 'all',  // 'all' | 'intervals' | 'majorKeys' | 'minorKeys' | 'lv1' | 'lv2' | 'lv3' | 'diatonic' | 'theory' | 'lookup'
  reviewMode: 'choice', // 'choice' | 'piano' | 'ear'
  earSubMode: 'chord', // 'chord' | 'progression'
  earTier: 'lv12',     // 'lv1' | 'lv12' | 'all'
  currentQ: null,
  qAnswered: false,
  qSelectedOption: null,
  qPianoSelectedPcs: new Set(),
  qResultCorrect: false,
  // Songs filter
  songFilter: 'all', // 'all' | 'focus' | '學習中' | '可彈完' | 'Ready'
  // Queue inline preview expanded id
  queuePreviewId: null
};

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

// ---- Toast Utility ----
let toastTimer = null;
function showToast(msg, { undoLabel = null, onUndo = null, duration = 2800 } = {}) {
  const el = $('#toast');
  clearTimeout(toastTimer);
  el.innerHTML = '';
  const span = document.createElement('span');
  span.textContent = msg;
  el.appendChild(span);
  if (undoLabel && onUndo) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'toast-undo';
    btn.textContent = undoLabel;
    btn.onclick = () => {
      onUndo();
      el.classList.add('hidden');
    };
    el.appendChild(btn);
  }
  el.classList.remove('hidden');
  toastTimer = setTimeout(() => el.classList.add('hidden'), duration);
}

// ---- Modal Utility ----
function openModal(title, renderBodyFn) {
  $('#modalTitle').textContent = title;
  const body = $('#modalBody');
  body.innerHTML = '';
  renderBodyFn(body);
  $('#modalBackdrop').classList.remove('hidden');
  $('#modalBackdrop').setAttribute('aria-hidden', 'false');
}

function closeModal() {
  $('#modalBackdrop').classList.add('hidden');
  $('#modalBackdrop').setAttribute('aria-hidden', 'true');
  audio.stopAll();
}

// ---- Theme & Audio Sync ----
function applyPrefs() {
  const { theme, muted } = store.state.prefs;
  document.documentElement.setAttribute('data-theme', theme);
  $('#themeBtn').textContent = theme === 'dark' ? '☀️' : '🌙';
  $('#themeColorMeta').setAttribute('content', theme === 'dark' ? '#121316' : '#f7f5f0');

  audio.setMuted(muted);
  const muteBtn = $('#muteBtn');
  muteBtn.classList.toggle('is-muted', muted);
  $('#muteIcon').textContent = muted ? '🔇' : '🔊';
  $('#muteText').textContent = muted ? '靜音' : '有聲';
}

function updateQueueBadge() {
  const count = store.state.tryQueue.length;
  const badge = $('#queueBadge');
  badge.textContent = count > 99 ? '99+' : String(count);
  badge.classList.toggle('hidden', count === 0);
}

// ---- Tab Switching ----
function switchTab(tabName) {
  audio.stopAll();
  ui.tab = tabName;
  $$('.nav-item').forEach(btn => {
    const active = btn.dataset.tab === tabName;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-selected', String(active));
  });
  renderCurrentTab();
  window.scrollTo({ top: 0, behavior: 'instant' });
}

function renderCurrentTab() {
  const main = $('#mainContent');
  main.innerHTML = '';
  if (ui.tab === 'lessons') renderLessonsTab(main);
  else if (ui.tab === 'review') renderReviewTab(main);
  else if (ui.tab === 'dictionary') renderDictionaryTab(main);
  else if (ui.tab === 'queue') renderQueueTab(main);
  else if (ui.tab === 'songs') renderSongsTab(main);
}

// ============================================================
// TAB 1: 📘 教室 (12 Detailed Beginner-Friendly Lessons + Per-Section AI Copy)
// ============================================================
function htmlToCleanPromptText(htmlStr) {
  const wrap = document.createElement('div');
  wrap.innerHTML = htmlStr || '';
  const lines = [];

  const walk = (node) => {
    if (node.nodeType === Node.TEXT_NODE) {
      return node.textContent.replace(/\s+/g, ' ');
    }
    if (node.nodeType !== Node.ELEMENT_NODE) return '';
    const tag = node.tagName.toLowerCase();
    if (tag === 'br') return '\n';
    if (tag === 'table') {
      const rows = Array.from(node.querySelectorAll('tr')).map(tr =>
        Array.from(tr.querySelectorAll('th, td')).map(c => c.textContent.replace(/\s+/g, ' ').trim()).join(' | ')
      );
      lines.push(rows.join('\n'));
      return '';
    }
    if (tag === 'li') {
      const txt = Array.from(node.childNodes).map(walk).join('').replace(/\s*\n\s*/g, ' ').trim();
      if (txt) lines.push('• ' + txt);
      return '';
    }
    if (tag === 'p' || tag === 'div') {
      if (node.classList.contains('table-wrap')) {
        Array.from(node.childNodes).forEach(walk);
        return '';
      }
      if (node.classList.contains('degree-strip')) {
        const boxes = Array.from(node.querySelectorAll('.deg-box')).map(b => b.textContent.replace(/\s+/g, ' ').trim());
        lines.push('順階級數：' + boxes.join(' | '));
        return '';
      }
      const txt = Array.from(node.childNodes).map(walk).join('').replace(/[ \t]+/g, ' ').trim();
      if (txt) lines.push(txt);
      return '';
    }
    if (tag === 'ul' || tag === 'ol') {
      Array.from(node.childNodes).forEach(walk);
      return '';
    }
    return Array.from(node.childNodes).map(walk).join('');
  };

  Array.from(wrap.childNodes).forEach(walk);
  return lines.join('\n').replace(/\n{3,}/g, '\n\n').trim();
}

function buildSectionAiPrompt(lesson, sec, diagBox) {
  const bodyText = htmlToCleanPromptText(sec.body);
  let diagramNote = '';
  if (diagBox) {
    const dTitle = diagBox.querySelector('.diagram-title')?.textContent?.trim() || '';
    const dCap = diagBox.querySelector('.diagram-caption')?.textContent?.trim() || '';
    if (dTitle || dCap) {
      diagramNote = `\n【附圖說明】${dTitle}${dCap ? ' — ' + dCap : ''}`;
    }
  }
  return [
    '我正在學習流行鋼琴與基礎樂理（目前為初學階段，希望你用淺白易懂的繁體中文書面語搭配英文音樂術語，多舉具體例子並一步一步解釋，不要跳步）。',
    '',
    '以下是我剛才在教材裡讀到的一小節內容：',
    `【課程】${lesson.num}｜${lesson.title}`,
    `【小節】${sec.heading}`,
    '',
    '【我剛讀到的教材原文】',
    bodyText + diagramNote,
    '',
    '我想針對上面這一段請教的問題是：',
    '（請在此輸入你的疑問）'
  ].join('\n');
}

function buildWholeLessonAiPrompt(lesson) {
  const summary = lesson.sections.map(sec => {
    const txt = htmlToCleanPromptText(sec.body);
    return `◆ ${sec.heading}\n${txt}`;
  }).join('\n\n');
  return [
    '我正在學習流行鋼琴與基礎樂理（目前為初學階段，希望你用淺白易懂的繁體中文書面語搭配英文音樂術語，多舉具體例子並一步一步解釋，不要跳步）。',
    '',
    `以下是我剛才讀完的整課教材內容（${lesson.num}｜${lesson.title}）：`,
    '',
    summary,
    '',
    '我想針對這課請教的問題是：',
    '（請在此輸入你的疑問）'
  ].join('\n');
}

function renderLessonsTab(container) {
  // Horizontal Lesson Selector Strip
  const strip = document.createElement('div');
  strip.className = 'pill-strip';
  LESSONS.forEach(l => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `chip ${l.id === ui.lessonId ? 'active' : ''}`;
    btn.textContent = `${l.num} · ${l.title.split('：')[0].slice(0, 10)}`;
    btn.onclick = () => {
      ui.lessonId = l.id;
      renderCurrentTab();
    };
    strip.appendChild(btn);
  });
  container.appendChild(strip);

  const lesson = LESSONS.find(l => l.id === ui.lessonId) || LESSONS[0];
  const card = document.createElement('article');
  card.className = 'card';

  card.innerHTML = `
    <div class="lesson-hero">
      <div class="lesson-num">${lesson.num} / 共 ${LESSONS.length} 課</div>
      <h2 class="lesson-title">${lesson.title}</h2>
      <p class="muted-sm" style="margin:0;">${lesson.subtitle}</p>
    </div>
  `;

  lesson.sections.forEach((sec, sIdx) => {
    const secEl = document.createElement('section');
    secEl.className = 'lesson-section';
    secEl.innerHTML = `<h3>${sec.heading}</h3>${sec.body}`;

    let diagBox = null;
    if (sec.diagram) {
      diagBox = document.createElement('div');
      renderDiagram(diagBox, sec.diagram);
      secEl.appendChild(diagBox);
    }

    if (sec.demo) {
      const demoBox = document.createElement('div');
      demoBox.className = 'demo-box';
      renderLessonDemo(demoBox, sec.demo, `${lesson.id}-demo-${sIdx}`);
      secEl.appendChild(demoBox);
    }

    // Per-section full-context AI Copy Button!
    const secAiBar = document.createElement('div');
    secAiBar.className = 'section-ai-bar';
    const secAiBtn = document.createElement('button');
    secAiBtn.type = 'button';
    secAiBtn.className = 'btn-section-ai';
    secAiBtn.textContent = '❓ 複製這小節原文去問 AI';
    secAiBtn.onclick = async () => {
      const promptText = buildSectionAiPrompt(lesson, sec, diagBox);
      await copyText(promptText);
      showToast('已複製這小節完整內容與提問詞！直接貼到 AI Chatbot 即可追問');
    };
    secAiBar.appendChild(secAiBtn);
    secEl.appendChild(secAiBar);

    card.appendChild(secEl);
  });

  // Footer 3 Action Buttons
  const footer = document.createElement('div');
  footer.className = 'lesson-footer-actions';

  const tryBtn = document.createElement('button');
  tryBtn.type = 'button';
  tryBtn.className = 'btn btn-ext-soft';
  tryBtn.textContent = '🎹 加入待試彈';
  tryBtn.onclick = () => {
    const added = store.addToTryQueue({
      title: lesson.tryOnPiano.title,
      hint: lesson.tryOnPiano.hint,
      source: `來自 ${lesson.num}`,
      chord: lesson.tryOnPiano.chord || '',
      keyId: lesson.tryOnPiano.keyId || ''
    });
    showToast(added ? '已加入「📌 待試彈」暫存清單！' : '此項目已在待試彈清單中');
  };

  const quizBtn = document.createElement('button');
  quizBtn.type = 'button';
  quizBtn.className = 'btn btn-primary';
  quizBtn.textContent = '⚡ 明白了，去做這課測驗';
  quizBtn.onclick = () => {
    ui.reviewTrack = 'core';
    const topicMap = {
      'intervals-piano': ['intervals', 'piano'],
      'intervals-choice': ['intervals', 'choice'],
      'majorKeys-choice': ['majorKeys', 'choice'],
      'majorKeys-piano': ['majorKeys', 'piano'],
      'minorKeys-piano': ['minorKeys', 'piano'],
      'lv1-piano': ['lv1', 'piano'],
      'lv2-piano': ['lv2', 'piano'],
      'lv3-piano': ['lv3', 'piano'],
      'diatonic-choice': ['diatonic', 'choice'],
      'theory-choice': ['theory', 'choice'],
      'ear': ['all', 'ear']
    };
    const [t, m] = topicMap[lesson.quizTopic] || ['all', 'choice'];
    ui.reviewTopic = t;
    ui.reviewMode = m;
    ui.currentQ = null;
    switchTab('review');
  };

  const aiBtn = document.createElement('button');
  aiBtn.type = 'button';
  aiBtn.className = 'btn btn-secondary';
  aiBtn.textContent = '❓ 複製整課內容去問 AI';
  aiBtn.onclick = async () => {
    await copyText(buildWholeLessonAiPrompt(lesson));
    showToast('已複製整課原文與提問詞！直接貼到 AI Chatbot 即可發問');
  };

  footer.append(tryBtn, quizBtn, aiBtn);
  card.appendChild(footer);
  container.appendChild(card);
}

// Live Interactive Demos embedded inside Lessons
function renderLessonDemo(box, demo) {
  if (demo.type === 'interval-explorer') {
    let rootStr = demo.root || 'C';
    let selIdx = 3; // Default: Major 3rd (+4 semitones)
    const sampleRoots = ['C', 'D', 'Eb', 'F', 'G', 'A'];

    const draw = () => {
      const iv = INTERVALS[selIdx];
      const rootPc = NOTE_TO_PC[rootStr];
      const rootMidi = 60 + rootPc; // C4..A4
      const targetMidi = rootMidi + iv.semis;
      const useFlats = preferFlatsForRoot(rootStr) || iv.degree.startsWith('b');
      const targetName = pcToName(targetMidi % 12, useFlats);

      const hl = [
        { midi: rootMidi, pc: rootPc, role: 'root', label: rootStr, degree: '1' },
        { midi: targetMidi, pc: targetMidi % 12, role: 'ext', label: targetName, degree: iv.degree }
      ];

      box.innerHTML = `
        <div class="btn-row" style="justify-content:space-between;align-items:center;margin-bottom:8px;">
          <div class="btn-row" style="align-items:center;gap:5px;">
            <span class="muted-sm" style="font-weight:700;">起點根音：</span>
            ${sampleRoots.map(r => `<button type="button" class="btn btn-xs ${r === rootStr ? 'btn-primary' : 'btn-outline'}" data-iroot="${r}">${r}</button>`).join('')}
          </div>
          <div class="btn-row" style="gap:5px;">
            <button type="button" class="btn btn-xs btn-primary-soft" data-play="mel">🎵 先後播放</button>
            <button type="button" class="btn btn-xs btn-outline" data-play="harm">🔊 同時按響</button>
          </div>
        </div>
        <div class="chip-wrap" data-ichips="1" style="margin-bottom:10px;"></div>
        <div style="font-size:14px;margin-bottom:4px;">
          <strong>${iv.name}</strong>
          <span class="badge-orange" style="margin-left:6px;">度數 ${iv.degree}</span>
          <span class="badge-blue" style="margin-left:4px;">距離 ＋${iv.semis} 個半音</span>
        </div>
        <p class="muted-sm" style="margin:0 0 6px;">從 <strong>${rootStr}4 (1)</strong> 往右數 <strong>${iv.semis} 個半音</strong> → <strong>${targetName} (${iv.degree})</strong>。${iv.tip}</p>
        <div class="piano-wrap" data-kb="1"></div>
        <div class="color-legend">
          <span class="legend-item"><span class="dot dot-blue"></span>起點根音（度數 1）</span>
          <span class="legend-item"><span class="dot dot-orange"></span>目標音程（度數 ${iv.degree}，＋${iv.semis} 半音）</span>
        </div>
      `;

      $$('[data-iroot]', box).forEach(b => {
        b.onclick = () => {
          rootStr = b.dataset.iroot;
          draw();
        };
      });

      const chips = $('[data-ichips="1"]', box);
      INTERVALS.forEach((item, idx) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = `chip-chord ${idx === selIdx ? 'active' : ''}`;
        b.textContent = `${item.degree} (+${item.semis})`;
        b.onclick = () => {
          selIdx = idx;
          draw();
          const rMidi = 60 + NOTE_TO_PC[rootStr];
          audio.playScale([rMidi, rMidi + item.semis], 320);
        };
        chips.appendChild(b);
      });

      $('[data-play="mel"]', box).onclick = () => audio.playScale([rootMidi, targetMidi], 340);
      $('[data-play="harm"]', box).onclick = () => audio.playChord([rootMidi, targetMidi], { arp: false });

      renderKeyboard($('[data-kb="1"]', box), {
        startMidi: 60, endMidi: 83,
        highlights: hl,
        compact: true,
        useFlats,
        showDegrees: true
      });
    };
    draw();
  } else if (demo.type === 'key-picker') {
    let mode = 'major';
    let keyId = demo.defaultKey || 'Eb';

    const draw = () => {
      const list = mode === 'major' ? MAJOR_KEYS : MINOR_KEYS;
      if (!list.some(k => k.id === keyId)) keyId = list[0].id;
      const kObj = getKeyById(keyId);
      const hl = keyToHighlights(kObj, { useHarmonic: false });

      box.innerHTML = `
        <div class="btn-row" style="justify-content:space-between;align-items:center;margin-bottom:8px;">
          <div class="btn-row">
            <button class="btn btn-xs ${mode === 'major' ? 'btn-primary' : 'btn-outline'}" data-m="major">12 大調 Major</button>
            <button class="btn btn-xs ${mode === 'minor' ? 'btn-primary' : 'btn-outline'}" data-m="minor">12 小調 Minor</button>
          </div>
          <button class="btn btn-xs btn-primary-soft" data-play="1">🔊 播放音階</button>
        </div>
        <div class="pill-strip" data-keys="1"></div>
        <div style="font-size:13.5px;margin-bottom:6px;">
          <strong>${kObj.name}</strong>
          ${kObj.enharmonic ? `<span class="badge-purple" style="margin-left:4px;">同音異名：${kObj.enharmonic}</span>` : ''}
          · 調號：<code>${kObj.sigCount === 0 ? '無升降' : `${kObj.sigCount}${kObj.sigType === 'sharp' ? '#' : 'b'} (${kObj.accidentals.join(', ')})`}</code>
        </div>
        <p class="muted-sm" style="margin:0 0 6px;">${kObj.visualTip}</p>
        <div class="piano-wrap" data-kb="1"></div>
        <div class="color-legend">
          <span class="legend-item"><span class="dot dot-blue"></span>主音 1 (Root)</span>
          <span class="legend-item"><span class="dot dot-teal"></span>白鍵音階（上方為音級 1–7）</span>
          <span class="legend-item"><span class="dot dot-orange"></span>黑鍵（Sharp/Flat 形狀）</span>
        </div>
      `;

      const strip = $('[data-keys="1"]', box);
      list.forEach(item => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = `chip ${item.id === keyId ? 'active' : ''}`;
        b.textContent = item.short;
        b.onclick = () => { keyId = item.id; draw(); };
        strip.appendChild(b);
      });

      $$('[data-m]', box).forEach(b => {
        b.onclick = () => { mode = b.dataset.m; draw(); };
      });

      $('[data-play="1"]', box).onclick = () => {
        audio.playScale(hl.map(x => x.midi), 230);
      };

      renderKeyboard($('[data-kb="1"]', box), {
        startMidi: 60, endMidi: 83, highlights: hl, compact: true,
        useFlats: kObj.sigType === 'flat',
        showDegrees: true
      });
    };
    draw();
  } else if (demo.type === 'harmonic-compare') {
    let keyId = demo.keyId || 'Am';
    let useHarmonic = true;
    const sampleMinors = ['Am', 'Dm', 'Gm', 'C#m', 'Em', 'Cm'];

    const draw = () => {
      const kObj = getKeyById(keyId);
      const hl = keyToHighlights(kObj, { useHarmonic });
      box.innerHTML = `
        <div class="pill-strip" data-mkeys="1"></div>
        <div class="btn-row" style="margin-bottom:8px;">
          <button class="btn btn-xs ${!useHarmonic ? 'btn-primary' : 'btn-outline'}" data-h="0">Natural Minor（自然小調）</button>
          <button class="btn btn-xs ${useHarmonic ? 'btn-primary' : 'btn-outline'}" data-h="1">Harmonic Minor（升第 7 音！）</button>
          <button class="btn btn-xs btn-primary-soft" data-play="1">🔊 聽音階</button>
          <button class="btn btn-xs btn-ext-soft" data-cadence="1">🎵 聽 ${useHarmonic ? kObj.harmonic7.dom7 : getDiatonicChords(kObj, false)[4].triad} → ${kObj.short}</button>
        </div>
        <div class="muted-sm" style="margin-bottom:6px;">
          ${useHarmonic
            ? `臨時將第 7 音升高半音成為 <span class="badge-rose">${displayNote(kObj.harmonic7.note)} (#7)</span>，形成具強烈回歸張力的 <strong>${kObj.harmonic7.dom7} → ${kObj.short}</strong>。`
            : `與 ${getKeyById(kObj.relMajor).name} 共用調號，第 7 音不臨時升高，聽感較為柔和自然。`}
        </div>
        <div class="piano-wrap" data-kb="1"></div>
      `;

      const strip = $('[data-mkeys="1"]', box);
      sampleMinors.forEach(mid => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = `chip ${mid === keyId ? 'active' : ''}`;
        b.textContent = mid;
        b.onclick = () => { keyId = mid; draw(); };
        strip.appendChild(b);
      });

      $$('[data-h]', box).forEach(b => {
        b.onclick = () => { useHarmonic = b.dataset.h === '1'; draw(); };
      });
      $('[data-play="1"]', box).onclick = () => audio.playScale(hl.map(x => x.midi), 240);
      $('[data-cadence="1"]', box).onclick = () => {
        const vSym = useHarmonic ? kObj.harmonic7.dom7 : getDiatonicChords(kObj, false)[4].triad;
        const c1 = parseChordSymbol(vSym);
        const c2 = parseChordSymbol(kObj.short);
        if (c1 && c2) audio.playProgression([c1.notes.map(n => n.midi), c2.notes.map(n => n.midi)], { stepMs: 950 });
      };

      renderKeyboard($('[data-kb="1"]', box), {
        startMidi: 60, endMidi: 83, highlights: hl, compact: true,
        useFlats: kObj.sigType === 'flat',
        showDegrees: true
      });
    };
    draw();
  } else if (demo.type === 'chord-compare') {
    let activeRoot = demo.root || 'C';
    // Build dynamic chord list when allowRootPick is true
    const getChordList = () => {
      if (!demo.allowRootPick) return demo.chords;
      return demo.chords.map(sym => {
        const p = parseChordSymbol(sym);
        return p ? `${activeRoot}${p.type.symbol}${p.bass ? '/' + p.bass : ''}` : sym;
      });
    };
    let selectedIdx = 0;
    const sampleRoots = ['C', 'D', 'Eb', 'F', 'G', 'A', 'Bb'];

    const draw = () => {
      const list = getChordList();
      const selected = list[selectedIdx] || list[0];
      const cObj = parseChordSymbol(selected);
      box.innerHTML = `
        ${demo.allowRootPick ? `
          <div class="btn-row" style="align-items:center;gap:5px;margin-bottom:8px;">
            <span class="muted-sm" style="font-weight:700;">切換根音對照：</span>
            ${sampleRoots.map(r => `<button type="button" class="btn btn-xs ${r === activeRoot ? 'btn-primary' : 'btn-outline'}" data-croot="${r}">${r}</button>`).join('')}
          </div>
        ` : ''}
        <div class="chip-wrap" data-cchips="1" style="margin-bottom:10px;"></div>
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:4px;">
          <div>
            <strong style="font-size:18px;">${cObj.symbol}</strong>
            <span class="muted-sm" style="margin-left:6px;">度數公式：<code>${cObj.type.formula}</code></span>
          </div>
          <div class="btn-row">
            <button class="btn btn-xs btn-primary-soft" data-p="block">🔊 柱式</button>
            <button class="btn btn-xs btn-outline" data-p="arp">🎵 分解</button>
          </div>
        </div>
        <div style="font-size:13px;margin-bottom:5px;">
          ${cObj.notes.map(n => {
            const cls = n.role === 'bass' ? 'badge-purple' : (n.role === 'ext' ? 'badge-orange' : 'badge-blue');
            return `<span class="${cls}" style="margin-right:4px;">${n.name} (${n.degree})</span>`;
          }).join('')}
        </div>
        <div class="semitone-bar">📏 半音距離：${cObj.bass ? `左手低音 <strong>${cObj.bass}</strong> ＋ 右手 ${cObj.type.semitoneSteps}` : cObj.type.semitoneSteps}</div>
        <p class="muted-sm" style="margin:4px 0 6px;">${cObj.bass ? `左手低音 <strong>${cObj.bass}</strong> ＋ 右手 <strong>${cObj.root}${cObj.type.symbol || ' Major'}</strong>` : cObj.type.shortDesc}</p>
        <div class="piano-wrap" data-kb="1"></div>
        <div class="color-legend">
          <span class="legend-item"><span class="dot dot-blue"></span>基礎三和弦（1-3-5）</span>
          <span class="legend-item"><span class="dot dot-orange"></span>延伸／變化音</span>
          ${cObj.bass ? '<span class="legend-item"><span class="dot dot-purple"></span>Slash 左手低音</span>' : ''}
        </div>
      `;

      $$('[data-croot]', box).forEach(b => {
        b.onclick = () => {
          activeRoot = b.dataset.croot;
          draw();
          const c = parseChordSymbol(getChordList()[selectedIdx]);
          if (c) audio.playChord(c.notes.map(n => n.midi), { arp: false });
        };
      });

      const chips = $('[data-cchips="1"]', box);
      list.forEach((sym, idx) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = `chip-chord ${idx === selectedIdx ? 'active' : ''}`;
        b.textContent = sym;
        b.onclick = () => {
          selectedIdx = idx;
          draw();
          const c = parseChordSymbol(sym);
          if (c) audio.playChord(c.notes.map(n => n.midi), { arp: false });
        };
        chips.appendChild(b);
      });

      $('[data-p="block"]', box).onclick = () => audio.playChord(cObj.notes.map(n => n.midi), { arp: false });
      $('[data-p="arp"]', box).onclick = () => audio.playChord(cObj.notes.map(n => n.midi), { arp: true });

      renderKeyboard($('[data-kb="1"]', box), {
        startMidi: 60, endMidi: 83,
        highlights: chordToHighlights(cObj),
        compact: true,
        useFlats: preferFlatsForRoot(cObj.root),
        showDegrees: true
      });
    };
    draw();
  } else if (demo.type === 'inversion-compare') {
    let inv = 0;
    const invNames = ['原位 Root', '第一轉位 1st', '第二轉位 2nd', '第三轉位 3rd'];

    const draw = () => {
      const cObj = buildChord(demo.root || 'C', demo.chordType || 'maj7', { inversion: inv });
      const maxInv = Math.min(3, cObj.type.intervals.length - 1);
      box.innerHTML = `
        <div class="btn-row" style="justify-content:space-between;align-items:center;margin-bottom:8px;">
          <div class="btn-row" style="gap:5px;">
            ${invNames.slice(0, maxInv + 1).map((lbl, idx) => `<button type="button" class="btn btn-xs ${idx === inv ? 'btn-primary' : 'btn-outline'}" data-inv="${idx}">${lbl}</button>`).join('')}
          </div>
          <button type="button" class="btn btn-xs btn-primary-soft" data-play="1">🔊 試聽轉位</button>
        </div>
        <div style="font-size:13px;margin-bottom:6px;">
          <strong>${cObj.symbol}（${invNames[inv]}）</strong>：由低至高為
          ${cObj.notes.map(n => `<span class="${n.role === 'ext' ? 'badge-orange' : 'badge-blue'}" style="margin-left:3px;">${n.name} (${n.degree})</span>`).join('')}
        </div>
        <div class="piano-wrap" data-kb="1"></div>
        <p class="muted-sm" style="margin:6px 0 0;">觀察琴鍵上的度數數字：不論哪一種轉位，組成音的度數始終是 <code>${cObj.type.formula}</code>，只是把最底部的音向上搬高一個八度！</p>
      `;

      $$('[data-inv]', box).forEach(b => {
        b.onclick = () => {
          inv = Number(b.dataset.inv);
          draw();
          const next = buildChord(demo.root || 'C', demo.chordType || 'maj7', { inversion: inv });
          audio.playChord(next.notes.map(n => n.midi), { arp: false });
        };
      });
      $('[data-play="1"]', box).onclick = () => audio.playChord(cObj.notes.map(n => n.midi), { arp: false });

      renderKeyboard($('[data-kb="1"]', box), {
        startMidi: 60, endMidi: 83,
        highlights: chordToHighlights(cObj),
        compact: true,
        useFlats: preferFlatsForRoot(cObj.root),
        showDegrees: true
      });
    };
    draw();
  } else if (demo.type === 'progression-list') {
    box.innerHTML = '';
    POP_PROGRESSIONS.forEach(prog => {
      const pCard = document.createElement('div');
      pCard.className = 'prog-card';
      pCard.innerHTML = `
        <div class="prog-head">
          <div>
            <strong>${prog.name}</strong>
            <div class="muted-sm"><code>${prog.roman}</code></div>
          </div>
          <button class="btn btn-xs btn-primary-soft" data-playprog="1">🔊 試聽</button>
        </div>
        <div class="prog-chords">
          ${prog.chordsC.map((c, i) => `<span class="prog-chord-pill" data-step="${i}">${c}</span>`).join('')}
        </div>
        <div class="muted-sm">${prog.vibe}</div>
      `;

      $('[data-playprog="1"]', pCard).onclick = () => {
        const midiLists = prog.chordsC.map(sym => {
          const parsed = parseChordSymbol(sym);
          return parsed ? parsed.notes.map(n => n.midi) : [];
        });
        const pills = $$('.prog-chord-pill', pCard);
        audio.playProgression(midiLists, {
          stepMs: 920,
          onStep: (idx) => {
            pills.forEach((p, i) => p.classList.toggle('playing', i === idx));
          }
        });
      };
      box.appendChild(pCard);
    });
  }
}

// ============================================================
// TAB 2: ⚡ 複習 (3–5 Min Dual-Track Quiz + Anti-Forgetting)
// ============================================================
function renderReviewTab(container) {
  // 1. Track Switch: Core vs Current Song Focus
  const seg = document.createElement('div');
  seg.className = 'segmented';
  seg.innerHTML = `
    <button class="seg-btn ${ui.reviewTrack === 'core' ? 'active' : ''}" data-track="core">🎯 常規基礎</button>
    <button class="seg-btn ${ui.reviewTrack === 'song' ? 'active' : ''}" data-track="song">★ 本月曲目重點</button>
  `;
  $$('[data-track]', seg).forEach(b => {
    b.onclick = () => {
      ui.reviewTrack = b.dataset.track;
      ui.currentQ = null;
      renderCurrentTab();
    };
  });
  container.appendChild(seg);

  // 2. Quiz Mode Selector
  const modeRow = document.createElement('div');
  modeRow.className = 'pill-strip';
  const modes = [
    { id: 'choice', label: '📋 選擇 / 翻牌（靜音適用）' },
    { id: 'piano',  label: '🎹 按琴鍵（圖像記位）' },
    { id: 'ear',    label: '🎧 聽力辨認（Play by Ear）' }
  ];
  modes.forEach(m => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = `chip ${ui.reviewMode === m.id ? 'active' : ''}`;
    b.textContent = m.label;
    b.onclick = () => {
      ui.reviewMode = m.id;
      ui.currentQ = null;
      renderCurrentTab();
    };
    modeRow.appendChild(b);
  });
  container.appendChild(modeRow);

  // 3. Sub-filters depending on track & mode
  if (ui.reviewMode === 'ear') {
    const earBar = document.createElement('div');
    earBar.className = 'card-subtle';
    earBar.style.marginBottom = '12px';
    earBar.innerHTML = `
      <div class="btn-row" style="justify-content:space-between;align-items:center;">
        <div class="btn-row">
          <button class="btn btn-xs ${ui.earSubMode === 'chord' ? 'btn-primary' : 'btn-outline'}" data-es="chord">和弦色彩</button>
          <button class="btn btn-xs ${ui.earSubMode === 'progression' ? 'btn-primary' : 'btn-outline'}" data-es="progression">經典級數進行</button>
        </div>
        ${ui.earSubMode === 'chord' ? `
          <select class="select" data-etier="1" style="width:auto;padding:5px 9px;font-size:12.5px;">
            <option value="lv1" ${ui.earTier === 'lv1' ? 'selected' : ''}>Lv.1 基礎色彩</option>
            <option value="lv12" ${ui.earTier === 'lv12' ? 'selected' : ''}>Lv.1 + Lv.2 七／六和弦</option>
            <option value="all" ${ui.earTier === 'all' ? 'selected' : ''}>全部 Lv.1–3</option>
          </select>
        ` : ''}
      </div>
      ${store.state.prefs.muted ? `
        <div style="margin-top:8px;display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:12.5px;color:var(--warn);">
          <span>🔇 目前處於「靜音模式」，聽力練習需要開啟聲音（建議配戴耳機或連接音響）。</span>
          <button class="btn btn-xs btn-primary" data-unmute="1">開啟聲音</button>
        </div>
      ` : ''}
    `;
    $$('[data-es]', earBar).forEach(b => {
      b.onclick = () => { ui.earSubMode = b.dataset.es; ui.currentQ = null; renderCurrentTab(); };
    });
    const etSel = $('[data-etier="1"]', earBar);
    if (etSel) etSel.onchange = () => { ui.earTier = etSel.value; ui.currentQ = null; renderCurrentTab(); };
    const unm = $('[data-unmute="1"]', earBar);
    if (unm) unm.onclick = () => { store.setMuted(false); applyPrefs(); renderCurrentTab(); };
    container.appendChild(earBar);
  } else if (ui.reviewTrack === 'core') {
    const topicBar = document.createElement('div');
    topicBar.style.display = 'flex';
    topicBar.style.alignItems = 'center';
    topicBar.style.gap = '8px';
    topicBar.style.marginBottom = '10px';

    const strip = document.createElement('div');
    strip.className = 'pill-strip';
    strip.style.marginBottom = '0';
    strip.style.flex = '1';

    const topics = [
      { id: 'all', label: '全部到期' },
      { id: 'intervals', label: '音程與半音' },
      { id: 'majorKeys', label: '12 大調 Key' },
      { id: 'minorKeys', label: '12 小調 Key' },
      { id: 'lv1', label: 'Lv.1 和弦' },
      { id: 'lv2', label: 'Lv.2 和弦' },
      { id: 'lv3', label: 'Lv.3 和弦' },
      { id: 'diatonic', label: '順階級數' },
      { id: 'theory', label: '原理與功能' },
      { id: 'lookup', label: `字典弱點 (${store.state.capturedReviewItems.length})` }
    ];
    topics.forEach(t => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = `chip ${ui.reviewTopic === t.id ? 'active' : ''}`;
      b.textContent = t.label;
      b.onclick = () => { ui.reviewTopic = t.id; ui.currentQ = null; renderCurrentTab(); };
      strip.appendChild(b);
    });

    const ovBtn = document.createElement('button');
    ovBtn.type = 'button';
    ovBtn.className = 'btn btn-xs btn-secondary';
    ovBtn.style.flexShrink = '0';
    ovBtn.textContent = '📊 熟練度';
    ovBtn.onclick = openMasteryOverviewModal;

    topicBar.append(strip, ovBtn);
    container.appendChild(topicBar);
  } else {
    const focusSongs = store.state.songs.filter(s => s.isCurrentFocus);
    const info = document.createElement('div');
    info.className = 'card-subtle';
    info.style.marginBottom = '12px';
    if (focusSongs.length === 0) {
      info.innerHTML = `
        <div style="text-align:center;padding:8px 4px;">
          <p style="margin:0 0 8px;font-weight:700;">尚未設定「★ 本月重點曲目」</p>
          <p class="muted-sm" style="margin:0 0 10px;">請前往「🎵 曲目」為目前練習中的歌曲點亮 <strong>★ 本月重點</strong>，系統即會自動依據該曲目的調性與重點和弦出題。</p>
          <button class="btn btn-sm btn-primary" data-gosongs="1">前往「🎵 曲目」設定</button>
        </div>
      `;
      $('[data-gosongs="1"]', info).onclick = () => switchTab('songs');
      container.appendChild(info);
      return;
    } else {
      info.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
          <div style="font-size:13px;">
            <strong>🎯 針對出題中：</strong>
            ${focusSongs.map(s => `<span class="badge-blue" style="margin-right:4px;">${escapeHtml(s.title)} (${s.key})</span>`).join('')}
          </div>
          <button class="btn btn-xs btn-outline" data-gosongs="1">更改重點</button>
        </div>
      `;
      $('[data-gosongs="1"]', info).onclick = () => switchTab('songs');
      container.appendChild(info);
    }
  }

  // 4. Generate Question if needed
  if (!ui.currentQ) {
    ui.currentQ = generateQuizQuestion();
    ui.qAnswered = false;
    ui.qSelectedOption = null;
    ui.qPianoSelectedPcs = new Set();
    ui.qResultCorrect = false;
  }

  const q = ui.currentQ;
  if (!q) {
    const empty = document.createElement('div');
    empty.className = 'card empty-state';
    empty.innerHTML = `
      <div class="empty-icon">✨</div>
      <p style="font-weight:700;margin:0 0 6px;">這個分類暫時沒有題目</p>
      <p class="muted-sm" style="margin:0 0 12px;">在「🎹 字典」查詢和弦時點選「加入複習重點」，或切換回「全部到期」繼續練習。</p>
      <button class="btn btn-sm btn-primary" data-reset="1">切換回「全部到期」</button>
    `;
    $('[data-reset="1"]', empty).onclick = () => { ui.reviewTopic = 'all'; ui.currentQ = null; renderCurrentTab(); };
    container.appendChild(empty);
    return;
  }

  // 5. Render Quiz Card
  const card = document.createElement('div');
  card.className = 'card';

  const curMastery = store.getMastery(q.itemId);
  const masteryPill = curMastery
    ? `<span style="font-size:12px;color:var(--text-3);margin-left:6px;">${MASTERY_LEVELS[curMastery.level].icon} ${MASTERY_LEVELS[curMastery.level].label}</span>`
    : `<span style="font-size:12px;color:var(--text-3);margin-left:6px;">新題目</span>`;

  card.innerHTML = `
    <div class="quiz-question-box">
      <div><span class="quiz-tag">${q.badge}</span>${masteryPill}</div>
      <h2 class="quiz-prompt">${q.prompt}</h2>
      <p class="quiz-sub">${q.sub}</p>
      <div data-qbody="1"></div>
      <div data-qfeedback="1"></div>
    </div>
  `;

  const qBody = $('[data-qbody="1"]', card);
  const qFb = $('[data-qfeedback="1"]', card);

  if (q.mode === 'ear') {
    renderEarQuizBody(qBody, q);
  } else if (q.mode === 'choice') {
    renderChoiceQuizBody(qBody, q);
  } else if (q.mode === 'piano') {
    renderPianoQuizBody(qBody, q);
  }

  if (ui.qAnswered) {
    renderQuizFeedback(qFb, q);
  }

  container.appendChild(card);
}

function renderChoiceQuizBody(qBody, q) {
  const grid = document.createElement('div');
  grid.className = `quiz-options-grid ${q.singleCol ? 'single-col' : ''}`;
  q.options.forEach(opt => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'quiz-opt';
    btn.textContent = opt.label;
    if (ui.qAnswered) {
      btn.disabled = true;
      if (opt.value === q.correctValue) btn.classList.add('is-correct');
      else if (opt.value === ui.qSelectedOption) btn.classList.add('is-wrong');
    }
    btn.onclick = () => {
      if (ui.qAnswered) return;
      ui.qAnswered = true;
      ui.qSelectedOption = opt.value;
      ui.qResultCorrect = opt.value === q.correctValue;
      if (!store.getMastery(q.itemId)) {
        store.setMastery(q.itemId, ui.qResultCorrect ? 'learning' : 'unsteady', { label: q.itemLabel, category: q.category });
      }
      if (q.playOnReveal) q.playOnReveal();
      renderCurrentTab();
    };
    grid.appendChild(btn);
  });
  qBody.appendChild(grid);
}

function renderPianoQuizBody(qBody, q) {
  const wrap = document.createElement('div');
  wrap.className = 'piano-wrap';
  qBody.appendChild(wrap);

  let highlights = [];
  if (!ui.qAnswered) {
    // Optional anchor highlight (e.g., Interval question shows exact C4..A4 root as reference)
    if (q.anchorHighlight && !ui.qPianoSelectedPcs.has(q.anchorHighlight.midi % 12)) {
      highlights.push({ midi: q.anchorHighlight.midi, role: 'root', label: q.anchorHighlight.label, degree: '1' });
    }
    ui.qPianoSelectedPcs.forEach(pc => {
      highlights.push({ pc, role: 'selected', label: pcToName(pc, q.useFlats) });
    });
  } else {
    const targetSet = new Set(q.targetPcs);
    ui.qPianoSelectedPcs.forEach(pc => {
      highlights.push({
        pc,
        role: targetSet.has(pc) ? 'correct' : 'wrong',
        label: pcToName(pc, q.useFlats)
      });
    });
    q.targetPcs.forEach(pc => {
      if (!ui.qPianoSelectedPcs.has(pc)) {
        highlights.push({ pc, role: 'missed', label: pcToName(pc, q.useFlats) });
      }
    });
  }

  renderKeyboard(wrap, {
    startMidi: 60,
    endMidi: 83, // Clean 2 octaves starting at C4!
    highlights,
    matchByPc: true,
    useFlats: q.useFlats,
    interactive: !ui.qAnswered,
    playOnClick: true,
    showDegrees: Boolean(q.anchorHighlight && !ui.qAnswered),
    onKeyClick: (midi, pc) => {
      if (ui.qAnswered) return;
      if (ui.qPianoSelectedPcs.has(pc)) ui.qPianoSelectedPcs.delete(pc);
      else ui.qPianoSelectedPcs.add(pc);
      renderCurrentTab();
    }
  });

  if (!ui.qAnswered) {
    const pickedNames = Array.from(ui.qPianoSelectedPcs).map(pc => pcToName(pc, q.useFlats));
    const ctrl = document.createElement('div');
    ctrl.style.marginTop = '10px';
    ctrl.innerHTML = `
      <div class="muted-sm" style="margin-bottom:8px;">已點選（${pickedNames.length} 個）：${pickedNames.length ? `<code>${pickedNames.join(' · ')}</code>` : '請點按上方琴鍵'}</div>
      <div class="btn-row" style="justify-content:center;">
        <button class="btn btn-sm btn-outline" data-clear="1">清除重選</button>
        <button class="btn btn-sm btn-primary" data-submit="1" ${pickedNames.length === 0 ? 'disabled' : ''}>提交答案</button>
      </div>
    `;
    $('[data-clear="1"]', ctrl).onclick = () => {
      ui.qPianoSelectedPcs.clear();
      renderCurrentTab();
    };
    $('[data-submit="1"]', ctrl).onclick = () => {
      ui.qAnswered = true;
      const targetSet = new Set(q.targetPcs);
      const exact = targetSet.size === ui.qPianoSelectedPcs.size &&
        Array.from(targetSet).every(pc => ui.qPianoSelectedPcs.has(pc));
      ui.qResultCorrect = exact;
      if (!store.getMastery(q.itemId)) {
        store.setMastery(q.itemId, exact ? 'learning' : 'unsteady', { label: q.itemLabel, category: q.category });
      }
      if (q.playOnReveal) q.playOnReveal();
      renderCurrentTab();
    };
    qBody.appendChild(ctrl);
  }
}

function renderEarQuizBody(qBody, q) {
  const playBox = document.createElement('div');
  playBox.className = 'btn-row';
  playBox.style.justifyContent = 'center';
  playBox.style.marginBottom = '12px';
  playBox.innerHTML = `
    <button class="btn btn-primary" data-earplay="1">🔊 播放題目聲音</button>
    ${q.playArp ? '<button class="btn btn-outline" data-eararp="1">🎵 慢速分解播放</button>' : ''}
  `;
  $('[data-earplay="1"]', playBox).onclick = () => {
    if (store.state.prefs.muted) {
      showToast('目前為靜音模式，請先點按右上角開啟聲音 🔊');
      return;
    }
    q.playPrompt();
  };
  const arpBtn = $('[data-eararp="1"]', playBox);
  if (arpBtn) arpBtn.onclick = () => {
    if (store.state.prefs.muted) {
      showToast('目前為靜音模式，請先點按右上角開啟聲音 🔊');
      return;
    }
    q.playArp();
  };
  qBody.appendChild(playBox);
  renderChoiceQuizBody(qBody, q);
}

function renderQuizFeedback(qFb, q) {
  const curLevel = store.getMastery(q.itemId)?.level || (ui.qResultCorrect ? 'learning' : 'unsteady');

  qFb.innerHTML = `
    <div class="quiz-feedback">
      <div style="font-weight:800;font-size:15px;margin-bottom:4px;color:${ui.qResultCorrect ? 'var(--success)' : 'var(--danger)'};">
        ${ui.qResultCorrect ? '✅ 答對了！' : '💡 差一點，看看規律再記一次：'}
      </div>
      <div style="font-size:13.5px;margin-bottom:8px;">${q.explanation}</div>
      ${q.revealHighlights ? `<div class="piano-wrap" data-revkb="1"></div>` : ''}
      <div style="font-size:12px;font-weight:700;color:var(--text-2);margin-top:8px;">你覺得這個知識點掌握得如何？（將決定下次複習頻率）</div>
      <div class="mastery-bar">
        ${Object.values(MASTERY_LEVELS).map(m => `
          <button type="button" class="mastery-btn ${curLevel === m.id ? 'active-' + m.id : ''}" data-rate="${m.id}">
            <span>${m.icon} ${m.label}</span>
            <small>${m.desc}</small>
          </button>
        `).join('')}
      </div>
      <div class="btn-row" style="justify-content:space-between;margin-top:10px;">
        <button type="button" class="btn btn-sm btn-ext-soft" data-addtry="1">📌 加入待試彈</button>
        <button type="button" class="btn btn-sm btn-primary" data-next="1">下一題 →</button>
      </div>
    </div>
  `;

  if (q.revealHighlights) {
    renderKeyboard($('[data-revkb="1"]', qFb), {
      startMidi: 60, endMidi: 83,
      highlights: q.revealHighlights,
      compact: true,
      useFlats: q.useFlats,
      showDegrees: true
    });
  }

  $$('[data-rate]', qFb).forEach(btn => {
    btn.onclick = () => {
      const lv = btn.dataset.rate;
      store.setMastery(q.itemId, lv, { label: q.itemLabel, category: q.category });
      showToast(`已標記為「${MASTERY_LEVELS[lv].icon} ${MASTERY_LEVELS[lv].label}」（${MASTERY_LEVELS[lv].desc}）`);
      renderCurrentTab();
    };
  });

  $('[data-addtry="1"]', qFb).onclick = () => {
    const added = store.addToTryQueue({
      title: q.tryTitle || `在鋼琴上試彈：${q.itemLabel}`,
      hint: q.tryHint || stripHtml(q.explanation),
      source: '來自複習',
      chord: q.tryChord || '',
      keyId: q.tryKeyId || ''
    });
    showToast(added ? '已加入「📌 待試彈」暫存清單！' : '此項目已在待試彈清單中');
  };

  $('[data-next="1"]', qFb).onclick = () => {
    ui.currentQ = null;
    renderCurrentTab();
  };
}

// ---- Quiz Question Generator (Weighted by Anti-Forgetting Due Status) ----
function generateQuizQuestion() {
  if (ui.reviewMode === 'ear') {
    return generateEarQuestion();
  }

  let pool = [];
  if (ui.reviewTrack === 'song') {
    pool = buildCurrentSongPool();
  } else {
    pool = buildCorePool(ui.reviewTopic);
  }
  if (!pool.length) return null;

  const scored = pool.map(item => {
    const m = store.getMastery(item.itemId);
    let weight = 3;
    if (!m) weight = 4;
    else if (m.level === 'unsteady') weight = 7;
    else if (store.isDue(item.itemId)) weight = 5;
    else if (m.level === 'mastered') weight = 1;
    else weight = 2;
    return { item, weight };
  });

  const chosen = weightedPick(scored);
  return materializeQuestion(chosen, ui.reviewMode);
}

function buildCorePool(topic) {
  const items = [];
  const addIntervals = () => {
    const roots = ['C', 'D', 'Eb', 'F', 'G', 'A'];
    INTERVALS.forEach(iv => {
      const root = roots[Math.floor(Math.random() * roots.length)];
      items.push({
        kind: 'interval', interval: iv, root,
        itemId: `iv:${iv.degree}`, itemLabel: `音程 ${iv.name}`, category: 'intervals'
      });
    });
  };
  const addMajorKeys = () => MAJOR_KEYS.forEach(k => items.push({ kind: 'key', keyObj: k, itemId: `key:${k.id}`, itemLabel: k.name, category: 'majorKeys' }));
  const addMinorKeys = () => MINOR_KEYS.forEach(k => items.push({ kind: 'key', keyObj: k, itemId: `key:${k.id}`, itemLabel: k.name, category: 'minorKeys' }));
  const addChordTier = (tier) => {
    const roots = ['C', 'G', 'D', 'A', 'E', 'F', 'Bb', 'Eb', 'Ab', 'Db', 'F#', 'B'];
    CHORD_TYPES.filter(c => c.tier === tier).forEach(ct => {
      const root = roots[Math.floor(Math.random() * roots.length)];
      items.push({
        kind: 'chord', root, typeId: ct.id,
        itemId: `chord:${ct.id}`, itemLabel: `${ct.label} 和弦`, category: `lv${tier}`
      });
    });
  };
  const addDiatonic = () => {
    const keys = MAJOR_KEYS.filter(k => k.sigCount <= 5);
    keys.forEach(k => items.push({ kind: 'diatonic', keyObj: k, itemId: `dia:${k.id}`, itemLabel: `${k.name} 順階和弦`, category: 'diatonic' }));
  };
  const addTheory = () => {
    THEORY_CONCEPT_QUIZ.forEach(c => {
      items.push({
        kind: 'concept', concept: c,
        itemId: c.id, itemLabel: c.prompt.slice(0, 18), category: 'theory'
      });
    });
  };
  const addLookups = () => {
    store.state.capturedReviewItems.forEach(cap => {
      if (cap.kind === 'key') {
        const k = getKeyById(cap.id);
        items.push({ kind: 'key', keyObj: k, itemId: cap.key, itemLabel: cap.label, category: 'lookup' });
      } else {
        const parsed = parseChordSymbol(cap.id);
        if (parsed) {
          items.push({
            kind: 'exactChord', chordObj: parsed,
            itemId: cap.key, itemLabel: parsed.symbol, category: 'lookup'
          });
        }
      }
    });
  };

  if (topic === 'intervals') addIntervals();
  else if (topic === 'majorKeys') addMajorKeys();
  else if (topic === 'minorKeys') addMinorKeys();
  else if (topic === 'lv1') addChordTier(1);
  else if (topic === 'lv2') addChordTier(2);
  else if (topic === 'lv3') addChordTier(3);
  else if (topic === 'diatonic') addDiatonic();
  else if (topic === 'theory') addTheory();
  else if (topic === 'lookup') addLookups();
  else {
    addIntervals();
    addMajorKeys();
    addMinorKeys();
    addChordTier(1);
    addChordTier(2);
    addChordTier(3);
    addDiatonic();
    if (ui.reviewMode === 'choice') addTheory();
    addLookups();
  }
  return items;
}

function buildCurrentSongPool() {
  const focusSongs = store.state.songs.filter(s => s.isCurrentFocus);
  const items = [];
  focusSongs.forEach(song => {
    const kObj = getKeyById(song.key);
    items.push({
      kind: 'key', keyObj: kObj,
      itemId: `key:${kObj.id}`, itemLabel: `${kObj.name}（${song.title}）`,
      category: 'song', songTitle: song.title
    });
    items.push({
      kind: 'diatonic', keyObj: kObj,
      itemId: `dia:${kObj.id}`, itemLabel: `${kObj.name} 順階（${song.title}）`,
      category: 'song', songTitle: song.title
    });
    (song.focusChords || []).forEach(sym => {
      const parsed = parseChordSymbol(sym);
      if (parsed) {
        items.push({
          kind: 'exactChord', chordObj: parsed,
          itemId: `songchord:${parsed.symbol}`, itemLabel: parsed.symbol,
          category: 'song', songTitle: song.title
        });
      }
    });
  });
  return items;
}

function materializeQuestion(entry, mode) {
  const songPrefix = entry.songTitle ? `★ ${entry.songTitle} · ` : '';

  // 0. Concept / "Why?" Theory Question
  if (entry.kind === 'concept') {
    const c = entry.concept;
    const options = shuffle(c.options).map(v => ({ label: v, value: v }));
    return {
      mode: 'choice',
      singleCol: true,
      badge: `🧠 ${c.topic}`,
      prompt: c.prompt,
      sub: c.sub,
      options,
      correctValue: c.correct,
      useFlats: false,
      itemId: entry.itemId,
      itemLabel: entry.itemLabel,
      category: entry.category,
      explanation: c.explanation,
      tryTitle: `在鋼琴上驗證原理：${c.prompt.slice(0, 22)}`
    };
  }

  // 1. Interval & Semitone Question (Lesson 1)
  if (entry.kind === 'interval') {
    const iv = entry.interval;
    const rootStr = entry.root;
    const rootPc = NOTE_TO_PC[rootStr];
    const rootMidi = 60 + rootPc;
    const targetMidi = rootMidi + iv.semis;
    const targetPc = targetMidi % 12;
    const useFlats = preferFlatsForRoot(rootStr) || iv.degree.startsWith('b');
    const targetName = pcToName(targetPc, useFlats);
    const hl = [
      { midi: rootMidi, pc: rootPc, role: 'root', label: rootStr, degree: '1' },
      { midi: targetMidi, pc: targetPc, role: 'ext', label: targetName, degree: iv.degree }
    ];

    if (mode === 'piano') {
      return {
        mode: 'piano',
        badge: '📏 音程與半音點鍵',
        prompt: `從 ${rootStr} 出發，請點出「${iv.name}（度數 ${iv.degree}）」的目標音（1 個音）`,
        sub: `提示：從 ${rootStr} 往右數 ${iv.semis} 個半音（起點算 0，跨一格算 1）`,
        targetPcs: [targetPc],
        anchorHighlight: { midi: rootMidi, pc: rootPc, role: 'root', label: rootStr },
        useFlats,
        itemId: entry.itemId,
        itemLabel: entry.itemLabel,
        category: entry.category,
        explanation: `從 <strong>${rootStr} (1)</strong> 往上 <strong>${iv.semis} 個半音</strong>就是 <strong>${targetName} (${iv.degree})</strong>。${iv.tip}`,
        revealHighlights: hl,
        playOnReveal: () => audio.playScale([rootMidi, targetMidi], 300),
        tryTitle: `在鋼琴上練習從 ${rootStr} 找 ${iv.name} (${targetName})`,
        tryHint: iv.tip
      };
    }

    const askSemis = Math.random() < 0.5;
    if (askSemis) {
      const correctStr = `${iv.semis} 個半音`;
      const wrongSemis = shuffle(INTERVALS.filter(x => x.semis !== iv.semis)).slice(0, 3).map(x => `${x.semis} 個半音`);
      const options = shuffle([correctStr, ...wrongSemis]).map(v => ({ label: v, value: v }));
      return {
        mode: 'choice',
        badge: '📏 音程與半音距離',
        prompt: `「${iv.name}（度數 ${iv.degree}）」相隔幾個半音？`,
        sub: `可試著在腦中以 C4 為起點推算到 ${pcToName(iv.semis % 12, iv.degree.startsWith('b'))}`,
        options,
        correctValue: correctStr,
        useFlats,
        itemId: entry.itemId,
        itemLabel: entry.itemLabel,
        category: entry.category,
        explanation: `<strong>${iv.name}</strong> ＝ <code>＋${iv.semis} 個半音</code>（例如 ${rootStr} → ${targetName}）。${iv.tip}`,
        revealHighlights: hl,
        playOnReveal: () => audio.playScale([rootMidi, targetMidi], 300)
      };
    } else {
      const correctStr = targetName;
      const otherPcs = shuffle([0,1,2,3,4,5,6,7,8,9,10,11].filter(p => p !== targetPc && p !== rootPc)).slice(0, 3);
      const options = shuffle([correctStr, ...otherPcs.map(p => pcToName(p, useFlats))]).map(v => ({ label: v, value: v }));
      return {
        mode: 'choice',
        badge: '📏 音程推算',
        prompt: `從 ${rootStr} 往上「${iv.name}（＋${iv.semis} 半音，度數 ${iv.degree}）」是哪一個音？`,
        sub: '記住起點算 0，往右跨出一格才算 +1',
        options,
        correctValue: correctStr,
        useFlats,
        itemId: entry.itemId,
        itemLabel: entry.itemLabel,
        category: entry.category,
        explanation: `${rootStr} 往上 ${iv.semis} 個半音是 <strong>${targetName} (${iv.degree})</strong>。${iv.tip}`,
        revealHighlights: hl,
        playOnReveal: () => audio.playScale([rootMidi, targetMidi], 300)
      };
    }
  }

  // 2. Keys (Major / Minor / Relative / Harmonic)
  if (entry.kind === 'key') {
    const k = entry.keyObj;
    const isMinor = k.mode === 'minor';
    const hl = keyToHighlights(k, { useHarmonic: false });
    const blackPcsInKey = k.scale.map(n => NOTE_TO_PC[n]).filter(pc => BLACK_PCS.has(pc));

    if (mode === 'piano') {
      if (blackPcsInKey.length > 0) {
        const blackNames = k.scale.filter(n => BLACK_PCS.has(NOTE_TO_PC[n]));
        return {
          mode: 'piano',
          badge: `${songPrefix}${isMinor ? '12 小調 Key 圖像' : '12 大調 Key 圖像'}`,
          prompt: `請點出 ${k.name} 會用到的全部黑鍵（${blackPcsInKey.length} 個）`,
          sub: isMinor ? `提示：回想它的關係大調 ${getKeyById(k.relMajor).name}` : '利用黑鍵幾何形狀回想一下',
          targetPcs: blackPcsInKey,
          useFlats: k.sigType === 'flat',
          itemId: entry.itemId,
          itemLabel: entry.itemLabel,
          category: entry.category,
          explanation: `<strong>${k.name}</strong> 的黑鍵為 <code>${blackNames.join(' · ')}</code>（完整調號：${k.sigCount}${k.sigType === 'sharp' ? '#' : 'b'}）。${k.visualTip}`,
          revealHighlights: hl,
          playOnReveal: () => audio.playScale(hl.map(x => x.midi), 210),
          tryTitle: `在鋼琴上雙手熟悉 ${k.name} 的黑鍵形狀`,
          tryHint: k.visualTip,
          tryKeyId: k.id
        };
      } else {
        if (isMinor) {
          return {
            mode: 'piano',
            badge: `${songPrefix}Harmonic Minor`,
            prompt: `A Minor 沒有升降記號，但 Harmonic Minor 會臨時升高哪一個黑鍵？`,
            sub: '點出構成 E7 導音引力的那 1 個音',
            targetPcs: [8],
            useFlats: false,
            itemId: entry.itemId,
            itemLabel: entry.itemLabel,
            category: entry.category,
            explanation: `A Harmonic Minor 會臨時將第 7 音 G 升高半音成為 <strong>G# (#7)</strong>，形成具強烈回歸引力的 <code>E7 → Am</code>。`,
            revealHighlights: keyToHighlights(k, { useHarmonic: true }),
            playOnReveal: () => audio.playScale(keyToHighlights(k, { useHarmonic: true }).map(x => x.midi), 220),
            tryTitle: `在鋼琴上試彈 A Harmonic Minor（留意 G# 導音）`,
            tryKeyId: 'Am'
          };
        } else {
          const cObj = buildChord('C', 'maj');
          return {
            mode: 'piano',
            badge: `${songPrefix}C Major`,
            prompt: `C Major 有 0 個黑鍵！請點出 C Major 主和弦 (1-3-5)`,
            sub: '熱身題：點出 C、E、G',
            targetPcs: [0, 4, 7],
            useFlats: false,
            itemId: entry.itemId,
            itemLabel: entry.itemLabel,
            category: entry.category,
            explanation: `C Major 全部為白鍵（0 個升降記號），關係小調為 <strong>A Minor</strong>。`,
            revealHighlights: chordToHighlights(cObj),
            playOnReveal: () => audio.playChord(cObj.notes.map(n => n.midi)),
            tryKeyId: 'C'
          };
        }
      }
    }

    const askType = isMinor
      ? pickRandom(['sig', 'rel', 'h7'])
      : pickRandom(['sig', 'rel']);

    if (askType === 'sig') {
      const correctStr = k.sigCount === 0
        ? '無升降記號 (0)'
        : `${k.sigCount}${k.sigType === 'sharp' ? '#' : 'b'}（${k.accidentals.join(', ')}）`;
      const distractors = shuffle(MAJOR_KEYS.filter(x => x.id !== (isMinor ? k.relMajor : k.id)))
        .slice(0, 3)
        .map(x => x.sigCount === 0
          ? '無升降記號 (0)'
          : `${x.sigCount}${x.sigType === 'sharp' ? '#' : 'b'}（${x.accidentals.join(', ')}）`);
      const options = shuffle([correctStr, ...distractors]).map(v => ({ label: v, value: v }));
      return {
        mode: 'choice',
        singleCol: true,
        badge: `${songPrefix}調號記憶`,
        prompt: `${k.name} 包含哪幾個 Sharp / Flat？`,
        sub: isMinor ? '提示：可由它的關係大調推算' : '回想琴鍵上的黑鍵幾何形狀',
        options,
        correctValue: correctStr,
        useFlats: k.sigType === 'flat',
        itemId: entry.itemId,
        itemLabel: entry.itemLabel,
        category: entry.category,
        explanation: `<strong>${k.name}</strong>：<code>${correctStr}</code>。${k.visualTip}`,
        revealHighlights: hl,
        playOnReveal: () => audio.playScale(hl.map(x => x.midi), 200),
        tryTitle: `在鋼琴上試彈一次 ${k.name} 音階`,
        tryKeyId: k.id
      };
    } else if (askType === 'rel') {
      const correctStr = isMinor ? getKeyById(k.relMajor).name : getKeyById(k.relMinor).name;
      const otherList = isMinor ? MAJOR_KEYS : MINOR_KEYS;
      const distractors = shuffle(otherList.filter(x => x.name !== correctStr)).slice(0, 3).map(x => x.name);
      const options = shuffle([correctStr, ...distractors]).map(v => ({ label: v, value: v }));
      return {
        mode: 'choice',
        badge: `${songPrefix}關係大小調`,
        prompt: `${k.name} 的關係${isMinor ? '大調 (Relative Major)' : '小調 (Relative Minor)'} 是哪一個？`,
        sub: isMinor ? '由小調主音往右數 3 個半音' : '由大調主音往左退 3 個半音',
        options,
        correctValue: correctStr,
        useFlats: k.sigType === 'flat',
        itemId: entry.itemId,
        itemLabel: entry.itemLabel,
        category: entry.category,
        explanation: `<strong>${k.name} ↔ ${correctStr}</strong> 共用同一套調號（${k.sigCount === 0 ? '0 個升降記號' : k.accidentals.join(', ')}）。`,
        revealHighlights: hl,
        tryKeyId: k.id
      };
    } else {
      const correctStr = `${displayNote(k.harmonic7.note)}（構成 ${k.harmonic7.dom7}）`;
      const wrongNotes = shuffle(k.scale.slice(1, 6)).slice(0, 3).map(n => `${n}`);
      const options = shuffle([correctStr, ...wrongNotes]).map(v => ({ label: v, value: v }));
      return {
        mode: 'choice',
        badge: `${songPrefix}Harmonic Minor`,
        prompt: `${k.name} 使用 Harmonic Minor 時，會臨時將第 7 音升高為哪一個音？`,
        sub: '回想它的屬七和弦 V7 中哪一個音被升高半音',
        options,
        correctValue: correctStr,
        useFlats: k.sigType === 'flat',
        itemId: entry.itemId,
        itemLabel: entry.itemLabel,
        category: entry.category,
        explanation: `${k.name} 的 Harmonic Minor 將第 7 音升高為 <strong>${displayNote(k.harmonic7.note)}</strong>，形成張力強烈的 <code>${k.harmonic7.dom7} → ${k.short}</code>。`,
        revealHighlights: keyToHighlights(k, { useHarmonic: true }),
        playOnReveal: () => audio.playScale(keyToHighlights(k, { useHarmonic: true }).map(x => x.midi), 220),
        tryTitle: `在鋼琴上試彈 ${k.harmonic7.dom7} → ${k.short} 感受導音引力`,
        tryKeyId: k.id
      };
    }
  }

  // 3. Diatonic Chords
  if (entry.kind === 'diatonic') {
    const k = entry.keyObj;
    const dia = getDiatonicChords(k, false);
    const degIdx = pickRandom([1, 2, 3, 4, 5]);
    const target = dia[degIdx];
    const parsedTarget = parseChordSymbol(target.seventh) || parseChordSymbol(target.triad);

    if (mode === 'piano' && parsedTarget) {
      return {
        mode: 'piano',
        badge: `${songPrefix}順階和弦實戰`,
        prompt: `在 ${k.name} 中，請點出第 ${target.degree} 級和弦「${target.roman}」（${target.triad}）的組成音`,
        sub: `提示：${k.name} 調號為 ${k.sigCount === 0 ? '無升降記號' : k.accidentals.join(', ')}`,
        targetPcs: [...new Set(parseChordSymbol(target.triad).notes.map(n => n.pc))],
        useFlats: k.sigType === 'flat',
        itemId: entry.itemId,
        itemLabel: entry.itemLabel,
        category: entry.category,
        explanation: `${k.name} 第 ${target.degree} 級（${target.roman} · ${target.func}）為 <strong>${target.triad}</strong>（七和弦版：<code>${target.seventh}</code>）。`,
        revealHighlights: chordToHighlights(parseChordSymbol(target.triad)),
        playOnReveal: () => audio.playChord(parseChordSymbol(target.triad).notes.map(n => n.midi)),
        tryTitle: `在鋼琴上試彈 ${k.name} 順階進行（I → IV → V → vi）`,
        tryKeyId: k.id
      };
    }

    const correctStr = `${target.triad}（七和弦：${target.seventh}）`;
    const wrongChords = shuffle(dia.filter((_, i) => i !== degIdx)).slice(0, 3)
      .map(d => `${d.triad}（七和弦：${d.seventh}）`);
    const options = shuffle([correctStr, ...wrongChords]).map(v => ({ label: v, value: v }));
    return {
      mode: 'choice',
      singleCol: true,
      badge: `${songPrefix}順階級數`,
      prompt: `在 ${k.name} 中，第 ${target.degree} 級（${target.roman}）順階和弦是哪一個？`,
      sub: '大調固定規律：1,4,5 大｜2,3,6 小｜7 半減',
      options,
      correctValue: correctStr,
      useFlats: k.sigType === 'flat',
      itemId: entry.itemId,
      itemLabel: entry.itemLabel,
      category: entry.category,
      explanation: `${k.name} 順階第 ${target.degree} 級（${target.roman} · ${target.func}）為 <strong>${target.triad}</strong>（七和弦版：<code>${target.seventh}</code>）。`,
      revealHighlights: parsedTarget ? chordToHighlights(parsedTarget) : null,
      playOnReveal: () => parsedTarget && audio.playChord(parsedTarget.notes.map(n => n.midi)),
      tryKeyId: k.id
    };
  }

  // 4. Chord or Exact Chord (including Slash Chords)
  const cObj = entry.kind === 'exactChord'
    ? entry.chordObj
    : buildChord(entry.root, entry.typeId);

  const uniquePcs = [...new Set(cObj.notes.map(n => n.pc))];
  const noteNamesStr = cObj.notes.map(n => n.role === 'bass' ? `[左手低音 ${n.name}]` : `${n.name}(${n.degree})`).join(' - ');

  if (mode === 'piano') {
    return {
      mode: 'piano',
      badge: `${songPrefix}和弦點鍵（Lv.${cObj.type.tier}）`,
      prompt: `請在琴鍵上點出 ${cObj.symbol} 的全部組成音（${uniquePcs.length} 個音）`,
      sub: cObj.bass ? `Slash Chord：右手 ${cObj.root}${cObj.type.symbol || ' Major'} ＋ 左手低音 ${cObj.bass}` : `先定位熟悉的 ${cObj.root} 三和弦，再加入或調整色彩音`,
      targetPcs: uniquePcs,
      useFlats: preferFlatsForRoot(cObj.root),
      itemId: entry.itemId,
      itemLabel: entry.itemLabel,
      category: entry.category,
      explanation: `<strong>${cObj.symbol}</strong>（公式 <code>${cObj.type.formula}</code>）組成音：<code>${noteNamesStr}</code>。<br>${cObj.type.semitoneSteps}<br>${cObj.type.shortDesc}`,
      revealHighlights: chordToHighlights(cObj),
      playOnReveal: () => audio.playChord(cObj.notes.map(n => n.midi), { arp: false }),
      tryTitle: `在鋼琴上熟悉 ${cObj.symbol} 的手型與轉位`,
      tryHint: `${cObj.type.formula}｜${cObj.type.semitoneSteps}`,
      tryChord: cObj.symbol
    };
  }

  // Choice mode for Chords
  const askNotes = Math.random() < 0.55 || !!cObj.bass;
  if (askNotes) {
    const correctStr = cObj.notes.map(n => n.name).join(' - ');
    const otherTypes = shuffle(CHORD_TYPES.filter(t => t.id !== cObj.type.id)).slice(0, 3);
    const distractors = otherTypes.map(t => buildChord(cObj.root, t.id, { bassStr: cObj.bass }).notes.map(n => n.name).join(' - '));
    const options = shuffle([correctStr, ...distractors]).map(v => ({ label: v, value: v }));
    return {
      mode: 'choice',
      badge: `${songPrefix}和弦組成（Lv.${cObj.type.tier}）`,
      prompt: `${cObj.symbol} 由哪幾個音組成？`,
      sub: cObj.bass ? '留意斜線後方為左手低音' : `從 ${cObj.root} 的 1-3-5 推導而出`,
      options,
      correctValue: correctStr,
      useFlats: preferFlatsForRoot(cObj.root),
      itemId: entry.itemId,
      itemLabel: entry.itemLabel,
      category: entry.category,
      explanation: `<strong>${cObj.symbol}</strong> 公式：<code>${cObj.type.formula}</code> → <code>${noteNamesStr}</code>。<br>${cObj.type.semitoneSteps}`,
      revealHighlights: chordToHighlights(cObj),
      playOnReveal: () => audio.playChord(cObj.notes.map(n => n.midi)),
      tryTitle: `在鋼琴上試按 ${cObj.symbol}`,
      tryChord: cObj.symbol
    };
  } else {
    const correctStr = cObj.type.formula;
    const distractors = shuffle(CHORD_TYPES.filter(t => t.formula !== correctStr)).slice(0, 3).map(t => t.formula);
    const options = shuffle([correctStr, ...distractors]).map(v => ({ label: v, value: v }));
    return {
      mode: 'choice',
      badge: `${songPrefix}和弦公式（Lv.${cObj.type.tier}）`,
      prompt: `「${cObj.type.label}」和弦的度數公式是什麼？`,
      sub: `例如 ${cObj.symbol}：${cObj.type.feel}`,
      options,
      correctValue: correctStr,
      useFlats: preferFlatsForRoot(cObj.root),
      itemId: entry.itemId,
      itemLabel: entry.itemLabel,
      category: entry.category,
      explanation: `<strong>${cObj.type.label}</strong>＝<code>${correctStr}</code>（${cObj.symbol} = ${noteNamesStr}）。${cObj.type.semitoneSteps}`,
      revealHighlights: chordToHighlights(cObj),
      playOnReveal: () => audio.playChord(cObj.notes.map(n => n.midi)),
      tryTitle: `在鋼琴上用不同根音試彈 ${cObj.type.label}`,
      tryChord: cObj.symbol
    };
  }
}

function generateEarQuestion() {
  if (ui.earSubMode === 'progression') {
    const prog = pickRandom(POP_PROGRESSIONS);
    const distractors = shuffle(POP_PROGRESSIONS.filter(p => p.id !== prog.id)).slice(0, 3);
    const options = shuffle([prog, ...distractors]).map(p => ({
      label: `${p.name}（${p.roman.split('→').slice(0, 4).join('→')}）`,
      value: p.id
    }));
    const midiLists = prog.chordsC.map(sym => parseChordSymbol(sym).notes.map(n => n.midi));
    return {
      mode: 'ear',
      singleCol: true,
      badge: '🎧 Play by Ear · 經典級數聽辨',
      prompt: '聆聽這段和弦進行，它屬於哪一種經典套路？',
      sub: '提示：專注聆聽最底層低音（Bass）的走向與情緒轉折',
      options,
      correctValue: prog.id,
      useFlats: false,
      itemId: `earprog:${prog.id}`,
      itemLabel: prog.name,
      category: 'ear',
      playPrompt: () => audio.playProgression(midiLists, { stepMs: 920 }),
      playArp: () => audio.playProgression(midiLists, { stepMs: 1250 }),
      explanation: `答案為 <strong>${prog.name}</strong>：<code>${prog.roman}</code>（C 調示範：${prog.chordsC.join(' → ')}）。<br>${prog.vibe}`,
      tryTitle: `在鋼琴上試彈「${prog.name}」`,
      tryHint: `${prog.chordsC.join(' → ')}｜${prog.vibe}`
    };
  }

  let types = CHORD_TYPES.filter(t => !['maj9', 'm9', '9', 'dim'].includes(t.id));
  if (ui.earTier === 'lv1') types = types.filter(t => t.tier === 1);
  else if (ui.earTier === 'lv12') types = types.filter(t => t.tier <= 2);

  const root = pickRandom(['C', 'D', 'Eb', 'F', 'G', 'A']);
  const target = pickRandom(types);
  const cObj = buildChord(root, target.id);
  const distractors = shuffle(types.filter(t => t.id !== target.id)).slice(0, 3);
  const options = shuffle([target, ...distractors]).map(t => ({
    label: `${t.label}（${t.feel.split('、')[0]}）`,
    value: t.id
  }));

  return {
    mode: 'ear',
    badge: '🎧 Play by Ear · 和弦色彩聽辨',
    prompt: '聆聽這個和弦的音響色彩，它屬於哪一種和弦？',
    sub: `根音為 ${root}（可重複播放或以慢速分解仔細聆聽）`,
    options,
    correctValue: target.id,
    useFlats: preferFlatsForRoot(root),
    itemId: `ear:${target.id}`,
    itemLabel: `聽辨 ${target.label}`,
    category: 'ear',
    playPrompt: () => audio.playChord(cObj.notes.map(n => n.midi), { arp: false }),
    playArp: () => audio.playChord(cObj.notes.map(n => n.midi), { arp: true }),
    revealHighlights: chordToHighlights(cObj),
    explanation: `答案為 <strong>${cObj.symbol}（${target.label}）</strong>。色彩：${target.feel}。${target.shortDesc}`,
    tryTitle: `在鋼琴上反覆聽辨 ${cObj.symbol} 的色彩`,
    tryChord: cObj.symbol
  };
}

function openMasteryOverviewModal() {
  openModal('📊 防遺忘熟練度總覽', (body) => {
    const entries = Object.entries(store.state.mastery)
      .sort((a, b) => (a[1].nextReviewAt || 0) - (b[1].nextReviewAt || 0));

    if (!entries.length) {
      body.innerHTML = `<div class="empty-state"><div class="empty-icon">🌱</div><p>完成幾題「⚡ 複習」後，各項知識點的熟練度都會顯示於此，你可隨時手動調整複習頻率。</p></div>`;
      return;
    }

    const counts = { unsteady: 0, learning: 0, mastered: 0 };
    entries.forEach(([, v]) => { if (counts[v.level] !== undefined) counts[v.level]++; });

    body.innerHTML = `
      <div class="btn-row" style="margin-bottom:12px;">
        <span class="badge-rose">🔴 未穩：${counts.unsteady}</span>
        <span class="badge-warn">🟡 記憶中：${counts.learning}</span>
        <span class="badge-green">🟢 已長期記住：${counts.mastered}</span>
      </div>
      <p class="muted-sm" style="margin-top:0;">點選右側按鈕，隨時將項目調整為「已長期記住（降低複習頻率）」或「未穩（加強複習）」：</p>
      <div data-mlist="1"></div>
    `;
    const listEl = $('[data-mlist="1"]', body);
    entries.forEach(([id, m]) => {
      const row = document.createElement('div');
      row.className = 'mastery-row';
      const dueTxt = Date.now() >= m.nextReviewAt ? '已到期' : `${Math.ceil((m.nextReviewAt - Date.now()) / 86400000)} 天後再考`;
      row.innerHTML = `
        <div>
          <strong>${escapeHtml(m.label || id)}</strong>
          <div class="muted-sm">${dueTxt}</div>
        </div>
        <div class="btn-row" style="gap:4px;">
          ${Object.values(MASTERY_LEVELS).map(lv => `
            <button type="button" class="btn btn-xs ${m.level === lv.id ? 'btn-primary' : 'btn-outline'}" data-setlv="${lv.id}" title="${lv.label}">${lv.icon}</button>
          `).join('')}
        </div>
      `;
      $$('[data-setlv]', row).forEach(b => {
        b.onclick = () => {
          store.setMastery(id, b.dataset.setlv, { label: m.label, category: m.category });
          openMasteryOverviewModal();
        };
      });
      listEl.appendChild(row);
    });
  });
}

// ============================================================
// TAB 3: 🎹 字典 (1-Second Color-Coded Lookup + Degrees + Auto Capture)
// ============================================================
function renderDictionaryTab(container) {
  const seg = document.createElement('div');
  seg.className = 'segmented';
  seg.innerHTML = `
    <button class="seg-btn ${ui.dictMode === 'chord' ? 'active' : ''}" data-dm="chord">🎹 查和弦（Chord）</button>
    <button class="seg-btn ${ui.dictMode === 'key' ? 'active' : ''}" data-dm="key">🎼 查調性（12 大小調）</button>
  `;
  $$('[data-dm]', seg).forEach(b => {
    b.onclick = () => { ui.dictMode = b.dataset.dm; renderCurrentTab(); };
  });
  container.appendChild(seg);

  if (ui.dictMode === 'chord') {
    renderChordDictionary(container);
  } else {
    renderKeyDictionary(container);
  }

  renderLookupCaptureCard(container);
}

function renderChordDictionary(container) {
  const card = document.createElement('div');
  card.className = 'card';

  const cObj = buildChord(ui.dictRoot, ui.dictChordType, {
    inversion: ui.dictInversion,
    bassStr: ui.dictBass || null
  });
  const hl = chordToHighlights(cObj);
  const invLabels = ['原位 Root', '第一轉位 1st', '第二轉位 2nd', '第三轉位 3rd'];
  const maxInv = Math.min(3, cObj.type.intervals.length - 1);

  card.innerHTML = `
    <form class="search-row" data-csearch="1">
      <input class="input" type="text" placeholder="直接輸入和弦，例如 C#m7b5、F/G、C/D、Am(maj7)" data-cinput="1" />
      <button class="btn btn-primary btn-sm" type="submit" style="flex-shrink:0;">查詢</button>
    </form>

    <div class="muted-sm" style="margin-bottom:5px;font-weight:700;">1. 選擇根音 Root</div>
    <div class="pill-strip" data-roots="1"></div>

    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;gap:6px;flex-wrap:wrap;">
      <span class="muted-sm" style="font-weight:700;">2. 選擇和弦類型</span>
      <div class="btn-row" style="gap:5px;">
        <button class="btn btn-xs ${ui.dictTier === 1 ? 'btn-primary' : 'btn-outline'}" data-tier="1">Lv.1 基礎</button>
        <button class="btn btn-xs ${ui.dictTier === 2 ? 'btn-primary' : 'btn-outline'}" data-tier="2">Lv.2 七／六和弦</button>
        <button class="btn btn-xs ${ui.dictTier === 3 ? 'btn-primary' : 'btn-outline'}" data-tier="3">Lv.3 張力與九和弦</button>
      </div>
    </div>
    <div class="chip-wrap" data-ctypes="1" style="margin-bottom:12px;"></div>

    <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:12px;">
      <div>
        <label class="muted-sm" style="display:block;font-weight:700;margin-bottom:4px;">Slash 低音（選填，如 C/D）</label>
        <select class="select" data-bass="1" style="padding:7px 9px;font-size:13.5px;">
          <option value="">無（一般和弦）</option>
          ${ROOT_OPTIONS.map(r => `<option value="${r}" ${ui.dictBass === r ? 'selected' : ''}>/ ${r}（左手低音 ${r}）</option>`).join('')}
        </select>
      </div>
      <div>
        <label class="muted-sm" style="display:block;font-weight:700;margin-bottom:4px;">轉位 Inversion</label>
        <select class="select" data-inv="1" style="padding:7px 9px;font-size:13.5px;">
          ${invLabels.slice(0, maxInv + 1).map((lbl, idx) => `<option value="${idx}" ${ui.dictInversion === idx ? 'selected' : ''}>${lbl}</option>`).join('')}
        </select>
      </div>
    </div>

    <div class="card-subtle">
      <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;flex-wrap:wrap;margin-bottom:6px;">
        <div>
          <span style="font-size:24px;font-weight:900;letter-spacing:-0.02em;">${cObj.symbol}</span>
          <span class="muted-sm" style="margin-left:8px;">度數公式 <code>${cObj.type.formula}</code></span>
        </div>
        <div class="btn-row" style="gap:6px;">
          <button type="button" class="btn btn-xs ${ui.dictShowDegrees ? 'btn-primary-soft' : 'btn-outline'}" data-togdeg="1">1-3-5 度數：${ui.dictShowDegrees ? '開' : '關'}</button>
          <button type="button" class="btn btn-xs btn-primary" data-play="block">🔊 柱式</button>
          <button type="button" class="btn btn-xs btn-outline" data-play="arp">🎵 分解</button>
        </div>
      </div>

      <div style="font-size:13.5px;margin-bottom:6px;">
        <strong>組成音：</strong>
        ${cObj.notes.map(n => {
          const cls = n.role === 'bass' ? 'badge-purple' : (n.role === 'ext' ? 'badge-orange' : 'badge-blue');
          return `<span class="${cls}" style="margin-right:4px;">${n.name} (${n.degree})</span>`;
        }).join('')}
      </div>

      <div class="semitone-bar">📏 半音距離：${cObj.type.semitoneSteps}</div>

      <div class="piano-wrap" data-kb="1"></div>

      <div class="color-legend">
        <span class="legend-item"><span class="dot dot-blue"></span>藍色＝1-3-5 基礎三和弦</span>
        <span class="legend-item"><span class="dot dot-orange"></span>橘色＝延伸／變化音</span>
        ${cObj.bass ? '<span class="legend-item"><span class="dot dot-purple"></span>紫色＝Slash 左手低音</span>' : ''}
      </div>

      <p style="margin:8px 0 4px;font-size:13.5px;">${cObj.type.shortDesc}</p>
      <p class="muted-sm" style="margin:0 0 10px;">聽覺色彩：${cObj.type.feel} · 常見用法：${cObj.type.usage}</p>

      <div class="btn-row">
        <button type="button" class="btn btn-xs btn-ext-soft" data-addtry="1">📌 加入待試彈</button>
        <button type="button" class="btn btn-xs btn-primary-soft" data-addrev="1">⚡ 加入複習重點</button>
        <button type="button" class="btn btn-xs btn-secondary" data-askai="1">❓ 問 AI 這個和弦</button>
      </div>
    </div>
  `;

  $('[data-csearch="1"]', card).onsubmit = (e) => {
    e.preventDefault();
    const val = $('[data-cinput="1"]', card).value;
    const parsed = parseChordSymbol(val);
    if (!parsed) {
      showToast('無法識別此和弦寫法，請嘗試例如 C#m7b5、F/G、Bbadd9');
      return;
    }
    ui.dictRoot = parsed.root;
    ui.dictChordType = parsed.type.id;
    ui.dictTier = parsed.type.tier;
    ui.dictBass = parsed.bass || '';
    ui.dictInversion = 0;
    store.recordLookup('chord', parsed.symbol, parsed.symbol);
    audio.playChord(parsed.notes.map(n => n.midi));
    renderCurrentTab();
  };

  const rootStrip = $('[data-roots="1"]', card);
  ROOT_OPTIONS.forEach(r => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = `chip ${r === ui.dictRoot ? 'active' : ''}`;
    b.textContent = r;
    b.onclick = () => {
      ui.dictRoot = r;
      const next = buildChord(ui.dictRoot, ui.dictChordType, { inversion: ui.dictInversion, bassStr: ui.dictBass || null });
      store.recordLookup('chord', next.symbol, next.symbol);
      audio.playChord(next.notes.map(n => n.midi));
      renderCurrentTab();
    };
    rootStrip.appendChild(b);
  });

  $$('[data-tier]', card).forEach(b => {
    b.onclick = () => { ui.dictTier = Number(b.dataset.tier); renderCurrentTab(); };
  });

  const ctWrap = $('[data-ctypes="1"]', card);
  CHORD_TYPES.filter(t => t.tier === ui.dictTier).forEach(t => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = `chip-chord ${t.id === ui.dictChordType ? 'active' : ''}`;
    b.textContent = `${ui.dictRoot}${t.symbol || ' (Maj)'}`;
    b.onclick = () => {
      ui.dictChordType = t.id;
      ui.dictInversion = 0;
      const next = buildChord(ui.dictRoot, ui.dictChordType, { bassStr: ui.dictBass || null });
      store.recordLookup('chord', next.symbol, next.symbol);
      audio.playChord(next.notes.map(n => n.midi));
      renderCurrentTab();
    };
    ctWrap.appendChild(b);
  });

  $('[data-bass="1"]', card).onchange = (e) => {
    ui.dictBass = e.target.value;
    const next = buildChord(ui.dictRoot, ui.dictChordType, { inversion: ui.dictInversion, bassStr: ui.dictBass || null });
    store.recordLookup('chord', next.symbol, next.symbol);
    audio.playChord(next.notes.map(n => n.midi));
    renderCurrentTab();
  };

  $('[data-inv="1"]', card).onchange = (e) => {
    ui.dictInversion = Number(e.target.value);
    renderCurrentTab();
  };

  $('[data-togdeg="1"]', card).onclick = () => {
    ui.dictShowDegrees = !ui.dictShowDegrees;
    renderCurrentTab();
  };

  $('[data-play="block"]', card).onclick = () => audio.playChord(cObj.notes.map(n => n.midi), { arp: false });
  $('[data-play="arp"]', card).onclick = () => audio.playChord(cObj.notes.map(n => n.midi), { arp: true });

  $('[data-addtry="1"]', card).onclick = () => {
    const added = store.addToTryQueue({
      title: `在鋼琴上試彈 ${cObj.symbol}（${invLabels[cObj.inversion]}）`,
      hint: `組成音：${cObj.notes.map(n => `${n.name}(${n.degree})`).join(' - ')}｜${cObj.type.semitoneSteps}`,
      source: '來自字典',
      chord: cObj.symbol
    });
    showToast(added ? `已將 ${cObj.symbol} 加入「📌 待試彈」！` : '此項目已在待試彈清單中');
  };

  $('[data-addrev="1"]', card).onclick = () => {
    store.addLookupToReview('chord', cObj.symbol, cObj.symbol);
    showToast(`已將 ${cObj.symbol} 加入「⚡ 複習 → 字典弱點」！`);
    renderCurrentTab();
  };

  $('[data-askai="1"]', card).onclick = async () => {
    await copyText(`我正在學習鋼琴樂理，剛查詢了和弦「${cObj.symbol}」（公式 ${cObj.type.formula}，組成音 ${cObj.notes.map(n => n.name).join('-')}）。請以繁體中文書面語搭配英文音樂術語，為我說明這個和弦背後的和聲原理、常見進行與好聽的雙手 Voicing 彈法：`);
    showToast('已複製 AI 提問詞！');
  };

  renderKeyboard($('[data-kb="1"]', card), {
    startMidi: 60, endMidi: 83,
    highlights: hl,
    useFlats: preferFlatsForRoot(cObj.root),
    showDegrees: ui.dictShowDegrees
  });

  container.appendChild(card);
}

function renderKeyDictionary(container) {
  const card = document.createElement('div');
  card.className = 'card';

  const list = ui.dictKeyMode === 'major' ? MAJOR_KEYS : MINOR_KEYS;
  if (!list.some(k => k.id === ui.dictKeyId)) ui.dictKeyId = list[0].id;
  const kObj = getKeyById(ui.dictKeyId);
  const useH = kObj.mode === 'minor' && ui.dictHarmonic;
  const hl = keyToHighlights(kObj, { useHarmonic: useH });
  const diatonics = getDiatonicChords(kObj, useH);
  const relKey = kObj.mode === 'major' ? getKeyById(kObj.relMinor) : getKeyById(kObj.relMajor);

  card.innerHTML = `
    <div class="btn-row" style="justify-content:space-between;align-items:center;margin-bottom:10px;">
      <div class="btn-row">
        <button class="btn btn-xs ${ui.dictKeyMode === 'major' ? 'btn-primary' : 'btn-outline'}" data-km="major">全部 12 大調 (含同音異名)</button>
        <button class="btn btn-xs ${ui.dictKeyMode === 'minor' ? 'btn-primary' : 'btn-outline'}" data-km="minor">全部 12 小調</button>
      </div>
    </div>

    <div class="chip-wrap" data-kchips="1" style="margin-bottom:12px;"></div>

    <div class="card-subtle">
      <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;flex-wrap:wrap;margin-bottom:6px;">
        <div>
          <strong style="font-size:22px;">${kObj.name}</strong>
          ${kObj.enharmonic ? `<span class="badge-purple" style="margin-left:6px;">同音異名：${kObj.enharmonic}</span>` : ''}
          <div class="muted-sm" style="margin-top:2px;">
            調號：<code>${kObj.sigCount === 0 ? '無升降 (0)' : `${kObj.sigCount}${kObj.sigType === 'sharp' ? '#' : 'b'} · ${kObj.accidentals.join(', ')}`}</code>
          </div>
        </div>
        <div class="btn-row" style="gap:6px;">
          <button type="button" class="btn btn-xs btn-primary" data-playscale="1">🔊 播音階</button>
          <button type="button" class="btn btn-xs btn-outline" data-jumprel="1">↔ ${relKey.name}</button>
        </div>
      </div>

      ${kObj.mode === 'minor' ? `
        <div class="btn-row" style="margin:8px 0;">
          <button class="btn btn-xs ${!ui.dictHarmonic ? 'btn-primary' : 'btn-outline'}" data-harm="0">Natural Minor（自然小調）</button>
          <button class="btn btn-xs ${ui.dictHarmonic ? 'btn-primary' : 'btn-outline'}" data-harm="1">Harmonic Minor（臨時升 ${displayNote(kObj.harmonic7.note)}）</button>
        </div>
      ` : ''}

      <p class="muted-sm" style="margin:4px 0 6px;">${kObj.visualTip}</p>
      <div class="piano-wrap" data-kb="1"></div>

      <div class="color-legend">
        <span class="legend-item"><span class="dot dot-blue"></span>主音 1 (Root)</span>
        <span class="legend-item"><span class="dot dot-teal"></span>白鍵音階（含音級 1–7）</span>
        <span class="legend-item"><span class="dot dot-orange"></span>黑鍵形狀</span>
        ${useH ? '<span class="legend-item"><span class="dot dot-rose"></span>Harmonic 臨時升第 7 音 (#7)</span>' : ''}
      </div>

      <div style="display:flex;justify-content:space-between;align-items:center;margin-top:12px;">
        <strong style="font-size:13.5px;">順階和弦 Diatonic Chords（點按即聽與查看）</strong>
        <button class="btn btn-xs btn-outline" data-tog7="1">${ui.dictDiatonic7 ? '顯示：七和弦版' : '顯示：三和弦版'}</button>
      </div>
      <div class="diatonic-grid" data-dia="1"></div>

      <div class="btn-row" style="margin-top:12px;">
        <button type="button" class="btn btn-xs btn-ext-soft" data-addtry="1">📌 加入待試彈</button>
        <button type="button" class="btn btn-xs btn-primary-soft" data-addrev="1">⚡ 加入複習重點</button>
      </div>
    </div>
  `;

  $$('[data-km]', card).forEach(b => {
    b.onclick = () => { ui.dictKeyMode = b.dataset.km; renderCurrentTab(); };
  });

  const kWrap = $('[data-kchips="1"]', card);
  list.forEach(item => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = `chip-chord ${item.id === kObj.id ? 'active' : ''}`;
    b.textContent = item.short;
    b.onclick = () => {
      ui.dictKeyId = item.id;
      store.recordLookup('key', item.id, item.name);
      renderCurrentTab();
    };
    kWrap.appendChild(b);
  });

  $('[data-playscale="1"]', card).onclick = () => audio.playScale(hl.map(x => x.midi), 220);
  $('[data-jumprel="1"]', card).onclick = () => {
    ui.dictKeyMode = relKey.mode;
    ui.dictKeyId = relKey.id;
    store.recordLookup('key', relKey.id, relKey.name);
    renderCurrentTab();
  };

  $$('[data-harm]', card).forEach(b => {
    b.onclick = () => { ui.dictHarmonic = b.dataset.harm === '1'; renderCurrentTab(); };
  });

  $('[data-tog7="1"]', card).onclick = () => {
    ui.dictDiatonic7 = !ui.dictDiatonic7;
    renderCurrentTab();
  };

  const diaGrid = $('[data-dia="1"]', card);
  diatonics.forEach(d => {
    const sym = ui.dictDiatonic7 ? d.seventh : d.triad;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `diatonic-btn ${d.isHarmonic ? 'is-harmonic' : ''}`;
    btn.innerHTML = `<span class="roman">${d.roman} · ${d.func.split(' ')[0]}</span><span class="cname">${sym}</span>`;
    btn.onclick = () => openChordPeekModal(sym);
    diaGrid.appendChild(btn);
  });

  $('[data-addtry="1"]', card).onclick = () => {
    const added = store.addToTryQueue({
      title: `在鋼琴上試彈 ${kObj.name} 音階與順階和弦`,
      hint: kObj.visualTip,
      source: '來自字典',
      keyId: kObj.id
    });
    showToast(added ? `已將 ${kObj.name} 加入「📌 待試彈」！` : '此項目已在待試彈清單中');
  };

  $('[data-addrev="1"]', card).onclick = () => {
    store.addLookupToReview('key', kObj.id, kObj.name);
    showToast(`已將 ${kObj.name} 加入「⚡ 複習 → 字典弱點」！`);
    renderCurrentTab();
  };

  renderKeyboard($('[data-kb="1"]', card), {
    startMidi: 60, endMidi: 83,
    highlights: hl,
    useFlats: kObj.sigType === 'flat',
    showDegrees: true
  });

  container.appendChild(card);
}

function renderLookupCaptureCard(container) {
  const recent = store.getRecentLookups(8);
  const card = document.createElement('div');
  card.className = 'card';
  card.innerHTML = `
    <h3 class="section-title">
      <span>🧲 常查自動捕獲（防依賴記憶法）</span>
      <span class="muted-sm" style="font-weight:500;">查過就順手送去複習</span>
    </h3>
  `;

  if (!recent.length) {
    card.innerHTML += `<p class="muted-sm" style="margin:0;">每次在上方查詢過的調性與和弦都會自動記錄於此，方便將經常遺忘的項目一鍵送入「⚡ 複習」。</p>`;
    container.appendChild(card);
    return;
  }

  recent.forEach(item => {
    const row = document.createElement('div');
    row.className = 'lookup-row';
    const repeatWarn = item.count >= 2 ? `<span class="badge-orange" style="margin-left:5px;">已查 ${item.count} 次</span>` : `<span class="muted-sm" style="margin-left:5px;">×${item.count}</span>`;
    row.innerHTML = `
      <div>
        <strong style="cursor:pointer;" data-open="1">${escapeHtml(item.label)}</strong>${repeatWarn}
      </div>
      <div class="btn-row" style="gap:5px;">
        ${item.addedToReview
          ? `<span class="badge-green" style="font-size:12px;">✓ 已在複習</span>`
          : `<button class="btn btn-xs btn-primary-soft" data-rev="1">⚡ 送入複習</button>`}
        <button class="btn btn-xs btn-outline" data-try="1">📌</button>
      </div>
    `;
    $('[data-open="1"]', row).onclick = () => {
      if (item.kind === 'chord') openChordPeekModal(item.id);
      else { ui.dictMode = 'key'; const k = getKeyById(item.id); ui.dictKeyMode = k.mode; ui.dictKeyId = k.id; renderCurrentTab(); }
    };
    const revBtn = $('[data-rev="1"]', row);
    if (revBtn) {
      revBtn.onclick = () => {
        store.addLookupToReview(item.kind, item.id, item.label);
        showToast(`已將「${item.label}」加入複習弱點！`);
        renderCurrentTab();
      };
    }
    $('[data-try="1"]', row).onclick = () => {
      store.addToTryQueue({
        title: `在鋼琴上試彈：${item.label}`,
        hint: '你在字典多次查詢過此項目，親自上琴感受手型最有助於長期記憶！',
        source: '來自常查紀錄',
        chord: item.kind === 'chord' ? item.id : '',
        keyId: item.kind === 'key' ? item.id : ''
      });
      showToast(`已將 ${item.label} 加入待試彈！`);
    };
    card.appendChild(row);
  });

  container.appendChild(card);
}

// ============================================================
// TAB 4: 📌 待試彈 (Pure Temporary Queue — Separate from Songs)
// ============================================================
function renderQueueTab(container) {
  const intro = document.createElement('div');
  intro.className = 'card';
  intro.innerHTML = `
    <h2 class="section-title" style="margin-bottom:4px;">📌 待上琴試彈（暫存清單）</h2>
    <p class="muted-sm" style="margin:0 0 12px;">平時閱讀教室或複習時存下的試彈提示，不佔用正式練琴時間——<strong>練完琴後花 1–2 分鐘在鋼琴上試彈確認，按 ✓ 即可清空。</strong></p>
    <form data-qform="1" style="display:grid;gap:8px;">
      <input class="input" type="text" placeholder="手動新增試彈項目，例如：試彈 Ab Major 黑鍵形狀 / C/D 接 G" data-qtitle="1" required />
      <div style="display:flex;gap:8px;">
        <input class="input" type="text" placeholder="附加和弦預覽（選填，如 F/G）" data-qchord="1" />
        <button class="btn btn-primary btn-sm" type="submit" style="flex-shrink:0;">＋ 加入暫存</button>
      </div>
    </form>
  `;

  $('[data-qform="1"]', intro).onsubmit = (e) => {
    e.preventDefault();
    const title = $('[data-qtitle="1"]', intro).value.trim();
    const chord = $('[data-qchord="1"]', intro).value.trim();
    if (!title) return;
    store.addToTryQueue({ title, chord, source: '自訂試彈' });
    showToast('已加入暫存清單！');
    renderCurrentTab();
  };
  container.appendChild(intro);

  const items = store.state.tryQueue;
  if (!items.length) {
    const empty = document.createElement('div');
    empty.className = 'card empty-state';
    empty.innerHTML = `
      <div class="empty-icon">🎉</div>
      <p style="font-weight:800;margin:0 0 6px;">暫存清單已清空！</p>
      <p class="muted-sm" style="margin:0;">下次閱讀「📘 教室」或進行「⚡ 複習」時，遇到想在真琴上親手感受的內容，隨時可一鍵存入這裡。</p>
    `;
    container.appendChild(empty);
    return;
  }

  items.forEach(item => {
    const el = document.createElement('div');
    el.className = 'queue-item';
    const parsedChord = item.chord ? parseChordSymbol(item.chord) : null;
    const keyObj = item.keyId ? getKeyById(item.keyId) : null;
    const hasPreview = !!(parsedChord || keyObj);
    const expanded = ui.queuePreviewId === item.id;

    el.innerHTML = `
      <div class="queue-head">
        <div style="flex:1;">
          <span class="queue-source">${escapeHtml(item.source || '暫存')}</span>
          <h3 class="queue-title">${escapeHtml(item.title)}</h3>
          ${item.hint ? `<p class="queue-hint">${escapeHtml(item.hint)}</p>` : ''}
        </div>
      </div>
      ${expanded && hasPreview ? `<div class="piano-wrap" data-qkb="1" style="margin-bottom:8px;"></div>` : ''}
      <div class="btn-row" style="justify-content:space-between;align-items:center;">
        <div class="btn-row" style="gap:6px;">
          ${hasPreview ? `<button type="button" class="btn btn-xs btn-outline" data-peek="1">${expanded ? '收起琴鍵' : '🎹 檢視琴鍵色塊'}</button>` : ''}
          ${parsedChord ? `<button type="button" class="btn btn-xs btn-primary-soft" data-listen="1">🔊 預聽 ${parsedChord.symbol}</button>` : ''}
        </div>
        <button type="button" class="btn btn-sm btn-success" data-done="1">✓ 試彈完成</button>
      </div>
    `;

    if (expanded && hasPreview) {
      renderKeyboard($('[data-qkb="1"]', el), {
        startMidi: 60, endMidi: 83,
        highlights: parsedChord ? chordToHighlights(parsedChord) : keyToHighlights(keyObj, { useHarmonic: keyObj.mode === 'minor' }),
        compact: true,
        useFlats: parsedChord ? preferFlatsForRoot(parsedChord.root) : keyObj.sigType === 'flat',
        showDegrees: true
      });
    }

    const peekBtn = $('[data-peek="1"]', el);
    if (peekBtn) peekBtn.onclick = () => {
      ui.queuePreviewId = expanded ? null : item.id;
      renderCurrentTab();
    };

    const listenBtn = $('[data-listen="1"]', el);
    if (listenBtn) listenBtn.onclick = () => audio.playChord(parsedChord.notes.map(n => n.midi));

    $('[data-done="1"]', el).onclick = () => {
      const removed = store.completeTryItem(item.id);
      renderCurrentTab();
      showToast('試彈完成，已清空！', {
        undoLabel: '復原',
        onUndo: () => {
          store.restoreTryItem(removed);
          renderCurrentTab();
        },
        duration: 4500
      });
    };

    container.appendChild(el);
  });
}

// ============================================================
// TAB 5: 🎵 曲目 (Minimalist Long-Term Archive + Quick Cue Card)
// Status options: 學習中 | 可彈完 | Ready
// ============================================================
function renderSongsTab(container) {
  const top = document.createElement('div');
  top.style.display = 'flex';
  top.style.justifyContent = 'space-between';
  top.style.alignItems = 'center';
  top.style.marginBottom = '10px';
  top.innerHTML = `
    <h2 style="margin:0;font-size:18px;">🎵 我的曲目庫</h2>
    <button type="button" class="btn btn-primary btn-sm" data-addsong="1">＋ 新增曲目</button>
  `;
  $('[data-addsong="1"]', top).onclick = () => openSongFormModal(null);
  container.appendChild(top);

  const fStrip = document.createElement('div');
  fStrip.className = 'pill-strip';
  const filters = [
    { id: 'all', label: `全部 (${store.state.songs.length})` },
    { id: 'focus', label: '★ 本月重點' },
    { id: '學習中', label: '學習中' },
    { id: '可彈完', label: '可彈完' },
    { id: 'Ready', label: 'Ready' }
  ];
  filters.forEach(f => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = `chip ${ui.songFilter === f.id ? 'active' : ''}`;
    b.textContent = f.label;
    b.onclick = () => { ui.songFilter = f.id; renderCurrentTab(); };
    fStrip.appendChild(b);
  });
  container.appendChild(fStrip);

  const songs = store.state.songs.filter(s => {
    if (ui.songFilter === 'all') return true;
    if (ui.songFilter === 'focus') return s.isCurrentFocus;
    return s.status === ui.songFilter;
  });

  if (!songs.length) {
    const empty = document.createElement('div');
    empty.className = 'card empty-state';
    empty.innerHTML = `
      <div class="empty-icon">🎼</div>
      <p style="font-weight:700;margin:0 0 6px;">這個分類暫無曲目</p>
      <p class="muted-sm" style="margin:0 0 12px;">記下目前正在練習的歌名、調性 Key、重點和弦與卡關小節，點亮 ★ 即會自動連動至「⚡ 複習」。</p>
      <button class="btn btn-sm btn-primary" data-add="1">＋ 新增第一首曲目</button>
    `;
    $('[data-add="1"]', empty).onclick = () => openSongFormModal(null);
    container.appendChild(empty);
    return;
  }

  songs.forEach(song => {
    const card = document.createElement('div');
    card.className = `song-card ${song.isCurrentFocus ? 'is-focus' : ''}`;

    const statusCls = song.status === 'Ready'
      ? 'status-ready'
      : (song.status === '可彈完' ? 'status-playable' : 'status-learning');

    const daysAgo = song.lastPlayedAt ? Math.floor((Date.now() - song.lastPlayedAt) / 86400000) : null;
    const staleWarn = daysAgo !== null && daysAgo >= 10
      ? `<span class="badge-warn" style="font-size:11.5px;">⏰ 已 ${daysAgo} 天未重溫</span>`
      : `<span class="muted-sm" style="font-size:12px;">${daysAgo === 0 ? '今日已練習' : (daysAgo !== null ? `${daysAgo} 天前練過` : '')}</span>`;

    card.innerHTML = `
      <div class="song-top">
        <div style="flex:1;">
          <h3 class="song-title">${escapeHtml(song.title)}</h3>
        </div>
        <div style="display:flex;align-items:center;gap:6px;flex-shrink:0;">
          <span class="status-pill ${statusCls}">${escapeHtml(song.status)}</span>
          <button type="button" class="star-btn ${song.isCurrentFocus ? 'active' : ''}" data-star="1" title="設為本月重點曲目（連動複習）">
            ${song.isCurrentFocus ? '★ 重點' : '☆ 設重點'}
          </button>
        </div>
      </div>

      <div class="song-meta">
        <button type="button" class="badge-blue" style="border:none;cursor:pointer;" data-keybtn="1">Key：${escapeHtml(song.key)}</button>
        ${(song.focusChords || []).map(c => `<button type="button" class="chord-tag" data-ctag="${escapeHtml(c)}">${escapeHtml(c)}</button>`).join('')}
      </div>

      ${song.tips ? `
        <div class="song-note-block">
          <span class="song-note-label">💡 練習貼士與易錯卡關小節</span>${escapeHtml(song.tips)}
        </div>
      ` : ''}

      ${song.streetCard ? `
        <div class="song-note-block">
          <span class="song-note-label">🎹 和弦與段落提示卡</span>${escapeHtml(song.streetCard)}
        </div>
      ` : ''}

      <div class="song-footer">
        <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
          <button type="button" class="btn btn-xs btn-primary-soft" data-played="1">✓ 今日已練</button>
          ${staleWarn}
        </div>
        <div class="btn-row" style="gap:6px;">
          <button type="button" class="btn btn-xs btn-secondary" data-street="1">📱 無譜大字速覽</button>
          <button type="button" class="btn btn-xs btn-outline" data-edit="1">編輯</button>
        </div>
      </div>
    `;

    $('[data-star="1"]', card).onclick = () => {
      store.toggleSongFocus(song.id);
      showToast(song.isCurrentFocus ? '已設為「★ 本月重點」，前往「⚡ 複習」即可針對這首歌練習！' : '已取消本月重點標記');
      renderCurrentTab();
    };

    $('[data-keybtn="1"]', card).onclick = () => {
      const k = getKeyById(song.key);
      ui.dictMode = 'key';
      ui.dictKeyMode = k.mode;
      ui.dictKeyId = k.id;
      switchTab('dictionary');
    };

    $$('[data-ctag]', card).forEach(btn => {
      btn.onclick = () => openChordPeekModal(btn.dataset.ctag);
    });

    $('[data-played="1"]', card).onclick = () => {
      store.markSongPlayed(song.id);
      showToast(`已記錄今日練習《${song.title}》！`);
      renderCurrentTab();
    };

    $('[data-street="1"]', card).onclick = () => openCueCardOverlay(song);
    $('[data-edit="1"]', card).onclick = () => openSongFormModal(song);

    container.appendChild(card);
  });
}

function openSongFormModal(existingSong) {
  const isEdit = !!existingSong;
  const s = existingSong || {
    title: '', key: 'C', focusChords: [], status: '學習中',
    isCurrentFocus: true, tips: '', streetCard: ''
  };

  openModal(isEdit ? '編輯曲目紀錄' : '新增曲目紀錄', (body) => {
    body.innerHTML = `
      <form data-sform="1">
        <div class="field">
          <label>曲目名稱 *</label>
          <input class="input" name="title" value="${escapeHtml(s.title)}" placeholder="輸入正在練習或已學過的曲目名稱" required />
        </div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;">
          <div class="field">
            <label>調性 Key（支援全部 12 大小調）</label>
            <select class="select" name="key">
              <optgroup label="大調 Major Keys">
                ${MAJOR_KEYS.map(k => `<option value="${k.id}" ${s.key === k.id ? 'selected' : ''}>${k.name} (${k.sigCount === 0 ? '0' : k.sigCount + (k.sigType === 'sharp' ? '#' : 'b')})</option>`).join('')}
              </optgroup>
              <optgroup label="小調 Minor Keys">
                ${MINOR_KEYS.map(k => `<option value="${k.id}" ${s.key === k.id ? 'selected' : ''}>${k.name} (${k.sigCount === 0 ? '0' : k.sigCount + (k.sigType === 'sharp' ? '#' : 'b')})</option>`).join('')}
              </optgroup>
            </select>
          </div>
          <div class="field">
            <label>目前狀態</label>
            <select class="select" name="status">
              <option value="學習中" ${s.status === '學習中' ? 'selected' : ''}>學習中</option>
              <option value="可彈完" ${s.status === '可彈完' ? 'selected' : ''}>可彈完</option>
              <option value="Ready" ${s.status === 'Ready' ? 'selected' : ''}>Ready</option>
            </select>
          </div>
        </div>
        <div class="field">
          <label>重點和弦（以逗號或空格分隔，將自動連動複習並可點擊查看琴鍵）</label>
          <input class="input" name="chords" value="${escapeHtml((s.focusChords || []).join(', '))}" placeholder="例如：Fmaj7, G/B, C#m7b5, Cadd9, F/G" />
        </div>
        <div class="field">
          <label>練習貼士與易錯卡關小節（自由記錄，無須每欄填寫）</label>
          <textarea class="textarea" name="tips" placeholder="例如：左手分解保持平穩、第 18 小節轉位容易按錯...">${escapeHtml(s.tips)}</textarea>
        </div>
        <div class="field">
          <label>和弦與段落提示卡（手邊沒譜時，大字速覽模式會直接顯示此欄）</label>
          <textarea class="textarea" name="streetCard" style="min-height:100px;" placeholder="例如：\n前奏：Am → Fmaj7 → C → G\n副歌：Fmaj7 → G7 → Em7 → Am7">${escapeHtml(s.streetCard)}</textarea>
        </div>
        <div class="field" style="display:flex;align-items:center;gap:8px;">
          <input type="checkbox" id="chkFocus" name="isCurrentFocus" ${s.isCurrentFocus ? 'checked' : ''} style="width:18px;height:18px;" />
          <label for="chkFocus" style="margin:0;cursor:pointer;">★ 設為「本月重點曲目」（自動連動至「⚡ 複習」）</label>
        </div>
        <div class="btn-row" style="justify-content:space-between;margin-top:14px;">
          ${isEdit ? '<button type="button" class="btn btn-danger-soft btn-sm" data-del="1">刪除曲目</button>' : '<span></span>'}
          <div class="btn-row">
            <button type="button" class="btn btn-outline btn-sm" data-cancel="1">取消</button>
            <button type="submit" class="btn btn-primary btn-sm">儲存曲目</button>
          </div>
        </div>
      </form>
    `;

    $('[data-cancel="1"]', body).onclick = closeModal;
    const delBtn = $('[data-del="1"]', body);
    if (delBtn) {
      delBtn.onclick = () => {
        if (confirm(`確定要刪除《${s.title}》嗎？`)) {
          store.deleteSong(s.id);
          closeModal();
          showToast('已刪除曲目');
          renderCurrentTab();
        }
      };
    }

    $('[data-sform="1"]', body).onsubmit = (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      const rawChords = String(fd.get('chords') || '')
        .split(/[,，\s]+/)
        .map(x => x.trim())
        .filter(Boolean);

      store.saveSong({
        id: existingSong ? existingSong.id : null,
        title: String(fd.get('title') || '').trim(),
        key: String(fd.get('key') || 'C'),
        status: String(fd.get('status') || '學習中'),
        focusChords: rawChords,
        tips: String(fd.get('tips') || '').trim(),
        streetCard: String(fd.get('streetCard') || '').trim(),
        isCurrentFocus: fd.get('isCurrentFocus') === 'on'
      });
      closeModal();
      showToast(isEdit ? '已更新曲目！' : '已新增曲目！');
      renderCurrentTab();
    };
  });
}

// Instant Color-Coded Chord Peek Modal
function openChordPeekModal(symbol) {
  const cObj = parseChordSymbol(symbol);
  if (!cObj) {
    showToast(`暫時無法解析和弦「${symbol}」`);
    return;
  }
  store.recordLookup('chord', cObj.symbol, cObj.symbol);
  audio.playChord(cObj.notes.map(n => n.midi));

  openModal(`🎹 ${cObj.symbol} 色塊速查`, (body) => {
    body.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;flex-wrap:wrap;gap:8px;">
        <div>
          <span class="muted-sm">度數公式 <code>${cObj.type.formula}</code></span>
          <div style="margin-top:4px;">
            ${cObj.notes.map(n => {
              const cls = n.role === 'bass' ? 'badge-purple' : (n.role === 'ext' ? 'badge-orange' : 'badge-blue');
              return `<span class="${cls}" style="margin-right:4px;">${n.name} (${n.degree})</span>`;
            }).join('')}
          </div>
        </div>
        <div class="btn-row">
          <button class="btn btn-xs btn-primary" data-p="block">🔊 柱式</button>
          <button class="btn btn-xs btn-outline" data-p="arp">🎵 分解</button>
        </div>
      </div>
      <div class="semitone-bar">📏 半音距離：${cObj.type.semitoneSteps}</div>
      <div class="piano-wrap" data-pkb="1"></div>
      <div class="color-legend">
        <span class="legend-item"><span class="dot dot-blue"></span>1-3-5 基礎三和弦</span>
        <span class="legend-item"><span class="dot dot-orange"></span>延伸／變化音</span>
        ${cObj.bass ? '<span class="legend-item"><span class="dot dot-purple"></span>Slash 低音</span>' : ''}
      </div>
      <p style="font-size:13.5px;margin:8px 0 12px;">${cObj.type.shortDesc}</p>
      <div class="btn-row">
        <button class="btn btn-xs btn-ext-soft" data-try="1">📌 加入待試彈</button>
        <button class="btn btn-xs btn-primary-soft" data-rev="1">⚡ 加入複習</button>
        <button class="btn btn-xs btn-outline" data-dict="1">前往字典查看轉位 →</button>
      </div>
    `;
    renderKeyboard($('[data-pkb="1"]', body), {
      startMidi: 60, endMidi: 83,
      highlights: chordToHighlights(cObj),
      useFlats: preferFlatsForRoot(cObj.root),
      showDegrees: true
    });
    $('[data-p="block"]', body).onclick = () => audio.playChord(cObj.notes.map(n => n.midi), { arp: false });
    $('[data-p="arp"]', body).onclick = () => audio.playChord(cObj.notes.map(n => n.midi), { arp: true });
    $('[data-try="1"]', body).onclick = () => {
      store.addToTryQueue({ title: `在鋼琴上試彈 ${cObj.symbol}`, hint: cObj.type.shortDesc, source: '來自曲目速查', chord: cObj.symbol });
      showToast(`已將 ${cObj.symbol} 加入待試彈！`);
    };
    $('[data-rev="1"]', body).onclick = () => {
      store.addLookupToReview('chord', cObj.symbol, cObj.symbol);
      showToast(`已將 ${cObj.symbol} 加入複習弱點！`);
    };
    $('[data-dict="1"]', body).onclick = () => {
      ui.dictMode = 'chord';
      ui.dictRoot = cObj.root;
      ui.dictChordType = cObj.type.id;
      ui.dictTier = cObj.type.tier;
      ui.dictBass = cObj.bass || '';
      ui.dictInversion = 0;
      closeModal();
      switchTab('dictionary');
    };
  });
}

// Big-Font Fullscreen Cue Card Overlay (for playing anytime without full sheet music)
function openCueCardOverlay(song) {
  const kObj = getKeyById(song.key);
  $('#streetKeyBadge').textContent = `Key：${kObj.name}${kObj.sigCount ? ` (${kObj.sigCount}${kObj.sigType === 'sharp' ? '#' : 'b'}: ${kObj.accidentals.join(',')})` : ' (0 升降)'}`;
  $('#streetTitle').textContent = song.title;

  const chordsRow = $('#streetChordsRow');
  chordsRow.innerHTML = '';
  (song.focusChords || []).forEach(sym => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'street-chord-btn';
    b.textContent = sym;
    b.onclick = () => openChordPeekModal(sym);
    chordsRow.appendChild(b);
  });

  $('#streetCardText').textContent = song.streetCard || '（尚未填寫和弦與段落提示卡，可返回編輯新增段落提醒）';
  const tipsBox = $('#streetTipsBox');
  if (song.tips) {
    tipsBox.textContent = `💡 貼士／易錯提醒：\n${song.tips}`;
    tipsBox.classList.remove('hidden');
  } else {
    tipsBox.classList.add('hidden');
  }

  $('#streetOverlay').classList.remove('hidden');
  $('#streetOverlay').setAttribute('aria-hidden', 'false');
}

function closeCueCardOverlay() {
  $('#streetOverlay').classList.add('hidden');
  $('#streetOverlay').setAttribute('aria-hidden', 'true');
}

// ============================================================
// Settings, Free Cross-Device Sync (Universal Clipboard + GitHub Gist)
// ============================================================
function openSettingsModal() {
  const cfg = store.gistCfg;
  openModal('⚙️ 同步、備份與安裝成 App', (body) => {
    body.innerHTML = `
      <div class="card-subtle" style="margin-bottom:14px;">
        <h3 style="margin:0 0 6px;font-size:15px;">📱 iPhone ↔ iPad 2 秒快速同步（免帳號）</h3>
        <p class="muted-sm" style="margin:0 0 10px;">利用 Apple 通用剪貼板：在 iPhone 按「複製同步碼」→ 打開 iPad 貼上並還原即可。</p>
        <div class="btn-row" style="margin-bottom:8px;">
          <button type="button" class="btn btn-sm btn-primary" data-copysync="1">📋 複製同步碼</button>
          <button type="button" class="btn btn-sm btn-outline" data-dljson="1">💾 下載 JSON 備份</button>
          <label class="btn btn-sm btn-outline" style="cursor:pointer;">
            📂 匯入 JSON
            <input type="file" accept=".json,application/json" data-upjson="1" style="display:none;" />
          </label>
        </div>
        <div style="display:flex;gap:6px;">
          <input class="input" type="text" placeholder="在此貼上另一部裝置複製的 PIANO1:... 同步碼" data-syncin="1" style="font-size:13px;" />
          <button type="button" class="btn btn-sm btn-secondary" data-applysync="1" style="flex-shrink:0;">還原</button>
        </div>
      </div>

      <div class="card-subtle" style="margin-bottom:14px;">
        <h3 style="margin:0 0 6px;font-size:15px;">☁️ 免費私人自動同步（GitHub Secret Gist）</h3>
        <p class="muted-sm" style="margin:0 0 10px;">進階選項：貼上你自己的 GitHub Token（僅勾選 <code>gist</code> 權限），iPhone 與 iPad 即可自動同步至你的私人空間，外人無法查看。</p>
        <div class="field">
          <label>GitHub Personal Access Token (Classic，勾選 gist)</label>
          <input class="input" type="password" data-gtoken="1" value="${escapeHtml(cfg.token || '')}" placeholder="ghp_xxxxxxxxxxxx" />
        </div>
        <div class="field">
          <label>Secret Gist ID（首次按「上傳建立」會自動產生，再複製到另一部裝置）</label>
          <input class="input" type="text" data-ggist="1" value="${escapeHtml(cfg.gistId || '')}" placeholder="首次留空即可自動建立" />
        </div>
        <div class="field" style="display:flex;align-items:center;gap:8px;">
          <input type="checkbox" id="chkAutoSync" data-gauto="1" ${cfg.autoSync ? 'checked' : ''} style="width:17px;height:17px;" />
          <label for="chkAutoSync" style="margin:0;">每次更動自動同步至私人 Gist</label>
        </div>
        <div class="btn-row">
          <button type="button" class="btn btn-xs btn-primary" data-gpush="1">⬆️ 上傳／建立雲端</button>
          <button type="button" class="btn btn-xs btn-outline" data-gpull="1">⬇️ 從雲端拉取覆蓋本機</button>
        </div>
        ${cfg.lastSyncAt ? `<p class="muted-sm" style="margin:8px 0 0;">上次同步：${new Date(cfg.lastSyncAt).toLocaleString('zh-HK')}</p>` : ''}
      </div>

      <div class="card-subtle">
        <h3 style="margin:0 0 6px;font-size:15px;">📲 在 iPhone / iPad 加入主畫面（PWA）</h3>
        <ol class="lesson-list" style="margin:0;font-size:13px;">
          <li>使用 <strong>Safari</strong> 開啟你的 GitHub Pages 網址。</li>
          <li>點按底部正中央（iPad 在右上角）的 <strong>「分享」箭頭圖示 ⬆️</strong>。</li>
          <li>向下滑動點選 <strong>「加入主畫面（Add to Home Screen）」</strong>，開啟 <strong>Open as Web App</strong> 後點按「加入」。</li>
          <li>日後從桌面點開「琴鍵筆記」圖示，即可享有全螢幕與離線使用體驗。</li>
        </ol>
      </div>
    `;

    $('[data-copysync="1"]', body).onclick = async () => {
      await copyText(store.exportSyncCode());
      showToast('已複製同步碼！請到另一部裝置貼上即可完成同步');
    };

    $('[data-applysync="1"]', body).onclick = () => {
      const code = $('[data-syncin="1"]', body).value;
      try {
        store.importSyncCode(code);
        applyPrefs();
        closeModal();
        renderCurrentTab();
        showToast('同步還原成功！');
      } catch (err) {
        showToast(err.message || '同步碼無效');
      }
    };

    $('[data-dljson="1"]', body).onclick = () => {
      const blob = new Blob([store.exportJsonString()], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `piano-companion-backup-${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      URL.revokeObjectURL(url);
      showToast('已匯出備份檔案！');
    };

    $('[data-upjson="1"]', body).onchange = (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          store.importJsonString(String(reader.result));
          applyPrefs();
          closeModal();
          renderCurrentTab();
          showToast('JSON 備份匯入成功！');
        } catch {
          showToast('備份檔案格式不正確');
        }
      };
      reader.readAsText(file);
    };

    const saveInputs = () => {
      store.saveGistConfig({
        token: $('[data-gtoken="1"]', body).value.trim(),
        gistId: $('[data-ggist="1"]', body).value.trim(),
        autoSync: $('[data-gauto="1"]', body).checked
      });
    };

    $('[data-gauto="1"]', body).onchange = saveInputs;

    $('[data-gpush="1"]', body).onclick = async () => {
      saveInputs();
      try {
        showToast('正在上傳至私人 Gist...');
        const newId = await store.pushToGist();
        $('[data-ggist="1"]', body).value = newId;
        showToast('上傳同步成功！Gist ID 已自動填入');
      } catch (err) {
        showToast(err.message);
      }
    };

    $('[data-gpull="1"]', body).onclick = async () => {
      saveInputs();
      try {
        showToast('正在從私人 Gist 讀取...');
        await store.pullFromGist();
        applyPrefs();
        closeModal();
        renderCurrentTab();
        showToast('已從雲端拉取最新資料！');
      } catch (err) {
        showToast(err.message);
      }
    };
  });
}

// ============================================================
// Helpers
// ============================================================
function pickRandom(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function weightedPick(scored) {
  const total = scored.reduce((s, x) => s + x.weight, 0);
  let r = Math.random() * total;
  for (const x of scored) {
    r -= x.weight;
    if (r <= 0) return x.item;
  }
  return scored[0].item;
}

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function stripHtml(html) {
  const tmp = document.createElement('div');
  tmp.innerHTML = html;
  return tmp.textContent || '';
}

async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    const ta = document.createElement('textarea');
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    ta.remove();
  }
}

// ============================================================
// Boot & Event Bindings
// ============================================================
function init() {
  applyPrefs();
  updateQueueBadge();
  store.subscribe(() => updateQueueBadge());

  $('#muteBtn').onclick = () => {
    store.setMuted(!store.state.prefs.muted);
    applyPrefs();
    showToast(store.state.prefs.muted ? '已開啟靜音模式 🔇' : '已恢復鋼琴聲音 🔊');
  };

  $('#themeBtn').onclick = () => {
    const next = store.state.prefs.theme === 'dark' ? 'light' : 'dark';
    store.setTheme(next);
    applyPrefs();
  };

  $('#settingsBtn').onclick = openSettingsModal;

  $$('.nav-item').forEach(btn => {
    btn.onclick = () => switchTab(btn.dataset.tab);
  });

  $('#modalCloseBtn').onclick = closeModal;
  $('#modalBackdrop').onclick = (e) => {
    if (e.target === $('#modalBackdrop')) closeModal();
  };
  $('#streetCloseBtn').onclick = closeCueCardOverlay;

  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    });
  }

  renderCurrentTab();
}

init();

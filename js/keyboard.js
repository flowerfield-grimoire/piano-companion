// ============================================================
// keyboard.js — Responsive Color-Coded Interactive SVG Piano (v1.1)
// Features:
//   - Defaults to C4..B5 (60..83) so C4 is immediately in view!
//   - Auto-expands downward if a Slash Bass note is in Octave 3,
//     and auto-expands upward if a high 9th/inversion exceeds B5.
//   - Displays BOTH Scale/Chord Degree (1, b3, 5, 7, 9, #7, Bass)
//     AND Note Name (C, Eb, G, Bb, D) directly on highlighted keys!
// ============================================================

import { audio } from './audio.js';
import { BLACK_PCS, SHARP_NAMES, FLAT_NAMES, NOTE_TO_PC } from './theory.js';

const WHITE_PCS = new Set([0, 2, 4, 5, 7, 9, 11]);

/**
 * Render an interactive SVG piano keyboard inside `container`.
 * @param {HTMLElement} container
 * @param {Object} opts
 * @param {number} opts.startMidi - default 60 (C4)
 * @param {number} opts.endMidi - default 83 (B5)
 * @param {Array<{midi?: number, pc?: number, role: string, label?: string, degree?: string}>} opts.highlights
 * @param {boolean} opts.matchByPc - if true, highlights match across all octaves by pitch class
 * @param {boolean} opts.useFlats - note labeling preference
 * @param {boolean} opts.interactive - if true, clicking calls onKeyClick(midi, pc)
 * @param {boolean} opts.playOnClick - if true, clicking plays the note
 * @param {function} opts.onKeyClick
 * @param {boolean} opts.compact - shorter height for inline cards
 * @param {boolean} opts.showDegrees - show degree badges (1, 3, 5, 7, 9...) on highlighted keys (default true)
 */
export function renderKeyboard(container, opts = {}) {
  const {
    startMidi: requestedStartMidi = 60,
    endMidi: requestedEndMidi = 83,
    highlights = [],
    matchByPc = false,
    useFlats = false,
    interactive = true,
    playOnClick = true,
    onKeyClick = null,
    compact = false,
    showDegrees = true
  } = opts;

  // Auto-expand lower/upper range cleanly if highlighted notes go outside requested C4..B5
  let startMidi = requestedStartMidi;
  let endMidi = requestedEndMidi;
  highlights.forEach(h => {
    if (h.midi !== undefined) {
      if (h.midi < startMidi) {
        // Snap downward to C of that octave (or F3 if bass >= 53, keeping view tight)
        startMidi = h.midi >= 53 ? Math.min(startMidi, 53) : 48;
      }
      if (h.midi > endMidi) {
        endMidi = Math.max(endMidi, h.midi);
      }
    }
  });
  // Ensure startMidi & endMidi land on white keys for clean edges
  if (BLACK_PCS.has(startMidi % 12)) startMidi -= 1;
  if (BLACK_PCS.has(endMidi % 12)) endMidi += 1;

  // Build highlight maps
  const byMidi = new Map();
  const byPc = new Map();
  highlights.forEach(h => {
    if (h.midi !== undefined) byMidi.set(h.midi, h);
    if (h.pc !== undefined) byPc.set(((h.pc % 12) + 12) % 12, h);
  });

  const getHighlight = (midi) => {
    if (byMidi.has(midi)) return byMidi.get(midi);
    if (matchByPc && byPc.has(midi % 12)) return byPc.get(midi % 12);
    return null;
  };

  // Enumerate keys
  const whiteKeys = [];
  const blackKeys = [];
  let whiteIdx = 0;

  for (let m = startMidi; m <= endMidi; m++) {
    const pc = m % 12;
    if (WHITE_PCS.has(pc)) {
      whiteKeys.push({ midi: m, pc, whiteIdx });
      whiteIdx++;
    } else {
      blackKeys.push({ midi: m, pc, afterWhiteIdx: whiteIdx - 1 });
    }
  }

  const wWidth = 34;
  const wHeight = compact ? 124 : 148;
  const bWidth = 22;
  const bHeight = compact ? 74 : 90;
  const totalWidth = whiteKeys.length * wWidth;

  const blackOffsetFactor = {
    1: 0.92,  // C#
    3: 1.08,  // D#
    6: 0.88,  // F#
    8: 1.00,  // G#
    10: 1.12  // A#
  };

  const ns = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(ns, 'svg');
  svg.setAttribute('viewBox', `0 0 ${totalWidth} ${wHeight + 4}`);
  svg.setAttribute('class', `piano-svg ${compact ? 'piano-compact' : ''}`);
  // Dynamic min-width proportional to key count so 2 octaves (14 white keys) fits iPhone nicely,
  // while 3 octaves (Slash Chord) stays comfortably tappable without squishing!
  const pxPerWhiteKey = compact ? 25 : 27;
  svg.style.minWidth = `${Math.max(330, whiteKeys.length * pxPerWhiteKey)}px`;
  svg.setAttribute('role', 'group');
  svg.setAttribute('aria-label', 'Interactive Piano Keyboard');

  const attachEvents = (el, midi, pc) => {
    if (!interactive && !playOnClick) return;
    el.style.cursor = 'pointer';
    const trigger = (e) => {
      e.preventDefault();
      if (playOnClick) {
        audio.playNote(midi, { duration: 1.0, velocity: 0.48 });
      }
      el.classList.add('key-pressed');
      setTimeout(() => el.classList.remove('key-pressed'), 160);
      if (onKeyClick) onKeyClick(midi, pc);
    };
    el.addEventListener('pointerdown', trigger);
  };

  // Render white keys first
  whiteKeys.forEach(k => {
    const x = k.whiteIdx * wWidth;
    const hl = getHighlight(k.midi);
    const g = document.createElementNS(ns, 'g');
    g.setAttribute('class', `pkey pkey-white ${hl ? 'role-' + hl.role : ''}`);
    g.dataset.midi = k.midi;
    g.dataset.pc = k.pc;

    const rect = document.createElementNS(ns, 'rect');
    rect.setAttribute('x', x + 0.8);
    rect.setAttribute('y', 1);
    rect.setAttribute('width', wWidth - 1.6);
    rect.setAttribute('height', wHeight);
    rect.setAttribute('rx', 4.5);
    rect.setAttribute('class', 'pkey-rect');
    g.appendChild(rect);

    const cx = x + wWidth / 2;

    if (hl) {
      // Optional Degree pill above the note dot (1, 2, 3, 4, 5, 6, 7, 9, Bass)
      if (showDegrees && hl.degree) {
        const degText = hl.degree;
        const pillW = degText.length >= 4 ? 26 : (degText.length >= 3 ? 22 : 18);
        const pillH = 14;
        const pillY = wHeight - 46;

        const degBg = document.createElementNS(ns, 'rect');
        degBg.setAttribute('x', cx - pillW / 2);
        degBg.setAttribute('y', pillY);
        degBg.setAttribute('width', pillW);
        degBg.setAttribute('height', pillH);
        degBg.setAttribute('rx', 7);
        degBg.setAttribute('class', 'pkey-deg-bg');
        g.appendChild(degBg);

        const degTxt = document.createElementNS(ns, 'text');
        degTxt.setAttribute('x', cx);
        degTxt.setAttribute('y', pillY + 10.5);
        degTxt.setAttribute('text-anchor', 'middle');
        degTxt.setAttribute('class', `pkey-deg-label ${degText.length >= 4 ? 'pkey-deg-xs' : ''}`);
        degTxt.textContent = degText;
        g.appendChild(degTxt);
      }

      // Visual color-coded circle dot with Note Name at bottom
      const circle = document.createElementNS(ns, 'circle');
      circle.setAttribute('cx', cx);
      circle.setAttribute('cy', wHeight - 17);
      circle.setAttribute('r', 11.2);
      circle.setAttribute('class', 'pkey-dot');
      g.appendChild(circle);

      const txt = document.createElementNS(ns, 'text');
      txt.setAttribute('x', cx);
      txt.setAttribute('y', wHeight - 13.5);
      txt.setAttribute('text-anchor', 'middle');
      txt.setAttribute('class', 'pkey-dot-label');
      txt.textContent = hl.label || (useFlats ? FLAT_NAMES[k.pc] : SHARP_NAMES[k.pc]);
      g.appendChild(txt);
    } else if (k.pc === 0) {
      // Mark C octave reference (C3, C4, C5)
      const txt = document.createElementNS(ns, 'text');
      txt.setAttribute('x', cx);
      txt.setAttribute('y', wHeight - 10);
      txt.setAttribute('text-anchor', 'middle');
      txt.setAttribute('class', 'pkey-c-label');
      txt.textContent = `C${Math.floor(k.midi / 12) - 1}`;
      g.appendChild(txt);
    }

    attachEvents(g, k.midi, k.pc);
    svg.appendChild(g);
  });

  // Render black keys on top
  blackKeys.forEach(k => {
    if (k.afterWhiteIdx < 0) return;
    const factor = blackOffsetFactor[k.pc] || 1.0;
    const exactX = (k.afterWhiteIdx + factor) * wWidth - bWidth / 2;
    const hl = getHighlight(k.midi);

    const g = document.createElementNS(ns, 'g');
    g.setAttribute('class', `pkey pkey-black ${hl ? 'role-' + hl.role : ''}`);
    g.dataset.midi = k.midi;
    g.dataset.pc = k.pc;

    const rect = document.createElementNS(ns, 'rect');
    rect.setAttribute('x', exactX);
    rect.setAttribute('y', 1);
    rect.setAttribute('width', bWidth);
    rect.setAttribute('height', bHeight);
    rect.setAttribute('rx', 3.5);
    rect.setAttribute('class', 'pkey-rect');
    g.appendChild(rect);

    const cx = exactX + bWidth / 2;

    if (hl) {
      // Degree badge near upper-middle of black key
      if (showDegrees && hl.degree) {
        const degText = hl.degree === 'Bass' ? 'B' : hl.degree;
        const degTxt = document.createElementNS(ns, 'text');
        degTxt.setAttribute('x', cx);
        degTxt.setAttribute('y', bHeight - 31);
        degTxt.setAttribute('text-anchor', 'middle');
        degTxt.setAttribute('class', `pkey-black-deg ${degText.length >= 3 ? 'pkey-deg-xs' : ''}`);
        degTxt.textContent = degText;
        g.appendChild(degTxt);
      }

      const circle = document.createElementNS(ns, 'circle');
      circle.setAttribute('cx', cx);
      circle.setAttribute('cy', bHeight - 14);
      circle.setAttribute('r', 9.5);
      circle.setAttribute('class', 'pkey-dot');
      g.appendChild(circle);

      const txt = document.createElementNS(ns, 'text');
      txt.setAttribute('x', cx);
      txt.setAttribute('y', bHeight - 10.8);
      txt.setAttribute('text-anchor', 'middle');
      txt.setAttribute('class', 'pkey-dot-label pkey-dot-label-sm');
      txt.textContent = hl.label || (useFlats ? FLAT_NAMES[k.pc] : SHARP_NAMES[k.pc]);
      g.appendChild(txt);
    }

    attachEvents(g, k.midi, k.pc);
    svg.appendChild(g);
  });

  container.innerHTML = '';
  container.appendChild(svg);

  // If keyboard expanded horizontally (e.g., Slash Chord or high 9th), scroll smoothly to center highlighted notes
  if (highlights.length > 0 && container.scrollWidth > container.clientWidth) {
    const midis = highlights.filter(h => h.midi !== undefined).map(h => h.midi);
    if (midis.length > 0) {
      const avgMidi = (Math.min(...midis) + Math.max(...midis)) / 2;
      const ratio = (avgMidi - startMidi) / Math.max(1, endMidi - startMidi);
      const targetScroll = Math.max(0, ratio * container.scrollWidth - container.clientWidth / 2);
      container.scrollLeft = targetScroll;
    }
  }
}

// Helper: convert chord build result into keyboard highlights (with degrees!)
export function chordToHighlights(chordObj) {
  return chordObj.notes.map(n => ({
    midi: n.midi,
    pc: n.pc,
    role: n.role,
    label: n.name,
    degree: n.degree || ''
  }));
}

// Helper: convert a Key (Major or Minor) scale into C4-anchored highlights with scale degrees 1..7 (8)
export function keyToHighlights(keyObj, { useHarmonic = false } = {}) {
  const scale = (keyObj.mode === 'minor' && useHarmonic)
    ? keyObj.harmonicScale
    : keyObj.scale;

  const h7Pc = (keyObj.mode === 'minor' && useHarmonic) ? keyObj.harmonic7.pc : -1;

  // Always start on octave 4 (C4..B4 = 60..71) so C4 is immediately the reference!
  const items = [];
  let currentMidi = 60 + keyObj.pc;

  let prevPc = -1;
  scale.forEach((noteName, idx) => {
    const pc = getPcSafe(noteName);
    if (idx > 0 && pc <= prevPc) {
      currentMidi += 12 - prevPc + pc;
    } else if (idx > 0) {
      currentMidi += pc - prevPc;
    }
    prevPc = pc;

    const isHarmonic7 = (useHarmonic && idx === 6 && pc === h7Pc);
    const isBlack = BLACK_PCS.has(pc);
    const role = isHarmonic7
      ? 'harmonic7'
      : (idx === 0 ? 'root' : (isBlack ? 'scaleBlack' : 'scaleWhite'));

    const degree = isHarmonic7 ? '#7' : String(idx + 1);

    items.push({
      midi: currentMidi,
      pc,
      role,
      label: noteName,
      degree
    });
  });

  // Add octave root (8 / 1) at the top
  const topRoot = items[0].midi + 12;
  if (topRoot <= 84) {
    items.push({
      midi: topRoot,
      pc: items[0].pc,
      role: 'root',
      label: items[0].label,
      degree: '1'
    });
  }
  return items;
}

function getPcSafe(name) {
  return NOTE_TO_PC[name] ?? 0;
}

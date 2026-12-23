// ============================================================
// keyboard.js — Responsive Color-Coded Interactive SVG Piano
// Visual roles:
//   - 'root'      : Cobalt blue (darker border, R badge) — Triad Root
//   - 'base'      : Vivid blue — Familiar 1-3-5 Triad Base
//   - 'ext'       : Vibrant coral/amber — Extension / Altered (7, 9, sus, b5, 6)
//   - 'bass'      : Royal purple — Slash Chord Left-Hand Bass
//   - 'scaleWhite': Teal/blue tint — Key Scale white note
//   - 'scaleBlack': Warm amber/coral — Key Scale black key (Sharp/Flat!)
//   - 'harmonic7' : Rose/magenta — Harmonic Minor raised 7th!
//   - 'selected'  : Indigo — User tapped in Quiz mode
//   - 'correct'   : Emerald green — Quiz correct
//   - 'wrong'     : Red — Quiz wrong tap
//   - 'missed'    : Amber outline — Quiz missed note
// ============================================================

import { audio } from './audio.js';
import { BLACK_PCS, SHARP_NAMES, FLAT_NAMES, NOTE_TO_PC } from './theory.js';

const WHITE_PCS = new Set([0, 2, 4, 5, 7, 9, 11]);

/**
 * Render an interactive SVG piano keyboard inside `container`.
 * @param {HTMLElement} container
 * @param {Object} opts
 * @param {number} opts.startMidi - default 48 (C3) or 60 (C4)
 * @param {number} opts.endMidi - default 76 (E5)
 * @param {Array<{midi?: number, pc?: number, role: string, label?: string}>} opts.highlights
 * @param {boolean} opts.matchByPc - if true, highlights match across all octaves by pitch class
 * @param {boolean} opts.useFlats - note labeling preference
 * @param {boolean} opts.interactive - if true, clicking calls onKeyClick(midi, pc)
 * @param {boolean} opts.playOnClick - if true, clicking plays the note
 * @param {function} opts.onKeyClick
 * @param {boolean} opts.compact - shorter height for inline cards
 */
export function renderKeyboard(container, opts = {}) {
  const {
    startMidi = 48,
    endMidi: requestedEndMidi = 76,
    highlights = [],
    matchByPc = false,
    useFlats = false,
    interactive = true,
    playOnClick = true,
    onKeyClick = null,
    compact = false
  } = opts;

  // Auto-expand upper range slightly if a high 9th/Slash chord reaches past E5
  const maxHighlightedMidi = highlights.reduce((m, h) => (h.midi !== undefined && h.midi > m ? h.midi : m), requestedEndMidi);
  const endMidi = Math.max(requestedEndMidi, maxHighlightedMidi);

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
      // Positioned between previous white key and next white key
      blackKeys.push({ midi: m, pc, afterWhiteIdx: whiteIdx - 1 });
    }
  }

  const wWidth = 34;
  const wHeight = compact ? 112 : 136;
  const bWidth = 22;
  const bHeight = compact ? 68 : 84;
  const totalWidth = whiteKeys.length * wWidth;

  // Slightly offset black keys around the white-key border (afterWhiteIdx + 1)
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

    // Note label at bottom of white key
    const labelText = hl && hl.label
      ? hl.label
      : (k.pc === 0 ? `C${Math.floor(k.midi / 12) - 1}` : (hl ? (useFlats ? FLAT_NAMES[k.pc] : SHARP_NAMES[k.pc]) : ''));

    if (hl) {
      // Visual badge dot for color-coded memory
      const circle = document.createElementNS(ns, 'circle');
      circle.setAttribute('cx', x + wWidth / 2);
      circle.setAttribute('cy', wHeight - 18);
      circle.setAttribute('r', 11.5);
      circle.setAttribute('class', 'pkey-dot');
      g.appendChild(circle);

      const txt = document.createElementNS(ns, 'text');
      txt.setAttribute('x', x + wWidth / 2);
      txt.setAttribute('y', wHeight - 14);
      txt.setAttribute('text-anchor', 'middle');
      txt.setAttribute('class', 'pkey-dot-label');
      txt.textContent = hl.label || (useFlats ? FLAT_NAMES[k.pc] : SHARP_NAMES[k.pc]);
      g.appendChild(txt);
    } else if (labelText) {
      const txt = document.createElementNS(ns, 'text');
      txt.setAttribute('x', x + wWidth / 2);
      txt.setAttribute('y', wHeight - 10);
      txt.setAttribute('text-anchor', 'middle');
      txt.setAttribute('class', 'pkey-c-label');
      txt.textContent = labelText;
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

    if (hl) {
      const circle = document.createElementNS(ns, 'circle');
      circle.setAttribute('cx', exactX + bWidth / 2);
      circle.setAttribute('cy', bHeight - 15);
      circle.setAttribute('r', 9.5);
      circle.setAttribute('class', 'pkey-dot');
      g.appendChild(circle);

      const txt = document.createElementNS(ns, 'text');
      txt.setAttribute('x', exactX + bWidth / 2);
      txt.setAttribute('y', bHeight - 11.5);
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
}

// Helper: convert chord build result into keyboard highlights
export function chordToHighlights(chordObj) {
  return chordObj.notes.map(n => ({
    midi: n.midi,
    pc: n.pc,
    role: n.role,
    label: n.name
  }));
}

// Helper: convert a Key (Major or Minor) scale into visual Black-Key / White-Key highlights
export function keyToHighlights(keyObj, { useHarmonic = false } = {}) {
  const scale = (keyObj.mode === 'minor' && useHarmonic)
    ? keyObj.harmonicScale
    : keyObj.scale;

  const h7Pc = (keyObj.mode === 'minor' && useHarmonic) ? keyObj.harmonic7.pc : -1;

  // Map 1 octave starting from root near C4 (57..71)
  const items = [];
  let currentMidi = 48 + keyObj.pc;
  if (currentMidi < 53) currentMidi += 12; // keep comfortably centered on C3..E5

  let prevPc = -1;
  scale.forEach((noteName, idx) => {
    // compute pitch class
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

    // Keep short visual label on keys
    let shortLbl = noteName;
    if (shortLbl === 'E#') shortLbl = 'E#';
    if (shortLbl === 'Cb') shortLbl = 'Cb';

    items.push({
      midi: currentMidi,
      pc,
      role,
      label: shortLbl
    });
  });

  // Add octave root at the top if within range
  const topRoot = items[0].midi + 12;
  if (topRoot <= 76) {
    items.push({
      midi: topRoot,
      pc: items[0].pc,
      role: 'root',
      label: items[0].label
    });
  }
  return items;
}

function getPcSafe(name) {
  return NOTE_TO_PC[name] ?? 0;
}

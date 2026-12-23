// ============================================================
// diagrams.js — Crisp Static SVG Visual Diagrams for Lessons 1–8
// Uses exact piano geometry & CSS theme variables (Light + Dark)
// Zero external images needed; razor-sharp on Retina displays.
// ============================================================

const WHITE_PCS = new Set([0, 2, 4, 5, 7, 9, 11]);
const BLACK_OFFSET = { 1: 0.92, 3: 1.08, 6: 0.88, 8: 1.00, 10: 1.12 };

const PALETTE = {
  blue:   { fillW: '#dbeafe', strokeW: '#2563eb', fillB: '#2563eb', dot: '#1d4ed8', text: '#1d4ed8' },
  orange: { fillW: '#ffedd5', strokeW: '#ea580c', fillB: '#ea580c', dot: '#c2410c', text: '#c2410c' },
  purple: { fillW: '#f3e8ff', strokeW: '#7c3aed', fillB: '#7c3aed', dot: '#6d28d9', text: '#6d28d9' },
  rose:   { fillW: '#ffe4e6', strokeW: '#e11d48', fillB: '#e11d48', dot: '#be123c', text: '#be123c' },
  green:  { fillW: '#d1fae5', strokeW: '#059669', fillB: '#059669', dot: '#047857', text: '#047857' },
  teal:   { fillW: '#e0f2fe', strokeW: '#0284c7', fillB: '#0284c7', dot: '#0369a1', text: '#0369a1' },
  dim:    { fillW: '#e5e7eb', strokeW: '#9ca3af', fillB: '#6b7280', dot: '#6b7280', text: '#6b7280' }
};

/**
 * Compute exact SVG geometry for a static mini piano strip.
 */
function buildPianoSvgParts({
  startMidi = 60,
  endMidi = 72,
  wW = 34,
  wH = 104,
  bW = 22,
  bH = 62,
  offsetX = 0,
  offsetY = 0,
  highlights = {}, // midi -> { color: 'blue'|'orange'|..., label?: string, topBadge?: string, dashed?: boolean }
  showC = false
}) {
  const whiteKeys = [];
  const blackKeys = [];
  let wIdx = 0;

  for (let m = startMidi; m <= endMidi; m++) {
    const pc = m % 12;
    if (WHITE_PCS.has(pc)) {
      whiteKeys.push({ midi: m, pc, x: offsetX + wIdx * wW, wIdx });
      wIdx++;
    } else {
      blackKeys.push({ midi: m, pc, afterWhiteIdx: wIdx - 1 });
    }
  }

  const pos = new Map();
  let svg = '';

  // Draw white keys
  whiteKeys.forEach(k => {
    const hl = highlights[k.midi];
    const pal = hl ? (PALETTE[hl.color] || PALETTE.blue) : null;
    const cx = k.x + wW / 2;
    pos.set(k.midi, { cx, x: k.x, w: wW, topY: offsetY, bottomY: offsetY + wH, dotY: offsetY + wH - 16, isBlack: false });

    const fill = pal ? pal.fillW : 'var(--wk-fill)';
    const stroke = pal ? pal.strokeW : 'var(--wk-stroke)';
    const sw = pal ? 1.8 : 1.1;
    const dash = hl && hl.dashed ? 'stroke-dasharray="4 2"' : '';

    svg += `<rect x="${k.x + 0.6}" y="${offsetY}" width="${wW - 1.2}" height="${wH}" rx="4" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" ${dash} />`;

    if (hl && hl.topBadge) {
      const bw = hl.topBadge.length >= 3 ? 22 : 17;
      svg += `<rect x="${cx - bw / 2}" y="${offsetY + wH - 42}" width="${bw}" height="13" rx="6.5" fill="rgba(255,255,255,0.92)" stroke="${pal.strokeW}" stroke-width="0.9" />`;
      svg += `<text x="${cx}" y="${offsetY + wH - 32.5}" text-anchor="middle" font-size="${hl.topBadge.length >= 3 ? 7.5 : 8.8}" font-weight="800" fill="${pal.text}">${hl.topBadge}</text>`;
    }

    if (hl && hl.label) {
      svg += `<circle cx="${cx}" cy="${offsetY + wH - 16}" r="10.5" fill="${pal.dot}" />`;
      svg += `<text x="${cx}" y="${offsetY + wH - 12.6}" text-anchor="middle" font-size="${hl.label.length >= 3 ? 7.5 : 9}" font-weight="700" fill="#fff">${hl.label}</text>`;
    } else if (showC && k.pc === 0) {
      svg += `<text x="${cx}" y="${offsetY + wH - 8}" text-anchor="middle" font-size="8.5" font-weight="700" fill="#9ca3af">C${Math.floor(k.midi / 12) - 1}</text>`;
    }
  });

  // Draw black keys
  blackKeys.forEach(k => {
    if (k.afterWhiteIdx < 0) return;
    const factor = BLACK_OFFSET[k.pc] || 1.0;
    const bx = offsetX + (k.afterWhiteIdx + factor) * wW - bW / 2;
    const cx = bx + bW / 2;
    const hl = highlights[k.midi];
    const pal = hl ? (PALETTE[hl.color] || PALETTE.orange) : null;
    pos.set(k.midi, { cx, x: bx, w: bW, topY: offsetY, bottomY: offsetY + bH, dotY: offsetY + bH - 13, isBlack: true });

    const fill = pal ? pal.fillB : 'var(--bk-fill)';
    const stroke = pal ? pal.dot : 'var(--bk-stroke)';
    const dash = hl && hl.dashed ? 'stroke-dasharray="3 2"' : '';

    svg += `<rect x="${bx}" y="${offsetY}" width="${bW}" height="${bH}" rx="3" fill="${fill}" stroke="${stroke}" stroke-width="1.2" ${dash} />`;

    if (hl && hl.topBadge) {
      svg += `<text x="${cx}" y="${offsetY + bH - 27}" text-anchor="middle" font-size="8" font-weight="800" fill="#fff">${hl.topBadge}</text>`;
    }
    if (hl && hl.label) {
      svg += `<circle cx="${cx}" cy="${offsetY + bH - 13}" r="8.8" fill="${pal.dot}" />`;
      svg += `<text x="${cx}" y="${offsetY + bH - 9.8}" text-anchor="middle" font-size="7.6" font-weight="700" fill="#fff">${hl.label}</text>`;
    }
  });

  return { svg, pos, width: wIdx * wW, height: wH };
}

/**
 * Draw an SVG arc + centered pill label between two X coordinates.
 */
function arcLabel(x1, x2, baseY, peakOffset, text, color = '#2563eb', dashed = false) {
  const mx = (x1 + x2) / 2;
  const cy = baseY + peakOffset;
  const labelY = baseY + peakOffset * 0.58;
  const w = Math.max(24, text.length * 8.5 + 10);
  const dashAttr = dashed ? 'stroke-dasharray="4 3"' : '';
  return `
    <path d="M ${x1} ${baseY} Q ${mx} ${cy} ${x2} ${baseY}" fill="none" stroke="${color}" stroke-width="1.8" ${dashAttr} />
    <rect x="${mx - w / 2}" y="${labelY - 8.5}" width="${w}" height="17" rx="8.5" fill="${color}" />
    <text x="${mx}" y="${labelY + 3.2}" text-anchor="middle" font-size="9.5" font-weight="800" fill="#fff">${text}</text>
  `;
}

/**
 * Draw a crisp horizontal bracket with label above keys.
 */
function topBracket(x1, x2, y, text, color = 'var(--text-2)') {
  const mx = (x1 + x2) / 2;
  return `
    <path d="M ${x1} ${y + 6} L ${x1} ${y} L ${x2} ${y} L ${x2} ${y + 6}" fill="none" stroke="${color}" stroke-width="1.5" />
    <text x="${mx}" y="${y - 5}" text-anchor="middle" font-size="10.5" font-weight="700" fill="${color}">${text}</text>
  `;
}

function wrapFigure(title, svgMarkup, caption = '') {
  return `
    <figure class="visual-diagram">
      ${title ? `<div class="diagram-title">📐 圖解｜${title}</div>` : ''}
      <div class="diagram-scroll">${svgMarkup}</div>
      ${caption ? `<figcaption class="diagram-caption">${caption}</figcaption>` : ''}
    </figure>
  `;
}

// ============================================================
// All 13 Bespoke Static Diagrams (Lessons 1–8)
// ============================================================
const DIAGRAMS = {
  // Lesson 1.1: Keyboard 7 white + 5 black anatomy & E-F / B-C half steps
  'keyboard-anatomy'() {
    const p = buildPianoSvgParts({
      startMidi: 60, endMidi: 72, wW: 44, wH: 108, bW: 27, bH: 64, offsetX: 16, offsetY: 36,
      highlights: {
        60: { color: 'blue', label: 'C' },
        62: { color: 'teal', label: 'D' },
        64: { color: 'rose', label: 'E' },
        65: { color: 'rose', label: 'F' },
        67: { color: 'teal', label: 'G' },
        69: { color: 'teal', label: 'A' },
        71: { color: 'rose', label: 'B' },
        72: { color: 'rose', label: 'C5' }
      }
    });
    const xC = p.pos.get(60).cx, xD = p.pos.get(62).cx, xE = p.pos.get(64).cx, xF = p.pos.get(65).cx;
    const xG = p.pos.get(67).cx, xA = p.pos.get(69).cx, xB = p.pos.get(71).cx, xC5 = p.pos.get(72).cx;
    const by = 148;
    let overlay = '';
    overlay += topBracket(p.pos.get(61).x, p.pos.get(63).x + 27, 22, '2 顆黑鍵組', '#2563eb');
    overlay += topBracket(p.pos.get(66).x, p.pos.get(70).x + 27, 22, '3 顆黑鍵組', '#ea580c');
    overlay += arcLabel(xC, xD, by, 34, '全', '#0284c7');
    overlay += arcLabel(xD, xE, by, 34, '全', '#0284c7');
    overlay += arcLabel(xE, xF, by, 38, '半 (無黑鍵)', '#e11d48');
    overlay += arcLabel(xF, xG, by, 34, '全', '#0284c7');
    overlay += arcLabel(xG, xA, by, 34, '全', '#0284c7');
    overlay += arcLabel(xA, xB, by, 34, '全', '#0284c7');
    overlay += arcLabel(xB, xC5, by, 38, '半', '#e11d48');

    const totalW = p.width + 32;
    const svg = `<svg viewBox="0 0 ${totalW} 194" class="diagram-svg" style="min-width:340px;">${p.svg}${overlay}</svg>`;
    return wrapFigure(
      '一個八度的 12 個半音與「全–全–半–全–全–全–半」結構',
      svg,
      '紅色處 E–F 與 B–C 之間天生沒有黑鍵，就是 1 個半音（H）；其餘相鄰白鍵之間夾著 1 顆黑鍵，相距 2 個半音＝1 個全音（W）。'
    );
  },

  // Lesson 1.2: Degree ruler 1..7 + b3/b7 + 9 = high 2
  'degree-ruler'() {
    const p = buildPianoSvgParts({
      startMidi: 60, endMidi: 74, wW: 40, wH: 112, bW: 25, bH: 66, offsetX: 14, offsetY: 36,
      highlights: {
        60: { color: 'blue', label: 'C', topBadge: '1' },
        62: { color: 'teal', label: 'D', topBadge: '2' },
        63: { color: 'orange', label: 'Eb', topBadge: 'b3' },
        64: { color: 'blue', label: 'E', topBadge: '3' },
        65: { color: 'teal', label: 'F', topBadge: '4' },
        67: { color: 'blue', label: 'G', topBadge: '5' },
        69: { color: 'teal', label: 'A', topBadge: '6' },
        70: { color: 'orange', label: 'Bb', topBadge: 'b7' },
        71: { color: 'blue', label: 'B', topBadge: '7' },
        72: { color: 'blue', label: 'C5', topBadge: '8' },
        74: { color: 'orange', label: 'D5', topBadge: '9' }
      }
    });
    const xD = p.pos.get(62).cx, xD5 = p.pos.get(74).cx;
    const xE = p.pos.get(64).cx, xEb = p.pos.get(63).cx;
    const xB = p.pos.get(71).cx, xBb = p.pos.get(70).cx;
    let overlay = '';
    overlay += arcLabel(xD, xD5, 34, -30, '9 音 ＝ 高八度的 2 音 (+12)', '#ea580c', true);
    overlay += `<path d="M ${xE} 152 Q ${(xE + xEb) / 2} 170 ${xEb} 106" fill="none" stroke="#ea580c" stroke-width="1.6" stroke-dasharray="3 2" />`;
    overlay += `<text x="${(xE + xEb) / 2 - 4}" y="170" text-anchor="middle" font-size="9.5" font-weight="800" fill="#ea580c">降半音 = b3</text>`;
    overlay += `<path d="M ${xB} 152 Q ${(xB + xBb) / 2} 170 ${xBb} 106" fill="none" stroke="#ea580c" stroke-width="1.6" stroke-dasharray="3 2" />`;
    overlay += `<text x="${(xB + xBb) / 2 - 4}" y="170" text-anchor="middle" font-size="9.5" font-weight="800" fill="#ea580c">降半音 = b7</text>`;

    const totalW = p.width + 28;
    const svg = `<svg viewBox="0 0 ${totalW} 180" class="diagram-svg" style="min-width:350px;">${p.svg}${overlay}</svg>`;
    return wrapFigure(
      '琴鍵度數尺規：大調基準 1–7、升降微調（b3 / b7）與 9 音關係',
      svg,
      '記住這把相對尺規，就能把「1-3-5-7-9」套到任何根音，不必逐個調重背音名。'
    );
  },

  // Lesson 2.1: Why G Major needs F# and F Major needs Bb (W-W-H-W-W-W-H)
  'wwh-derivation'() {
    // Top row: G Major (G4..G5 = 67..79)
    const gP = buildPianoSvgParts({
      startMidi: 67, endMidi: 79, wW: 42, wH: 94, bW: 26, bH: 56, offsetX: 16, offsetY: 46,
      highlights: {
        67: { color: 'blue', label: 'G', topBadge: '1' },
        69: { color: 'teal', label: 'A', topBadge: '2' },
        71: { color: 'teal', label: 'B', topBadge: '3' },
        72: { color: 'teal', label: 'C', topBadge: '4' },
        74: { color: 'teal', label: 'D', topBadge: '5' },
        76: { color: 'teal', label: 'E', topBadge: '6' },
        77: { color: 'dim', label: 'F', dashed: true },
        78: { color: 'orange', label: 'F#', topBadge: '7' },
        79: { color: 'blue', label: 'G5', topBadge: '8' }
      }
    });
    let gOver = `<text x="16" y="18" font-size="12" font-weight="800" fill="var(--text)">例 A｜G 大調（G Major）：為何必須把 F 升高成 F#？</text>`;
    const gNotes = [67, 69, 71, 72, 74, 76, 78, 79];
    const gSteps = ['全', '全', '半', '全', '全', '全', '半!'];
    for (let i = 0; i < 7; i++) {
      const x1 = gP.pos.get(gNotes[i]).cx;
      const x2 = gP.pos.get(gNotes[i + 1]).cx;
      const isHalf = i === 2 || i === 6;
      gOver += arcLabel(x1, x2, 44, -22, gSteps[i], isHalf ? '#ea580c' : '#2563eb');
    }
    const gSvg = `<svg viewBox="0 0 ${gP.width + 32} 148" class="diagram-svg" style="min-width:340px;">${gP.svg}${gOver}</svg>`;

    // Bottom row: F Major (F4..F5 = 65..77)
    const fP = buildPianoSvgParts({
      startMidi: 65, endMidi: 77, wW: 42, wH: 94, bW: 26, bH: 56, offsetX: 16, offsetY: 46,
      highlights: {
        65: { color: 'blue', label: 'F', topBadge: '1' },
        67: { color: 'teal', label: 'G', topBadge: '2' },
        69: { color: 'teal', label: 'A', topBadge: '3' },
        70: { color: 'orange', label: 'Bb', topBadge: '4' },
        71: { color: 'dim', label: 'B', dashed: true },
        72: { color: 'teal', label: 'C', topBadge: '5' },
        74: { color: 'teal', label: 'D', topBadge: '6' },
        76: { color: 'teal', label: 'E', topBadge: '7' },
        77: { color: 'blue', label: 'F5', topBadge: '8' }
      }
    });
    let fOver = `<text x="16" y="18" font-size="12" font-weight="800" fill="var(--text)">例 B｜F 大調（F Major）：為何必須把 B 降低成 Bb？</text>`;
    const fNotes = [65, 67, 69, 70, 72, 74, 76, 77];
    const fSteps = ['全', '全', '半!', '全', '全', '全', '半'];
    for (let i = 0; i < 7; i++) {
      const x1 = fP.pos.get(fNotes[i]).cx;
      const x2 = fP.pos.get(fNotes[i + 1]).cx;
      const isHalf = i === 2 || i === 6;
      fOver += arcLabel(x1, x2, 44, -22, fSteps[i], isHalf ? '#ea580c' : '#2563eb');
    }
    const fSvg = `<svg viewBox="0 0 ${fP.width + 32} 148" class="diagram-svg" style="min-width:340px;">${fP.svg}${fOver}</svg>`;

    return wrapFigure(
      '用「全–全–半–全–全–全–半」推導升降記號的由來',
      `<div class="diagram-stack">${gSvg}${fSvg}</div>`,
      '灰色虛線鍵代表原本不符合公式的白鍵；橘色黑鍵則是為了維持「第 3–4 音半音、第 7–8 音半音」而做的修正。'
    );
  },

  // Lesson 2.3: Black-key mirror symmetry cards
  'blackkey-symmetry'() {
    const cards = [
      { title: 'D Major (2#)', sub: '兩組黑鍵最左邊：C#, F#', blacks: [61, 66], color: 'blue' },
      { title: 'Bb Major (2b)', sub: '兩組黑鍵最右邊：Eb, Bb（鏡像）', blacks: [63, 70], color: 'orange' },
      { title: 'E Major (4#)', sub: '除最右 A# 外，4 個黑鍵全按', blacks: [61, 63, 66, 68], color: 'blue' },
      { title: 'Ab Major (4b)', sub: '除最左 Gb 外，4 個黑鍵全按（鏡像）', blacks: [61, 63, 68, 70], color: 'orange' },
      { title: 'B Major (5#)', sub: '5 顆黑鍵全按！白鍵僅剩 B, E', blacks: [61, 63, 66, 68, 70], whites: [64, 71], color: 'blue' },
      { title: 'Db Major (5b)', sub: '5 顆黑鍵全按！白鍵僅剩 C, F', blacks: [61, 63, 66, 68, 70], whites: [60, 65], color: 'orange' }
    ];

    const html = cards.map(c => {
      const hl = {};
      c.blacks.forEach(m => { hl[m] = { color: c.color }; });
      (c.whites || []).forEach(m => { hl[m] = { color: 'teal' }; });
      const p = buildPianoSvgParts({
        startMidi: 60, endMidi: 71, wW: 24, wH: 64, bW: 16, bH: 38, offsetX: 4, offsetY: 4, highlights: hl
      });
      return `
        <div class="sym-card">
          <div class="sym-head"><strong>${c.title}</strong></div>
          <svg viewBox="0 0 ${p.width + 8} 72" style="width:100%;height:auto;display:block;">${p.svg}</svg>
          <div class="sym-sub">${c.sub}</div>
        </div>
      `;
    }).join('');

    return wrapFigure(
      '黑鍵幾何形狀對稱記憶圖（看形狀比背字母快十倍）',
      `<div class="sym-grid">${html}</div>`,
      '將升號調（藍色）與降號調（橘色）成對記憶：D ↔ Bb、E ↔ Ab 都是完美的左右鏡像！'
    );
  },

  // Lesson 2.4: Relative Minor (-3 semitones) & tonal center shift
  'relative-minor-shift'() {
    const p = buildPianoSvgParts({
      startMidi: 57, endMidi: 72, wW: 36, wH: 100, bW: 23, bH: 60, offsetX: 14, offsetY: 42,
      highlights: {
        57: { color: 'purple', label: 'A', topBadge: '小調1' },
        59: { color: 'teal', label: 'B' },
        60: { color: 'blue', label: 'C', topBadge: '大調1' },
        62: { color: 'teal', label: 'D' },
        64: { color: 'blue', label: 'E', topBadge: '大3' },
        65: { color: 'teal', label: 'F' },
        67: { color: 'teal', label: 'G' },
        69: { color: 'purple', label: 'A' }
      }
    });
    const xC = p.pos.get(60).cx, xA = p.pos.get(57).cx, xE = p.pos.get(64).cx;
    let over = '';
    over += arcLabel(xC, xA, 38, -28, '往左退 3 個半音 (B→Bb→A)', '#7c3aed');
    over += arcLabel(xA, xC, 146, 32, 'Am: 1→b3 (+3 半音)', '#7c3aed');
    over += arcLabel(xC, xE, 146, 32, 'C: 1→3 (+4 半音)', '#2563eb');
    const svg = `<svg viewBox="0 0 ${p.width + 28} 190" class="diagram-svg" style="min-width:340px;">${p.svg}${over}</svg>`;
    return wrapFigure(
      '關係大小調原理：C Major 往左退 3 個半音 ＝ A Minor',
      svg,
      '雖然共用同一套白鍵，但只要把主音（1）從 C 移到 A，前三個音的距離立刻從「+4 半音（大三度）」變成「+3 半音（小三度）」，情緒因而轉柔。'
    );
  },

  // Lesson 2.5: Harmonic Minor Leading Tone Gravity
  'harmonic-gravity'() {
    const p = buildPianoSvgParts({
      startMidi: 64, endMidi: 72, wW: 48, wH: 94, bW: 30, bH: 56, offsetX: 16, offsetY: 42,
      highlights: {
        64: { color: 'blue', label: 'E', topBadge: '5' },
        65: { color: 'teal', label: 'F', topBadge: '6' },
        67: { color: 'dim', label: 'G', topBadge: '自然7', dashed: true },
        68: { color: 'rose', label: 'G#', topBadge: '#7導音' },
        69: { color: 'purple', label: 'A', topBadge: '主音1' }
      }
    });
    const xG = p.pos.get(67).cx, xGs = p.pos.get(68).cx, xA = p.pos.get(69).cx;
    let over = '';
    over += arcLabel(xG, xGs, 38, -24, '臨時升半音', '#e11d48');
    over += arcLabel(xGs, xA, 140, 30, '僅差 1 半音 → 強力拉回 A！', '#7c3aed');
    const svg = `<svg viewBox="0 0 ${p.width + 32} 182" class="diagram-svg" style="min-width:300px;">${p.svg}${over}</svg>`;
    return wrapFigure(
      'Harmonic Minor 導音引力：G → G# → A',
      svg,
      '自然第 7 音 G 距離 A 有 2 個半音（引力弱）；把 G 臨時升高半音成 G# 後緊貼著主音 A，產生強烈的回歸牽引（E7 → Am）。'
    );
  },

  // Lesson 3.1: Lv.1 4-card visual finger shift from C triad
  'lv1-finger-shift'() {
    const panels = [
      {
        title: 'Major (1-3-5)', sub: '+4 半音 → +3 半音',
        hl: { 60: { color: 'blue', label: 'C', topBadge: '1' }, 64: { color: 'blue', label: 'E', topBadge: '3' }, 67: { color: 'blue', label: 'G', topBadge: '5' } },
        range: [60, 71]
      },
      {
        title: 'Minor (1-b3-5)', sub: '3 音左退 1 格 (+3 → +4)',
        hl: { 60: { color: 'blue', label: 'C', topBadge: '1' }, 63: { color: 'orange', label: 'Eb', topBadge: 'b3' }, 64: { color: 'dim', dashed: true }, 67: { color: 'blue', label: 'G', topBadge: '5' } },
        range: [60, 71]
      },
      {
        title: 'sus4 / sus2', sub: '3 音右推→4 (F) 或左退→2 (D)',
        hl: { 60: { color: 'blue', label: 'C', topBadge: '1' }, 62: { color: 'orange', label: 'D', topBadge: '2' }, 64: { color: 'dim', dashed: true }, 65: { color: 'orange', label: 'F', topBadge: '4' }, 67: { color: 'blue', label: 'G', topBadge: '5' } },
        range: [60, 71]
      },
      {
        title: 'add9 (1-3-5-9)', sub: '保留 1-3-5 ＋ 高八度 2 音 (D5)',
        hl: { 60: { color: 'blue', label: 'C', topBadge: '1' }, 64: { color: 'blue', label: 'E', topBadge: '3' }, 67: { color: 'blue', label: 'G', topBadge: '5' }, 74: { color: 'orange', label: 'D5', topBadge: '9' } },
        range: [60, 76]
      }
    ];

    const html = panels.map(item => {
      const p = buildPianoSvgParts({
        startMidi: item.range[0], endMidi: item.range[1], wW: 26, wH: 82, bW: 17, bH: 48, offsetX: 4, offsetY: 4, highlights: item.hl
      });
      return `
        <div class="sym-card">
          <div class="sym-head"><strong>${item.title}</strong></div>
          <svg viewBox="0 0 ${p.width + 8} 90" style="width:100%;height:auto;display:block;">${p.svg}</svg>
          <div class="sym-sub">${item.sub}</div>
        </div>
      `;
    }).join('');

    return wrapFigure(
      'Lv.1 指型對照：從藍色 1-3-5 只改動 1 顆橘色音',
      `<div class="sym-grid sym-grid-2">${html}</div>`,
      '灰色虛線鍵標示原本的 3 音（E）；無論換成哪個根音，這四種手型變化規律都完全相同。'
    );
  },

  // Lesson 4.1: Counting backward from octave C5 for maj7 / 7 / 6
  'seventh-backward-shortcut'() {
    const p = buildPianoSvgParts({
      startMidi: 60, endMidi: 72, wW: 42, wH: 108, bW: 26, bH: 64, offsetX: 16, offsetY: 50,
      highlights: {
        60: { color: 'blue', label: 'C', topBadge: '1' },
        64: { color: 'blue', label: 'E', topBadge: '3' },
        67: { color: 'blue', label: 'G', topBadge: '5' },
        69: { color: 'teal', label: 'A', topBadge: '6' },
        70: { color: 'orange', label: 'Bb', topBadge: 'b7' },
        71: { color: 'rose', label: 'B', topBadge: '7' },
        72: { color: 'blue', label: 'C5', topBadge: '基準8', dashed: true }
      }
    });
    const xC5 = p.pos.get(72).cx, xB = p.pos.get(71).cx, xBb = p.pos.get(70).cx, xA = p.pos.get(69).cx;
    let over = '';
    over += arcLabel(xC5, xB, 46, -24, '-1 → maj7', '#e11d48');
    over += arcLabel(xC5, xBb, 162, 26, '-2 → 7 / m7', '#ea580c');
    over += arcLabel(xC5, xA, 162, 54, '-3 → 6 / m6', '#0284c7');
    const svg = `<svg viewBox="0 0 ${p.width + 32} 214" class="diagram-svg" style="min-width:340px;">${p.svg}${over}</svg>`;
    return wrapFigure(
      '秒算七和弦與六和弦：從高八度根音（8）往左倒退',
      svg,
      '不必從下往上苦數 10 或 11 個半音：先找上方同音名（C5），退 1 格就是 maj7、退 2 格就是 7 / m7、退 3 格就是 6 / m6！'
    );
  },

  // Lesson 4.2: G7 -> C Tritone bidirectional half-step resolution
  'tritone-resolution'() {
    const p = buildPianoSvgParts({
      startMidi: 60, endMidi: 72, wW: 42, wH: 104, bW: 26, bH: 60, offsetX: 16, offsetY: 46,
      highlights: {
        60: { color: 'green', label: 'C', topBadge: '解決' },
        62: { color: 'blue', label: 'D', topBadge: '5' },
        64: { color: 'green', label: 'E', topBadge: '解決' },
        65: { color: 'rose', label: 'F', topBadge: 'b7' },
        67: { color: 'blue', label: 'G', topBadge: '1' },
        71: { color: 'rose', label: 'B', topBadge: '3' },
        72: { color: 'green', label: 'C5', topBadge: '解決' }
      }
    });
    const xF = p.pos.get(65).cx, xE = p.pos.get(64).cx, xB = p.pos.get(71).cx, xC5 = p.pos.get(72).cx;
    let over = '';
    over += arcLabel(xF, xB, 42, -32, '三全音 Tritone（剛好 6 半音，極不穩定！）', '#e11d48', true);
    over += arcLabel(xF, xE, 154, 30, 'F 降半音→E', '#059669');
    over += arcLabel(xB, xC5, 154, 30, 'B 升半音→C', '#059669');
    const svg = `<svg viewBox="0 0 ${p.width + 32} 196" class="diagram-svg" style="min-width:340px;">${p.svg}${over}</svg>`;
    return wrapFigure(
      '屬七和弦（G7 → C）強烈解決引力的物理秘密',
      svg,
      '紅色兩音 F (b7) 與 B (3) 構成極具張力的三全音；當和弦轉向 C 時，F 往下 1 格落到 E、B 往上 1 格爬到 C，雙向同時安定下來！'
    );
  },

  // Lesson 5.1: Lv.3 visual shortcuts (Bm7b5 split, Cdim7 3+3+3+3 symmetry, Cmaj9 split)
  'lv3-shortcuts'() {
    // 1. Bm7b5 = LH B + RH Dm
    const p1 = buildPianoSvgParts({
      startMidi: 59, endMidi: 71, wW: 36, wH: 92, bW: 23, bH: 54, offsetX: 14, offsetY: 36,
      highlights: {
        59: { color: 'purple', label: 'B', topBadge: '左手1' },
        62: { color: 'orange', label: 'D', topBadge: 'b3' },
        65: { color: 'orange', label: 'F', topBadge: 'b5' },
        69: { color: 'orange', label: 'A', topBadge: 'b7' }
      }
    });
    const o1 = topBracket(p1.pos.get(62).x, p1.pos.get(69).x + 36, 22, '右手彈高 3 半音的小三和弦：Dm (D-F-A)', '#ea580c') +
      `<text x="${p1.pos.get(59).cx}" y="22" text-anchor="middle" font-size="10" font-weight="800" fill="#7c3aed">Bm7b5</text>`;
    const svg1 = `<svg viewBox="0 0 ${p1.width + 28} 134" class="diagram-svg" style="min-width:310px;">${p1.svg}${o1}</svg>`;

    // 2. Cdim7 = 3 + 3 + 3 + 3 symmetry
    const p2 = buildPianoSvgParts({
      startMidi: 60, endMidi: 72, wW: 36, wH: 92, bW: 23, bH: 54, offsetX: 14, offsetY: 38,
      highlights: {
        60: { color: 'blue', label: 'C', topBadge: '1' },
        63: { color: 'orange', label: 'Eb', topBadge: 'b3' },
        66: { color: 'orange', label: 'Gb', topBadge: 'b5' },
        69: { color: 'orange', label: 'A', topBadge: 'bb7' },
        72: { color: 'blue', label: 'C5', dashed: true }
      }
    });
    const dNotes = [60, 63, 66, 69, 72];
    let o2 = '';
    for (let i = 0; i < 4; i++) {
      o2 += arcLabel(p2.pos.get(dNotes[i]).cx, p2.pos.get(dNotes[i + 1]).cx, 34, -22, '+3', '#ea580c');
    }
    const svg2 = `<svg viewBox="0 0 ${p2.width + 28} 136" class="diagram-svg" style="min-width:310px;">${p2.svg}${o2}</svg>`;

    // 3. Cmaj9 = LH C + RH Em7
    const p3 = buildPianoSvgParts({
      startMidi: 60, endMidi: 74, wW: 34, wH: 92, bW: 22, bH: 54, offsetX: 14, offsetY: 36,
      highlights: {
        60: { color: 'purple', label: 'C', topBadge: '左手1' },
        64: { color: 'blue', label: 'E', topBadge: '3' },
        67: { color: 'blue', label: 'G', topBadge: '5' },
        71: { color: 'orange', label: 'B', topBadge: '7' },
        74: { color: 'orange', label: 'D5', topBadge: '9' }
      }
    });
    const o3 = topBracket(p3.pos.get(64).x, p3.pos.get(74).x + 34, 22, '右手輕鬆彈 Em7 (E-G-B-D) ＝ 完整 Cmaj9！', '#2563eb');
    const svg3 = `<svg viewBox="0 0 ${p3.width + 28} 134" class="diagram-svg" style="min-width:330px;">${p3.svg}${o3}</svg>`;

    return wrapFigure(
      'Lv.3 三大實戰指型捷徑：拆分雙手與等距對稱',
      `<div class="diagram-stack">
        <div><div class="diagram-sub-label">① 半減七捷徑（Bm7b5 ＝ 左手 B ＋ 右手 Dm）</div>${svg1}</div>
        <div><div class="diagram-sub-label">② 減七完全對稱（Cdim7 ＝ 3 + 3 + 3 + 3，全鋼琴僅 3 種形狀）</div>${svg2}</div>
        <div><div class="diagram-sub-label">③ 九和弦雙手拆分（Cmaj9 ＝ 左手 C ＋ 右手 Em7）</div>${svg3}</div>
      </div>`,
      '遇到複雜代號別硬背 5 個音，用「左手根音＋右手熟知的三／七和弦」立刻變簡單！'
    );
  },

  // Lesson 6.1: Why Diatonic chord qualities are fixed (skipping every other white key)
  'diatonic-stacking'() {
    const items = [
      { title: 'I 級：C (Major)', sub: 'C-E-G ＝ +4 +3 半音', hl: { 60: { color: 'blue', label: 'C' }, 64: { color: 'blue', label: 'E' }, 67: { color: 'blue', label: 'G' } }, range: [60, 71] },
      { title: 'ii 級：Dm (Minor)', sub: 'D-F-A ＝ +3 +4 半音', hl: { 62: { color: 'teal', label: 'D' }, 65: { color: 'teal', label: 'F' }, 69: { color: 'teal', label: 'A' } }, range: [60, 71] },
      { title: 'vii° 級：Bdim (減三)', sub: 'B-D-F ＝ +3 +3 半音', hl: { 71: { color: 'rose', label: 'B' }, 74: { color: 'rose', label: 'D' }, 77: { color: 'rose', label: 'F' } }, range: [69, 79] }
    ];
    const html = items.map(it => {
      const p = buildPianoSvgParts({
        startMidi: it.range[0], endMidi: it.range[1], wW: 25, wH: 76, bW: 16, bH: 44, offsetX: 4, offsetY: 4, highlights: it.hl
      });
      return `
        <div class="sym-card">
          <div class="sym-head"><strong>${it.title}</strong></div>
          <svg viewBox="0 0 ${p.width + 8} 84" style="width:100%;height:auto;display:block;">${p.svg}</svg>
          <div class="sym-sub">${it.sub}</div>
        </div>
      `;
    }).join('');
    return wrapFigure(
      '只用同調音階「隔一鍵往上疊」，為何會自然分出大、小、減和弦？',
      `<div class="sym-grid">${html}</div>`,
      '雖然都是白鍵隔一個音疊起，但因為中間夾的黑鍵數量不同，半音寬度自然變成 4+3（大）、3+4（小）與 3+3（減）！'
    );
  },

  // Lesson 6.2 & 6.3: Borrowed chord IV -> iv6 -> I chromatic line (A -> Ab -> G)
  'borrowed-line'() {
    const p = buildPianoSvgParts({
      startMidi: 60, endMidi: 72, wW: 42, wH: 102, bW: 26, bH: 60, offsetX: 16, offsetY: 44,
      highlights: {
        60: { color: 'blue', label: 'C' },
        64: { color: 'blue', label: 'E' },
        65: { color: 'teal', label: 'F' },
        67: { color: 'green', label: 'G', topBadge: 'C和弦' },
        68: { color: 'rose', label: 'Ab', topBadge: 'Fm6' },
        69: { color: 'orange', label: 'A', topBadge: 'F和弦' }
      }
    });
    const xA = p.pos.get(69).cx, xAb = p.pos.get(68).cx, xG = p.pos.get(67).cx;
    let over = '';
    over += arcLabel(xA, xAb, 40, -24, '半音下行', '#e11d48');
    over += arcLabel(xAb, xG, 150, 28, '再降半音回 G！', '#059669');
    const svg = `<svg viewBox="0 0 ${p.width + 32} 188" class="diagram-svg" style="min-width:330px;">${p.svg}${over}</svg>`;
    return wrapFigure(
      '借用和弦催淚密碼：F → Fm6 → C 的半音下行線條',
      svg,
      '內聲部走出一條極細緻的半音階滑落：A（F 和弦）→ Ab（借用小四 Fm6）→ G（回到 C 主和弦）。'
    );
  },

  // Lesson 7.1: Voice Leading C (C-E-G) -> F 2nd Inv (C-F-A)
  'voice-leading-cf'() {
    const pTop = buildPianoSvgParts({
      startMidi: 60, endMidi: 72, wW: 40, wH: 82, bW: 25, bH: 48, offsetX: 14, offsetY: 26,
      highlights: {
        60: { color: 'green', label: 'C', topBadge: '不動' },
        64: { color: 'blue', label: 'E', topBadge: '3' },
        67: { color: 'blue', label: 'G', topBadge: '5' }
      }
    });
    const pBot = buildPianoSvgParts({
      startMidi: 60, endMidi: 72, wW: 40, wH: 82, bW: 25, bH: 48, offsetX: 14, offsetY: 146,
      highlights: {
        60: { color: 'green', label: 'C', topBadge: '共通音' },
        65: { color: 'orange', label: 'F', topBadge: '1' },
        69: { color: 'orange', label: 'A', topBadge: '3' }
      }
    });

    const xC = pTop.pos.get(60).cx, xE = pTop.pos.get(64).cx, xG = pTop.pos.get(67).cx;
    const xF = pBot.pos.get(65).cx, xA = pBot.pos.get(69).cx;
    let over = `
      <text x="14" y="17" font-size="11.5" font-weight="800" fill="var(--text)">起點：C 原位 (C - E - G)</text>
      <text x="14" y="138" font-size="11.5" font-weight="800" fill="var(--text)">接續：F 第二轉位 (C - F - A)（免大跳！）</text>
      <line x1="${xC}" y1="110" x2="${xC}" y2="144" stroke="#059669" stroke-width="2.2" stroke-dasharray="4 2" />
      <text x="${xC + 28}" y="128" font-size="9.5" font-weight="800" fill="#059669">C 保持不動</text>
      <line x1="${xE}" y1="110" x2="${xF}" y2="144" stroke="#ea580c" stroke-width="2" />
      <text x="${(xE + xF) / 2 + 22}" y="128" font-size="9.5" font-weight="800" fill="#ea580c">E→F (+1)</text>
      <line x1="${xG}" y1="110" x2="${xA}" y2="144" stroke="#ea580c" stroke-width="2" />
      <text x="${(xG + xA) / 2 + 24}" y="128" font-size="9.5" font-weight="800" fill="#ea580c">G→A (+2)</text>
    `;
    const svg = `<svg viewBox="0 0 ${pTop.width + 28} 236" class="diagram-svg" style="min-width:330px;">${pTop.svg}${pBot.svg}${over}</svg>`;
    return wrapFigure(
      '聲部導進（Voice Leading）示範：保留共通音、就近移動',
      svg,
      '拇指按住共通音 C 不動，另外兩根手指僅需向右移動半音與全音，就流暢完成 C → F 連接。'
    );
  },

  // Lesson 7.2: Slash chord F/G = G9sus4 anatomy
  'slash-composite-fg'() {
    const p = buildPianoSvgParts({
      startMidi: 55, endMidi: 72, wW: 33, wH: 96, bW: 21, bH: 56, offsetX: 12, offsetY: 36,
      highlights: {
        55: { color: 'purple', label: 'G', topBadge: '左手1' },
        65: { color: 'blue', label: 'F', topBadge: 'b7' },
        69: { color: 'orange', label: 'A', topBadge: '9' },
        72: { color: 'orange', label: 'C', topBadge: '4(11)' }
      }
    });
    const o = topBracket(p.pos.get(65).x, p.pos.get(72).x + 33, 22, '右手只要彈最簡單的 F 三和弦 (F-A-C)！', '#2563eb') +
      `<text x="${p.pos.get(55).cx + 16}" y="22" text-anchor="middle" font-size="10.5" font-weight="800" fill="#7c3aed">左手低音 G</text>`;
    const svg = `<svg viewBox="0 0 ${p.width + 24} 140" class="diagram-svg" style="min-width:340px;">${p.svg}${o}</svg>`;
    return wrapFigure(
      '斜線和弦化繁為簡：為何 F/G 等於高級的 G9sus4？',
      svg,
      '以左手 G 為基準（1），右手簡單的 F-A-C 剛好對應 G 的 b7、9、4(11) 音，雙手分工立刻按出飽滿聲響。'
    );
  },

  // Lesson 7.3: SATB 4-Voice Choir Keyboard Zoning Map
  'satb-keyboard-map'() {
    const p = buildPianoSvgParts({
      startMidi: 48, endMidi: 79, wW: 22, wH: 76, bW: 14, bH: 44, offsetX: 10, offsetY: 42,
      highlights: {
        48: { color: 'purple', label: 'C' },
        55: { color: 'blue', label: 'G' },
        60: { color: 'blue', label: 'C' },
        62: { color: 'blue', label: 'D' },
        64: { color: 'orange', label: 'E' },
        71: { color: 'orange', label: 'B' },
        76: { color: 'green', label: 'E' }
      }
    });
    const xB1 = p.pos.get(48).x, xB2 = p.pos.get(52).x + 22;
    const xT1 = p.pos.get(55).x, xT2 = p.pos.get(62).x + 22;
    const xA1 = p.pos.get(64).x, xA2 = p.pos.get(71).x + 22;
    const xS1 = p.pos.get(72).x, xS2 = p.pos.get(79).x + 22;
    let over = '';
    over += topBracket(xB1, xB2, 22, 'Bass 低音', '#7c3aed');
    over += topBracket(xT1, xT2, 22, 'Tenor 流動伴奏', '#2563eb');
    over += topBracket(xA1, xA2, 22, 'Alto 內聲部', '#ea580c');
    over += topBracket(xS1, xS2, 22, 'Soprano 主旋律', '#059669');
    over += `
      <rect x="${xB1}" y="124" width="${xT2 - xB1}" height="20" rx="6" fill="rgba(124,58,237,0.12)" stroke="#7c3aed" stroke-width="1" />
      <text x="${(xB1 + xT2) / 2}" y="137.5" text-anchor="middle" font-size="10" font-weight="800" fill="#7c3aed">◀ 左手負責：根音支撐 ＋ 1-5-8-9 分解流動 ▶</text>
      <rect x="${xA1}" y="124" width="${xS2 - xA1}" height="20" rx="6" fill="rgba(5,150,105,0.12)" stroke="#059669" stroke-width="1" />
      <text x="${(xA1 + xS2) / 2}" y="137.5" text-anchor="middle" font-size="10" font-weight="800" fill="#059669">◀ 右手負責：下方夾 3/7 音 ＋ 頂端唱出旋律 ▶</text>
    `;
    const svg = `<svg viewBox="0 0 ${p.width + 20} 152" class="diagram-svg" style="min-width:360px;">${p.svg}${over}</svg>`;
    return wrapFigure(
      '四聲部合唱（SATB）鋼琴鍵盤分工示意圖（以 Cmaj9 為例）',
      svg,
      '把鍵盤明確分成四條聲線，右手小指唱出最高旋律、拇指夾入 3/7 色彩音，左手跨八度填滿低中音區，就能彈出立體層次。'
    );
  },

  // Lesson 8.2: Play by Ear 7-key filter (eliminating 5 out-of-key notes!)
  'play-by-ear-filter'() {
    // Example: G Major (C4..B4) -> dim the 5 non-diatonic keys: C#, D#, F, G#, A#
    const p = buildPianoSvgParts({
      startMidi: 60, endMidi: 71, wW: 40, wH: 96, bW: 25, bH: 56, offsetX: 16, offsetY: 32,
      highlights: {
        60: { color: 'teal', label: 'C', topBadge: '4' },
        61: { color: 'dim', label: '✕' },
        62: { color: 'teal', label: 'D', topBadge: '5' },
        63: { color: 'dim', label: '✕' },
        64: { color: 'teal', label: 'E', topBadge: '6' },
        65: { color: 'dim', label: '✕', dashed: true },
        66: { color: 'orange', label: 'F#', topBadge: '7' },
        67: { color: 'blue', label: 'G', topBadge: '主音1' },
        68: { color: 'dim', label: '✕' },
        69: { color: 'teal', label: 'A', topBadge: '2' },
        70: { color: 'dim', label: '✕' },
        71: { color: 'teal', label: 'B', topBadge: '3' }
      }
    });
    const over = `<text x="16" y="19" font-size="11.5" font-weight="800" fill="var(--text)">以 G 大調為例：鎖定調性後，直接排除 5 個灰色調外鍵！</text>`;
    const svg = `<svg viewBox="0 0 ${p.width + 32} 136" class="diagram-svg" style="min-width:330px;">${p.svg}${over}</svg>`;
    return wrapFigure(
      '聽歌找旋律提速關鍵：12 選 1 → 瞬間縮小為 7 選 1',
      svg,
      '一旦記熟每個調的黑鍵形狀（如 G 大調只升 F#），找旋律時大腦會自動忽略其餘 5 個灰色鍵，命中率大幅提升。'
    );
  }
};

export function renderDiagram(container, diagramId) {
  const fn = DIAGRAMS[diagramId];
  if (!fn) return;
  container.innerHTML = fn();
}

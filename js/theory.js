// ============================================================
// theory.js — Complete Visual Piano Music Theory Engine (v1.1)
// Supports Intervals, all 15 Major + 15 Minor Keys (Natural & Harmonic),
// 3-tier Chords with Scale Degrees & Semitone Breakdowns,
// Slash Chords, Inversions, Diatonic Functions & Progressions.
// ============================================================

export const NOTE_TO_PC = {
  'C': 0, 'B#': 0, 'Dbb': 0,
  'C#': 1, 'Db': 1,
  'D': 2, 'C##': 2, 'Ebb': 2,
  'D#': 3, 'Eb': 3, 'Fbb': 3,
  'E': 4, 'Fb': 4, 'D##': 4,
  'F': 5, 'E#': 5, 'Gbb': 5,
  'F#': 6, 'Gb': 6,
  'G': 7, 'F##': 7, 'Abb': 7,
  'G#': 8, 'Ab': 8,
  'A': 9, 'G##': 9, 'Bbb': 9,
  'A#': 10, 'Bb': 10, 'Cbb': 10,
  'B': 11, 'Cb': 11, 'A##': 11
};

export const SHARP_NAMES = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
export const FLAT_NAMES  = ['C', 'Db', 'D', 'Eb', 'E', 'F', 'Gb', 'G', 'Ab', 'A', 'Bb', 'B'];

export const BLACK_PCS = new Set([1, 3, 6, 8, 10]);

// Friendly enharmonic hints for keys with E#, B#, Cb, Fb
export const ENHARMONIC_HINT = {
  'E#': 'E# (=F)',
  'B#': 'B# (=C)',
  'Cb': 'Cb (=B)',
  'Fb': 'Fb (=E)',
  'F##': 'F## (=G)',
  'C##': 'C## (=D)',
  'G##': 'G## (=A)',
  'D##': 'D## (=E)',
  'A##': 'A## (=B)'
};

export function displayNote(name) {
  return ENHARMONIC_HINT[name] || name;
}

export function shortNote(name) {
  return name;
}

// ============================================================
// Core Intervals Reference (for Lesson 1 & Interval Review)
// ============================================================
export const INTERVALS = [
  { semis: 1,  degree: 'b2',  name: '小二度 (Minor 2nd)',      short: 'm2',  tip: '相鄰的兩個鍵（最小距離，如 E→F 或 C→Db），具強烈半音張力。' },
  { semis: 2,  degree: '2',   name: '大二度 (Major 2nd)',      short: 'M2',  tip: '一個全音（中間隔 1 個鍵，如 C→D），常用於 sus2 與 add9。' },
  { semis: 3,  degree: 'b3',  name: '小三度 (Minor 3rd)',      short: 'm3',  tip: '決定小和弦溫柔憂鬱色彩的關鍵音程（如 C→Eb）。' },
  { semis: 4,  degree: '3',   name: '大三度 (Major 3rd)',      short: 'M3',  tip: '決定大和弦明亮開朗色彩的關鍵音程（如 C→E）。' },
  { semis: 5,  degree: '4',   name: '完全四度 (Perfect 4th)',  short: 'P4',  tip: '大三度再往上 1 個半音（如 C→F），用於 sus4 掛留和弦。' },
  { semis: 6,  degree: 'b5',  name: '三全音 (Tritone / b5)',   short: 'TT',  tip: '剛好把八度對分（6 半音，如 C→F# 或 B→F），是屬七和弦（Dom7）張力的來源。' },
  { semis: 7,  degree: '5',   name: '完全五度 (Perfect 5th)',  short: 'P5',  tip: '最穩定、共鳴最強的框架音程（如 C→G），大多數和弦的支柱。' },
  { semis: 8,  degree: '#5',  name: '增五度／小六度 (#5 / b6)', short: 'm6',  tip: '五度再升高 1 個半音（如 C→G#），用於增三和弦（aug）。' },
  { semis: 9,  degree: '6',   name: '大六度 (Major 6th)',      short: 'M6',  tip: '比五度高 2 個半音（如 C→A），用於 6、m6 和弦與計算關係小調。' },
  { semis: 10, degree: 'b7',  name: '小七度 (Minor 7th)',      short: 'm7',  tip: '從高八度根音往回退 2 個半音（如 C5 退到 Bb4），用於 7 與 m7 和弦。' },
  { semis: 11, degree: '7',   name: '大七度 (Major 7th)',      short: 'M7',  tip: '從高八度根音往回退 1 個半音（如 C5 退到 B4），用於 maj7 和弦。' },
  { semis: 14, degree: '9',   name: '大九度 (Major 9th)',      short: 'M9',  tip: '高一個八度的 2 音（12 + 2 = 14 半音，如 C4→D5），用於 add9 與 9 和弦。' }
];

// ============================================================
// All 15 Major Keys (covering all 12 pitches + 3 enharmonic pairs)
// ============================================================
export const MAJOR_KEYS = [
  {
    id: 'C', name: 'C Major', short: 'C', mode: 'major', pc: 0,
    sigType: 'none', sigCount: 0, accidentals: [],
    scale: ['C', 'D', 'E', 'F', 'G', 'A', 'B'],
    relMinor: 'Am', enharmonic: null,
    visualTip: '全部白鍵，0 個黑鍵，是學習所有調性與音程關係的基準座標。'
  },
  {
    id: 'G', name: 'G Major', short: 'G', mode: 'major', pc: 7,
    sigType: 'sharp', sigCount: 1, accidentals: ['F#'],
    scale: ['G', 'A', 'B', 'C', 'D', 'E', 'F#'],
    relMinor: 'Em', enharmonic: null,
    visualTip: '只升 1 個黑鍵：三個黑鍵組最左邊的 F#（為了讓第 7 音與主音 G 保持半音距離）。'
  },
  {
    id: 'D', name: 'D Major', short: 'D', mode: 'major', pc: 2,
    sigType: 'sharp', sigCount: 2, accidentals: ['F#', 'C#'],
    scale: ['D', 'E', 'F#', 'G', 'A', 'B', 'C#'],
    relMinor: 'Bm', enharmonic: null,
    visualTip: '升 2 個黑鍵：兩組黑鍵各自的最左邊（C# 與 F#），左右對稱非常容易記憶。'
  },
  {
    id: 'A', name: 'A Major', short: 'A', mode: 'major', pc: 9,
    sigType: 'sharp', sigCount: 3, accidentals: ['F#', 'C#', 'G#'],
    scale: ['A', 'B', 'C#', 'D', 'E', 'F#', 'G#'],
    relMinor: 'F#m', enharmonic: null,
    visualTip: '升 3 個黑鍵：C# 加上相連的 F#、G#（兩組黑鍵靠左偏中）。'
  },
  {
    id: 'E', name: 'E Major', short: 'E', mode: 'major', pc: 4,
    sigType: 'sharp', sigCount: 4, accidentals: ['F#', 'C#', 'G#', 'D#'],
    scale: ['E', 'F#', 'G#', 'A', 'B', 'C#', 'D#'],
    relMinor: 'C#m', enharmonic: null,
    visualTip: '升 4 個黑鍵：除了最右邊的 A#/Bb 之外，其餘 4 個黑鍵全部使用。'
  },
  {
    id: 'B', name: 'B Major', short: 'B', mode: 'major', pc: 11,
    sigType: 'sharp', sigCount: 5, accidentals: ['F#', 'C#', 'G#', 'D#', 'A#'],
    scale: ['B', 'C#', 'D#', 'E', 'F#', 'G#', 'A#'],
    relMinor: 'G#m', enharmonic: 'Cb',
    visualTip: '用齊全部 5 個黑鍵！白鍵只按 B 與 E，手指排列其實相當貼合自然手型。'
  },
  {
    id: 'F#', name: 'F# Major', short: 'F#', mode: 'major', pc: 6,
    sigType: 'sharp', sigCount: 6, accidentals: ['F#', 'C#', 'G#', 'D#', 'A#', 'E#'],
    scale: ['F#', 'G#', 'A#', 'B', 'C#', 'D#', 'E#'],
    relMinor: 'D#m', enharmonic: 'Gb',
    visualTip: '與 Gb Major 按下完全相同的琴鍵！全部 5 個黑鍵加上白鍵 F (E#) 與 B。'
  },
  {
    id: 'C#', name: 'C# Major', short: 'C#', mode: 'major', pc: 1,
    sigType: 'sharp', sigCount: 7, accidentals: ['F#', 'C#', 'G#', 'D#', 'A#', 'E#', 'B#'],
    scale: ['C#', 'D#', 'E#', 'F#', 'G#', 'A#', 'B#'],
    relMinor: 'A#m', enharmonic: 'Db',
    visualTip: '與 Db Major 按下完全相同的琴鍵！全部 7 個音都升半音（樂譜上多寫作 Db Major）。'
  },
  {
    id: 'F', name: 'F Major', short: 'F', mode: 'major', pc: 5,
    sigType: 'flat', sigCount: 1, accidentals: ['Bb'],
    scale: ['F', 'G', 'A', 'Bb', 'C', 'D', 'E'],
    relMinor: 'Dm', enharmonic: null,
    visualTip: '只降 1 個黑鍵：三個黑鍵組最右邊的 Bb（為了讓第 3 音 A 與第 4 音保持半音距離）。'
  },
  {
    id: 'Bb', name: 'Bb Major', short: 'Bb', mode: 'major', pc: 10,
    sigType: 'flat', sigCount: 2, accidentals: ['Bb', 'Eb'],
    scale: ['Bb', 'C', 'D', 'Eb', 'F', 'G', 'A'],
    relMinor: 'Gm', enharmonic: null,
    visualTip: '降 2 個黑鍵：兩組黑鍵各自的最右邊（Eb 與 Bb），與 D Major 恰好左右鏡像。'
  },
  {
    id: 'Eb', name: 'Eb Major', short: 'Eb', mode: 'major', pc: 3,
    sigType: 'flat', sigCount: 3, accidentals: ['Bb', 'Eb', 'Ab'],
    scale: ['Eb', 'F', 'G', 'Ab', 'Bb', 'C', 'D'],
    relMinor: 'Cm', enharmonic: null,
    visualTip: '降 3 個黑鍵：Eb 加上相連的 Ab、Bb（與 A Major 恰好左右鏡像）。'
  },
  {
    id: 'Ab', name: 'Ab Major', short: 'Ab', mode: 'major', pc: 8,
    sigType: 'flat', sigCount: 4, accidentals: ['Bb', 'Eb', 'Ab', 'Db'],
    scale: ['Ab', 'Bb', 'C', 'Db', 'Eb', 'F', 'G'],
    relMinor: 'Fm', enharmonic: null,
    visualTip: '降 4 個黑鍵：除了 Gb/F# 之外，其餘 4 個黑鍵全用；白鍵只剩 C、F、G。'
  },
  {
    id: 'Db', name: 'Db Major', short: 'Db', mode: 'major', pc: 1,
    sigType: 'flat', sigCount: 5, accidentals: ['Bb', 'Eb', 'Ab', 'Db', 'Gb'],
    scale: ['Db', 'Eb', 'F', 'Gb', 'Ab', 'Bb', 'C'],
    relMinor: 'Bbm', enharmonic: 'C#',
    visualTip: '用齊全部 5 個黑鍵！白鍵只按 C 與 F，長指放在黑鍵上、拇指放在白鍵上非常順手。'
  },
  {
    id: 'Gb', name: 'Gb Major', short: 'Gb', mode: 'major', pc: 6,
    sigType: 'flat', sigCount: 6, accidentals: ['Bb', 'Eb', 'Ab', 'Db', 'Gb', 'Cb'],
    scale: ['Gb', 'Ab', 'Bb', 'Cb', 'Db', 'Eb', 'F'],
    relMinor: 'Ebm', enharmonic: 'F#',
    visualTip: '與 F# Major 按下完全相同的琴鍵！全部 5 個黑鍵加上白鍵 B (Cb) 與 F。'
  },
  {
    id: 'Cb', name: 'Cb Major', short: 'Cb', mode: 'major', pc: 11,
    sigType: 'flat', sigCount: 7, accidentals: ['Bb', 'Eb', 'Ab', 'Db', 'Gb', 'Cb', 'Fb'],
    scale: ['Cb', 'Db', 'Eb', 'Fb', 'Gb', 'Ab', 'Bb'],
    relMinor: 'Abm', enharmonic: 'B',
    visualTip: '與 B Major 按下完全相同的琴鍵！全部 7 音降半音（樂譜上多寫作 B Major）。'
  }
];

// ============================================================
// All 15 Minor Keys (paired 1-to-1 with Relative Major + Harmonic 7th)
// ============================================================
const HARMONIC_RAISED_7 = {
  'Am':  { note: 'G#', pc: 8,  dom7: 'E7' },
  'Em':  { note: 'D#', pc: 3,  dom7: 'B7' },
  'Bm':  { note: 'A#', pc: 10, dom7: 'F#7' },
  'F#m': { note: 'E#', pc: 5,  dom7: 'C#7' },
  'C#m': { note: 'B#', pc: 0,  dom7: 'G#7' },
  'G#m': { note: 'F##', pc: 7, dom7: 'D#7' },
  'D#m': { note: 'C##', pc: 2, dom7: 'A#7' },
  'A#m': { note: 'G##', pc: 9, dom7: 'E#7' },
  'Dm':  { note: 'C#', pc: 1,  dom7: 'A7' },
  'Gm':  { note: 'F#', pc: 6,  dom7: 'D7' },
  'Cm':  { note: 'B',  pc: 11, dom7: 'G7' },
  'Fm':  { note: 'E',  pc: 4,  dom7: 'C7' },
  'Bbm': { note: 'A',  pc: 9,  dom7: 'F7' },
  'Ebm': { note: 'D',  pc: 2,  dom7: 'Bb7' },
  'Abm': { note: 'G',  pc: 7,  dom7: 'Eb7' }
};

export const MINOR_KEYS = MAJOR_KEYS.map(mk => {
  const scale = [
    mk.scale[5], mk.scale[6], mk.scale[0], mk.scale[1],
    mk.scale[2], mk.scale[3], mk.scale[4]
  ];
  const id = mk.relMinor;
  const rootName = id.replace(/m$/, '');
  const h7 = HARMONIC_RAISED_7[id];
  const harmonicScale = [...scale.slice(0, 6), h7.note];
  const enharmonicMap = {
    'G#m': 'Abm', 'Abm': 'G#m',
    'D#m': 'Ebm', 'Ebm': 'D#m',
    'A#m': 'Bbm', 'Bbm': 'A#m'
  };
  return {
    id,
    name: `${rootName} Minor`,
    short: id,
    mode: 'minor',
    pc: NOTE_TO_PC[rootName],
    sigType: mk.sigType,
    sigCount: mk.sigCount,
    accidentals: mk.accidentals,
    scale,
    harmonicScale,
    harmonic7: h7,
    relMajor: mk.id,
    enharmonic: enharmonicMap[id] || null,
    visualTip: `與 ${mk.name} 共用同一套調號（${mk.sigCount === 0 ? '無升降記號' : mk.accidentals.join(', ')}）。若使用 Harmonic Minor，會臨時將第 7 音升高半音成為 ${displayNote(h7.note)}，形成具強烈回歸引力的 ${h7.dom7} → ${id}。`
  };
});

export const ALL_KEYS = [...MAJOR_KEYS, ...MINOR_KEYS];

export function getKeyById(id) {
  return ALL_KEYS.find(k => k.id === id) || MAJOR_KEYS[0];
}

// Compute Diatonic Chords for any Major or Minor key
export function getDiatonicChords(keyObj, useHarmonic = false) {
  if (keyObj.mode === 'major') {
    const romans = ['I', 'ii', 'iii', 'IV', 'V', 'vi', 'vii°'];
    const qualities = ['', 'm', 'm', '', '', 'm', 'dim'];
    const seventhQuals = ['maj7', 'm7', 'm7', 'maj7', '7', 'm7', 'm7b5'];
    const functions = ['主功能 (T)', '下屬 (S)', '主功能 (T)', '下屬 (S)', '屬功能 (D)', '主功能 (T)', '屬功能 (D)'];
    return keyObj.scale.map((root, i) => ({
      degree: i + 1,
      roman: romans[i],
      triad: `${root}${qualities[i]}`,
      seventh: `${root}${seventhQuals[i]}`,
      func: functions[i],
      isHarmonic: false
    }));
  } else {
    const romans = useHarmonic
      ? ['i', 'ii°', 'III+', 'iv', 'V', 'VI', 'vii°']
      : ['i', 'ii°', 'III', 'iv', 'v', 'VI', 'VII'];
    const qualities = useHarmonic
      ? ['m', 'dim', 'aug', 'm', '', '', 'dim']
      : ['m', 'dim', '', 'm', 'm', '', ''];
    const seventhQuals = useHarmonic
      ? ['m(maj7)', 'm7b5', 'maj7', 'm7', '7', 'maj7', 'dim7']
      : ['m7', 'm7b5', 'maj7', 'm7', 'm7', 'maj7', '7'];
    const functions = ['主功能 (T)', '下屬 (S)', '主功能 (T)', '下屬 (S)', '屬功能 (D)', '下屬/主', '屬功能 (D)'];
    const scale = useHarmonic ? keyObj.harmonicScale : keyObj.scale;
    return scale.map((root, i) => ({
      degree: i + 1,
      roman: romans[i],
      triad: `${root}${qualities[i]}`,
      seventh: `${root}${seventhQuals[i]}`,
      func: functions[i],
      isHarmonic: useHarmonic && (i === 4 || i === 6)
    }));
  }
}

// ============================================================
// Complete 3-Tier Chord Library (with Degrees & Semitone Distances!)
// ============================================================
export const CHORD_TYPES = [
  // Lv.1 基礎三和弦與延伸色彩
  {
    id: 'maj', symbol: '', label: 'Major', tier: 1,
    intervals: [0, 4, 7],
    degrees: ['1', '3', '5'],
    baseIndices: [0, 1, 2], extIndices: [],
    formula: '1 - 3 - 5',
    semitoneSteps: '根音 → +4 半音 (3) → +3 半音 (5)',
    shortDesc: '大三和弦：由大三度（4 半音）疊上小三度（3 半音）組成，結構最穩定明亮。',
    feel: '明亮、穩定、開朗',
    usage: '大調曲目的核心支點與歸宿'
  },
  {
    id: 'm', symbol: 'm', label: 'Minor', tier: 1,
    intervals: [0, 3, 7],
    degrees: ['1', 'b3', '5'],
    baseIndices: [0, 1, 2], extIndices: [],
    formula: '1 - b3 - 5',
    semitoneSteps: '根音 → +3 半音 (b3) → +4 半音 (5)',
    shortDesc: '小三和弦：將大三和弦的 3 音降低 1 個半音（變為 b3），色彩立刻轉為柔和內斂。',
    feel: '溫柔、感性、微帶憂鬱',
    usage: '抒情樂段、小調核心與情緒轉折'
  },
  {
    id: 'sus4', symbol: 'sus4', label: 'sus4', tier: 1,
    intervals: [0, 5, 7],
    degrees: ['1', '4', '5'],
    baseIndices: [0, 2], extIndices: [1],
    formula: '1 - 4 - 5',
    semitoneSteps: '根音 → +5 半音 (4) → +2 半音 (5)',
    shortDesc: '掛留四和弦（Suspended 4th）：以 4 音暫時取代 3 音，因缺少 3 音定位而產生期待解決的懸浮感。',
    feel: '懸浮、蓄力、期待解決',
    usage: '常接回原和弦（如 Gsus4 → G → C），製造進入下一樂段的推力'
  },
  {
    id: 'sus2', symbol: 'sus2', label: 'sus2', tier: 1,
    intervals: [0, 2, 7],
    degrees: ['1', '2', '5'],
    baseIndices: [0, 2], extIndices: [1],
    formula: '1 - 2 - 5',
    semitoneSteps: '根音 → +2 半音 (2) → +5 半音 (5)',
    shortDesc: '掛留二和弦（Suspended 2nd）：以 2 音取代 3 音，同時保持 1 與 5 音，聽感清澈開闊。',
    feel: '空靈、清澈、具空間感',
    usage: '前奏鋪陳、留白伴奏或營造柔和氛圍'
  },
  {
    id: 'add9', symbol: 'add9', label: 'add9', tier: 1,
    intervals: [0, 4, 7, 14],
    degrees: ['1', '3', '5', '9'],
    baseIndices: [0, 1, 2], extIndices: [3],
    formula: '1 - 3 - 5 - 9',
    semitoneSteps: 'Major (0, 4, 7) ＋ 高八度 2 音 (+14 半音 / 距根音 +2 半音)',
    shortDesc: '加九和弦：保留完整大三和弦（1-3-5），直接加上 9 音（即高八度的 2 音），不需先加 7 音。',
    feel: '溫暖、清亮、富有層次',
    usage: '現代鋼琴最常用來取代普通大三和弦的潤色手法（如以 Cadd9 代替 C）'
  },
  {
    id: 'madd9', symbol: 'm(add9)', label: 'm(add9)', tier: 1,
    intervals: [0, 3, 7, 14],
    degrees: ['1', 'b3', '5', '9'],
    baseIndices: [0, 1, 2], extIndices: [3],
    formula: '1 - b3 - 5 - 9',
    semitoneSteps: 'Minor (0, 3, 7) ＋ 高八度 2 音 (+14 半音)',
    shortDesc: '小加九和弦：在小三和弦上加入 9 音，讓 9 音與 b3 形成細緻的半音鄰近張力，表情極為深沉。',
    feel: '深沉、細膩、具敘事感',
    usage: '抒情小調開頭、獨奏尾聲或分解和弦織體'
  },

  // Lv.2 七和弦與六和弦
  {
    id: 'maj7', symbol: 'maj7', label: 'maj7', tier: 2,
    intervals: [0, 4, 7, 11],
    degrees: ['1', '3', '5', '7'],
    baseIndices: [0, 1, 2], extIndices: [3],
    formula: '1 - 3 - 5 - 7',
    semitoneSteps: 'Major (0, 4, 7) ＋ +11 半音（從高八度根音往回退 1 個半音）',
    shortDesc: '大七和弦：大三和弦加上大七度（距高八度根音僅差 1 個半音），產生夢幻柔和的共鳴。',
    feel: '夢幻、柔美、溫暖開闊',
    usage: '常用於 I 級與 IV 級順階和弦（如 Cmaj7、Fmaj7）及溫柔收尾'
  },
  {
    id: '7', symbol: '7', label: '7 (Dom7)', tier: 2,
    intervals: [0, 4, 7, 10],
    degrees: ['1', '3', '5', 'b7'],
    baseIndices: [0, 1, 2], extIndices: [3],
    formula: '1 - 3 - 5 - b7',
    semitoneSteps: 'Major (0, 4, 7) ＋ +10 半音（從高八度根音往回退 2 個半音）',
    shortDesc: '屬七和弦（Dominant 7th）：大三和弦加小七度。內部的 3 音與 b7 形成「三全音（6 半音）」，帶來強烈的解決引力。',
    feel: '強烈推進感、渴望回到主和弦',
    usage: 'V7 → I 標準終止式（如 G7 → C），以及借用屬七和弦（如 E7 → Am）'
  },
  {
    id: 'm7', symbol: 'm7', label: 'm7', tier: 2,
    intervals: [0, 3, 7, 10],
    degrees: ['1', 'b3', '5', 'b7'],
    baseIndices: [0, 1, 2], extIndices: [3],
    formula: '1 - b3 - 5 - b7',
    semitoneSteps: 'Minor (0, 3, 7) ＋ +10 半音（從高八度根音往回退 2 個半音）',
    shortDesc: '小七和弦：小三和弦加小七度。結構上同時包含「大三和弦」的明亮感（如 Am7 內含 C-E-G），因此比純小三和弦柔和流暢。',
    feel: '柔滑、都會感、自然流暢',
    usage: '常用於 ii7、iii7、vi7（如 Dm7、Em7、Am7），大幅提升和聲連貫度'
  },
  {
    id: '7sus4', symbol: '7sus4', label: '7sus4', tier: 2,
    intervals: [0, 5, 7, 10],
    degrees: ['1', '4', '5', 'b7'],
    baseIndices: [0, 2], extIndices: [1, 3],
    formula: '1 - 4 - 5 - b7',
    semitoneSteps: 'sus4 (0, 5, 7) ＋ +10 半音 (b7)',
    shortDesc: '屬七掛留四和弦：結合 sus4 的懸浮感與 Dom7 的推進感，現代曲目常簡寫成 Slash Chord（如 G7sus4 常以 F/G 代替）。',
    feel: '溫柔蓄力、推向高潮前奏',
    usage: '樂段銜接與副歌前過渡（如 G7sus4 → G7 → C）'
  },
  {
    id: '6', symbol: '6', label: '6', tier: 2,
    intervals: [0, 4, 7, 9],
    degrees: ['1', '3', '5', '6'],
    baseIndices: [0, 1, 2], extIndices: [3],
    formula: '1 - 3 - 5 - 6',
    semitoneSteps: 'Major (0, 4, 7) ＋ +9 半音（5 音再往上 2 個半音）',
    shortDesc: '大六和弦：大三和弦加上大六度（6 音）。沒有 maj7 的半音碰撞，聽感比 maj7 更甜美溫馨。',
    feel: '溫馨、復古、恬靜微笑',
    usage: '穩定收尾和弦或當主旋律剛好停在根音上時替代 maj7'
  },
  {
    id: 'm6', symbol: 'm6', label: 'm6', tier: 2,
    intervals: [0, 3, 7, 9],
    degrees: ['1', 'b3', '5', '6'],
    baseIndices: [0, 1, 2], extIndices: [3],
    formula: '1 - b3 - 5 - 6',
    semitoneSteps: 'Minor (0, 3, 7) ＋ +9 半音（5 音再往上 2 個半音）',
    shortDesc: '小六和弦：小三和弦加上大六度，b3 與 6 音之間藏著三全音（6 半音），營造出酸甜又帶眷戀的獨特色彩。',
    feel: '酸甜、溫柔感傷、依依不捨',
    usage: '經典「大四轉小四」借用進行（IV → iv6 → I，如 F → Fm6 → C）'
  },

  // Lv.3 張力、過門與九和弦
  {
    id: 'm7b5', symbol: 'm7b5', label: 'm7b5', tier: 3,
    intervals: [0, 3, 6, 10],
    degrees: ['1', 'b3', 'b5', 'b7'],
    baseIndices: [0, 1], extIndices: [2, 3],
    formula: '1 - b3 - b5 - b7',
    semitoneSteps: '根音 → +3 (b3) → +3 (b5) → +4 (b7)（把 m7 的 5 音降半音）',
    shortDesc: '半減七和弦（Half-diminished）：記憶捷徑——左手按根音（如 B），右手彈比根音高 3 個半音的小三和弦（Dm = D-F-A），合起來就是 Bm7b5。',
    feel: '戲劇張力、內心轉折',
    usage: '小調 ii-V-i 進行核心（如 Bm7b5 → E7 → Am）與大調第 7 級順階七和弦'
  },
  {
    id: 'dim7', symbol: 'dim7', label: 'dim7', tier: 3,
    intervals: [0, 3, 6, 9],
    degrees: ['1', 'b3', 'b5', 'bb7'],
    baseIndices: [0, 1], extIndices: [2, 3],
    formula: '1 - b3 - b5 - bb7',
    semitoneSteps: '3 + 3 + 3 + 3（相鄰每兩個音永遠相差 3 個半音，完全對稱）',
    shortDesc: '減七和弦（Diminished 7th）：因為每 3 個半音循環一次，整個鋼琴上實際只有 3 組不同的減七和弦指型，非常適合半音銜接。',
    feel: '懸疑、緊湊、強烈半音牽引',
    usage: '半音經過和弦（如 C → C#dim7 → Dm7，或 F → F#dim7 → G）'
  },
  {
    id: 'dim', symbol: 'dim', label: 'dim', tier: 3,
    intervals: [0, 3, 6],
    degrees: ['1', 'b3', 'b5'],
    baseIndices: [0, 1], extIndices: [2],
    formula: '1 - b3 - b5',
    semitoneSteps: '根音 → +3 半音 (b3) → +3 半音 (b5)',
    shortDesc: '減三和弦：由兩個小三度（3+3 半音）相疊而成，內部包含三全音（1 與 b5），聽感緊繃不穩定。',
    feel: '緊繃、不安、渴望解決',
    usage: '大調第 7 級順階三和弦（vii°），實戰中常加上七音升級為 m7b5 或 dim7'
  },
  {
    id: 'aug', symbol: 'aug', label: 'aug', tier: 3,
    intervals: [0, 4, 8],
    degrees: ['1', '3', '#5'],
    baseIndices: [0, 1], extIndices: [2],
    formula: '1 - 3 - #5',
    semitoneSteps: '根音 → +4 半音 (3) → +4 半音 (#5)（完全對稱）',
    shortDesc: '增三和弦（Augmented）：將大三和弦的 5 音升高半音（4+4 半音），營造向上拉升的張力。',
    feel: '漂浮拉升、期待展開',
    usage: '半音上行連接（如 C → Caug → F 或 C → Caug → C6）'
  },
  {
    id: 'mmaj7', symbol: 'm(maj7)', label: 'm(maj7)', tier: 3,
    intervals: [0, 3, 7, 11],
    degrees: ['1', 'b3', '5', '7'],
    baseIndices: [0, 1, 2], extIndices: [3],
    formula: '1 - b3 - 5 - 7',
    semitoneSteps: 'Minor (0, 3, 7) ＋ +11 半音（從高八度根音往回退 1 個半音）',
    shortDesc: '小大七和弦：小三和弦搭配大七度，兼有深沉憂鬱與戲劇光澤，也是和聲小調（Harmonic Minor）第 1 級的七和弦。',
    feel: '淒美、神秘、富戲劇色彩',
    usage: '經典半音下行線條（Line Cliché）：Am → Am(maj7) → Am7 → Am6'
  },
  {
    id: 'maj9', symbol: 'maj9', label: 'maj9', tier: 3,
    intervals: [0, 4, 7, 11, 14],
    degrees: ['1', '3', '5', '7', '9'],
    baseIndices: [0, 1, 2], extIndices: [3, 4],
    formula: '1 - 3 - 5 - 7 - 9',
    semitoneSteps: 'maj7 (0, 4, 7, 11) ＋ +14 半音 (9)',
    shortDesc: '大九和弦：在 maj7 之上再疊加 9 音。實戰中常以「左手彈根音，右手彈從 3 音開始的小七和弦」（如左手 C＋右手 Em7）輕鬆彈出。',
    feel: '寬廣、華麗、清透細膩',
    usage: '抒情樂段鋪陳與華麗收尾'
  },
  {
    id: 'm9', symbol: 'm9', label: 'm9', tier: 3,
    intervals: [0, 3, 7, 10, 14],
    degrees: ['1', 'b3', '5', 'b7', '9'],
    baseIndices: [0, 1, 2], extIndices: [3, 4],
    formula: '1 - b3 - 5 - b7 - 9',
    semitoneSteps: 'm7 (0, 3, 7, 10) ＋ +14 半音 (9)',
    shortDesc: '小九和弦：在 m7 之上疊加 9 音。實戰捷徑為「左手彈根音，右手彈高 3 半音的 maj7」（如左手 A＋右手 Cmaj7）。',
    feel: '絲滑、深情、富有現代感',
    usage: '取代普通小七和弦，讓中音區內聲部更加飽滿'
  },
  {
    id: '9', symbol: '9', label: '9 (Dom9)', tier: 3,
    intervals: [0, 4, 7, 10, 14],
    degrees: ['1', '3', '5', 'b7', '9'],
    baseIndices: [0, 1, 2], extIndices: [3, 4],
    formula: '1 - 3 - 5 - b7 - 9',
    semitoneSteps: 'Dom7 (0, 4, 7, 10) ＋ +14 半音 (9)',
    shortDesc: '屬九和弦：在屬七和弦之上疊加 9 音，保留解決推進力的同時，柔化尖銳度並增加色彩。',
    feel: '圓潤推進、優雅律動',
    usage: 'ii9 → V9 → Imaj9 進階終止式'
  }
];

export function getChordType(id) {
  return CHORD_TYPES.find(c => c.id === id) || CHORD_TYPES[0];
}

// Prefer flat or sharp spelling based on root
export function preferFlatsForRoot(rootStr) {
  return ['F', 'Bb', 'Eb', 'Ab', 'Db', 'Gb', 'Cb'].includes(rootStr);
}

export function pcToName(pc, useFlats = false) {
  const n = ((pc % 12) + 12) % 12;
  return useFlats ? FLAT_NAMES[n] : SHARP_NAMES[n];
}

// Build MIDI notes, degree labels & color roles for a chord (anchored cleanly at C4!)
// Returns: { symbol, root, type, bass, inversion, notes: [{ midi, pc, name, role, degree }] }
export function buildChord(rootStr, typeId, { inversion = 0, bassStr = null, baseOctave = 4 } = {}) {
  const rootPc = NOTE_TO_PC[rootStr];
  const chordType = getChordType(typeId);
  const useFlats = preferFlatsForRoot(rootStr);
  const rootMidi = (baseOctave + 1) * 12 + rootPc; // C4 = 60

  // Start with root-position intervals + explicit degree labels
  let items = chordType.intervals.map((semi, idx) => {
    const midi = rootMidi + semi;
    const role = chordType.extIndices.includes(idx)
      ? 'ext'
      : (idx === 0 ? 'root' : 'base');
    const degree = chordType.degrees[idx] || '';
    return { midi, semi, idx, role, degree };
  });

  // Apply inversion (move bottom N notes up an octave)
  const maxInv = Math.min(3, items.length - 1);
  const inv = Math.max(0, Math.min(inversion, maxInv));
  for (let i = 0; i < inv; i++) {
    items[i] = { ...items[i], midi: items[i].midi + 12 };
  }
  items.sort((a, b) => a.midi - b.midi);

  // Keep chord comfortably in C4..C6 (60..84); only shift down if inversion pushes past C6 (84)
  const maxMidi = Math.max(...items.map(x => x.midi));
  const minMidi = Math.min(...items.map(x => x.midi));
  if (maxMidi > 84 && minMidi - 12 >= 60) {
    items = items.map(x => ({ ...x, midi: x.midi - 12 }));
  }

  let notes = items.map(x => ({
    midi: x.midi,
    pc: x.midi % 12,
    name: pcToName(x.midi % 12, useFlats),
    role: x.role,
    degree: x.degree
  }));

  // Add Slash Bass below the chord (prefer octave 3: C3..B3 = 48..59)
  let cleanBass = null;
  if (bassStr && NOTE_TO_PC[bassStr] !== undefined) {
    cleanBass = bassStr;
    const bassPc = NOTE_TO_PC[bassStr];
    let bassMidi = 48 + bassPc; // C3..B3
    const lowestChordMidi = Math.min(...notes.map(n => n.midi));
    while (bassMidi >= lowestChordMidi) {
      bassMidi -= 12;
    }
    if (bassMidi < 48) {
      notes = notes.map(n => ({ ...n, midi: n.midi + 12 }));
      bassMidi += 12;
    }
    notes.unshift({
      midi: bassMidi,
      pc: bassPc,
      name: bassStr,
      role: 'bass',
      degree: 'Bass'
    });
  }

  const symbol = `${rootStr}${chordType.symbol}${cleanBass ? '/' + cleanBass : ''}`;
  return {
    symbol,
    root: rootStr,
    type: chordType,
    bass: cleanBass,
    inversion: inv,
    notes
  };
}

// ============================================================
// Smart Chord Symbol Parser
// Handles C, Cm, C#m7b5, F/G, C/D, Am(maj7), Gbadd9, Bb7sus4, F#dim7, etc.
// ============================================================
export function parseChordSymbol(rawInput) {
  if (!rawInput || typeof rawInput !== 'string') return null;
  let s = rawInput.trim()
    .replace(/♯/g, '#')
    .replace(/♭/g, 'b')
    .replace(/\s+on\s+/i, '/')
    .replace(/\s+/g, '');

  if (!s) return null;

  let bassStr = null;
  if (s.includes('/')) {
    const parts = s.split('/');
    s = parts[0];
    const bassMatch = parts[1].match(/^([A-Ga-g])([#b]?)$/);
    if (bassMatch) {
      bassStr = bassMatch[1].toUpperCase() + bassMatch[2];
    }
  }

  const rootMatch = s.match(/^([A-Ga-g])(##|bb|[#b]?)(.*)$/);
  if (!rootMatch) return null;
  const rootStr = rootMatch[1].toUpperCase() + rootMatch[2];
  const rest = rootMatch[3];

  if (NOTE_TO_PC[rootStr] === undefined) return null;

  const q = rest;
  const map = {
    '': 'maj', 'M': 'maj', 'maj': 'maj',
    'm': 'm', 'min': 'm', '-': 'm',
    'sus4': 'sus4', 'sus': 'sus4',
    'sus2': 'sus2',
    'add9': 'add9', 'add2': 'add9', '2': 'add9',
    'm(add9)': 'madd9', 'madd9': 'madd9', 'min(add9)': 'madd9',
    'maj7': 'maj7', 'M7': 'maj7', 'Δ7': 'maj7', 'Δ': 'maj7',
    '7': '7', 'dom7': '7',
    'm7': 'm7', 'min7': 'm7', '-7': 'm7',
    '7sus4': '7sus4', '7sus': '7sus4', '9sus4': '7sus4',
    '6': '6', 'maj6': '6',
    'm6': 'm6', 'min6': 'm6',
    'm7b5': 'm7b5', 'm7-5': 'm7b5', 'ø': 'm7b5', 'ø7': 'm7b5', 'halfdim': 'm7b5',
    'dim7': 'dim7', '°7': 'dim7', 'o7': 'dim7',
    'dim': 'dim', '°': 'dim', 'o': 'dim',
    'aug': 'aug', '+': 'aug',
    'm(maj7)': 'mmaj7', 'mM7': 'mmaj7', 'mmaj7': 'mmaj7', 'minmaj7': 'mmaj7',
    'maj9': 'maj9', 'M9': 'maj9',
    'm9': 'm9', 'min9': 'm9',
    '9': '9'
  };

  let typeId = map[q];
  if (!typeId) {
    const lower = q.toLowerCase();
    if (lower === 'maj7') typeId = 'maj7';
    else if (lower === 'maj9') typeId = 'maj9';
    else if (lower === 'add9') typeId = 'add9';
    else if (lower === 'madd9' || lower === 'm(add9)') typeId = 'madd9';
    else if (lower === 'sus4' || lower === 'sus') typeId = 'sus4';
    else if (lower === 'sus2') typeId = 'sus2';
    else if (lower === '7sus4') typeId = '7sus4';
    else if (lower === 'm7b5') typeId = 'm7b5';
    else if (lower === 'dim7') typeId = 'dim7';
    else if (lower === 'dim') typeId = 'dim';
    else if (lower === 'aug') typeId = 'aug';
    else if (lower === 'm(maj7)' || lower === 'mmaj7') typeId = 'mmaj7';
    else return null;
  }

  return buildChord(rootStr, typeId, { bassStr });
}

// ============================================================
// Classic Harmonic Progressions (Universal Music Theory Framing)
// ============================================================
export const POP_PROGRESSIONS = [
  {
    id: 'royal-road',
    name: '四五三六進行（抒情經典進行）',
    roman: 'IVmaj7 → V7 → iii7 → vi7',
    chordsC: ['Fmaj7', 'G7', 'Em7', 'Am7'],
    vibe: '從下屬和弦 (IV) 出發推向屬和弦 (V)，再轉入柔和的 iii7 與 vi7，充滿推進力與情感起伏。'
  },
  {
    id: 'pop-1564',
    name: '一五六四循環（萬能四和弦）',
    roman: 'I → V → vi → IV',
    chordsC: ['C', 'G', 'Am', 'F'],
    vibe: '現代音樂最常見的循環結構，在明亮 (I, V) 與柔和 (vi) 之間平衡流轉。'
  },
  {
    id: 'canon-slash',
    name: '卡農式貝斯下行（Slash 轉位進行）',
    roman: 'I → V/7 → vi → iii/5 → IV → I/3 → ii7 → V7sus4',
    chordsC: ['C', 'G/B', 'Am', 'Em/G', 'F', 'C/E', 'Dm7', 'F/G'],
    vibe: '透過轉位讓左手低音如階梯般順著音階逐級下行（C → B → A → G → F → E → D → G），極具連貫敘事感。'
  },
  {
    id: 'minor-epic',
    name: '六四一五進行（深沉抒情循環）',
    roman: 'vi → IV → I → V',
    chordsC: ['Am', 'F', 'C', 'G'],
    vibe: '以小調主和弦 (vi) 起頭，由內斂逐步推升至明亮開闊的 I 與 V，層次感極佳。'
  },
  {
    id: 'subdominant-minor',
    name: '大四轉小四收尾（借用和弦經典）',
    roman: 'IV → iv6 → Imaj7',
    chordsC: ['F', 'Fm6', 'Cmaj7'],
    vibe: '從大調的 F 借用平行小調的 Fm6，利用 A → Ab → G 的半音下行線條柔和地回到主和弦。'
  },
  {
    id: 'harmonic-minor-pull',
    name: '和聲小調 ii-V-i 終止式',
    roman: 'i → iv7 → iiø7 → V7 → i',
    chordsC: ['Am', 'Dm7', 'Bm7b5', 'E7', 'Am'],
    vibe: '透過 Harmonic Minor 臨時升高第 7 音（G#）構成 E7，產生最強烈的戲劇回歸引力。'
  }
];

// ============================================================
// Curated "Why?" Theory Concept Questions (for Review tab!)
// ============================================================
export const THEORY_CONCEPT_QUIZ = [
  {
    id: 'concept:major-formula',
    topic: '原理與功能',
    prompt: '大調音階（Major Scale）的半音與全音排列公式是什麼？',
    sub: '理解這條公式，就能推導出所有 12 個大調為什麼需要不同的升降記號',
    options: [
      '全-全-半-全-全-全-半 (W-W-H-W-W-W-H)',
      '全-半-全-全-半-全-全 (W-H-W-W-H-W-W)',
      '全-全-全-半-全-全-半 (W-W-W-H-W-W-H)',
      '全-半-全-全-全-半-全 (W-H-W-W-W-H-W)'
    ],
    correct: '全-全-半-全-全-全-半 (W-W-H-W-W-W-H)',
    explanation: '大調音階永遠遵守「全-全-半-全-全-全-半」：第 3–4 音與第 7–8 音相隔半音，其餘都是全音。只要從非 C 的音開始套用這條公式，就會自然需要用黑鍵（# 或 b）修正距離！'
  },
  {
    id: 'concept:tritone-dom7',
    topic: '原理與功能',
    prompt: '為什麼屬七和弦（例如 G7）特別想要解決回到主和弦（C）？',
    sub: '思考 G7（G-B-D-F）內部隱藏了哪個關鍵音程',
    options: [
      '內部的 3 音（B）與 b7（F）相距 6 半音（三全音），各自受半音引力拉向 C 與 E',
      '因為它有 4 個音，比普通三和弦響亮',
      '因為 G 和 B 之間相距 5 個半音',
      '因為它的根音 G 是鋼琴上最容易按的音'
    ],
    correct: '內部的 3 音（B）與 b7（F）相距 6 半音（三全音），各自受半音引力拉向 C 與 E',
    explanation: 'G7 裡的 B 與 F 構成極不穩定的「三全音（Tritone，6 半音）」。B 距離 C 僅差半音、F 距離 E 僅差半音，雙向半音收攏讓 G7 → C 充滿滿足感！'
  },
  {
    id: 'concept:harmonic-minor-why',
    topic: '原理與功能',
    prompt: '為什麼小調樂曲經常使用 Harmonic Minor（臨時把第 7 音升高半音）？',
    sub: '例如在 A Minor 中臨時把 G 升為 G#',
    options: [
      '讓第 7 音變成緊貼主音的「導音（Leading Tone）」，使 v 級變成張力強大的 V7',
      '為了讓小調聽起來完全像大調一樣快樂',
      '為了減少樂譜上需要記住的降記號',
      '純粹是為了增加右手彈奏的難度'
    ],
    correct: '讓第 7 音變成緊貼主音的「導音（Leading Tone）」，使 v 級變成張力強大的 V7',
    explanation: '自然小調的第 7 音與主音相隔全音（如 G 到 A），回歸引力偏弱；將第 7 音升半音（G#）後距主音僅差半音，同時把 Em 變成 E7，瞬間拉滿回歸張力。'
  },
  {
    id: 'concept:harmonic-functions',
    topic: '原理與功能',
    prompt: '在三大和聲功能中，大調的「下屬功能（Subdominant，營造出門開展感）」包含哪兩個順階和弦？',
    sub: '回想 T（主功能）、S（下屬功能）、D（屬功能）的分類',
    options: [
      'IV 與 ii（例如 C 調的 F 與 Dm）',
      'I 與 vi（例如 C 調的 C 與 Am）',
      'V 與 vii°（例如 C 調的 G 與 Bdim）',
      'I 與 iii（例如 C 調的 C 與 Em）'
    ],
    correct: 'IV 與 ii（例如 C 調的 F 與 Dm）',
    explanation: '三大功能：主功能 T = I、vi、iii（穩定回家）；下屬功能 S = IV、ii（離家開展）；屬功能 D = V、vii°（最強張力，導回主功能）。'
  },
  {
    id: 'concept:slash-composite',
    topic: '原理與功能',
    prompt: '流行鋼琴常見的 Slash Chord「F/G」（左手 G，右手 F-A-C），實際上相當於哪個進階和弦的簡化彈法？',
    sub: '分析 G 為根音時，F、A、C 分別是 G 的 b7、9、4(11) 音',
    options: [
      'G9sus4（帶有柔和懸浮張力的屬和弦）',
      'Gmaj7（大七和弦）',
      'Gm7b5（半減七和弦）',
      'Fmaj7 的第一轉位'
    ],
    correct: 'G9sus4（帶有柔和懸浮張力的屬和弦）',
    explanation: '相對於低音 G，右手的 F=b7、A=9、C=4(11)，合起來就是極好聽的 G9sus4！用「左手低音＋右手簡單三和弦」就能輕鬆彈出複雜和弦（同理 C/D = D9sus4）。'
  },
  {
    id: 'concept:dim7-symmetry',
    topic: '原理與功能',
    prompt: '減七和弦（dim7，例如 Cdim7）的結構有什麼特別的對稱特性？',
    sub: '計算相鄰兩個組成音之間的半音距離',
    options: [
      '相鄰每個音永遠間隔 3 個半音（3+3+3+3=12），全鋼琴實際只有 3 組不同指型',
      '相鄰每個音永遠間隔 4 個半音（4+4+4=12）',
      '必須全部都由黑鍵組成',
      '它與大七和弦（maj7）完全相同'
    ],
    correct: '相鄰每個音永遠間隔 3 個半音（3+3+3+3=12），全鋼琴實際只有 3 組不同指型',
    explanation: 'dim7 由連續小三度（每 3 半音）組成，因此 Cdim7、Ebdim7、F#dim7、Adim7 其實按的是同一組 4 個鍵！這也是它非常適合當作半音過門的原因。'
  },
  {
    id: 'concept:add9-vs-9',
    topic: '原理與功能',
    prompt: '和弦代號中的「Cadd9」與「C9」最主要的差別是什麼？',
    sub: '留意「add」這個字的英文原意',
    options: [
      'Cadd9 只有 1-3-5-9（不含 7 音）；C9 則包含 b7 音（1-3-5-b7-9）',
      'Cadd9 的 9 音比 C9 高兩個八度',
      'Cadd9 是小和弦，C9 是大和弦',
      '兩者組成音完全一樣，只是寫法不同'
    ],
    correct: 'Cadd9 只有 1-3-5-9（不含 7 音）；C9 則包含 b7 音（1-3-5-b7-9）',
    explanation: '「add」代表在三和弦上「單純加上」該音（因此 Cadd9 = C-E-G-D，清亮穩定）；沒有寫 add 的「C9」預設從屬七和弦（C7）往上疊，包含 Bb（b7）而帶有推進張力。'
  },
  {
    id: 'concept:voice-leading',
    topic: '原理與功能',
    prompt: '彈奏和弦進行（如 C → F）時，為什麼建議使用「轉位（Inversion）」而非每次都彈原位？',
    sub: '思考雙手移動距離與聽覺連貫性',
    options: [
      '保留共通音（如 C）並讓其餘音就近移動（Voice Leading），聲音更連貫且減少手部大跳',
      '轉位可以改變和弦原本的根音性質',
      '原位和弦不能加上 7 音或 9 音',
      '只有在小調曲目中才需要使用轉位'
    ],
    correct: '保留共通音（如 C）並讓其餘音就近移動（Voice Leading），聲音更連貫且減少手部大跳',
    explanation: 'C (C-E-G) 轉到 F 第二轉位 (C-F-A) 時，C 音不動、E→F、G→A 各移動一小步，這就是「聲部導進（Voice Leading）」，能讓鋼琴聽起來像合唱團般絲滑流暢。'
  },
  {
    id: 'concept:m7b5-shortcut',
    topic: '原理與功能',
    prompt: '想要在琴上快速按出半減七和弦 Bm7b5（B-D-F-A），最快的雙手拆分捷徑是什麼？',
    sub: '觀察根音 B 上方的三個音（D-F-A）構成什麼三和弦',
    options: [
      '左手按根音 B，右手彈高 3 個半音的小三和弦 Dm（D-F-A）',
      '左手按根音 B，右手彈高 4 個半音的大三和弦 Eb',
      '左手按根音 B，右手彈低 2 個半音的大三和弦 A',
      '把 B 大三和弦的 3 音升高半音'
    ],
    correct: '左手按根音 B，右手彈高 3 個半音的小三和弦 Dm（D-F-A）',
    explanation: '任何根音的 m7b5 都等於「根音 ＋ 高 3 個半音的小三和弦」！例如 C#m7b5 ＝ C# ＋ Em (E-G-B)，一秒就能在琴鍵上找到。'
  },
  {
    id: 'concept:secondary-dom',
    topic: '原理與功能',
    prompt: '在 C 大調（原本沒有升降記號）的曲子裡，為什麼有時會突然出現帶 G# 的「E7」和弦，接著走向 Am？',
    sub: '思考 E7 與 Am 之間相距幾度',
    options: [
      '這是「副屬和弦（Secondary Dominant）」，借用 Am 的 V7 來強化走向 Am 的推進感',
      '代表整首曲子永久轉調到了 E 大調',
      '這是一個印刷錯誤，應該改彈 Em',
      '這是 C 大調原本的順階第 3 級和弦'
    ],
    correct: '這是「副屬和弦（Secondary Dominant）」，借用 Am 的 V7 來強化走向 Am 的推進感',
    explanation: '把目標和弦（Am）暫時當作 1 級，借用它的屬七和弦（E7，記作 V7/vi）放在前面，就能為下一個和弦製造強烈而動人的鋪墊！'
  },
  {
    id: 'concept:why-15-key-sigs',
    topic: '原理與功能',
    prompt: '鋼琴一個八度只有 12 個音高，為什麼大調調號卻有 15 種寫法？',
    sub: '回想 0 升降、1#～7#、1b～7b 的總數與重疊組數',
    options: [
      '0 升降 (1)＋1#～7# (7)＋1b～7b (7)＝15 種，其中有 3 組同音異名重疊（B=Cb、F#=Gb、C#=Db）',
      '因為鋼琴其實有 15 個不同的音高',
      '因為小調被額外算進大調調號裡',
      '因為升號家族有 10 個、降號家族有 5 個'
    ],
    correct: '0 升降 (1)＋1#～7# (7)＋1b～7b (7)＝15 種，其中有 3 組同音異名重疊（B=Cb、F#=Gb、C#=Db）',
    explanation: '1 + 7 + 7 = 15 種調號，扣掉最尾端重疊的 3 對同音異名（B=Cb、F#=Gb、C#=Db），實際聲音剛好是 12 個大調！'
  },
  {
    id: 'concept:why-two-names-black-key',
    topic: '原理與功能',
    prompt: '既然 C# 與 Db 按下去是同一顆黑鍵，為什麼五線譜不能統一只用其中一種寫法？',
    sub: '思考 F 大調為何要寫 Bb 而不寫 A#',
    options: [
      '一個標準 7 音音階必須包含 A–G 七個字母各一次，不能重複也不能漏掉字母',
      '因為 C# 的音高比 Db 稍微高一點點',
      '因為左手只能讀降記號、右手只能讀升記號',
      '為了讓初學者練習多背一組名稱'
    ],
    correct: '一個標準 7 音音階必須包含 A–G 七個字母各一次，不能重複也不能漏掉字母',
    explanation: '例如 F 大調若寫成 F-G-A-A#-C-D-E，字母 A 重複了兩次且少了 B，五線譜上會擠在同一線位；寫成 Bb 就能整齊呈現 F-G-A-Bb-C-D-E！'
  },
  {
    id: 'concept:sharp-key-shortcut',
    topic: '原理與功能',
    prompt: '看五線譜的升記號（#）時，如何 1 秒反推出這是哪一個大調？',
    sub: '以 2 個升記號（F#, C#）為例驗證',
    options: [
      '把「最後一個升記號」往上加 1 個半音（例：C# 往上加半音 ＝ D Major）',
      '直接看第一個升記號就是調名',
      '把最後一個升記號往下減 3 個半音',
      '升記號的數量直接對應數字音名'
    ],
    correct: '把「最後一個升記號」往上加 1 個半音（例：C# 往上加半音 ＝ D Major）',
    explanation: '因為五度圈每加一個升號都是升該大調的「第 7 音（導音）」，所以最後一個升號往上加半音就必然回到主音（大調名）！'
  }
];

export const ROOT_OPTIONS = ['C', 'C#', 'Db', 'D', 'D#', 'Eb', 'E', 'F', 'F#', 'Gb', 'G', 'G#', 'Ab', 'A', 'A#', 'Bb', 'B'];

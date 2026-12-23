// ============================================================
// theory.js — Complete Pop / Anime / OST Music Theory Engine
// Supports all 15 Major Keys + 15 Minor Keys (Natural & Harmonic),
// 3-tier Pop/Anime/OST Chords, Slash Chords, Inversions & Progressions.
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
// All 15 Major Keys (covering all 12 pitches + 3 enharmonic pairs)
// ============================================================
export const MAJOR_KEYS = [
  {
    id: 'C', name: 'C Major', short: 'C', mode: 'major', pc: 0,
    sigType: 'none', sigCount: 0, accidentals: [],
    scale: ['C', 'D', 'E', 'F', 'G', 'A', 'B'],
    relMinor: 'Am', enharmonic: null,
    visualTip: '全白鍵，0 個黑鍵！所有流行曲的基準座標。'
  },
  {
    id: 'G', name: 'G Major', short: 'G', mode: 'major', pc: 7,
    sigType: 'sharp', sigCount: 1, accidentals: ['F#'],
    scale: ['G', 'A', 'B', 'C', 'D', 'E', 'F#'],
    relMinor: 'Em', enharmonic: null,
    visualTip: '只升 1 個黑鍵：三個黑鍵組最左邊的 F#。'
  },
  {
    id: 'D', name: 'D Major', short: 'D', mode: 'major', pc: 2,
    sigType: 'sharp', sigCount: 2, accidentals: ['F#', 'C#'],
    scale: ['D', 'E', 'F#', 'G', 'A', 'B', 'C#'],
    relMinor: 'Bm', enharmonic: null,
    visualTip: '升 2 個黑鍵：每組黑鍵的最左邊（C# 同 F#），對稱易記！'
  },
  {
    id: 'A', name: 'A Major', short: 'A', mode: 'major', pc: 9,
    sigType: 'sharp', sigCount: 3, accidentals: ['F#', 'C#', 'G#'],
    scale: ['A', 'B', 'C#', 'D', 'E', 'F#', 'G#'],
    relMinor: 'F#m', enharmonic: null,
    visualTip: '升 3 個黑鍵：C# + 連著的 F#、G#（動漫熱血歌常客）。'
  },
  {
    id: 'E', name: 'E Major', short: 'E', mode: 'major', pc: 4,
    sigType: 'sharp', sigCount: 4, accidentals: ['F#', 'C#', 'G#', 'D#'],
    scale: ['E', 'F#', 'G#', 'A', 'B', 'C#', 'D#'],
    relMinor: 'C#m', enharmonic: null,
    visualTip: '升 4 個黑鍵：除了最右邊的 Bb/A#，其餘 4 個黑鍵全用！'
  },
  {
    id: 'B', name: 'B Major', short: 'B', mode: 'major', pc: 11,
    sigType: 'sharp', sigCount: 5, accidentals: ['F#', 'C#', 'G#', 'D#', 'A#'],
    scale: ['B', 'C#', 'D#', 'E', 'F#', 'G#', 'A#'],
    relMinor: 'G#m', enharmonic: 'Cb',
    visualTip: '升齊 5 個黑鍵！白鍵只按 B 同 E（左手大拇指超順手）。'
  },
  {
    id: 'F#', name: 'F# Major', short: 'F#', mode: 'major', pc: 6,
    sigType: 'sharp', sigCount: 6, accidentals: ['F#', 'C#', 'G#', 'D#', 'A#', 'E#'],
    scale: ['F#', 'G#', 'A#', 'B', 'C#', 'D#', 'E#'],
    relMinor: 'D#m', enharmonic: 'Gb',
    visualTip: '同 Gb Major 按完全一樣嘅鍵！5 個黑鍵全按 + 白鍵 F(E#) 同 B。'
  },
  {
    id: 'C#', name: 'C# Major', short: 'C#', mode: 'major', pc: 1,
    sigType: 'sharp', sigCount: 7, accidentals: ['F#', 'C#', 'G#', 'D#', 'A#', 'E#', 'B#'],
    scale: ['C#', 'D#', 'E#', 'F#', 'G#', 'A#', 'B#'],
    relMinor: 'A#m', enharmonic: 'Db',
    visualTip: '同 Db Major 按完全一樣嘅鍵！全部 7 個音都升半音（實戰多寫成 Db）。'
  },
  {
    id: 'F', name: 'F Major', short: 'F', mode: 'major', pc: 5,
    sigType: 'flat', sigCount: 1, accidentals: ['Bb'],
    scale: ['F', 'G', 'A', 'Bb', 'C', 'D', 'E'],
    relMinor: 'Dm', enharmonic: null,
    visualTip: '只降 1 個黑鍵：三個黑鍵組最右邊的 Bb（久石讓與廣東歌最常用之一）。'
  },
  {
    id: 'Bb', name: 'Bb Major', short: 'Bb', mode: 'major', pc: 10,
    sigType: 'flat', sigCount: 2, accidentals: ['Bb', 'Eb'],
    scale: ['Bb', 'C', 'D', 'Eb', 'F', 'G', 'A'],
    relMinor: 'Gm', enharmonic: null,
    visualTip: '降 2 個黑鍵：每組黑鍵的最右邊（Eb 同 Bb），同 D Major 剛好左右鏡像！'
  },
  {
    id: 'Eb', name: 'Eb Major', short: 'Eb', mode: 'major', pc: 3,
    sigType: 'flat', sigCount: 3, accidentals: ['Bb', 'Eb', 'Ab'],
    scale: ['Eb', 'F', 'G', 'Ab', 'Bb', 'C', 'D'],
    relMinor: 'Cm', enharmonic: null,
    visualTip: '降 3 個黑鍵：Eb + 連著的 Ab、Bb（抒情廣東歌／動漫神調）。'
  },
  {
    id: 'Ab', name: 'Ab Major', short: 'Ab', mode: 'major', pc: 8,
    sigType: 'flat', sigCount: 4, accidentals: ['Bb', 'Eb', 'Ab', 'Db'],
    scale: ['Ab', 'Bb', 'C', 'Db', 'Eb', 'F', 'G'],
    relMinor: 'Fm', enharmonic: null,
    visualTip: '降 4 個黑鍵：除了 Gb/F# 之外，其餘 4 個黑鍵全用！白鍵只剩 C, F, G。'
  },
  {
    id: 'Db', name: 'Db Major', short: 'Db', mode: 'major', pc: 1,
    sigType: 'flat', sigCount: 5, accidentals: ['Bb', 'Eb', 'Ab', 'Db', 'Gb'],
    scale: ['Db', 'Eb', 'F', 'Gb', 'Ab', 'Bb', 'C'],
    relMinor: 'Bbm', enharmonic: 'C#',
    visualTip: '降齊 5 個黑鍵！白鍵只按 C 同 F（手型極之貼合，流行抒情必學）。'
  },
  {
    id: 'Gb', name: 'Gb Major', short: 'Gb', mode: 'major', pc: 6,
    sigType: 'flat', sigCount: 6, accidentals: ['Bb', 'Eb', 'Ab', 'Db', 'Gb', 'Cb'],
    scale: ['Gb', 'Ab', 'Bb', 'Cb', 'Db', 'Eb', 'F'],
    relMinor: 'Ebm', enharmonic: 'F#',
    visualTip: '同 F# Major 按完全一樣嘅鍵！5 個黑鍵全按 + 白鍵 B(Cb) 同 F。'
  },
  {
    id: 'Cb', name: 'Cb Major', short: 'Cb', mode: 'major', pc: 11,
    sigType: 'flat', sigCount: 7, accidentals: ['Bb', 'Eb', 'Ab', 'Db', 'Gb', 'Cb', 'Fb'],
    scale: ['Cb', 'Db', 'Eb', 'Fb', 'Gb', 'Ab', 'Bb'],
    relMinor: 'Abm', enharmonic: 'B',
    visualTip: '同 B Major 按完全一樣嘅鍵！全部 7 音降半音（實戰多寫成 B Major）。'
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
  // Natural minor starts on degree 6 (index 5) of its Relative Major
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
    visualTip: `與 ${mk.name} 共用同一套調號（${mk.sigCount === 0 ? '無升降' : mk.accidentals.join(', ')}）！遇上 Harmonic Minor 會臨時升第 7 音做 ${displayNote(h7.note)}，構成張力十足嘅 ${h7.dom7} → ${id}。`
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
    return keyObj.scale.map((root, i) => ({
      degree: i + 1,
      roman: romans[i],
      triad: `${root}${qualities[i]}`,
      seventh: `${root}${seventhQuals[i]}`,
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
    const scale = useHarmonic ? keyObj.harmonicScale : keyObj.scale;
    return scale.map((root, i) => ({
      degree: i + 1,
      roman: romans[i],
      triad: `${root}${qualities[i]}`,
      seventh: `${root}${seventhQuals[i]}`,
      isHarmonic: useHarmonic && (i === 4 || i === 6)
    }));
  }
}

// ============================================================
// Complete 3-Tier Pop / Anime / OST Chord Library
// ============================================================
export const CHORD_TYPES = [
  // Lv.1 基礎核心
  {
    id: 'maj', symbol: '', label: 'Major', tier: 1,
    intervals: [0, 4, 7], baseIndices: [0, 1, 2], extIndices: [],
    formula: '1 - 3 - 5',
    shortDesc: '大三和弦：明亮、穩定（你最熟嘅基本盤）',
    feel: '陽光、堅定、開朗',
    popUsage: '所有流行曲嘅起點同歸宿'
  },
  {
    id: 'm', symbol: 'm', label: 'Minor', tier: 1,
    intervals: [0, 3, 7], baseIndices: [0, 1, 2], extIndices: [],
    formula: '1 - b3 - 5',
    shortDesc: '小三和弦：將 3 音降半音，立刻變溫柔憂鬱',
    feel: '溫柔、感性、微傷感',
    popUsage: '抒情主歌、動漫感人段落核心'
  },
  {
    id: 'sus4', symbol: 'sus4', label: 'sus4', tier: 1,
    intervals: [0, 5, 7], baseIndices: [0, 2], extIndices: [1],
    formula: '1 - 4 - 5',
    shortDesc: '掛留四和弦：把 3 音推高半音去 4 音，好想解決回 3 音',
    feel: '懸浮、蓄力、期待解決',
    popUsage: '常接回原和弦（如 Gsus4 → G → C），久石讓與流行前奏超愛用'
  },
  {
    id: 'sus2', symbol: 'sus2', label: 'sus2', tier: 1,
    intervals: [0, 2, 7], baseIndices: [0, 2], extIndices: [1],
    formula: '1 - 2 - 5',
    shortDesc: '掛留二和弦：用 2 音取代 3 音，剔透有空氣感',
    feel: '空靈、清澈、電影配樂感',
    popUsage: 'Frieren / Interstellar / 久石讓式空靈開頭必用'
  },
  {
    id: 'add9', symbol: 'add9', label: 'add9', tier: 1,
    intervals: [0, 4, 7, 14], baseIndices: [0, 1, 2], extIndices: [3],
    formula: '1 - 3 - 5 - 9 (2)',
    shortDesc: '大三和弦 (1-3-5) ＋ 2/9 音，一加即刻高級感爆燈！',
    feel: '溫暖、閃亮、溫柔高級感',
    popUsage: '幾乎所有廣東歌、J-pop、久石讓都會用 Cadd9 代替普通 C'
  },
  {
    id: 'madd9', symbol: 'm(add9)', label: 'm(add9)', tier: 1,
    intervals: [0, 3, 7, 14], baseIndices: [0, 1, 2], extIndices: [3],
    formula: '1 - b3 - 5 - 9 (2)',
    shortDesc: '小三和弦 (1-b3-5) ＋ 9 音，比普通小和弦深情十倍',
    feel: '深沉、史詩、惆悵電影感',
    popUsage: '動漫 OST、感人獨奏鋼琴（如 Am(add9)）必殺技'
  },

  // Lv.2 流行高頻
  {
    id: 'maj7', symbol: 'maj7', label: 'maj7', tier: 2,
    intervals: [0, 4, 7, 11], baseIndices: [0, 1, 2], extIndices: [3],
    formula: '1 - 3 - 5 - 7',
    shortDesc: '大三和弦 ＋ 根音下退 1 個半音（大七度）',
    feel: '夢幻、柔美、都市浪漫',
    popUsage: 'J-pop 王道 IVmaj7（如 Fmaj7）、抒情歌結尾'
  },
  {
    id: '7', symbol: '7', label: '7 (Dom7)', tier: 2,
    intervals: [0, 4, 7, 10], baseIndices: [0, 1, 2], extIndices: [3],
    formula: '1 - 3 - 5 - b7',
    shortDesc: '大三和弦 ＋ 根音下退 2 個半音（小七度）',
    feel: '強烈推進感、想衝向下一個和弦',
    popUsage: '屬七解決（G7 → C）、J-pop 常用借用屬七（E7 → Am）'
  },
  {
    id: 'm7', symbol: 'm7', label: 'm7', tier: 2,
    intervals: [0, 3, 7, 10], baseIndices: [0, 1, 2], extIndices: [3],
    formula: '1 - b3 - 5 - b7',
    shortDesc: '小三和弦 ＋ 根音下退 2 個半音（小七度），柔和不生硬',
    feel: '柔滑、微甜微苦、都會流暢',
    popUsage: '流行曲 ii7、iii7、vi7（如 Dm7, Em7, Am7）幾乎全面取代小三和弦'
  },
  {
    id: '7sus4', symbol: '7sus4', label: '7sus4', tier: 2,
    intervals: [0, 5, 7, 10], baseIndices: [0, 2], extIndices: [1, 3],
    formula: '1 - 4 - 5 - b7',
    shortDesc: 'sus4 加上 b7 音；流行曲常直接寫成 Slash Chord（如 G7sus4 ≈ F/G）',
    feel: '溫柔蓄力、副歌前起飛感',
    popUsage: '廣東歌與 J-pop 副歌進入前必用（G7sus4 → G7 → C）'
  },
  {
    id: '6', symbol: '6', label: '6', tier: 2,
    intervals: [0, 4, 7, 9], baseIndices: [0, 1, 2], extIndices: [3],
    formula: '1 - 3 - 5 - 6',
    shortDesc: '大三和弦 ＋ 大六度（6 音），比 maj7 溫馨復古',
    feel: '懷舊、溫馨、甜美微笑',
    popUsage: '溫柔收尾、復古流行及吉卜力風格常見'
  },
  {
    id: 'm6', symbol: 'm6', label: 'm6', tier: 2,
    intervals: [0, 3, 7, 9], baseIndices: [0, 1, 2], extIndices: [3],
    formula: '1 - b3 - 5 - 6',
    shortDesc: '小三和弦 ＋ 大六度（6 音），廣東歌與動漫超催淚武器！',
    feel: '酸甜、鼻酸、依依不捨',
    popUsage: '經典「小四和弦」：F → Fm6 → C（一彈就聽得出！）'
  },

  // Lv.3 華麗張力＆過門
  {
    id: 'm7b5', symbol: 'm7b5', label: 'm7b5', tier: 3,
    intervals: [0, 3, 6, 10], baseIndices: [0, 1], extIndices: [2, 3],
    formula: '1 - b3 - b5 - b7',
    shortDesc: '半減七和弦：把 m7 的 5 音再降半音！也可記成「右手彈比根音高 3 半音嘅小三和弦」',
    feel: '戲劇張力、揪心轉折',
    popUsage: '小調 ii 級必用（如 Bm7b5 → E7 → Am），動漫與廣東歌催淚神橋段'
  },
  {
    id: 'dim7', symbol: 'dim7', label: 'dim7', tier: 3,
    intervals: [0, 3, 6, 9], baseIndices: [0, 1], extIndices: [2, 3],
    formula: '1 - b3 - b5 - bb7',
    shortDesc: '減七和弦：每個音之間永遠隔 3 個半音（完全對稱！）',
    feel: '神秘、懸疑、強烈半音推升',
    popUsage: 'J-pop 最愛半音過門：F → F#dim7 → G 或 C → C#dim7 → Dm7'
  },
  {
    id: 'dim', symbol: 'dim', label: 'dim', tier: 3,
    intervals: [0, 3, 6], baseIndices: [0, 1], extIndices: [2],
    formula: '1 - b3 - b5',
    shortDesc: '減三和弦：小三和弦把 5 音再降半音',
    feel: '緊繃、不穩定',
    popUsage: '大調第 7 級順階和弦（如 Bdim），實戰多升級成 m7b5 或 dim7'
  },
  {
    id: 'aug', symbol: 'aug', label: 'aug', tier: 3,
    intervals: [0, 4, 8], baseIndices: [0, 1], extIndices: [2],
    formula: '1 - 3 - #5',
    shortDesc: '增三和弦：大三和弦把 5 音升半音（每音隔 4 半音）',
    feel: '夢幻拉升、期待爆發',
    popUsage: '廣東歌／J-pop 過門：C → Caug → F 或 G → Gaug → C'
  },
  {
    id: 'mmaj7', symbol: 'm(maj7)', label: 'm(maj7)', tier: 3,
    intervals: [0, 3, 7, 11], baseIndices: [0, 1, 2], extIndices: [3],
    formula: '1 - b3 - 5 - 7',
    shortDesc: '小三和弦 ＋ 大七度（根音下半音），電影感滿瀉',
    feel: '淒美、電影懸疑、華麗下行',
    popUsage: '超經典 Line Cliché 下行：Am → Am(maj7) → Am7 → Am6'
  },
  {
    id: 'maj9', symbol: 'maj9', label: 'maj9', tier: 3,
    intervals: [0, 4, 7, 11, 14], baseIndices: [0, 1, 2], extIndices: [3, 4],
    formula: '1 - 3 - 5 - 7 - 9',
    shortDesc: 'maj7 再疊多一個 9 音（大調極致奢華感）',
    feel: '高級、寬廣、微光閃爍',
    popUsage: '華麗獨奏收尾、現代 J-pop / R&B 抒情前奏'
  },
  {
    id: 'm9', symbol: 'm9', label: 'm9', tier: 3,
    intervals: [0, 3, 7, 10, 14], baseIndices: [0, 1, 2], extIndices: [3, 4],
    formula: '1 - b3 - 5 - b7 - 9',
    shortDesc: 'm7 再疊多一個 9 音，柔美高級',
    feel: '絲滑、深情、都會夜景感',
    popUsage: '現代動漫配樂、日系抒情副歌內聲部填充'
  },
  {
    id: '9', symbol: '9', label: '9 (Dom9)', tier: 3,
    intervals: [0, 4, 7, 10, 14], baseIndices: [0, 1, 2], extIndices: [3, 4],
    formula: '1 - 3 - 5 - b7 - 9',
    shortDesc: '屬七和弦 (7) 再疊多一個 9 音，比普通 7 更有色彩',
    feel: '華麗推進、微爵士流行感',
    popUsage: 'ii9 → V9 → Imaj9 流行進階進行'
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

// Build MIDI notes & color roles for a chord (with optional inversion and slash bass)
// Returns: { symbol, root, type, bass, inversion, notes: [{ midi, pc, name, role }] }
export function buildChord(rootStr, typeId, { inversion = 0, bassStr = null, baseOctave = 4 } = {}) {
  const rootPc = NOTE_TO_PC[rootStr];
  const chordType = getChordType(typeId);
  const useFlats = preferFlatsForRoot(rootStr);
  const rootMidi = (baseOctave + 1) * 12 + rootPc; // C4 = 60

  // Start with root-position intervals
  let items = chordType.intervals.map((semi, idx) => {
    const midi = rootMidi + semi;
    const role = chordType.extIndices.includes(idx)
      ? 'ext'
      : (idx === 0 ? 'root' : 'base');
    return { midi, semi, idx, role };
  });

  // Apply inversion (only move bottom N notes up an octave, keeping chord readable)
  const maxInv = Math.min(3, items.length - 1);
  const inv = Math.max(0, Math.min(inversion, maxInv));
  for (let i = 0; i < inv; i++) {
    items[i] = { ...items[i], midi: items[i].midi + 12 };
  }
  items.sort((a, b) => a.midi - b.midi);

  // If highest note exceeds E5 (76), shift whole chord down an octave to fit 2.5-octave keyboard nicely
  const maxMidi = Math.max(...items.map(x => x.midi));
  if (maxMidi > 76) {
    items = items.map(x => ({ ...x, midi: x.midi - 12 }));
  }

  let notes = items.map(x => ({
    midi: x.midi,
    pc: x.midi % 12,
    name: pcToName(x.midi % 12, useFlats),
    role: x.role
  }));

  // Add Slash Bass in lower octave (C3..B3 = 48..59)
  let cleanBass = null;
  if (bassStr && NOTE_TO_PC[bassStr] !== undefined) {
    cleanBass = bassStr;
    const bassPc = NOTE_TO_PC[bassStr];
    let bassMidi = 48 + bassPc; // octave 3
    const lowestChordMidi = Math.min(...notes.map(n => n.midi));
    while (bassMidi >= lowestChordMidi) {
      bassMidi -= 12;
    }
    if (bassMidi < 48) {
      // Shift chord up an octave if bass went below C3 so everything fits cleanly on C3..E5
      notes = notes.map(n => ({ ...n, midi: n.midi + 12 }));
      bassMidi += 12;
    }
    notes.unshift({
      midi: bassMidi,
      pc: bassPc,
      name: bassStr,
      role: 'bass'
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

  // Split optional slash bass
  let bassStr = null;
  if (s.includes('/')) {
    const parts = s.split('/');
    s = parts[0];
    const bassMatch = parts[1].match(/^([A-Ga-g])([#b]?)$/);
    if (bassMatch) {
      bassStr = bassMatch[1].toUpperCase() + bassMatch[2];
    }
  }

  // Extract root (supports single or double sharp/flat like F##)
  const rootMatch = s.match(/^([A-Ga-g])(##|bb|[#b]?)(.*)$/);
  if (!rootMatch) return null;
  const rootStr = rootMatch[1].toUpperCase() + rootMatch[2];
  const rest = rootMatch[3];

  if (NOTE_TO_PC[rootStr] === undefined) return null;

  // Normalize quality string to our chord type IDs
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
    // Case-insensitive fallback (be careful with M7 vs m7)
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
// Curated Pop / J-pop / Cantopop / OST Progressions (for Lessons & Ear Training)
// ============================================================
export const POP_PROGRESSIONS = [
  {
    id: 'royal-road',
    name: 'J-pop 王道進行',
    roman: 'IVmaj7 → V7 → iii7 → vi7',
    chordsC: ['Fmaj7', 'G7', 'Em7', 'Am7'],
    vibe: '日本動畫歌、J-pop 副歌 80% 出現！熱血又帶點酸甜。'
  },
  {
    id: 'pop-1564',
    name: '萬能流行進行',
    roman: 'I → V → vi → IV',
    chordsC: ['C', 'G', 'Am', 'F'],
    vibe: '歐美流行、廣東歌與動漫抒情最經典的溫柔循環。'
  },
  {
    id: 'canon-slash',
    name: '卡農貝斯下行（Slash 版）',
    roman: 'I → V/7 → vi → iii/5 → IV → I/3 → ii7 → V7sus4',
    chordsC: ['C', 'G/B', 'Am', 'Em/G', 'F', 'C/E', 'Dm7', 'F/G'],
    vibe: '左手低音像樓梯一級級順滑落去，廣東歌與久石讓超常用！'
  },
  {
    id: 'minor-epic',
    name: '電影 OST 史詩小調',
    roman: 'vi → IV → I → V',
    chordsC: ['Am', 'F', 'C', 'G'],
    vibe: 'Interstellar / Frieren / 動漫熱血史詩感常用套路。'
  },
  {
    id: 'cantopop-tear',
    name: '廣東歌／動漫催淚小四收尾',
    roman: 'IV → iv6 → Imaj7',
    chordsC: ['F', 'Fm6', 'Cmaj7'],
    vibe: '由陽光 F 突然轉去酸甜 Fm6 再落回 Cmaj7，一彈就鼻酸！'
  },
  {
    id: 'harmonic-minor-pull',
    name: 'Harmonic Minor 戲劇張力',
    roman: 'i → iv7 → iiø7 → V7 → i',
    chordsC: ['Am', 'Dm7', 'Bm7b5', 'E7', 'Am'],
    vibe: 'A Minor 臨時借用 G# 變成 E7，拉出最強戲劇回歸感！'
  }
];

export const ROOT_OPTIONS = ['C', 'C#', 'Db', 'D', 'D#', 'Eb', 'E', 'F', 'F#', 'Gb', 'G', 'G#', 'Ab', 'A', 'A#', 'Bb', 'B'];

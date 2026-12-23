// ============================================================
// lessons.js — 5 Hong Kong Bilingual Visual Pop Piano Lessons
// No FAQ cards (per user preference); includes interactive visual
// color-coded piano demos, Try-on-Piano button, Quiz jump &
// 1-tap "❓ 帶這課內容去問 AI" prompt copy button.
// ============================================================

export const LESSONS = [
  {
    id: 'lesson-1',
    num: 'Lesson 1',
    title: '全部 12 大調與 12 小調：黑鍵形狀＋關係大小調',
    subtitle: '唔使死背升降記號！用圖像形狀一次搞定 Major、Minor 同 Harmonic Minor',
    quizTopic: 'keys',
    tryOnPiano: {
      title: '在 Korg C1 Air 試彈「黑鍵對稱組」：D Major (2#) vs Bb Major (2b) + Am Harmonic Minor',
      hint: '先用右手摸一次 D Major（兩組黑鍵最左邊 C#, F#），再摸 Bb Major（最右邊 Eb, Bb），最後彈一次 A Minor 並感受臨時升 G# 接回 A 嘅強大引力！',
      keyId: 'Am'
    },
    aiPrompt: '我正在香港學習流行鋼琴（主要彈動漫歌、J-pop、廣東歌及電影 OST，讀五線譜＋和弦代號），剛讀完「Lesson 1：全部 12 個 Major Keys、12 個 Relative Minor Keys、同音異名（如 F#/Gb）以及 Harmonic Minor 臨時升第 7 音」。請問你可以用香港中文加英文音樂術語，幫我解答以下疑問嗎：\n\n[在這裡輸入你的問題]',
    sections: [
      {
        heading: '1. 點解鋼琴其實只有 12 個 Key 嘅聲音？',
        body: `
          <p>鋼琴一個八度得 <strong>12 個鍵（7 白＋5 黑）</strong>，所以實際聲音上大調（Major）只有 <strong>12 個</strong>，小調（Minor）亦都只有 <strong>12 個</strong>。</p>
          <p>你之前學過 <code>F#</code> 又學過 <code>Gb</code>——其實佢哋係<strong>同音異名（Enharmonic）</strong>：五線譜寫法唔同（6# vs 6b），但喺鋼琴上面<strong>按落去嘅鍵 100% 一模一樣</strong>！另外兩對同音異名係 <code>Db / C#</code> 同 <code>B / Cb</code>。</p>
        `,
        demo: { type: 'key-picker', defaultKey: 'Eb', allowModeSwitch: true }
      },
      {
        heading: '2. 圖像記憶法：用「黑鍵形狀」秒記 Sharp / Flat',
        body: `
          <p>與其背文字口訣，不如直接記鋼琴上 <strong>「2 粒黑鍵組」＋「3 粒黑鍵組」嘅幾何對稱</strong>：</p>
          <ul class="lesson-list">
            <li><span class="tag-sharp">Sharp 升號家族</span>（順時針：<code>G → D → A → E → B → F#</code>）：由 <strong>F#</strong> 開始加，順序係 <code>F# C# G# D# A# E#</code>。
              <br><span class="muted-sm">記憶點：<code>D Major</code> 升每組黑鍵<strong>最左邊</strong>（C#, F#）；<code>E Major</code> 用晒除咗 A# 外嘅 4 個黑鍵。</span>
            </li>
            <li><span class="tag-flat">Flat 降號家族</span>（逆時針：<code>F → Bb → Eb → Ab → Db → Gb</code>）：順序剛好倒轉！係 <code>Bb Eb Ab Db Gb Cb</code>。
              <br><span class="muted-sm">記憶點：<code>Bb Major</code> 降每組黑鍵<strong>最右邊</strong>（Eb, Bb）；<code>Ab Major</code> 用晒除咗 Gb 外嘅 4 個黑鍵；<code>Db / B</code> 兩個調都係<strong>5 粒黑鍵全按</strong>！</span>
            </li>
          </ul>
        `
      },
      {
        heading: '3. 一箭雙鵰：Relative Minor（關係小調）記憶量減半',
        body: `
          <p>每個小調（Natural Minor）其實係某個大調嘅「雙胞胎」，<strong>共用 100% 同一套 Sharp / Flat</strong>！搵法超簡單：由大調根音<strong>向左退 3 個半音</strong>：</p>
          <div class="mini-grid">
            <div class="mini-chip"><strong>C</strong> ↔ <strong>Am</strong> (0)</div>
            <div class="mini-chip"><strong>G</strong> ↔ <strong>Em</strong> (1#)</div>
            <div class="mini-chip"><strong>F</strong> ↔ <strong>Dm</strong> (1b)</div>
            <div class="mini-chip"><strong>Bb</strong> ↔ <strong>Gm</strong> (2b)</div>
            <div class="mini-chip"><strong>E</strong> ↔ <strong>C#m</strong> (4#)</div>
            <div class="mini-chip"><strong>Ab</strong> ↔ <strong>Fm</strong> (4b)</div>
          </div>
        `
      },
      {
        heading: '4. 動漫／OST 小調點解成日多咗一個臨時 #？（Harmonic Minor）',
        body: `
          <p>以你練過嘅 <code>A Minor</code> 為例：調號同 C Major 一樣冇升降，但小節入面成日會突然彈出一個<strong>臨時升 G#</strong>！呢個就係 <strong>Harmonic Minor（和聲小調）</strong>——特登將第 7 音升半音，令佢緊貼住主音 A。</p>
          <p>結果好神奇：原本柔和嘅 <code>Em (v)</code> 變成張力超強嘅 <strong><code>E7 (V7) → Am</code></strong>！點下面個鍵盤切換 <strong>Harmonic Minor</strong> 聽下分別：</p>
        `,
        demo: { type: 'harmonic-compare', keyId: 'Am' }
      }
    ]
  },
  {
    id: 'lesson-2',
    num: 'Lesson 2',
    title: '由 1-3-5 一秒推導流行／動漫／OST 全部和弦',
    subtitle: '唔使每個和弦死背！用「藍色基礎三和弦＋橘色變化音」色塊法記實 Lv.1–3',
    quizTopic: 'chords',
    tryOnPiano: {
      title: '在 Korg C1 Air 用「一隻手改一粒音」試彈 C 家族：C → Cmaj7 → C7 → Cadd9 → Csus4',
      hint: '右手先按住最熟嘅 C (C-E-G)，試下只係郁一隻手指：加 B (Cmaj7)、加 Bb (C7)、加 D (Cadd9)、把 E 推去 F (Csus4)，感受每粒橘色音點樣改變情緒！',
      chord: 'Cmaj7'
    },
    aiPrompt: '我正在香港學習流行鋼琴（熟基本 1-3-5 Triad，正建立 maj7、7、m7、add9、sus4、sus2、6、m6、m7b5、dim7、aug、m(maj7) 等進階和弦的視覺 pattern 記憶），剛讀完「Lesson 2：由 1-3-5 色塊推導流行與動漫和弦族」。請用香港中文＋英文音樂術語解答：\n\n[在這裡輸入你的問題]',
    sections: [
      {
        heading: '色塊核心概念：你已經識咗一半！',
        body: `
          <p>你已經能夠快速搵到 <strong>Major (1-3-5)</strong> 同 <strong>Minor (1-b3-5)</strong>。所有進階和弦其實只係喺你最熟嘅 <span class="badge-blue">藍色三和弦</span> 上面，<strong>加多 1 粒或郁動 1 粒 <span class="badge-orange">橘色色彩音</span></strong>！</p>
        `,
        demo: { type: 'chord-compare', root: 'C', chords: ['C', 'Cmaj7', 'C7', 'Cadd9', 'Csus4', 'Csus2', 'Cm6', 'Cm7b5', 'Cdim7', 'Caug'] }
      },
      {
        heading: 'Lv.1 基礎色彩（久石讓與電影 OST 必備）',
        body: `
          <ul class="lesson-list">
            <li><strong><code>sus4</code> (1-4-5)</strong>：將 3 音<strong>推高半音</strong>變 4 音 → 懸浮蓄力，最常落返原和弦（<code>Gsus4 → G</code>）。</li>
            <li><strong><code>sus2</code> (1-2-5)</strong>：將 3 音<strong>退落去</strong> 2 音 → 空靈清澈，Frieren / Interstellar 風格靈魂。</li>
            <li><strong><code>add9</code> (1-3-5-9)</strong> / <strong><code>m(add9)</code></strong>：保留完整三和弦再加粒 <strong>2 音（高八度叫 9 音）</strong>→ 一加即刻溫暖閃亮，唔使等 7 音！</li>
          </ul>
        `
      },
      {
        heading: 'Lv.2 流行高頻（用「從根音向後退」極速搵 7 音！）',
        body: `
          <p>搵 7 和弦千祈唔好由 1 慢慢數上去 7，<strong>由高八度嘅根音（8）向後退</strong>快十倍：</p>
          <ul class="lesson-list">
            <li><strong><code>maj7</code></strong>：Major ＋ 根音<strong>退 1 個半音</strong>（例如 C 退半音係 B → <code>C-E-G-B</code>）→ 夢幻柔美。</li>
            <li><strong><code>7</code> (Dom7)</strong>：Major ＋ 根音<strong>退 2 個半音</strong>（C 退全音係 Bb → <code>C-E-G-Bb</code>）→ 強烈推進力。</li>
            <li><strong><code>m7</code></strong>：Minor ＋ 根音<strong>退 2 個半音</strong>（A 退全音係 G → <code>A-C-E-G</code>）→ 柔滑都會感。</li>
            <li><strong><code>m6</code></strong>：Minor ＋ 大六度（6 音）→ 廣東歌／動漫催淚「小四和弦」<code>F → Fm6 → C</code>！</li>
            <li><strong><code>7sus4</code></strong>：<code>sus4</code> ＋ <code>b7</code>，副歌起飛前必備（通常直接寫成 Slash Chord 如 <code>F/G</code>）。</li>
          </ul>
        `
      },
      {
        heading: 'Lv.3 華麗張力與過門（J-pop 質感升級密碼）',
        body: `
          <ul class="lesson-list">
            <li><strong><code>m7b5</code> (半減七)</strong>：把 <code>m7</code> 嘅 5 音降半音。<strong>超快捷徑</strong>：左手按根音（如 B），右手彈高 3 半音嘅小三和弦（<code>Dm</code> = D-F-A），合埋就係 <code>Bm7b5</code>！</li>
            <li><strong><code>dim7</code> (減七)</strong>：每粒音之間永遠隔 <strong>3 個半音</strong>（完全對稱），最常用作半音爬升過門（<code>F → F#dim7 → G</code>）。</li>
            <li><strong><code>aug</code> (增三)</strong>：Major 把 5 音升半音（如 <code>C-E-G#</code>），製造期待爆發感。</li>
            <li><strong><code>m(maj7)</code></strong>：Minor ＋ 根音退 1 個半音，經典動漫下行：<code>Am → Am(maj7) → Am7 → D7</code>。</li>
            <li><strong><code>maj9 / m9 / 9</code></strong>：喺 7 和弦基礎上再疊多粒 9 音（2 音），獨奏收尾極之高級。</li>
          </ul>
        `
      }
    ]
  },
  {
    id: 'lesson-3',
    num: 'Lesson 3',
    title: 'Diatonic Chords 順階和弦與流行萬能級數',
    subtitle: '解鎖 J-pop 王道進行、廣東歌與動漫套路——從此換 Key 都認得出同一套邏輯',
    quizTopic: 'diatonic',
    tryOnPiano: {
      title: '在 Korg C1 Air 用兩個不同 Key 彈一次 J-pop 王道進行（IVmaj7 → V7 → iii7 → vi7）',
      hint: '先用 C Major 彈 Fmaj7 → G7 → Em7 → Am7；再轉去 G Major 試彈 Cmaj7 → D7 → Bm7 → Em7，你會驚訝咁發現「點解換咗調聽起嚟完全係同一種熱血感覺」！',
      chord: 'Fmaj7'
    },
    aiPrompt: '我正在香港學習流行鋼琴，剛讀完「Lesson 3：Diatonic Chords（順階和弦 I-ii-iii-IV-V-vi-vii°）與 J-pop 王道進行（IV-V-iii-vi）、廣東歌常見套路」。請用香港中文＋英文音樂術語解答：\n\n[在這裡輸入你的問題]',
    sections: [
      {
        heading: '1. 咩係 Diatonic Chords（順階和弦）？',
        body: `
          <p>用某個 Key 裡面嘅 7 個音，各自疊起三和弦或七和弦，得出嚟嘅 7 個「原住民和弦」就係 <strong>Diatonic Chords</strong>。所有大調嘅性質永遠固定不變：</p>
          <div class="degree-strip">
            <div class="deg-box deg-maj"><span>I</span><small>maj7</small></div>
            <div class="deg-box deg-min"><span>ii</span><small>m7</small></div>
            <div class="deg-box deg-min"><span>iii</span><small>m7</small></div>
            <div class="deg-box deg-maj"><span>IV</span><small>maj7</small></div>
            <div class="deg-box deg-dom"><span>V</span><small>7</small></div>
            <div class="deg-box deg-min"><span>vi</span><small>m7</small></div>
            <div class="deg-box deg-dim"><span>vii°</span><small>m7b5</small></div>
          </div>
          <p class="muted-sm">口訣：<strong>1、4、5 係大（Major）；2、3、6 係小（Minor）；7 係半減（m7b5）</strong>！記住呢條規律，無論去到 <code>Eb</code> 定 <code>F#</code> 調都通用。</p>
        `
      },
      {
        heading: '2. 點解你會覺得好多動漫歌、廣東歌「似曾相識」？',
        body: `
          <p>因為作曲家不斷重複幾個極具魔力嘅級數套路！點按下面直接試聽呢幾組你最熟嘅進行：</p>
        `,
        demo: { type: 'progression-list' }
      }
    ]
  },
  {
    id: 'lesson-4',
    num: 'Lesson 4',
    title: '邁向華麗「Choir 織體」：Inversions、Slash Chords 與內聲部',
    subtitle: '點解鋼琴家一雙手彈到似一個合唱團（SATB）？三大實戰心法拆解',
    quizTopic: 'chords',
    tryOnPiano: {
      title: '在 Korg C1 Air 試彈「絲滑貝斯線＋複合 Slash Chord」：C → G/B → Am7 → Em/G → Fmaj7 → F/G → C',
      hint: '左手只係由 C 順滑落去 B → A → G → F → G → C；右手記得用轉位（Inversion）就近郁動，唔好成隻手跳來跳去！',
      chord: 'G/B'
    },
    aiPrompt: '我正在香港學習流行鋼琴獨奏，好想彈到老師形容似 Choir（Soprano/Alto/Tenor/Bass）咁華麗有層次嘅效果。剛讀完「Lesson 4：Inversions 轉位就近連接、Slash Chords（如 G/B 貝斯線及 C/D、F/G 複合和弦）與內聲部填充」。請用香港中文＋英文音樂術語解答：\n\n[在這裡輸入你的問題]',
    sections: [
      {
        heading: '1. Inversions（轉位）＝ 告別機械式大跳躍',
        body: `
          <p>初學時彈 <code>C → F → G</code> 往往成隻手大跳，聽起來又散又硬。其實 <code>C (C-E-G)</code> 去 <code>F (C-F-A)</code> 只需要<strong>保住共通音 C，另外兩隻手指郁一格</strong>！呢種叫 <strong>Voice Leading（聲部導進）</strong>，聲音即時變得像合唱團咁連貫。</p>
        `
      },
      {
        heading: '2. Slash Chords（斜線和弦）嘅兩大神奇用法',
        body: `
          <p>永遠記住口訣：<strong>右手彈斜線前面，左手低音彈斜線後面</strong>（下圖 <span class="badge-purple">紫色＝左手低音</span>）：</p>
          <ul class="lesson-list">
            <li><strong>用法 A｜順滑貝斯線（轉位低音）</strong>：例如 <code>C → G/B → Am → Em/G → F</code>，左手低音順住音階落樓梯（<code>C → B → A → G → F</code>），瞬間充滿電影敘事感！</li>
            <li><strong>用法 B｜一秒按出高級複合和弦</strong>：例如你問過嘅 <strong><code>C/D</code></strong>（左手 D + 右手 C = <code>D9sus4</code>），以及 <strong><code>F/G</code></strong>（左手 G + 右手 F = <code>G9sus4</code>），唔使死背 5 粒音，廣東歌副歌前必殺技！</li>
          </ul>
        `,
        demo: { type: 'chord-compare', root: 'C', chords: ['G/B', 'C/D', 'F/G', 'Em/G', 'C/E', 'Dm7/G'] }
      },
      {
        heading: '3. 點樣做到老師講嘅「Choir（SATB 四部合唱）」華麗感？',
        body: `
          <p>想像鋼琴 88 個鍵分成四條聲線：</p>
          <ul class="lesson-list">
            <li><strong>Soprano（高音主旋律）</strong>：右手尾指／無名指清楚彈出旋律（聲音最亮）。</li>
            <li><strong>Alto（中高音內聲部）</strong>：右手大拇指／食指喺旋律下方<strong>偷偷夾多 1–2 個和弦內音</strong>（特別係 3 音、7 音、9 音！）。</li>
            <li><strong>Tenor（中低音流動織體）</strong>：左手跨八度做 <code>1 - 5 - 8 - 9 - 10</code> 分解和弦上落填滿中音區（久石讓與動漫獨奏最經典手法）。</li>
            <li><strong>Bass（低音根基）</strong>：左手尾指穩住低音根音或 Slash 貝斯線。</li>
          </ul>
          <p class="muted-sm">💡 所以你依家練熟 <strong>maj7 / add9 / 轉位</strong>，就係為咗將來右手大拇指一睇和弦名就知道「可以喺旋律下面順手夾邊粒華麗音」！</p>
        `
      }
    ]
  },
  {
    id: 'lesson-5',
    num: 'Lesson 5',
    title: 'Play by Ear（聽歌即彈）入門路線圖',
    subtitle: '呢個目標唔遙遠！由「聽出和弦色彩＋級數感覺」一步步練起',
    quizTopic: 'ear',
    tryOnPiano: {
      title: '在 Korg C1 Air 試一次「盲找副歌 Bass 音」小遊戲',
      hint: '開一首你最熟嘅廣東歌或動畫歌（連 C1 Air 藍牙喇叭播放），唔睇譜，只用左手一隻手指喺低音區搵出每個小節最貼合嘅 Bass 根音！搵到 4 個就已經成功咗第一步！',
      chord: 'Fmaj7'
    },
    aiPrompt: '我正在香港學習流行鋼琴，長遠目標係可以聽到動漫歌、J-pop 或廣東歌時靠聽力自己彈出嚟（Play by Ear）。剛讀完「Lesson 5：聽歌即彈三步路線圖」。請用香港中文＋英文音樂術語解答：\n\n[在這裡輸入你的問題]',
    sections: [
      {
        heading: '聽歌即彈唔係靠「絕對音感」，而係靠 3 個可訓練嘅技能',
        body: `
          <p>絕大多數可以聽歌即彈嘅流行鋼琴手都<strong>冇絕對音感（Perfect Pitch）</strong>，靠嘅係 <strong>Relative Pitch（相對音感）＋ 常見級數大腦庫</strong>：</p>
          <ol class="lesson-list">
            <li><strong>第一步｜聽辨和弦「情緒色彩」</strong>：唔使即刻知係邊個 Key，先分得出佢係 <code>Major</code>（陽光）、<code>Minor</code>（溫柔）、<code>maj7</code>（夢幻）、<code>7</code>（衝勁）、<code>sus4</code>（懸浮）定 <code>m6/m7b5</code>（揪心）。→ <em>用本工具「⚡ 複習 → 聽力模式」每週玩幾分鐘！</em></li>
            <li><strong>第二步｜抓 Bass 線認出級數</strong>：聽一首歌先聽最底層嘅 Bass，通常十居其九都係 <code>4-5-3-6</code>、<code>1-5-6-4</code> 或 <code>6-4-1-5</code> 呢幾組！一旦認出級數，你連全首和弦都猜中 80%。</li>
            <li><strong>第三步｜用熟悉嘅 Key 套入旋律</strong>：喺琴上搵到歌曲主音（Do），將右手旋律放喺該 Key 嘅 7 個音入面搵（因為你已經記住咗該 Key 嘅黑鍵形狀，排除晒 5 個唔屬於該調嘅錯鍵，搵音快三倍！）。</li>
          </ol>
        `
      },
      {
        heading: '立即試玩：聽覺色彩對比（戴耳機或連 C1 Air 藍牙喇叭）',
        body: `
          <p>依次點按下面同一根音（C）嘅 6 種和弦，閉上眼感受每種和弦獨特嘅「畫面感」：</p>
        `,
        demo: { type: 'chord-compare', root: 'C', chords: ['C', 'Cm', 'Cmaj7', 'C7', 'Csus4', 'Cm6'] }
      }
    ]
  }
];

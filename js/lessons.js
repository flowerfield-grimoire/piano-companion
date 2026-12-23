// ============================================================
// lessons.js — 8 In-Depth Written Traditional Chinese + English
// Music Theory Lessons (Why-first pedagogy, visual C4 degree keyboards,
// semitone breakdowns, Try-on-Piano, matching Quiz jump & AI Prompt).
// ============================================================

export const LESSONS = [
  {
    id: 'lesson-1',
    num: 'Lesson 1',
    title: '音程與半音原理：從鍵盤幾何看懂所有距離',
    subtitle: '先弄懂「半音、全音、度數」背後的邏輯，以後算音階與和弦不再混淆',
    quizTopic: 'intervals',
    tryOnPiano: {
      title: '在鋼琴上從 C4 出發，親手感受「小三度 (+3) vs 大三度 (+4)」與「完全五度 (+7)」',
      hint: '先按 C4-Eb4（3 半音，柔和微暗），再按 C4-E4（4 半音，明亮穩定），最後加上 G4（距 C4 共 7 半音），感受只差 1 個半音如何改變整個聽覺情緒。',
      chord: 'C'
    },
    aiPrompt: '我正在系統學習鋼琴樂理，剛讀完「Lesson 1：半音（Semitone）、全音（Whole Tone）、音程（Intervals）與鍵盤距離計算」。希望你能以繁體中文書面語搭配英文音樂術語，替我深入解答以下疑問：\n\n[在此輸入你的問題]',
    sections: [
      {
        heading: '1. 為什麼鋼琴鍵盤有 7 個白鍵、5 個黑鍵，而且 E–F 與 B–C 之間沒有黑鍵？',
        body: `
          <p>一個八度（Octave）在現代音樂中被平均分成 <strong>12 個相等的最小距離</strong>，每相鄰兩個鍵之間叫做 <strong>1 個半音（Half Step / Semitone）</strong>，而 <strong>2 個半音 ＝ 1 個全音（Whole Step / Whole Tone）</strong>。</p>
          <p>當我們只按白鍵從 C 彈到下一個 C（<code>C-D-E-F-G-A-B-C</code>），天然形成的距離剛好是 <strong>全–全–半–全–全–全–半</strong>（也就是 C 大調音階）。因為 <code>E–F</code> 與 <code>B–C</code> 之間本來就只需要 1 個半音，所以中間不需要黑鍵；其餘相隔全音的白鍵之間，則各放了 1 個黑鍵，形成「2 顆黑鍵組＋3 顆黑鍵組」的視覺座標，方便我們盲彈時定位！</p>
        `,
        diagram: 'keyboard-anatomy'
      },
      {
        heading: '2. 為什麼學現代鋼琴特別推薦在琴鍵上標記度數（1, 2, 3, 4, 5, 6, 7, 9）？',
        body: `
          <p>如果只背音名（例如「Cmaj7 是 C-E-G-B」、「Ebmaj7 是 Eb-G-Bb-D」），換一個調就要重背一次，記憶負擔極大。相反地，若同時看懂琴鍵上的<strong>相對度數（Scale / Chord Degrees）</strong>，大腦記住的是「從任何根音 <code>1</code> 出發的距離關係」：</p>
          <ul class="lesson-list">
            <li><strong>大調數字 <code>1 - 2 - 3 - 4 - 5 - 6 - 7</code></strong> 是基準尺規（大二度、大三度、完全四度、完全五度、大六度、大七度）。</li>
            <li>在數字前面加上 <strong><code>b</code>（降半音）</strong> 或 <strong><code>#</code>（升半音）</strong>，就代表把該基準位置微調 1 個半音（例如 <code>b3</code> ＝ 3 音往左降 1 半音；<code>b7</code> ＝ 7 音往左降 1 半音）。</li>
            <li><strong>超過 7 的數字（如 <code>9</code>）</strong>其實就是高一個八度的 <code>2</code> 音（<code>7 + 2 = 9</code>），用來提醒我們這個音通常疊在高處，營造開闊層次。</li>
          </ul>
        `,
        diagram: 'degree-ruler'
      },
      {
        heading: '3. 互動音程尺規：點選不同音程，直接看見半音距離與聲音',
        body: `
          <p>計算半音時最容易出錯的地方，是<strong>「起點（根音）本身算 0，往右跨出一格才算 +1」</strong>。點選下方按鈕，在以 <strong>C4</strong> 為起點的琴鍵上逐一對照半音數與聽覺色彩：</p>
        `,
        demo: { type: 'interval-explorer', root: 'C' }
      }
    ]
  },

  {
    id: 'lesson-2',
    num: 'Lesson 2',
    title: '全部 12 大調與 12 小調：為什麼會有升降記號？',
    subtitle: '理解音階公式的由來，再配合黑鍵幾何形狀與關係大小調，徹底告別死背',
    quizTopic: 'keys',
    tryOnPiano: {
      title: '在鋼琴上對比「黑鍵鏡像組」：D Major (2#) vs Bb Major (2b)，以及 A Harmonic Minor',
      hint: '先彈 D Major（兩組黑鍵最左邊 C#, F#），再彈 Bb Major（兩組黑鍵最右邊 Eb, Bb），最後彈 A Minor 並比較自然第 7 音 G 與和聲小調 G# 的引力差異。',
      keyId: 'Am'
    },
    aiPrompt: '我正在系統學習鋼琴樂理，剛讀完「Lesson 2：大調音階全半音公式、12 大調與 12 小調（含同音異名 F#/Gb 等）、關係大小調以及 Harmonic Minor 升第 7 音的原理」。請以繁體中文書面語搭配英文音樂術語解答：\n\n[在此輸入你的問題]',
    sections: [
      {
        heading: '1. 為什麼每個調需要不同數量的 Sharp (#) 或 Flat (b)？',
        body: `
          <p>無論從哪一個音出發，只要想彈出「聽起來像 Do-Re-Mi-Fa-So-La-Ti-Do」的大調音階，相鄰音之間就<strong>必須嚴格符合</strong> <strong>全–全–半–全–全–全–半（W-W-H-W-W-W-H）</strong> 的比例（也就是第 3–4 音與第 7–8 音相隔半音，其餘相隔全音）。</p>
          <ul class="lesson-list">
            <li><strong>例子 A｜為什麼 G 大調一定要升 F#？</strong> 從 G 出發若全彈白鍵（<code>G-A-B-C-D-E-F-G</code>），第 6 音 E 到第 7 音 F 只有半音、而第 7 音 F 到主音 G 卻變成全音，聽起來不像結尾！把 F 升高半音成 <strong><code>F#</code></strong> 後，E→F# 變全音、F#→G 變半音，立刻符合公式。</li>
            <li><strong>例子 B｜為什麼 F 大調一定要降 Bb？</strong> 從 F 出發若全彈白鍵（<code>F-G-A-B-C-D-E-F</code>），第 3 音 A 到第 4 音 B 是全音，與公式要求的「3–4 半音」不符；把 B 降半音成 <strong><code>Bb</code></strong> 後，A→Bb 變半音、Bb→C 變全音，公式瞬間成立！</li>
          </ul>
        `,
        diagram: 'wwh-derivation'
      },
      {
        heading: '2. 為什麼實際只有 12 種音高，卻有 15 種調號寫法？（同音異名 Enharmonic）',
        body: `
          <p>一個八度只有 12 個琴鍵，因此聽覺上的大調只有 <strong>12 個</strong>、小調也只有 <strong>12 個</strong>。但在五線譜系統中，為了讓每個字母（A–G）各出現一次，有 <strong>3 對調性按的是 100% 相同的琴鍵</strong>，只是記譜角度不同（一個用升號、一個用降號）：</p>
          <div class="mini-grid">
            <div class="mini-chip"><strong>F# (6#)</strong> ＝ <strong>Gb (6b)</strong></div>
            <div class="mini-chip"><strong>C# (7#)</strong> ＝ <strong>Db (5b)</strong></div>
            <div class="mini-chip"><strong>B (5#)</strong> ＝ <strong>Cb (7b)</strong></div>
          </div>
          <p>在鍵盤上點選任何大小調，觀察上方標示的音級 <code>1–7</code> 與橘色黑鍵幾何形狀：</p>
        `,
        demo: { type: 'key-picker', defaultKey: 'Eb', allowModeSwitch: true }
      },
      {
        heading: '3. 圖像記憶法：用「黑鍵幾何對稱」取代死背口訣',
        body: `
          <ul class="lesson-list">
            <li><span class="tag-sharp">Sharp 升號家族</span>（每往右進五度加 1 個升號：<code>G → D → A → E → B → F#</code>），出現順序為 <code>F# C# G# D# A# E#</code>。
              <br><span class="muted-sm">視覺座標：<code>D</code> 升兩組黑鍵最左邊（C#, F#）；<code>E</code> 用掉除最右 A# 外全部 4 個黑鍵；<code>B</code> 則 5 個黑鍵全按。</span>
            </li>
            <li><span class="tag-flat">Flat 降號家族</span>（每往右進四度加 1 個降號：<code>F → Bb → Eb → Ab → Db → Gb</code>），出現順序恰好倒轉為 <code>Bb Eb Ab Db Gb Cb</code>。
              <br><span class="muted-sm">視覺座標：<code>Bb</code> 降兩組黑鍵最右邊（Eb, Bb，與 D 左右鏡像）；<code>Ab</code> 用掉除最左 Gb 外全部 4 個黑鍵；<code>Db</code> 同樣 5 個黑鍵全按。</span>
            </li>
          </ul>
        `,
        diagram: 'blackkey-symmetry'
      },
      {
        heading: '4. 為什麼關係大小調（Relative Major / Minor）共用調號，聽感卻完全不同？',
        body: `
          <p>每個自然小調（Natural Minor）與其關係大調<strong>使用完全相同的 7 個音</strong>（找法：由大調主音<strong>往左退 3 個半音</strong>，例如 C 退 3 半音得 Am；E 退 3 半音得 C#m；Bb 退 3 半音得 Gm）。</p>
          <p>既然用的音一模一樣，為什麼一個明亮、一個憂鬱？關鍵在於<strong>「中心點（主音 Tonic）改變了」</strong>！以 C 大調的第 6 音 A 為新起點（1）時，音階公式變成 <strong>全–半–全–全–半–全–全</strong>，第 1 音到第 3 音從大三度（4 半音）變成了小三度（3 半音），整體重心隨之轉為溫柔深沉。</p>
          <div class="mini-grid">
            <div class="mini-chip"><strong>C</strong> ↔ <strong>Am</strong> (0)</div>
            <div class="mini-chip"><strong>G</strong> ↔ <strong>Em</strong> (1#)</div>
            <div class="mini-chip"><strong>F</strong> ↔ <strong>Dm</strong> (1b)</div>
            <div class="mini-chip"><strong>Bb</strong> ↔ <strong>Gm</strong> (2b)</div>
            <div class="mini-chip"><strong>E</strong> ↔ <strong>C#m</strong> (4#)</div>
            <div class="mini-chip"><strong>Ab</strong> ↔ <strong>Fm</strong> (4b)</div>
          </div>
        `,
        diagram: 'relative-minor-shift'
      },
      {
        heading: '5. 為什麼小調樂譜常出現一個臨時升記號？（Harmonic Minor 和聲小調原理）',
        body: `
          <p>在自然小調（例如 <code>A Minor</code>）中，第 7 音 <code>G</code> 與主音 <code>A</code> 相隔一個全音（2 半音），缺乏「渴望回到家」的強烈牽引力，導致第 5 級和弦只是柔和的 <code>Em</code>。</p>
          <p>為了讓小調也能擁有強大的終止解決感，作曲家特意將<strong>第 7 音臨時升高半音</strong>（<code>G → G#</code>，稱作<strong>導音 Leading Tone</strong>），讓它距離主音 A 僅差 1 個半音！結果第 5 級和弦立刻從 <code>Em</code> 蛻變成張力十足的 <strong><code>E7 → Am</code></strong>。點擊下方鍵盤親自切換對比：</p>
        `,
        diagram: 'harmonic-gravity',
        demo: { type: 'harmonic-compare', keyId: 'Am' }
      }
    ]
  },

  {
    id: 'lesson-3',
    num: 'Lesson 3',
    title: '和弦推導 Lv.1：基礎三和弦、掛留（sus）與加九（add9）',
    subtitle: '以熟悉的 1-3-5 藍色區塊為核心，用度數與半音距看懂每一顆橘色色彩音',
    quizTopic: 'lv1',
    tryOnPiano: {
      title: '在鋼琴上練習「只移動一根手指」：C → Cm → Csus4 → Csus2 → Cadd9',
      hint: '先在 C4 按穩 C-E-G，再只移動 3 音（E→Eb 成 Cm、E→F 成 Csus4、E→D 成 Csus2），最後恢復 E 並加上 D5（Cadd9），用聽覺與手指記住差異。',
      chord: 'Cadd9'
    },
    aiPrompt: '我正在系統學習鋼琴樂理，剛讀完「Lesson 3：和弦推導 Lv.1（Major, Minor, sus4, sus2, add9, m(add9)）的半音結構與設計原理」。請以繁體中文書面語搭配英文音樂術語解答：\n\n[在此輸入你的問題]',
    sections: [
      {
        heading: '1. 色塊推導核心：為什麼只需要記住「變化那 1 個音」？',
        body: `
          <p>任何和弦都可以拆解為兩個部分：<span class="badge-blue">藍色基礎框架（你已熟悉的三和弦）</span> ＋ <span class="badge-orange">橘色變化／延伸音</span>。只要看懂每個和弦在琴鍵上的<strong>度數位置與半音間距</strong>，就能輕鬆套用到全部 12 個根音，不必逐個死背。</p>
          <ul class="lesson-list">
            <li><strong><code>Major</code>（<code>1 - 3 - 5</code>）</strong>：根音 <code>+4 半音</code> 得大三度（3），再 <code>+3 半音</code> 得完全五度（5）。</li>
            <li><strong><code>Minor</code>（<code>1 - b3 - 5</code>）</strong>：將 3 音往左降 1 半音，變成 <code>+3 半音</code> 再 <code>+4 半音</code>。</li>
            <li><strong>為什麼 <code>sus4</code>（<code>1 - 4 - 5</code>）與 <code>sus2</code>（<code>1 - 2 - 5</code>）會有懸浮感？</strong> 英文 <em>suspended</em> 是「掛留」的意思。因為 3 音是決定和弦「大調明亮」或「小調柔和」的關鍵，把它暫時換成 4 音（+5 半音）或 2 音（+2 半音）後，和弦失去明確的大小調身分，耳朵自然會期待它解決回到 3 音（如 <code>Csus4 → C</code>）。</li>
            <li><strong>為什麼叫 <code>add9</code>（<code>1 - 3 - 5 - 9</code>）而不是 <code>add2</code>？</strong> 9 音其實就是高一個八度的 2 音（<code>12 + 2 = 14 半音</code>）。在鋼琴上把這個音疊在上方（而非擠在 1 與 3 之間），音響更清透不混濁；而寫上 <code>add</code> 是提醒我們「直接加上 9 音，不需要包含 7 音」。同理，<code>m(add9)</code> 是在小三和弦上直接加入 9 音。</li>
          </ul>
        `,
        diagram: 'lv1-finger-shift'
      },
      {
        heading: '2. Lv.1 互動琴鍵對照（含度數與半音距拆解）',
        body: `
          <p>點選下方各個 Lv.1 和弦，觀察<strong>琴鍵上的度數數字</strong>、<strong>半音距離說明</strong>以及橘色音的位置變化（可切換不同根音練習移調思考）：</p>
        `,
        demo: { type: 'chord-compare', root: 'C', allowRootPick: true, chords: ['C', 'Cm', 'Csus4', 'Csus2', 'Cadd9', 'Cm(add9)'] }
      }
    ]
  },

  {
    id: 'lesson-4',
    num: 'Lesson 4',
    title: '和弦推導 Lv.2：七和弦與六和弦（maj7, 7, m7, 7sus4, 6, m6）',
    subtitle: '學會「從高八度往回退」的秒算技巧，並揭開屬七和弦（Dom7）強烈引力的秘密',
    quizTopic: 'lv2',
    tryOnPiano: {
      title: '在鋼琴上比較同一根音的 4 種關鍵色彩：Cmaj7 → C7 → Cm7 → Cm6',
      hint: '先按好三和弦，再練用「從高八度根音往回退 1 半音（maj7）或退 2 半音（b7）」快速定位第 4 個音，並聽辨 G7 → C 中三全音的強烈解決感。',
      chord: 'Cmaj7'
    },
    aiPrompt: '我正在系統學習鋼琴樂理，剛讀完「Lesson 4：七和弦與六和弦（maj7, 7, m7, 7sus4, 6, m6）、從高八度往回推導 7 音的技巧，以及屬七和弦內部的三全音（Tritone）張力原理」。請以繁體中文書面語搭配英文音樂術語解答：\n\n[在此輸入你的問題]',
    sections: [
      {
        heading: '1. 秒算 7 音的捷徑：千萬不要從 1 慢慢往上數！',
        body: `
          <p>要找 7 音（10 或 11 個半音），從下方根音慢慢數很容易數錯。最不容易出錯的方法是<strong>「先看高一個八度的根音（8），再往左退」</strong>：</p>
          <ul class="lesson-list">
            <li><strong><code>maj7</code>（<code>1 - 3 - 5 - 7</code>）</strong>：大三和弦 ＋ 從高八度根音<strong>往左退 1 個半音</strong>（如 C5 退 1 格得 B4）。因 7 音與上方根音僅差半音，產生溫潤柔和的色彩。</li>
            <li><strong><code>7</code> / Dom7（<code>1 - 3 - 5 - b7</code>）</strong>：大三和弦 ＋ 從高八度根音<strong>往左退 2 個半音</strong>（如 C5 退 2 格得 Bb4）。</li>
            <li><strong><code>m7</code>（<code>1 - b3 - 5 - b7</code>）</strong>：小三和弦 ＋ 從高八度根音<strong>往左退 2 個半音</strong>（如 C5 退 2 格得 Bb4）。有趣的是，<code>Am7 (A-C-E-G)</code> 上方三個音剛好是一個完整的 C 大三和弦，這就是為什麼小七和弦聽起來比純小三和弦明亮柔滑許多！</li>
            <li><strong><code>7sus4</code>（<code>1 - 4 - 5 - b7</code>）</strong>：<code>sus4</code> 加上 <code>b7</code>，兼顧懸浮與推力，樂譜上也經常簡寫為 <code>F/G</code>（等同 G9sus4）。</li>
            <li><strong><code>6</code>（<code>1 - 3 - 5 - 6</code>）與 <code>m6</code>（<code>1 - b3 - 5 - 6</code>）</strong>：在 5 音上方再加 <strong>2 個半音</strong>即為大六度（6 音）。其中 <code>m6</code> 內含 <code>b3</code> 與 <code>6</code> 之間的張力，常形成極富情感的半音下行（如 <code>F → Fm6 → C</code> 中的 A → Ab → G）。</li>
          </ul>
        `,
        diagram: 'seventh-backward-shortcut'
      },
      {
        heading: '2. 深入原理：為什麼屬七和弦（例如 G7）特別渴望回到主和弦（C）？',
        body: `
          <p>比較 <code>Gmaj7 (G-B-D-F#)</code> 與 <code>G7 (G-B-D-F)</code>：只差一個音，為什麼 G7 卻像拉滿的弓弦，非要射向 C 和弦不可？</p>
          <p>秘密藏在 <strong>3 音（B）與 b7 音（F）</strong> 之間：B 到 F 恰好相隔 <strong>6 個半音（三全音 Tritone）</strong>，剛好把 12 個半音切成對半，是聽覺上張力最強、最不穩定的音程。而當它走向 C 和弦（C-E-G）時，<strong>B 往上爬 1 個半音到達 C，F 往下落 1 個半音到達 E</strong>——兩個最不穩定的音同時只走最短的半音就雙雙安定下來，這就是西方和聲學中最核心的解決引擎！</p>
        `,
        diagram: 'tritone-resolution'
      },
      {
        heading: '3. Lv.2 互動琴鍵對照（含度數與半音距拆解）',
        body: `
          <p>逐一點選以下 Lv.2 和弦，觀察橘色 <code>7 / b7 / 6</code> 音距離高八度根音有多近，並聽聽不同七和弦的情緒差異：</p>
        `,
        demo: { type: 'chord-compare', root: 'C', allowRootPick: true, chords: ['Cmaj7', 'C7', 'Cm7', 'C7sus4', 'C6', 'Cm6'] }
      }
    ]
  },

  {
    id: 'lesson-5',
    num: 'Lesson 5',
    title: '和弦推導 Lv.3：張力、過門與九和弦（m7b5, dim7, aug, m(maj7), 9）',
    subtitle: '拆解看起來最複雜的代號——其實背後藏著極為整齊的對稱規律與雙手捷徑',
    quizTopic: 'lv3',
    tryOnPiano: {
      title: '在鋼琴上體驗「對稱過門」與「雙手拆分法」：Bm7b5 → E7 → Am 與 F → F#dim7 → G',
      hint: '練 Bm7b5 時用捷徑：左手按 B、右手彈 Dm (D-F-A)；彈 F#dim7 時留意每個音之間都只差 3 個半音，再平滑推向 G！',
      chord: 'Bm7b5'
    },
    aiPrompt: '我正在系統學習鋼琴樂理，剛讀完「Lesson 5：和弦推導 Lv.3（m7b5, dim7, dim, aug, m(maj7), maj9, m9, 9）的對稱結構與雙手拆分記憶法」。請以繁體中文書面語搭配英文音樂術語解答：\n\n[在此輸入你的問題]',
    sections: [
      {
        heading: '1. 為什麼這些和弦代號看起來很複雜，其實反而有「超快捷徑」？',
        body: `
          <ul class="lesson-list">
            <li><strong><code>m7b5</code>（半減七，<code>1 - b3 - b5 - b7</code>）</strong>：雖然字面寫著「把 m7 的 5 音降半音」，但只要仔細看上方三個音（<code>b3 - b5 - b7</code>），它們竟然組成一個完整的小三和弦！
              <br><span class="muted-sm">💡 雙手捷徑：<strong>左手按根音，右手彈高 3 個半音的小三和弦</strong>（例如 <code>Bm7b5 = B + Dm</code>；<code>C#m7b5 = C# + Em</code>），一秒按對！</span>
            </li>
            <li><strong><code>dim7</code>（減七，<code>1 - b3 - b5 - bb7</code>）</strong>：結構是 <strong><code>3 + 3 + 3 + 3 = 12</code> 半音</strong>，把整個八度等分成四份！因為完全對稱，轉位後形狀一模一樣——也就是說，全鋼琴 12 個鍵上<strong>實際上只有 3 組不同的 dim7 指型</strong>！它內部同時擁有兩組三全音，極適合當作半音爬升的橋樑（如 <code>C → C#dim7 → Dm7</code>）。</li>
            <li><strong><code>aug</code>（增三，<code>1 - 3 - #5</code>）</strong>：結構是 <strong><code>4 + 4 + 4 = 12</code> 半音</strong>（同樣完全對稱），把 5 音升高半音以製造向上牽引感（如 <code>C → Caug → F</code>，內聲部形成 <code>G → G# → A</code> 的半音推進）。</li>
            <li><strong><code>m(maj7)</code>（小大七，<code>1 - b3 - 5 - 7</code>）</strong>：小三和弦配大七度。它的 <code>b3</code> 到 <code>7</code> 構成增五度張力，常出現在「半音下行線條（Line Cliché）」：<code>Am → Am(maj7) → Am7 → Am6</code>（內聲部 <code>A → G# → G → F#</code> 逐格滑落）。</li>
            <li><strong><code>maj9 / m9 / 9</code>（九和弦）</strong>：在七和弦之上再疊 9 音。實戰中不必單手硬撐五個音，常用「左手根音＋右手從 3 音開始疊七和弦」拆分（例如 <code>Cmaj9 = 左手 C + 右手 Em7</code>；<code>Am9 = 左手 A + 右手 Cmaj7</code>）。</li>
          </ul>
        `,
        diagram: 'lv3-shortcuts'
      },
      {
        heading: '2. Lv.3 互動琴鍵對照（含度數與半音距拆解）',
        body: `
          <p>逐一點選以下 Lv.3 和弦，仔細對照琴鍵上 <code>b5 / #5 / bb7 / 7 / 9</code> 的相對位置與聲響張力：</p>
        `,
        demo: { type: 'chord-compare', root: 'C', allowRootPick: true, chords: ['Cm7b5', 'Cdim7', 'Cdim', 'Caug', 'Cm(maj7)', 'Cmaj9', 'Cm9', 'C9'] }
      }
    ]
  },

  {
    id: 'lesson-6',
    num: 'Lesson 6',
    title: '順階和弦（Diatonic Chords）、三大功能與借用和弦',
    subtitle: '理解「為什麼這些和弦總是一起出現」，以及曲中為何會冒出調外和弦',
    quizTopic: 'diatonic',
    tryOnPiano: {
      title: '在鋼琴上用兩個不同調（例如 C Major 與 G Major）各彈一次 IVmaj7 → V7 → iii7 → vi7',
      hint: '先在 C 調彈 Fmaj7 → G7 → Em7 → Am7，再移到 G 調彈 Cmaj7 → D7 → Bm7 → Em7，體會「和弦名稱全換了，但和聲功能與情緒完全相同」。',
      chord: 'Fmaj7'
    },
    aiPrompt: '我正在系統學習鋼琴樂理，剛讀完「Lesson 6：順階和弦（Diatonic Chords）、三大和聲功能（Tonic / Subdominant / Dominant）、副屬和弦（Secondary Dominant）與借用和弦」。請以繁體中文書面語搭配英文音樂術語解答：\n\n[在此輸入你的問題]',
    sections: [
      {
        heading: '1. 為什麼大調順階和弦永遠是「1,4,5 大｜2,3,6 小｜7 半減」？',
        body: `
          <p>所謂 <strong>Diatonic Chords（順階和弦）</strong>，就是<strong>只准使用某個調的 7 個音階音</strong>，從每個音開始「隔一個音往上疊（疊三度）」自然形成的和弦。因為大調音階的半音永遠固定在第 3–4 音與第 7–8 音之間，不同級數疊出來的三度寬度必然固定：</p>
          <div class="degree-strip">
            <div class="deg-box deg-maj"><span>I</span><small>maj7 · 主</small></div>
            <div class="deg-box deg-min"><span>ii</span><small>m7 · 下屬</small></div>
            <div class="deg-box deg-min"><span>iii</span><small>m7 · 主</small></div>
            <div class="deg-box deg-maj"><span>IV</span><small>maj7 · 下屬</small></div>
            <div class="deg-box deg-dom"><span>V</span><small>7 · 屬</small></div>
            <div class="deg-box deg-min"><span>vi</span><small>m7 · 主</small></div>
            <div class="deg-box deg-dim"><span>vii°</span><small>m7b5 · 屬</small></div>
          </div>
          <p class="muted-sm">例如在 C 大調中，從 C 隔音疊是 C-E-G（4+3 半音＝大三和弦）；從 D 隔音疊是 D-F-A（3+4 半音＝小三和弦）；從 B 隔音疊是 B-D-F（3+3 半音＝減三和弦）。無論移到任何大調，這套排列規律 100% 不變！</p>
        `,
        diagram: 'diatonic-stacking'
      },
      {
        heading: '2. 為什麼和弦會這樣接？認識「三大和聲功能」',
        body: `
          <p>多數和弦進行其實都在講述一個「出發 → 展開 → 產生張力 → 回家」的故事，7 個順階和弦可歸類為三大功能家族（同家族和弦因為共用多個組成音，經常可以互相替換！）：</p>
          <ul class="lesson-list">
            <li><strong>主功能 Tonic（<code>I, vi, iii</code>）</strong>：「家」的穩定感。例如 C (C-E-G) 與 Am (A-C-E) 共用兩個音，因此結尾時把預期中的 <code>I</code> 換成 <code>vi</code>（偽終止），會產生意猶未盡的溫柔延續感。</li>
            <li><strong>下屬功能 Subdominant（<code>IV, ii</code>）</strong>：「出門散步」的開展感。<code>F (F-A-C)</code> 與 <code>Dm7 (D-F-A-C)</code> 幾乎重疊，經常作為走向高潮的起點。</li>
            <li><strong>屬功能 Dominant（<code>V, vii°</code>）</strong>：「最強張力與回歸感」。內含導音與三全音，將音樂強力推回主功能（<code>T → S → D → T</code>）。</li>
          </ul>
        `
      },
      {
        heading: '3. 為什麼譜上常出現「不屬於這個調」的和弦？（兩大常見原因）',
        body: `
          <ul class="lesson-list">
            <li><strong>副屬和弦（Secondary Dominant）</strong>：在 C 大調中原本第 3 級是 <code>Em</code>，若樂譜突然寫成帶 <code>G#</code> 的 <strong><code>E7 → Am</code></strong>，就是暫時把 <code>Am</code> 當成主角，借用 Am 的屬七和弦（V7/vi）來強化走向 Am 的推力！同理常見 <code>A7 → Dm</code>、<code>D7 → G</code>。</li>
            <li><strong>平行小調借用（Modal Interchange）</strong>：例如 C 大調借用 C 小調的和弦，最經典的就是 <strong><code>F (IV) → Fm6 (iv6) → C (I)</code></strong>——利用 <code>A → Ab → G</code> 的細緻半音下行，帶來一陣溫柔酸楚後落回主和弦。</li>
          </ul>
        `,
        diagram: 'borrowed-line'
      },
      {
        heading: '4. 經典和弦進行互動試聽',
        body: `
          <p>點按下方試聽按鈕，觀察每個級數如何運用三大功能、轉位與借用和弦推動情緒：</p>
        `,
        demo: { type: 'progression-list' }
      }
    ]
  },

  {
    id: 'lesson-7',
    num: 'Lesson 7',
    title: '轉位（Inversions）、斜線和弦與多聲部（SATB）織體',
    subtitle: '如何用一雙手彈出流暢連貫、像合唱團般立體豐富的鋼琴聲響',
    quizTopic: 'theory',
    tryOnPiano: {
      title: '在鋼琴上練習 Voice Leading 與 Slash 貝斯下行：C → G/B → Am7 → Em/G → Fmaj7 → F/G → C',
      hint: '左手低音順著音階逐格下行（C→B→A→G→F→G→C），右手盡量保留共通音、只做最小距離移動，感受順滑連貫的聲部導進！',
      chord: 'G/B'
    },
    aiPrompt: '我正在系統學習鋼琴樂理與獨奏織體，剛讀完「Lesson 7：轉位（Inversions）、聲部導進（Voice Leading）、斜線和弦（Slash Chords）與 SATB 四聲部織體概念」。請以繁體中文書面語搭配英文音樂術語解答：\n\n[在此輸入你的問題]',
    sections: [
      {
        heading: '1. 為什麼要用轉位（Inversions）？認識聲部導進（Voice Leading）',
        body: `
          <p>若把 <code>C → F → G → C</code> 全部都用原位彈奏，整隻手必須大幅跳動，聽起來生硬且容易彈錯。把同一個和弦的最低音搬高一個八度，就叫做<strong>轉位（Inversion）</strong>——和弦本質不變，但手指距離大幅縮短：</p>
          <p>例如從 <code>C 原位 (C-E-G)</code> 轉到 <code>F 第二轉位 (C-F-A)</code> 時，<strong>共通音 C 保持不動</strong>，E 只需往上移半音到 F，G 只需往上移全音到 A！這種讓每個聲部走最短路徑的連接藝術，就稱為 <strong>Voice Leading（聲部導進）</strong>。</p>
        `,
        diagram: 'voice-leading-cf',
        demo: { type: 'inversion-compare', root: 'C', chordType: 'maj7' }
      },
      {
        heading: '2. Slash Chords（斜線和弦）背後的兩種完全不同用意',
        body: `
          <p>看到 <code>A/B</code>（讀作 A over B / A on B），口訣永遠是：<strong>右手彈斜線前面的和弦，左手低音彈斜線後面的單音</strong>（下圖 <span class="badge-purple">紫色＝左手低音</span>）：</p>
          <ul class="lesson-list">
            <li><strong>用意 A｜指定轉位，打造階梯般的低音線</strong>：當斜線後的音「本來就在該和弦裡面」（例如 <code>G/B</code> 中的 B 是 G 的 3 音、<code>C/E</code> 中的 E 是 C 的 3 音），目的是讓左手貝斯順著音階流暢行走（如 <code>C → G/B → Am → Em/G → F</code>），避免低音來回大跳。</li>
            <li><strong>用意 B｜化繁為簡，一秒彈出複雜延伸和弦</strong>：當斜線後的音「不在該和弦裡面」（例如 <code>F/G</code> 或 <code>C/D</code>），其實是用最簡單的「左手低音＋右手三和弦」組合出高階和弦——以 <code>F/G</code> 為例，相對於低音 G，右手的 F、A、C 剛好是 <code>b7、9、4(11)</code>，合起來就是極具色彩的 <strong><code>G9sus4</code></strong>！</li>
          </ul>
        `,
        diagram: 'slash-composite-fg',
        demo: { type: 'chord-compare', root: 'C', chords: ['G/B', 'C/E', 'Em/G', 'F/G', 'C/D', 'Dm7/G'] }
      },
      {
        heading: '3. 如何用一雙手彈出「四部合唱（Choir / SATB）」的豐富層次？',
        body: `
          <p>許多聽起來格外華麗立體的鋼琴改編版本，並非盲目加快速度，而是把鍵盤規劃成四條彼此呼應的聲線（就像合唱團的四個聲部）：</p>
          <ul class="lesson-list">
            <li><strong>Soprano（高音主旋律）</strong>：由右手小指／無名指清楚彈出，音量最突出。</li>
            <li><strong>Alto（中高音內聲部）</strong>：由右手拇指／食指在主旋律下方適時補入 1–2 個和弦內音（尤其是決定和弦色彩的 <strong>3 音、7 音與 9 音</strong>）。</li>
            <li><strong>Tenor（中低音流動伴奏）</strong>：左手跨八度做 <code>1 - 5 - 8 - 9 - 10</code> 分解和弦或長音支撐，填補中音區的空洞。</li>
            <li><strong>Bass（低音根基）</strong>：左手小指穩住和弦根音或 Slash 順滑貝斯線。</li>
          </ul>
          <p class="muted-sm">💡 當你熟悉了前幾課的 <strong>度數（3, 7, 9）與轉位</strong>，日後右手彈旋律時，就能自然看出下方順手可以補進哪些內聲部和弦音！</p>
        `,
        diagram: 'satb-keyboard-map'
      }
    ]
  },

  {
    id: 'lesson-8',
    num: 'Lesson 8',
    title: '聽力訓練與聽歌配彈（Play by Ear）的原理與路線',
    subtitle: '聽歌即彈不依賴天生的絕對音感，而是建立在可訓練的「相對音感＋和聲邏輯」',
    quizTopic: 'ear',
    tryOnPiano: {
      title: '在鋼琴上練習「只抓低音 Bass 線」：任選一首熟悉的曲子，不看譜用左手找出每小節的根音',
      hint: '先專心聽曲子最底層的貝斯或低音走向，用左手單音在鍵盤上逐小節核對，成功抓出 4 個小節就是聽歌配彈最關鍵的第一步！',
      chord: 'Fmaj7'
    },
    aiPrompt: '我正在系統學習鋼琴樂理與聽力，剛讀完「Lesson 8：相對音感（Relative Pitch）與聽歌配彈（Play by Ear）的三步驟訓練方法」。請以繁體中文書面語搭配英文音樂術語解答：\n\n[在此輸入你的問題]',
    sections: [
      {
        heading: '1. 為什麼不需要「絕對音感（Perfect Pitch）」也能聽歌彈出來？',
        body: `
          <p>絕對音感是聽到單一音就能立刻說出它是 F# 的天賦；但大多數能聽歌即興伴奏的樂手，靠的其實是人人皆可透過訓練獲得的 <strong>相對音感（Relative Pitch）</strong>——亦即「聽出音與音之間的距離（度數）」以及「和弦之間的色彩與功能走向」。</p>
        `
      },
      {
        heading: '2. 循序漸進的三步驟練習法',
        body: `
          <ol class="lesson-list">
            <li><strong>第一步｜分辨和弦色彩（Chord Quality）</strong>：不急著猜出精確音名，先訓練耳朵一秒分辨 <code>Major</code>（明亮）、<code>Minor</code>（溫柔）、<code>maj7</code>（夢幻）、<code>Dom7</code>（推進張力）、<code>sus4</code>（懸浮）與 <code>m6 / m7b5</code>（酸甜揪心）。可每週用「⚡ 複習 → 聽力辨認」練習幾分鐘。</li>
            <li><strong>第二步｜先抓最底層的 Bass 線，再套用順階規律</strong>：聽一首歌時先專注在最底層的低音（根音），找出它在該調是第幾級（例如 <code>4-5-3-6</code> 或 <code>1-5-6-4</code>）。一旦確認級數，因為順階和弦性質固定（1,4,5 大；2,3,6 小），你立刻就能推斷出 80% 以上的正確和弦！</li>
            <li><strong>第三步｜鎖定調性黑鍵形狀，大幅縮小右手找旋律的範圍</strong>：先找出整首歌最有「回家感」的主音（Do），確認調性後，旋律絕大多數都落在該調的 7 個音內——直接排除其餘 5 個不在調內的鍵，找旋律的速度立刻快上數倍！</li>
          </ol>
        `,
        diagram: 'play-by-ear-filter'
      },
      {
        heading: '3. 立即體驗：同根音（C4）六種和弦色彩聽覺對比',
        body: `
          <p>依序點擊下方同根音的和弦，閉上眼睛體會「只改變 1 個度數」如何徹底改變畫面感：</p>
        `,
        demo: { type: 'chord-compare', root: 'C', chords: ['C', 'Cm', 'Cmaj7', 'C7', 'Csus4', 'Cm6'] }
      }
    ]
  }
];

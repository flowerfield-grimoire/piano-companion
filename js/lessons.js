// ============================================================
// lessons.js — 12 Detailed, Beginner-Friendly Written Chinese
// + English Music Theory Lessons (v1.3)
// - Step-by-step plain explanations (never skips foundational steps)
// - Complete reference tables & concrete examples
// - 16 bespoke static SVG diagrams + live C4 interactive keyboards
// - Per-section full-context AI prompt export (handled in app.js)
// ============================================================

export const LESSONS = [
  // ----------------------------------------------------------
  // LESSON 1: Keyboard Anatomy, Half/Whole Steps, # / b
  // ----------------------------------------------------------
  {
    id: 'lesson-1',
    num: 'Lesson 1',
    title: '鍵盤結構、半音與全音：一切樂理的起點',
    subtitle: '先徹底弄懂白鍵、黑鍵、半音、全音，以及「為什麼同一顆黑鍵有兩個名字」',
    quizTopic: 'intervals-piano',
    tryOnPiano: {
      title: '在鋼琴上找出 C4，練習數出「半音 (+1)」與「全音 (+2)」並觀察 E–F、B–C',
      hint: '從 C4 開始，向右逐鍵按下全部 12 個鍵（包含黑鍵）直到 C5；特別留意 E→F 與 B→C 之間沒有黑鍵，它們直接相隔 1 個半音。',
      chord: 'C'
    },
    sections: [
      {
        heading: '1. 為什麼鋼琴有 7 個白鍵、5 個黑鍵，而且 E–F 與 B–C 之間沒有黑鍵？',
        body: `
          <p>打開鋼琴蓋，你會看到鍵盤不斷重複同一組圖案：<strong>7 個白鍵（C, D, E, F, G, A, B）＋ 5 個黑鍵 ＝ 12 個鍵</strong>。這 12 個鍵就是一個<strong>八度（Octave）</strong>內所有的音高。</p>
          <p>在現代鋼琴上，<strong>任何緊緊相鄰的兩個鍵（不論黑白）之間，距離都叫做「1 個半音（Half Step / Semitone）」</strong>；而連續跨 2 個半音，就叫做<strong>「1 個全音（Whole Step / Whole Tone）」</strong>。</p>
          <p>那麼為什麼 <code>E–F</code> 和 <code>B–C</code> 中間沒有黑鍵呢？因為人類最習慣聽到的明亮音階（C 大調 <code>Do-Re-Mi-Fa-So-La-Ti-Do</code>），相鄰音之間的距離天生就是 <strong>全–全–半–全–全–全–半</strong>：</p>
          <ul class="lesson-list">
            <li><code>C → D</code>（全音，2 半音）→ 所以中間放 1 顆黑鍵</li>
            <li><code>D → E</code>（全音，2 半音）→ 所以中間放 1 顆黑鍵</li>
            <li><code>E → F</code>（<strong>只要半音，1 半音</strong>）→ <strong>中間不需要黑鍵！</strong></li>
            <li><code>F → G → A → B</code>（連續三個全音）→ 中間各放 1 顆黑鍵（形成 3 顆黑鍵組）</li>
            <li><code>B → C</code>（<strong>只要半音，1 半音</strong>）→ <strong>中間同樣不需要黑鍵！</strong></li>
          </ul>
          <p class="muted-sm">💡 這也讓黑鍵自然分成「2 顆一組」和「3 顆一組」——這就是你在黑暗中也能摸出 C 在哪裡（永遠在 2 顆黑鍵組的左下方）的視覺座標！</p>
        `,
        diagram: 'keyboard-anatomy'
      },
      {
        heading: '2. 數半音最常犯的錯誤：起點算「0」，跨出一格才算「+1」',
        body: `
          <p>很多初學者在看樂理書寫著「往上 4 個半音」時，會把<strong>起點那個鍵本身也算成第 1 個</strong>，結果少算了一格！請務必把這條規則刻在腦海裡——<strong>數半音就像走樓梯，站著不動是 0 步，向右移到隔壁最近的鍵（不論黑白）才算 1 步</strong>：</p>
          <div class="callout-box">
            <strong>實際示範｜從 C 往上數 4 個半音（大三度）是哪個鍵？</strong><br>
            起點 <code>C</code>（0）→ 往右移到 <code>C#</code>（+1）→ <code>D</code>（+2）→ <code>D#</code>（+3）→ <strong><code>E</code>（+4）</strong>！<br>
            <span class="muted-sm">再試一題：從 <code>E</code> 往上數 3 個半音 → <code>F</code>（+1，因為 E–F 無黑鍵！）→ <code>F#</code>（+2）→ <strong><code>G</code>（+3）</strong>。</span>
          </div>
          <p>特別留意：經過 <code>E–F</code> 或 <code>B–C</code> 時，因為中間沒有黑鍵，從白鍵直接走到下一個白鍵只算 <strong>+1 個半音</strong>，千萬不要誤算成 2 個！</p>
        `
      },
      {
        heading: '3. 什麼是升記號（#）、降記號（b）？為什麼同一顆黑鍵有兩個名字？',
        body: `
          <p>鍵盤上每個白鍵都有專屬字母（<code>C D E F G A B</code>），而 5 顆黑鍵沒有獨立的新字母，它們是靠「從旁邊白鍵移動 1 個半音」來命名的：</p>
          <ul class="lesson-list">
            <li><strong>升記號 <code>#</code>（Sharp）</strong>＝ 把原本的音<strong>往右升高 1 個半音</strong>（例如 <code>C</code> 往右一格就是 <code>C#</code>）。</li>
            <li><strong>降記號 <code>b</code>（Flat）</strong>＝ 把原本的音<strong>往左降低 1 個半音</strong>（例如 <code>D</code> 往左一格就是 <code>Db</code>）。</li>
          </ul>
          <p><strong>你可能會問：既然 <code>C#</code> 和 <code>Db</code> 按下去是同一顆黑鍵，為什麼不統一叫其中一個就好？</strong></p>
          <p>原因在於<strong>五線譜的閱讀規則：一個正常的 7 音音階，必須剛好包含 <code>A, B, C, D, E, F, G</code> 七個字母各一次（不能重複，也不能跳過）</strong>！</p>
          <div class="callout-box">
            <strong>舉個具體例子（F 大調）：</strong><br>
            F 大調的第 3 音是 <code>A</code>，第 4 音需要比 A 高半音（按 A 右邊那顆黑鍵）。<br>
            • 如果把它寫成 <code>A#</code>，音階就會出現 <code>F - G - <strong>A - A#</strong> - C</code>（A 重複了兩次，卻少了 B，五線譜上會擠在同一條線上極難閱讀！）。<br>
            • 改成寫成 <strong><code>Bb</code></strong>，音階就是整齊的 <code>F - G - A - <strong>Bb</strong> - C - D - E</code>（七個字母各出現一次！）。
          </div>
          <p>這種「聲音完全一樣、按同一個鍵，但因為語境不同而寫成不同名字」的現象，在樂理上稱為<strong>同音異名（Enharmonic）</strong>。甚至連白鍵偶爾也會有同音異名——例如 <code>E</code> 往右升高 1 個半音，因為沒有黑鍵，按下去就是白鍵 <code>F</code>，所以 <code>E# = F</code>（同理 <code>B# = C</code>、<code>Cb = B</code>、<code>Fb = E</code>）。</p>
        `
      }
    ]
  },

  // ----------------------------------------------------------
  // LESSON 2: Intervals & Degree Ruler
  // ----------------------------------------------------------
  {
    id: 'lesson-2',
    num: 'Lesson 2',
    title: '音程（Intervals）與度數尺規（1–7、b / #、9）',
    subtitle: '學會用「度數」取代死背音名，一次看懂和弦代號裡的 3、b3、5、7、b7、9',
    quizTopic: 'intervals-choice',
    tryOnPiano: {
      title: '在鋼琴上從 C4 出發，親手對比小三度 (+3) vs 大三度 (+4) 與完全五度 (+7)',
      hint: '先按 C4+Eb4（3 半音，微暗溫柔），再按 C4+E4（4 半音，明亮穩定），最後加上 G4（7 半音），用耳朵記住不同距離的色彩。',
      chord: 'C'
    },
    sections: [
      {
        heading: '1. 什麼是「音程」？為什麼學流行鋼琴推薦在琴鍵上看度數（1, 2, 3, 4, 5, 6, 7, 9）？',
        body: `
          <p>兩個音之間的距離，就叫做<strong>音程（Interval）</strong>。我們可以用兩種方式描述距離：一種是精確的<strong>半音數</strong>（例如 +4 半音），另一種則是更直覺的<strong>相對度數（Degrees：1, 2, 3, 4, 5, 6, 7, 9）</strong>。</p>
          <p><strong>為什麼看度數比死背音名輕鬆得多？</strong></p>
          <p>如果你用死背音名的方式記和弦：<code>Cmaj7 = C-E-G-B</code>、<code>Gmaj7 = G-B-D-F#</code>、<code>Ebmaj7 = Eb-G-Bb-D</code>……12 個調就要背 12 組完全不同的字母！但如果你看懂<strong>度數</strong>，所有大七和弦永遠只有一條公式：<strong><code>1 - 3 - 5 - 7</code></strong>。</p>
          <ul class="lesson-list">
            <li><strong>大調的 7 個音就是基準尺規 <code>1 - 2 - 3 - 4 - 5 - 6 - 7</code></strong>（在 C 大調剛好就是白鍵 C-D-E-F-G-A-B）。</li>
            <li><strong>前面加上 <code>b</code>（降）或 <code>#</code>（升）</strong>：代表把基準音往左退 1 個半音或往右推 1 個半音（例如 <code>b3</code> 就是比大三度低半音的「小三度」；<code>b7</code> 就是比大七度低半音的「小七度」）。</li>
            <li><strong>為什麼會出現超過 7 的數字（如 <code>9</code>）？</strong>因為第 8 音（<code>8</code>）回到高八度的根音，再往上一格就是第 <strong><code>9</code> 音</strong>——它按的其實就是<strong>高一個八度的 <code>2</code> 音</strong>（<code>7 + 2 = 9</code>）！寫作 9 是提醒我們這個音通常放在上方，聽起來更寬廣清澈。</li>
          </ul>
        `,
        diagram: 'degree-ruler'
      },
      {
        heading: '2. 常用音程完整速查表（度數 × 半音數 × 以 C 為例）',
        body: `
          <p>初學時不必一次背完這張表，只要把它當作尺規，重點先記牢粗體標示的 <strong>4 個核心座標（<code>b3=+3</code>、<code>3=+4</code>、<code>5=+7</code>、<code>7=+11</code>）</strong>，其餘音程全都可以從這幾個座標加減 1 格推算出來：</p>
          <div class="table-wrap">
            <table class="theory-table">
              <thead>
                <tr><th>度數</th><th>英文名稱</th><th>半音數</th><th>以 C 為例</th><th>白話記憶法與用途</th></tr>
              </thead>
              <tbody>
                <tr><td><code>b2</code></td><td>Minor 2nd（小二度）</td><td>+1</td><td>C → Db</td><td>緊鄰 1 格，極具半音張力</td></tr>
                <tr><td><code>2</code></td><td>Major 2nd（大二度）</td><td>+2</td><td>C → D</td><td>1 個全音，用於 <code>sus2</code></td></tr>
                <tr><td><strong><code>b3</code></strong></td><td><strong>Minor 3rd（小三度）</strong></td><td><strong>+3</strong></td><td>C → Eb</td><td>決定「小和弦」柔和色彩的關鍵</td></tr>
                <tr><td><strong><code>3</code></strong></td><td><strong>Major 3rd（大三度）</strong></td><td><strong>+4</strong></td><td>C → E</td><td>決定「大和弦」明亮色彩的關鍵</td></tr>
                <tr><td><code>4</code></td><td>Perfect 4th（完全四度）</td><td>+5</td><td>C → F</td><td>大三度再往右 1 格，用於 <code>sus4</code></td></tr>
                <tr><td><code>b5</code></td><td>Tritone（三全音）</td><td>+6</td><td>C → Gb/F#</td><td>剛好把 12 半音對分，張力最強</td></tr>
                <tr><td><strong><code>5</code></strong></td><td><strong>Perfect 5th（完全五度）</strong></td><td><strong>+7</strong></td><td>C → G</td><td>最穩定的骨架，幾乎所有和弦都有它</td></tr>
                <tr><td><code>#5</code></td><td>Aug 5th（增五度）</td><td>+8</td><td>C → G#</td><td>5 音往右升 1 格，用於 <code>aug</code></td></tr>
                <tr><td><code>6</code></td><td>Major 6th（大六度）</td><td>+9</td><td>C → A</td><td>5 音往右加 2 格，用於 <code>6 / m6</code></td></tr>
                <tr><td><code>b7</code></td><td>Minor 7th（小七度）</td><td>+10</td><td>C → Bb</td><td>從高八度根音往左退 2 格（<code>7 / m7</code>）</td></tr>
                <tr><td><strong><code>7</code></strong></td><td><strong>Major 7th（大七度）</strong></td><td><strong>+11</strong></td><td>C → B</td><td>從高八度根音往左退 1 格（<code>maj7</code>）</td></tr>
                <tr><td><code>9</code></td><td>Major 9th（大九度）</td><td>+14</td><td>C4 → D5</td><td>高八度的 2 音（12+2），用於 <code>add9 / 9</code></td></tr>
              </tbody>
            </table>
          </div>
        `
      },
      {
        heading: '3. 互動音程尺規：邊點邊聽，直接建立半音與度數直覺',
        body: `
          <p>在下方切換不同起點根音與度數，觀察藍橘兩鍵在 <strong>C4</strong> 鍵盤上的實際間隔，並同時按下聆聽它們的共鳴感覺：</p>
        `,
        demo: { type: 'interval-explorer', root: 'C' }
      }
    ]
  },

  // ----------------------------------------------------------
  // LESSON 3: Major Scale Formula & Why 15 Key Signatures?
  // ----------------------------------------------------------
  {
    id: 'lesson-3',
    num: 'Lesson 3',
    title: '大調音階公式與「為什麼 12 個音有 15 種調號？」',
    subtitle: '手把手拆解大調如何誕生，並一次列出全部 15 個大調，徹底解開同音異名的疑惑',
    quizTopic: 'majorKeys-choice',
    tryOnPiano: {
      title: '在鋼琴上親自驗證：用「全全半全全全半」從 G 與 F 推出 F# 和 Bb',
      hint: '先從 G4 只按白鍵彈上去，聽聽第 7 音 F 的違和感，再換成 F# 感受瞬間變順耳；接著從 F4 試彈，體會為何第 4 音一定要降成 Bb。',
      keyId: 'G'
    },
    sections: [
      {
        heading: '1. 為什麼每個調需要不同數量的 Sharp (#) 或 Flat (b)？',
        body: `
          <p>所謂<strong>「大調（Major Key）」</strong>，其實就是挑選一個音作為主音（當成 <code>Do / 1</code>），然後從這個音出發，嚴格按照 <strong>「全–全–半–全–全–全–半（W-W-H-W-W-W-H）」</strong> 的間距選出 7 個音。</p>
          <p>在 <strong>C 大調</strong>裡，剛好只按白鍵就符合這條公式，所以是 <strong>0 個升降記號</strong>。但只要換一個白鍵作起點，原本白鍵的間距就會跑掉，必須靠黑鍵來「修正距離」：</p>
          <ul class="lesson-list">
            <li><strong>實戰驗算 1｜G 大調（從 G 出發）</strong>：
              若全彈白鍵 <code>G(1) - A(2) - B(3) - C(4) - D(5) - E(6) - F(7) - G(8)</code>：
              前面 1→2(全)、2→3(全)、3→4(半)、4→5(全)、5→6(全) 都完全正確！但到了最後 <code>E(6) → F(7)</code> 變成半音、<code>F(7) → G(8)</code> 變成全音，剛好顛倒！把 F 升高半音成 <strong><code>F#</code></strong> 後，E→F# 變全音、F#→G 變半音，整條音階立刻符合公式！因此 <strong>G 大調 ＝ 1 個升記號（F#）</strong>。
            </li>
            <li><strong>實戰驗算 2｜F 大調（從 F 出發）</strong>：
              若全彈白鍵 <code>F(1) - G(2) - A(3) - B(4) - C(5) - D(6) - E(7) - F(8)</code>：
              F→G(全)、G→A(全) 都對，但第 3→4 音 <code>A → B</code> 是全音（公式要求半音！）。把 B 降半音成 <strong><code>Bb</code></strong> 後，A→Bb 變半音、Bb→C 變全音，後面全數自動對齊！因此 <strong>F 大調 ＝ 1 個降記號（Bb）</strong>。
            </li>
          </ul>
        `,
        diagram: 'wwh-derivation'
      },
      {
        heading: '2. 徹底弄懂：為什麼鋼琴只有 12 個音高，卻有 15 種大調調號？',
        body: `
          <p>這是很多初學者最困惑的地方！其實只要把所有可能的調號<strong>全部列出來算一次</strong>，馬上就一目了然：</p>
          <ul class="lesson-list">
            <li><strong>沒有升降記號</strong>：只有 <code>C Major</code> → <strong>1 種</strong></li>
            <li><strong>升號家族（1# 到 7#）</strong>：可以從升 1 個音一直加到全部 7 個音都升 → <strong>7 種</strong></li>
            <li><strong>降號家族（1b 到 7b）</strong>：可以從降 1 個音一直加到全部 7 個音都降 → <strong>7 種</strong></li>
          </ul>
          <p>算一下總數：<strong><code>1 + 7 + 7 = 15 種調號寫法</code></strong>！但是鋼琴一個八度明明只有 <strong>12 個鍵</strong>，多出來的 <strong>3 個</strong>去哪裡了？請看下面這張完整對照表——答案是升號家族最尾端的 3 個（<code>5#、6#、7#</code>）和降號家族最尾端的 3 個（<code>7b、6b、5b</code>）<strong>完全撞在一起重疊了</strong>！</p>
          <div class="table-wrap">
            <table class="theory-table">
              <thead>
                <tr><th>升號家族（0# ～ 7#）</th><th>升降內容</th><th>是否與降號重疊？</th><th>對應的降號家族（0b ～ 7b）</th></tr>
              </thead>
              <tbody>
                <tr><td><strong>C</strong> (0)</td><td>無</td><td>唯一基準</td><td>—</td></tr>
                <tr><td><strong>G</strong> (1#)</td><td>F#</td><td>不重疊</td><td><strong>F</strong> (1b：Bb)</td></tr>
                <tr><td><strong>D</strong> (2#)</td><td>F#, C#</td><td>不重疊</td><td><strong>Bb</strong> (2b：Bb, Eb)</td></tr>
                <tr><td><strong>A</strong> (3#)</td><td>F#, C#, G#</td><td>不重疊</td><td><strong>Eb</strong> (3b：Bb, Eb, Ab)</td></tr>
                <tr><td><strong>E</strong> (4#)</td><td>F#, C#, G#, D#</td><td>不重疊</td><td><strong>Ab</strong> (4b：Bb, Eb, Ab, Db)</td></tr>
                <tr class="row-highlight"><td><strong>B</strong> (5#)</td><td>5 個 #</td><td><strong>重疊組 ① ＝ 同音異名！</strong></td><td><strong>Cb</strong> (7b：7 個 b)</td></tr>
                <tr class="row-highlight"><td><strong>F#</strong> (6#)</td><td>6 個 #（含 E#=F）</td><td><strong>重疊組 ② ＝ 同音異名！</strong></td><td><strong>Gb</strong> (6b：含 Cb=B)</td></tr>
                <tr class="row-highlight"><td><strong>C#</strong> (7#)</td><td>7 個 #（含 E#, B#）</td><td><strong>重疊組 ③ ＝ 同音異名！</strong></td><td><strong>Db</strong> (5b：5 個 b)</td></tr>
              </tbody>
            </table>
          </div>
          <p>算一算：<strong><code>15 種調號寫法 − 3 組重疊 ＝ 12 種實際聲音</code></strong>！</p>
          <p class="muted-sm">💡 <strong>實戰選擇原則</strong>：編曲者通常會挑「升降記號較少」的那個來寫——所以 <code>B (5#)</code> 比 <code>Cb (7b)</code> 常見得多，<code>Db (5b)</code> 比 <code>C# (7#)</code> 常見得多；只有 <code>F# (6#)</code> 和 <code>Gb (6b)</code> 剛好都是 6 個記號，平手，所以兩者在流行曲譜裡都很常見！</p>
        `
      },
      {
        heading: '3. 互動驗證：點選全部 15 個大調與 15 個小調（觀察重疊組按的是同一組鍵）',
        body: `
          <p>試著在下方點選 <code>F#</code> 再點 <code>Gb</code>（或 <code>B</code> 與 <code>Cb</code>），親眼確認它們亮起的是 100% 一模一樣的琴鍵：</p>
        `,
        demo: { type: 'key-picker', defaultKey: 'F#', allowModeSwitch: true }
      }
    ]
  },

  // ----------------------------------------------------------
  // LESSON 4: Circle of 5ths & Black-Key Visual Symmetry
  // ----------------------------------------------------------
  {
    id: 'lesson-4',
    num: 'Lesson 4',
    title: '五度圈與黑鍵幾何記憶法（告別死背調號）',
    subtitle: '弄懂升降記號的出現規律，再用「黑鍵鏡像形狀」把 12 個調一眼印進腦海',
    quizTopic: 'majorKeys-piano',
    tryOnPiano: {
      title: '在鋼琴上比較三組視覺對稱調：D (2#) vs Bb (2b)、E (4#) vs Ab (4b)、B (5#) vs Db (5b)',
      hint: '眼睛看著黑鍵形狀去摸：D 是每組黑鍵最左邊、Bb 是最右邊；B 和 Db 則是全部 5 個黑鍵都按下！',
      keyId: 'D'
    },
    sections: [
      {
        heading: '1. 為什麼升號與降號出現的順序永遠固定？（五度圈的秘密）',
        body: `
          <p>你可能聽過老師提過升記號順序是 <code>F# → C# → G# → D# → A# → E# → B#</code>，降記號剛好完全倒轉：<code>Bb → Eb → Ab → Db → Gb → Cb → Fb</code>。<strong>為什麼不是照 A-B-C 順序？</strong></p>
          <p>因為每當我們把起點往上跳一個<strong>完全五度（+7 半音）</strong>：</p>
          <ul class="lesson-list">
            <li><code>C (0#)</code> → 往上五度到 <code>G (1#：加 F#)</code> → 往上五度到 <code>D (2#：保留 F#，再加 C#)</code> → <code>A (3#：再加 G#)</code> → <code>E (4#：再加 D#)</code> → <code>B (5#：再加 A#)</code>……</li>
            <li>每次往上跳五度，原本的升降號都不用改，<strong>只需要把新調的「第 7 音」升高半音</strong>就剛好符合大調公式！（例如 D 調的第 7 音是 C → 升成 C#；A 調的第 7 音是 G → 升成 G#）。</li>
          </ul>
          <p>反過來，若每次往<strong>下</strong>跳五度（等於往上跳四度，+5 半音）：<code>C (0b) → F (1b) → Bb (2b) → Eb (3b) → Ab (4b) → Db (5b) → Gb (6b)</code>，每次只需把新調的<strong>第 4 音降半音</strong>！這就是著名的<strong>五度圈（Circle of 5ths）</strong>。</p>
          <div class="callout-box">
            <strong>快速反推小技巧（看譜 1 秒認出是什麼大調）：</strong><br>
            • <strong>看到升記號（#）</strong>：最後一個升號<strong>往上加半音</strong>就是大調名！（例：最後一個升號是 <code>C#</code> → 往上加半音 ＝ <strong>D Major</strong>；最後是 <code>D#</code> → <strong>E Major</strong>）。<br>
            • <strong>看到降記號（b）</strong>：<strong>倒數第二個降號</strong>直接就是大調名！（例：<code>Bb, Eb, Ab</code> → 倒數第二個是 <strong>Eb Major</strong>；只有 1 個 <code>Bb</code> 則是 <strong>F Major</strong>）。
          </div>
        `
      },
      {
        heading: '2. 圖像記憶法：用「黑鍵幾何對稱」一次記住 6 個常用調',
        body: `
          <p>單純背文字口訣很容易在彈琴時忘記，最有效的方法是把 <strong>升號家族</strong> 與 <strong>降號家族</strong> 配成「左右鏡像」來記琴鍵形狀：</p>
          <ul class="lesson-list">
            <li><strong>2 個黑鍵鏡像組</strong>：<code>D Major (2#)</code> 按兩組黑鍵的<strong>最左邊</strong>（C#, F#）；<code>Bb Major (2b)</code> 按兩組黑鍵的<strong>最右邊</strong>（Eb, Bb）。</li>
            <li><strong>4 個黑鍵鏡像組</strong>：<code>E Major (4#)</code> 除了最右邊的 A# 不按，其餘 4 顆黑鍵全按；<code>Ab Major (4b)</code> 除了最左邊的 Gb 不按，其餘 4 顆黑鍵全按。</li>
            <li><strong>5 顆黑鍵全按組</strong>：<code>B Major (5#)</code>（白鍵只按 B, E）與 <code>Db Major (5b)</code>（白鍵只按 C, F）——聽起來升降號很多，其實手指長指自然落在黑鍵上，反而非常好彈！</li>
          </ul>
        `,
        diagram: 'blackkey-symmetry'
      }
    ]
  },

  // ----------------------------------------------------------
  // LESSON 5: 12 Minor Keys, Relative Minor & Harmonic Minor
  // ----------------------------------------------------------
  {
    id: 'lesson-5',
    num: 'Lesson 5',
    title: '12 個小調、關係大小調與 Harmonic Minor（臨時升記號原理）',
    subtitle: '為何大調與關係小調按同樣的鍵卻情緒相反？為何小調樂譜總會多出一個臨時 #？',
    quizTopic: 'minorKeys-piano',
    tryOnPiano: {
      title: '在鋼琴上比較 A Natural Minor（白鍵 G）與 A Harmonic Minor（黑鍵 G#）',
      hint: '先從 A4 彈全白鍵到 A5，再把第 7 音改成 G# 彈一次，最後對比「Em → Am」與「E7 → Am」的回歸引力！',
      keyId: 'Am'
    },
    sections: [
      {
        heading: '1. 關係大小調（Relative Major / Minor）：為什麼記憶量可以直接減半？',
        body: `
          <p>鋼琴上雖然有 12 個大調與 12 個小調，但你<strong>完全不需要另外背 12 套新的調號</strong>！因為每一個<strong>自然小調（Natural Minor）</strong>都和某一個大調是「雙胞胎」，它們<strong>使用 100% 完全相同的 7 個音與同一套升降記號</strong>。</p>
          <p><strong>怎麼秒找大調的雙胞胎小調？</strong>只要從大調主音<strong>往左退 3 個半音</strong>（例如：C → B(-1) → Bb(-2) → <strong>A(-3)</strong>，所以 C 大調的關係小調就是 A 小調！）。</p>
          <p><strong>你一定會好奇：既然 C 大調跟 A 小調用的全是白鍵，為什麼一個明亮、一個憂鬱？</strong></p>
          <p>因為<strong>「主音（家）的位置換了」</strong>！當我們把 <code>A</code> 當成起點（1）往上彈白鍵 <code>A-B-C-D-E-F-G-A</code> 時，相鄰音的距離公式變成了 <strong>全–半–全–全–半–全–全</strong>——最關鍵的是，<strong>從第 1 音到第 3 音（A → C）只剩 3 個半音（小三度）</strong>，不像 C→E 有 4 個半音（大三度），整個音樂重心立刻變得溫柔深沉！</p>
        `,
        diagram: 'relative-minor-shift'
      },
      {
        heading: '2. 全部 12 組關係大小調速查對照表',
        body: `
          <p>以後看到小調曲目（例如 <code>C#m</code> 或 <code>Gm</code>），先往右數 3 個半音找到它的關係大調（<code>E Major</code> 或 <code>Bb Major</code>），立刻就知道要按哪幾個黑鍵：</p>
          <div class="table-wrap">
            <table class="theory-table">
              <thead>
                <tr><th>調號</th><th>大調 Major</th><th>↔ 關係小調 Minor</th><th>升降記號</th></tr>
              </thead>
              <tbody>
                <tr><td>0</td><td>C Major</td><td><strong>A Minor (Am)</strong></td><td>無</td></tr>
                <tr><td>1#</td><td>G Major</td><td><strong>E Minor (Em)</strong></td><td>F#</td></tr>
                <tr><td>2#</td><td>D Major</td><td><strong>B Minor (Bm)</strong></td><td>F#, C#</td></tr>
                <tr><td>3#</td><td>A Major</td><td><strong>F# Minor (F#m)</strong></td><td>F#, C#, G#</td></tr>
                <tr><td>4#</td><td>E Major</td><td><strong>C# Minor (C#m)</strong></td><td>F#, C#, G#, D#</td></tr>
                <tr><td>5#</td><td>B Major</td><td><strong>G# Minor (G#m)</strong></td><td>5 個 #</td></tr>
                <tr><td>6# / 6b</td><td>F# / Gb Major</td><td><strong>D#m / Ebm</strong></td><td>6 個 # / b</td></tr>
                <tr><td>5b</td><td>Db Major</td><td><strong>Bb Minor (Bbm)</strong></td><td>5 個 b</td></tr>
                <tr><td>4b</td><td>Ab Major</td><td><strong>F Minor (Fm)</strong></td><td>Bb, Eb, Ab, Db</td></tr>
                <tr><td>3b</td><td>Eb Major</td><td><strong>C Minor (Cm)</strong></td><td>Bb, Eb, Ab</td></tr>
                <tr><td>2b</td><td>Bb Major</td><td><strong>G Minor (Gm)</strong></td><td>Bb, Eb</td></tr>
                <tr><td>1b</td><td>F Major</td><td><strong>D Minor (Dm)</strong></td><td>Bb</td></tr>
              </tbody>
            </table>
          </div>
        `
      },
      {
        heading: '3. 為什麼小調樂譜中，經常突然冒出一個臨時升記號？（Harmonic Minor 原理）',
        body: `
          <p>很多學過小調音階的人都有這個疑問：<em>「既然 A Minor 跟 C Major 一樣沒有升降記號，為什麼譜上小節裡常常突然出現一個臨時升 <code>G#</code>？」</em></p>
          <p>關鍵在於<strong>結尾的牽引力</strong>！在大調裡（如 C 大調），第 7 音 <code>B</code> 距離主音 <code>C</code> 只有 <strong>1 個半音</strong>，這顆緊貼著家的音叫做<strong>導音（Leading Tone）</strong>，聽起來有很強的磁力想滑回 C。但在自然小調 <code>A Minor</code> 裡，第 7 音 <code>G</code> 距離主音 <code>A</code> 有 <strong>2 個半音（全音）</strong>，引力明顯偏弱，第 5 級和弦 <code>Em</code> 回到 <code>Am</code> 時感覺偏平淡。</p>
          <p>為了製造強烈的戲劇張力，作曲家會<strong>臨時將小調的第 7 音升高 1 個半音</strong>（例如 A 小調的 <code>G → G#</code>；D 小調的 <code>C → C#</code>；G 小調的 <code>F → F#</code>）——這就叫做<strong>和聲小調（Harmonic Minor）</strong>！這個改動同時把柔和的 <code>Em</code> 變成了充滿張力的 <strong><code>E7 → Am</code></strong>。</p>
        `,
        diagram: 'harmonic-gravity',
        demo: { type: 'harmonic-compare', keyId: 'Am' }
      }
    ]
  },

  // ----------------------------------------------------------
  // LESSON 6: Chords Lv.1 (Triads, sus4, sus2, add9)
  // ----------------------------------------------------------
  {
    id: 'lesson-6',
    num: 'Lesson 6',
    title: '和弦入門 Lv.1：三和弦、掛留（sus）與加九（add9）',
    subtitle: '以最熟悉的藍色 1-3-5 為中心，只改動或增加 1 顆橘色音就學會 6 種高頻和弦',
    quizTopic: 'lv1-piano',
    tryOnPiano: {
      title: '在鋼琴上練習「只動一根手指」：C → Cm → Csus4 → Csus2 → Cadd9',
      hint: '右手先按住 C-E-G，再只移動原本彈 E 的手指（左移成 Eb、右移成 F、左移成 D），最後恢復 E 並加上 D5（Cadd9）。',
      chord: 'Cadd9'
    },
    sections: [
      {
        heading: '1. 什麼是和弦？用「藍色基礎＋橘色色彩音」記憶法',
        body: `
          <p>同時按下 3 個或以上的音，就構成<strong>和弦（Chord）</strong>。最基本的三和弦（Triad）由<strong>根音（1）、三音（3）、五音（5）</strong>組成——其中 <code>1</code> 與 <code>5</code> 像是穩固的柱子，而中間的 <code>3</code> 音則負責決定整個和弦的性格（開心或憂鬱）。</p>
          <p>為了不再死背每個和弦，請養成把所有和弦拆成「<span class="badge-blue">藍色 1-3-5 基礎框架</span> ＋ <span class="badge-orange">橘色變化／延伸音</span>」的視覺習慣：</p>
          <ul class="lesson-list">
            <li><strong><code>Major</code>（大三和弦，<code>1 - 3 - 5</code>）</strong>：根音 <code>+4 半音</code>（大三度）再 <code>+3 半音</code>（小三度）。例如 <code>C = C - E - G</code>，聽起來明亮穩定。</li>
            <li><strong><code>Minor</code>（小三和弦，<code>1 - b3 - 5</code>）</strong>：把大三和弦的 3 音往左降 1 個半音，變成 <code>+3 半音</code> 再 <code>+4 半音</code>。例如 <code>Cm = C - Eb - G</code>，立刻轉為柔和感性。</li>
            <li><strong><code>sus4</code>（掛留四和弦，<code>1 - 4 - 5</code>）</strong>：英文 <em>suspended</em> 是「懸在半空」的意思。把原本的 3 音往右推 1 格變成 4 音（例如 <code>Csus4 = C - F - G</code>）。因為暫時拿走了決定大小調身分的 3 音，耳朵會產生期待它降回 3 音的懸浮張力（最常見 <code>Csus4 → C</code> 或 <code>Gsus4 → G</code>）。</li>
            <li><strong><code>sus2</code>（掛留二和弦，<code>1 - 2 - 5</code>）</strong>：同樣拿走 3 音，改由左邊的 2 音取代（<code>Csus2 = C - D - G</code>），聽感清澈空靈。</li>
            <li><strong><code>add9</code>（<code>1 - 3 - 5 - 9</code>）與 <code>m(add9)</code>（<code>1 - b3 - 5 - 9</code>）</strong>：保留完整的三和弦，額外加上 9 音（即高八度的 2 音，如 <code>Cadd9 = C - E - G - D5</code>）。寫上 <strong><code>add</code></strong> 代表「單純加上 9 音，不加入 7 音」，因此保持純淨溫暖而沒有多餘張力！</li>
          </ul>
        `,
        diagram: 'lv1-finger-shift'
      },
      {
        heading: '2. Lv.1 互動琴鍵對照（可自由切換根音，觀察度數與半音距離）',
        body: `
          <p>試著先在 <code>C</code> 根音逐一點選這 6 種和弦，接著點上方切換到 <code>D</code>、<code>F</code> 或 <code>G</code>，你會發現雖然黑鍵變了，但<strong>半音距離與度數標記 100% 相同</strong>：</p>
        `,
        demo: { type: 'chord-compare', root: 'C', allowRootPick: true, chords: ['C', 'Cm', 'Csus4', 'Csus2', 'Cadd9', 'Cm(add9)'] }
      }
    ]
  },

  // ----------------------------------------------------------
  // LESSON 7: Chords Lv.2 (7th & 6th Chords + Tritone Secret)
  // ----------------------------------------------------------
  {
    id: 'lesson-7',
    num: 'Lesson 7',
    title: '和弦進階 Lv.2：七和弦與六和弦（maj7, 7, m7, 7sus4, 6, m6）',
    subtitle: '學會「從高八度往回退」秒找第 4 個音，並揭開屬七和弦（Dom7）強烈解決感的秘密',
    quizTopic: 'lv2-piano',
    tryOnPiano: {
      title: '在鋼琴上用「倒退法」秒彈：Cmaj7 → C7 → Cm7 → Cm6，並試彈 G7 → C',
      hint: '先按穩三和弦，眼睛看向高八度根音 C5：退 1 格按 B (Cmaj7)、退 2 格按 Bb (C7)、退 3 格按 A (C6/Cm6)！',
      chord: 'Cmaj7'
    },
    sections: [
      {
        heading: '1. 秒找 7 音與 6 音的防錯捷徑：千萬別從底下慢慢往上數！',
        body: `
          <p>流行鋼琴之所以聽起來比基礎伴奏更流暢有層次，關鍵就在於大量使用「四個音的七和弦與六和弦」。但初學者常在這裡卡住：<em>「maj7、7、m7 名字長得好像，到底第 4 個音是哪一個鍵？」</em></p>
          <p>請永遠忘掉「從 1 往上數 10 或 11 個半音」的慢方法，改用<strong>「先盯著高一個八度的根音（8），再往左倒退」</strong>：</p>
          <ul class="lesson-list">
            <li><strong><code>maj7</code>（大七和弦，<code>1 - 3 - 5 - 7</code>）</strong>＝ 大三和弦 ＋ 從高八度根音<strong>往左退 1 個半音</strong>。<br><span class="muted-sm">例：<code>Cmaj7</code>＝C-E-G ＋ C5 退 1 格得 <strong>B</strong>；<code>Gmaj7</code>＝G-B-D ＋ G5 退 1 格得 <strong>F#</strong>。色彩夢幻柔美。</span></li>
            <li><strong><code>7</code> / Dom7（屬七和弦，<code>1 - 3 - 5 - b7</code>）</strong>＝ 大三和弦 ＋ 從高八度根音<strong>往左退 2 個半音</strong>。<br><span class="muted-sm">例：<code>C7</code>＝C-E-G ＋ C5 退 2 格得 <strong>Bb</strong>；<code>G7</code>＝G-B-D ＋ G5 退 2 格得 <strong>F</strong>。推進張力極強。</span></li>
            <li><strong><code>m7</code>（小七和弦，<code>1 - b3 - 5 - b7</code>）</strong>＝ 小三和弦 ＋ 從高八度根音<strong>往左退 2 個半音</strong>。<br><span class="muted-sm">例：<code>Am7</code>＝A-C-E ＋ A5 退 2 格得 <strong>G</strong>。小驚喜：A-C-E-G 上方三個音剛好是一個明亮的 C 大三和弦，因此 <code>m7</code> 比純 <code>m</code> 柔和流滑許多！</span></li>
            <li><strong><code>7sus4</code>（<code>1 - 4 - 5 - b7</code>）</strong>＝ <code>sus4</code> ＋ 往左退 2 個半音（<code>b7</code>），溫柔蓄力，樂譜常簡寫為 Slash Chord（例如 <code>G7sus4</code> 常彈作 <code>F/G</code>）。</li>
            <li><strong><code>6</code>（<code>1 - 3 - 5 - 6</code>）與 <code>m6</code>（<code>1 - b3 - 5 - 6</code>）</strong>＝ 三和弦 ＋ 從高八度根音<strong>往左退 3 個半音</strong>（也等於 5 音往右加 2 半音）。其中 <code>6</code> 溫馨甜美，<code>m6</code> 則酸甜帶深情眷戀。</li>
          </ul>
        `,
        diagram: 'seventh-backward-shortcut'
      },
      {
        heading: '2. 為什麼名字叫「屬七和弦（G7）」時，聽起來特別想衝回主和弦（C）？',
        body: `
          <p>如果你在鋼琴上單獨彈一個 <code>G7 (G - B - D - F)</code> 然後停下來不彈，耳朵會覺得「話講了一半還沒結束」，直到彈下 <code>C (C - E - G)</code> 才終於鬆一口氣。<strong>這是為什麼呢？</strong></p>
          <p>秘密就藏在 <code>G7</code> 裡面的第 3 音（<strong>B</strong>）和第 b7 音（<strong>F</strong>）之間：</p>
          <ol class="lesson-list">
            <li>數一下 B 到 F 的距離：剛好是 <strong>6 個半音</strong>（稱為<strong>三全音 Tritone</strong>），正好把一個八度（12 半音）切成正中間，聲波碰撞最不穩定、張力最大。</li>
            <li>這兩顆不穩定的音，身邊剛好各差 <strong>1 個半音</strong>就是 <code>C</code> 和弦的穩定音：<strong><code>B</code> 往上爬半音到達 <code>C</code></strong>，同時 <strong><code>F</code> 往下落半音到達 <code>E</code></strong>！</li>
          </ol>
          <p>這種「兩個緊張音同時走最短半音、雙向收攏到穩定音」的物理釋放感，就是 <code>V7 → I</code> 成為音樂界最強終止式的根本原因！</p>
        `,
        diagram: 'tritone-resolution'
      },
      {
        heading: '3. Lv.2 互動琴鍵對照（自由切換根音，比較 7 / b7 / 6 的細微位置差）',
        body: `
          <p>點選以下各個和弦，特別觀察右上方的橘色度數（<code>7</code>、<code>b7</code>、<code>6</code>）每次只往左移 1 格，聽覺情緒卻完全不同：</p>
        `,
        demo: { type: 'chord-compare', root: 'C', allowRootPick: true, chords: ['Cmaj7', 'C7', 'Cm7', 'C7sus4', 'C6', 'Cm6'] }
      }
    ]
  },

  // ----------------------------------------------------------
  // LESSON 8: Chords Lv.3 (m7b5, dim7, aug, m(maj7), 9th)
  // ----------------------------------------------------------
  {
    id: 'lesson-8',
    num: 'Lesson 8',
    title: '和弦色彩 Lv.3：半減七、減七、增三與九和弦',
    subtitle: '把看起來最嚇人的複雜代號，拆解成「左手根音＋右手簡單和弦」與等距對稱規律',
    quizTopic: 'lv3-piano',
    tryOnPiano: {
      title: '在鋼琴上練習兩大捷徑：Bm7b5（左手 B＋右手 Dm）與 Cmaj9（左手 C＋右手 Em7）',
      hint: '體驗不需要硬數 4～5 個音的輕鬆感，再試彈一段半音過門：C → C#dim7 → Dm7 → G7 → C。',
      chord: 'Bm7b5'
    },
    sections: [
      {
        heading: '1. 逐一破解 5 個進階和弦的命名邏輯與「雙手懶人捷徑」',
        body: `
          <p>看到 <code>m7b5</code>、<code>dim7</code>、<code>m(maj7)</code>、<code>maj9</code> 時別被代號嚇退——只要拆開來看，它們背後的規律其實比想像中整齊得多：</p>
          <ul class="lesson-list">
            <li><strong><code>m7b5</code>（半減七和弦，<code>1 - b3 - b5 - b7</code>）</strong>：
              意思是把 <code>m7</code> 的 5 音再降半音。為何叫「半」減？因為它的三和弦是減三（<code>1-b3-b5</code>），但 7 音只降了一次（<code>b7</code>），不是減七。<br>
              <span class="muted-sm">💡 <strong>雙手秒彈捷徑</strong>：左手按根音，右手彈「比根音高 3 個半音的小三和弦」！例如 <code>Bm7b5 ＝ 左手 B ＋ 右手 Dm (D-F-A)</code>；<code>C#m7b5 ＝ 左手 C# ＋ 右手 Em (E-G-B)</code>！</span>
            </li>
            <li><strong><code>dim</code>（減三，<code>1-b3-b5</code>）與 <code>dim7</code>（減七，<code>1-b3-b5-bb7</code>）</strong>：
              把 <code>m7b5</code> 的 <code>b7</code> 再降半音（變成重降七 <code>bb7</code>，按起來就是 6 音的位置），就得到神奇的 <code>dim7</code>——它相鄰每兩個音永遠相差 <strong>3 個半音（<code>3 + 3 + 3 + 3 = 12</code>）</strong>！<br>
              <span class="muted-sm">💡 <strong>對稱奇蹟</strong>：正因為每 3 格循環一次，<code>Cdim7 = Ebdim7 = F#dim7 = Adim7</code> 按的是完全相同的 4 個鍵！所以全鋼琴 12 個調上，實際上<strong>只有 3 組減七和弦指型</strong>（從 C、C#、D 起頭的三組），常用作極順滑的半音爬升過門（如 <code>F → F#dim7 → G</code>）。</span>
            </li>
            <li><strong><code>aug</code>（增三和弦，<code>1 - 3 - #5</code>）</strong>：
              把大三和弦的 5 音升高半音，相鄰音永遠相差 <strong>4 個半音（<code>4 + 4 + 4 = 12</code>）</strong>，營造向上漂浮拉升的期待感（如 <code>C → Caug → F</code>，內聲部 <code>G → G# → A</code> 逐格上爬）。
            </li>
            <li><strong><code>m(maj7)</code>（小大七，<code>1 - b3 - 5 - 7</code>）</strong>：
              小三和弦配大七度（根音退 1 半音）。最經典的用法是「內聲部半音下行（Line Cliché）」：<code>Am → Am(maj7) → Am7 → Am6</code>（內聲部 <code>A → G# → G → F#</code> 一步步往下滑）。
            </li>
            <li><strong><code>maj9 / m9 / 9</code>（九和弦）</strong>：
              在七和弦基礎上再疊 9 音。實戰中不需單手硬撐 5 個音，只要用<strong>「左手彈根音，右手從 3 音開始彈四音和弦」</strong>：<code>Cmaj9 ＝ 左手 C ＋ 右手 Em7</code>；<code>Am9 ＝ 左手 A ＋ 右手 Cmaj7</code>！<br>
              <span class="muted-sm">⚠️ 留意區別：<code>Cadd9</code> 不含 7 音（C-E-G-D，清澈穩定）；<code>C9</code> 沒有寫 add，預設包含 <code>b7</code>（C-E-G-Bb-D，帶有屬七推進力）。</span>
            </li>
          </ul>
        `,
        diagram: 'lv3-shortcuts'
      },
      {
        heading: '2. Lv.3 互動琴鍵對照（可切換根音，實際聽辨每個張力色彩）',
        body: `
          <p>逐一點選以下 Lv.3 和弦，搭配「🎵 分解」播放，更能聽清楚每一個延伸與變化音帶來的細緻張力：</p>
        `,
        demo: { type: 'chord-compare', root: 'C', allowRootPick: true, chords: ['Cm7b5', 'Cdim7', 'Cdim', 'Caug', 'Cm(maj7)', 'Cmaj9', 'Cm9', 'C9'] }
      }
    ]
  },

  // ----------------------------------------------------------
  // LESSON 9: Diatonic Chords & Roman Numerals
  // ----------------------------------------------------------
  {
    id: 'lesson-9',
    num: 'Lesson 9',
    title: '順階和弦（Diatonic Chords）與級數概念',
    subtitle: '為什麼同一首曲子裡的和弦總是固定那幾個？學會級數，換任何調都一眼看透',
    quizTopic: 'diatonic-choice',
    tryOnPiano: {
      title: '在鋼琴上用 C 調與 G 調各彈一次「I → V → vi → IV」感受級數移調',
      hint: 'C 調彈 C → G → Am → F；G 調彈 G → D → Em → C。你會發現和弦名字全變了，聽起來的感覺卻一模一樣！',
      chord: 'Fmaj7'
    },
    sections: [
      {
        heading: '1. 什麼是順階和弦？為什麼大調固定是「1,4,5 大｜2,3,6 小｜7 減」？',
        body: `
          <p>選定一個調性（例如 C 大調）後，如果我們<strong>只允許使用這個調裡的 7 個音</strong>，從每個音開始「跳一個音往上疊三度」組成和弦，生出來的這 7 個原住民和弦，就叫做<strong>順階和弦（Diatonic Chords）</strong>。</p>
          <p>在樂理中，我們用<strong>羅馬數字（級數）</strong>來標記它們的位置與性質——<strong>大寫（I, IV, V）代表大三和弦，小寫（ii, iii, vi）代表小三和弦，加圓圈（vii°）代表減三和弦</strong>：</p>
          <div class="degree-strip">
            <div class="deg-box deg-maj"><span>I</span><small>maj7 · 大</small></div>
            <div class="deg-box deg-min"><span>ii</span><small>m7 · 小</small></div>
            <div class="deg-box deg-min"><span>iii</span><small>m7 · 小</small></div>
            <div class="deg-box deg-maj"><span>IV</span><small>maj7 · 大</small></div>
            <div class="deg-box deg-dom"><span>V</span><small>7 · 屬七</small></div>
            <div class="deg-box deg-min"><span>vi</span><small>m7 · 小</small></div>
            <div class="deg-box deg-dim"><span>vii°</span><small>m7b5 · 半減</small></div>
          </div>
          <p><strong>為什麼這套大小順序永遠不會變？</strong>因為大調音階的半音永遠固定在第 3–4 音與第 7–8 音，所以只用調內音隔格往上疊時，半音總數必然固定：從 1 疊出 <code>4+3（大）</code>、從 2 疊出 <code>3+4（小）</code>、從 7 疊出 <code>3+3（減）</code>！</p>
        `,
        diagram: 'diatonic-stacking'
      },
      {
        heading: '2. 學會「級數思維」的真正威力：一招通用 12 個調！',
        body: `
          <p>對照下面兩個不同調性的「一五六四（<code>I → V → vi → IV</code>）」與「四五三六（<code>IV → V → iii → vi</code>）」進行：</p>
          <div class="table-wrap">
            <table class="theory-table">
              <thead>
                <tr><th>調性 Key</th><th>I</th><th>ii</th><th>iii</th><th>IV</th><th>V</th><th>vi</th><th>vii°</th></tr>
              </thead>
              <tbody>
                <tr><td><strong>C Major</strong> (0)</td><td>C</td><td>Dm</td><td>Em</td><td>F</td><td>G</td><td>Am</td><td>Bdim</td></tr>
                <tr><td><strong>G Major</strong> (1#)</td><td>G</td><td>Am</td><td>Bm</td><td>C</td><td>D</td><td>Em</td><td>F#dim</td></tr>
                <tr><td><strong>F Major</strong> (1b)</td><td>F</td><td>Gm</td><td>Am</td><td>Bb</td><td>C</td><td>Dm</td><td>Edim</td></tr>
                <tr><td><strong>Eb Major</strong> (3b)</td><td>Eb</td><td>Fm</td><td>Gm</td><td>Ab</td><td>Bb</td><td>Cm</td><td>Ddim</td></tr>
              </tbody>
            </table>
          </div>
          <p>以後學新歌時，別只記「這首歌副歌是 <code>Ab → Bb → Gm → Cm</code>」，試著多想一步：「喔！在 Eb 大調裡，這其實就是熟悉的 <strong><code>IV → V → iii → vi</code></strong>！」一旦用級數記曲子，你不只背譜快三倍，將來換調彈奏也完全不慌張。</p>
        `
      }
    ]
  },

  // ----------------------------------------------------------
  // LESSON 10: Harmonic Functions, Secondary Dominants & Borrowed Chords
  // ----------------------------------------------------------
  {
    id: 'lesson-10',
    num: 'Lesson 10',
    title: '三大和聲功能與調外和弦：曲子為何這樣安排和弦？',
    subtitle: '用「出門與回家」看懂和弦進行邏輯，並破解譜上突然冒出調外和弦的兩大原因',
    quizTopic: 'theory-choice',
    tryOnPiano: {
      title: '在鋼琴上對比「調內順階」與「加入調外色彩」：C → Em → Am vs C → E7 → Am，以及 F → Fm6 → C',
      hint: '先彈 C → Em → Am（溫和），再把 Em 換成帶 G# 的 E7（戲劇推進！），最後試彈 F → Fm6 → C 聆聽 A→Ab→G 的半音滑落。',
      chord: 'Fm6'
    },
    sections: [
      {
        heading: '1. 為什麼和弦進行聽起來有起承轉合？（三大和聲功能 T / S / D）',
        body: `
          <p>如果隨便亂排 7 個順階和弦，聽起來會像無頭蒼蠅；好聽的和弦進行其實都在重複同一個故事結構：<strong>「在家（穩定）→ 出門散步（展開）→ 拉滿張力（想回家）→ 回到家（滿足）」</strong>。這就是和聲學最核心的三大功能家族：</p>
          <ul class="lesson-list">
            <li><strong>主功能 Tonic（<code>T</code> ＝ <code>I, vi, iii</code>）＝「家／安定感」</strong>：
              為什麼 <code>vi (Am)</code> 和 <code>iii (Em)</code> 可以當作 <code>I (C)</code> 的替身？比一下組成音就懂了：<code>C = C-E-G</code>，而 <code>Am = A-<strong>C-E</strong></code>、<code>Em = <strong>E-G</strong>-B</code>——它們各與 C 共用了 <strong>2 個相同的音</strong>！所以結尾故意不回 <code>C</code> 而落到 <code>Am</code>（偽終止），既穩定又多了一絲溫柔餘韻。
            </li>
            <li><strong>下屬功能 Subdominant（<code>S</code> ＝ <code>IV, ii</code>）＝「出門／開展感」</strong>：
              <code>F (F-A-C)</code> 與 <code>Dm7 (D-F-A-C)</code> 幾乎完全重疊，負責把音樂帶離主和弦、推動情感展開。
            </li>
            <li><strong>屬功能 Dominant（<code>D</code> ＝ <code>V, vii°</code>）＝「張力頂點／渴望回家」</strong>：
              內含導音（B）與三全音（B–F），產生最強回歸引力，將整段樂句穩穩送回主功能（標準流動：<code>T → S → D → T</code>）。
            </li>
          </ul>
        `
      },
      {
        heading: '2. 破解最大疑惑：明明是 C 大調，譜裡為何常冒出 E7、A7 或 Fm6 等「調外和弦」？',
        body: `
          <p>初學時剛背熟 C 大調沒有黑鍵，結果一翻開流行曲譜卻看到 <code>E7</code>（有 G#）、<code>D7</code>（有 F#）或 <code>Fm6</code>（有 Ab），常會懷疑是不是轉調了。其實絕大多數情況<strong>並沒有轉調</strong>，而是作曲家用了兩大經典「調味手法」：</p>
          <ul class="lesson-list">
            <li><strong>手法 1｜副屬和弦（Secondary Dominant）</strong>：
              我們在 Lesson 7 學過「屬七和弦（V7）往回走五度最過癮」（如 <code>G7 → C</code>）。於是作曲家想到：<em>「在去下一個目標和弦（例如 <code>Am</code>）之前，如果暫時把 <code>Am</code> 當成主角，借用 <code>Am</code> 專屬的屬七和弦 <strong><code>E7</code></strong> 放在前面開路，推進感是不是瞬間加倍？」</em>——沒錯！這就是 <code>E7 → Am</code>（記作 <code>V7/vi</code>），同理常見 <code>A7 → Dm</code>、<code>D7 → G</code>！
            </li>
            <li><strong>手法 2｜平行小調借用（Modal Interchange）</strong>：
              暫時向同根音的小調（例如 C 大調向 C 小調）借 1 個和弦來增加感傷色彩。最催淚、出現率最高的就是 <strong><code>F (IV) → Fm6 (iv6) → C (I)</code></strong>——因為它悄悄在和弦裡畫出一條 <code>A → Ab → G</code> 的半音滑落線！
            </li>
          </ul>
        `,
        diagram: 'borrowed-line'
      },
      {
        heading: '3. 經典和弦進行互動試聽（邊聽邊對照三大功能）',
        body: `
          <p>點按以下 6 組現代曲目最高頻的和弦進行，感受 <code>T → S → D → T</code>、轉位低音與借用和弦如何運作：</p>
        `,
        demo: { type: 'progression-list' }
      }
    ]
  },

  // ----------------------------------------------------------
  // LESSON 11: Inversions, Slash Chords & SATB Choir Texture
  // ----------------------------------------------------------
  {
    id: 'lesson-11',
    num: 'Lesson 11',
    title: '轉位（Inversions）、斜線和弦與多聲部（SATB）織體',
    subtitle: '告別機械式大跳躍，看懂斜線和弦的兩種用意，並理解一雙手如何彈出四聲部層次',
    quizTopic: 'theory-choice',
    tryOnPiano: {
      title: '在鋼琴上練習就近連接與低音下行：C → G/B → Am7 → Em/G → Fmaj7 → F/G → C',
      hint: '左手低音順著音階一格一格走（C→B→A→G→F→G→C），右手則盡量保留共通音、不要整隻手大跳！',
      chord: 'G/B'
    },
    sections: [
      {
        heading: '1. 什麼是轉位（Inversions）？為何鋼琴家很少一直彈原位？',
        body: `
          <p>同一個 <code>C</code> 和弦（組成音永遠是 C、E、G），把最底下的音搬高一個八度，就得到不同<strong>轉位（Inversion）</strong>：</p>
          <ul class="lesson-list">
            <li><strong>原位（Root Position）</strong>：<code>C - E - G</code>（根音 1 在最底）</li>
            <li><strong>第一轉位（1st Inversion）</strong>：<code>E - G - C</code>（3 音在最底）</li>
            <li><strong>第二轉位（2nd Inversion）</strong>：<code>G - C - E</code>（5 音在最底）</li>
          </ul>
          <p><strong>為什麼要用轉位？</strong>因為當我們從 <code>C (C-E-G)</code> 換到 <code>F</code> 和弦時，如果兩者都彈原位，整隻右手得往右大跳；但若把 F 改成<strong>第二轉位 (C-F-A)</strong>，<strong>共通音 C 完全不動</strong>，另外兩指僅移動半音與全音！這就是<strong>聲部導進（Voice Leading）</strong>——不只彈起來輕鬆不容易出錯，聽覺上也會瞬間變得連貫流暢。</p>
        `,
        diagram: 'voice-leading-cf',
        demo: { type: 'inversion-compare', root: 'C', chordType: 'maj7' }
      },
      {
        heading: '2. Slash Chords（斜線和弦）背後的兩種截然不同用意',
        body: `
          <p>遇到 <code>A/B</code>（英文讀作 A over B / A on B），雙手分工口訣永遠不變：<strong>右手彈斜線前面的和弦，左手低音彈斜線後面的單音</strong>（下方 <span class="badge-purple">紫色＝左手低音</span>）。它其實藏著兩種不同目的：</p>
          <ul class="lesson-list">
            <li><strong>用意 A｜指定低音轉位，做出階梯般的順滑貝斯線</strong>：
              當斜線後面的音「原本就是該和弦的成員」（如 <code>G/B</code> 的 B 是 G 的 3 音、<code>C/E</code> 的 E 是 C 的 3 音），目的是讓左手低音能像走樓梯一樣順著音階下行（<code>C → G/B → Am → Em/G → F</code>），極具敘事流動感。
            </li>
            <li><strong>用意 B｜化繁為簡，用簡單三和弦按出高級延伸和弦</strong>：
              當斜線後的音「不在該和弦裡面」（如極常見的 <strong><code>F/G</code></strong> 或 <strong><code>C/D</code></strong>），其實是簡化記譜的巧思——以 <code>F/G</code> 為例，左手按 <code>G</code>、右手只需按最基本的 <code>F (F-A-C)</code>，相對於低音 G，F/A/C 剛好是 <code>b7、9、4(11)</code>，合起來就等於超級好聽的 <strong><code>G9sus4</code></strong>！
            </li>
          </ul>
        `,
        diagram: 'slash-composite-fg',
        demo: { type: 'chord-compare', root: 'C', chords: ['G/B', 'C/E', 'Em/G', 'F/G', 'C/D', 'Dm7/G'] }
      },
      {
        heading: '3. 如何用一雙手彈出「四聲部合唱（SATB）」的華麗立體感？',
        body: `
          <p>當我們欣賞專業鋼琴獨奏改編時，常覺得「怎麼只有兩隻手，聽起來卻像整個合唱團一樣飽滿？」秘訣在於他們把 88 個鍵規劃成四條彼此分工、不打架的聲線：</p>
          <ul class="lesson-list">
            <li><strong>Soprano（高音主旋律）</strong>：由右手小指／無名指清楚唱出，音量最亮。</li>
            <li><strong>Alto（中高音內聲部）</strong>：由右手拇指／食指在主旋律下方順手補入 1–2 顆關鍵和弦音（特別是決定色彩的 <strong>3 音、7 音與 9 音</strong>）。</li>
            <li><strong>Tenor（中低音流動伴奏）</strong>：左手跨八度做 <code>1 - 5 - 8 - 9 - 10</code> 分解和弦上落，填滿中音區的空洞。</li>
            <li><strong>Bass（低音根基）</strong>：左手小指穩住和弦根音或順滑的 Slash 貝斯線。</li>
          </ul>
          <p class="muted-sm">💡 剛起步時完全不必急著四條聲線一次塞滿！先穩住「右手主旋律＋左手 Bass/分解」，等你熟悉前面課程的度數（3, 7, 9）後，再在長音處用右手拇指輕輕補進 1 顆內聲部和弦音，立體感就會立刻出現！</p>
        `,
        diagram: 'satb-keyboard-map'
      }
    ]
  },

  // ----------------------------------------------------------
  // LESSON 12: Play by Ear & Relative Pitch Roadmap
  // ----------------------------------------------------------
  {
    id: 'lesson-12',
    num: 'Lesson 12',
    title: '聽力訓練與聽歌配彈（Play by Ear）入門路線',
    subtitle: '不需要天生的絕對音感——靠可訓練的「相對音感＋樂理邏輯」一步步聽出旋律與和弦',
    quizTopic: 'ear',
    tryOnPiano: {
      title: '在鋼琴上挑戰第一步：任選一首很熟的歌，不看譜只用左手單指找出前 4 小節的低音 Bass',
      hint: '把注意力放在音樂最底層的低音線，逐小節在鍵盤低音區比對，只要成功抓出 4 個根音，就已經跨出聽歌配彈最關鍵的一步！',
      chord: 'Fmaj7'
    },
    sections: [
      {
        heading: '1. 打破迷思：聽歌即彈靠的不是「絕對音感」，而是「相對音感」',
        body: `
          <p>許多人以為要做到「聽到一首歌就自己彈出來」，必須從小擁有<strong>絕對音感（Perfect Pitch）</strong>——即隨便敲一個鍵就能瞬間報出它是 F# 的天賦。</p>
          <p>事實上，絕大多數能即興配彈的現代鋼琴手，靠的都是<strong>成年後依然完全可以訓練出來的「相對音感（Relative Pitch）」</strong>：也就是聽出「這兩個音隔了多遠」、「這個和弦聽起來是明亮、憂鬱還是夢幻」，再結合我們前面學過的<strong>調性與順階級數</strong>推算出來！</p>
        `
      },
      {
        heading: '2. 初學者做得到的三步驟練習路線',
        body: `
          <ol class="lesson-list">
            <li><strong>第一步｜先訓練分辨和弦「情緒色彩」（每週 5 分鐘）</strong>：
              不必急著猜出音名，先讓耳朵能區分 <code>Major</code>（陽光安定）、<code>Minor</code>（溫柔微暗）、<code>maj7</code>（夢幻開闊）、<code>7</code>（強烈推進）、<code>sus4</code>（懸浮蓄力）與 <code>m6 / m7b5</code>（酸甜揪心）。可以直接用本工具的「⚡ 複習 → 🎧 聽力辨認」循序漸進練習！
            </li>
            <li><strong>第二步｜先聽最底層的 Bass 低音，再套用順階規律猜和弦</strong>：
              找一首你非常熟的歌，先專心聽最底層的低音（通常是每小節換一次的根音）。只要在鋼琴上找出主音（最有「回家感」的 Do），確認低音走的是哪幾個級數（例如 <code>4 → 5 → 3 → 6</code> 或 <code>1 → 5 → 6 → 4</code>），因為大調順階和弦的性質固定（1,4,5 大；2,3,6 小），你立刻就能猜中八成以上的正確和弦！
            </li>
            <li><strong>第三步｜用調性黑鍵形狀排除 5 個錯鍵，右手找旋律快三倍</strong>：
              確認歌曲屬於哪個調（例如 G 大調）後，旋律 95% 以上都只會落在該調的 7 個音裡。大腦立刻把其餘 5 個調外鍵「灰化排除」，從 12 選 1 瞬間縮小為 7 選 1！
            </li>
          </ol>
        `,
        diagram: 'play-by-ear-filter'
      },
      {
        heading: '3. 立即體驗：同根音（C4）六種和弦色彩聽覺對比',
        body: `
          <p>建議戴上耳機或連接鋼琴喇叭，依序點按以下 6 種同根音的和弦，閉上眼睛專注體會每一種情緒的細微差異：</p>
        `,
        demo: { type: 'chord-compare', root: 'C', chords: ['C', 'Cm', 'Cmaj7', 'C7', 'Csus4', 'Cm6'] }
      }
    ]
  }
];

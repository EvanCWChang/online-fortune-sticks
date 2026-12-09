# 心誠解籤亭 · Online Fortune Sticks

[繁體中文](#繁體中文) · [English](#english)

[![原創雙語籤卡預覽 / Preview of an original bilingual fortune slip](preview.png)](https://evancwchang.github.io/online-fortune-sticks/)

## 繁體中文

抽一首原創籤詩，讀一段白話解讀，帶走一個今天做得到的小行動。可以直接抽，也可以寫下心事，按主題和當下需要的方向選籤。網頁提供繁體中文與英文，免登入即可試玩。

**[立即試玩](https://evancwchang.github.io/online-fortune-sticks/)** · [看一張範例籤](https://evancwchang.github.io/online-fortune-sticks/?slip=door&lang=zh-Hant) · [下載完整牌組 JSON](https://evancwchang.github.io/online-fortune-sticks/deck.json)

### 怎麼抽籤

1. 選「想安心一下」、「想開始行動」或「想換個角度」。想從整副牌抽取時，保留「讓籤給我驚喜」與「不限主題」。
2. 選擇和心事最接近的主題。問題可以留空。若辨識出多個問題，先選要問的那一件，系統會依選定的問題切換到對應主題。
3. 閱讀籤詩與解讀，再展開「今天能做的一步」。可以存下一個行動供下次回看，也可以再抽一支。
4. 想把籤送給朋友時，可複製同一張籤的連結，或預覽並下載 PNG。切換語言會保留當前的籤卡，英文介面也可以展開中文原詩。

### 抽籤邏輯

1. **先篩選籤池。** 依主題和方向找出符合條件的籤卡。兩項都不限時，100 張都可以抽到。
2. **優先抽沒見過的籤。** 瀏覽器會記錄已抽過的籤卡 ID，並從這次籤池中尚未出現的卡隨機抽一張。切換主題或方向時，會沿用同一份抽籤紀錄。
3. **籤池抽完就重新洗籤。** 只重設目前籤池的已抽紀錄。有其他候選卡時，會排除上一張。即使輸入同一句問題，也會重新抽一張。

### 100 張原創雙語籤卡

每張籤有固定 ID，包含籤名、原創籤詩、解讀與一個可執行的小行動。例如〈門縫有光〉用門縫透進的光來談猶豫，邀請你各寫一項「我想離開什麼」和「我想走向什麼」，把決定留給自己。

| 主題 | 張數 | 內容方向 |
| --- | ---: | --- |
| 整體方向 | 23 | 選擇、重新開始與釐清下一步 |
| 感情 | 15 | 溝通、界線與理解彼此的感受 |
| 工作與學業 | 18 | 卡關、練習、工作選項與下一個里程碑 |
| 人際關係 | 14 | 友誼、合作、誤會與求助 |
| 財務 | 13 | 記帳、比較費用與檢視自己的需要 |
| 身心 | 17 | 休息、照顧自己與調整步調 |

每張籤也有一個方向標籤：安心、行動或換個角度。

### 內容、AI 與隱私

- 籤卡鼓勵反思和自主行動。辨識到危機或用藥問題時，頁面會先顯示確認或支持訊息。
- 站內解籤使用內建的雙語文案。想再問 AI 時，可自行複製解籤提示詞到選擇的服務。提示詞包含你在本站輸入的原文，貼上前可以先檢查。
- 問事與抽籤在瀏覽器內處理。瀏覽器會保存語言、抽籤進度與你主動保存的籤卡。分享連結只包含籤卡 ID 和語言，PNG 使用牌卡本身的詩文和行動。

### 本機試玩與開發

複製儲存庫後，用瀏覽器開啟 [index.html](index.html)。網站使用 HTML、CSS 和 JavaScript，GitHub Pages 從 `main` 分支的根目錄發布。

下載的 [deck.json](deck.json) 包含資料格式版本及牌卡清單。每張卡有固定的 `id`、主題 `topic`、方向 `mood`，以及 `zh-Hant` 和 `en` 兩份內容，各自包含籤名 `title`、籤詩 `poem`、解讀 `reflection` 和行動 `action`。

```js
const url = 'https://evancwchang.github.io/online-fortune-sticks/deck.json';
const { cards } = await fetch(url).then(response => response.json());
const sample = cards.find(card => card.id === 'door');
console.log(sample['zh-Hant'].title, sample['zh-Hant'].action);
```

原始籤卡在 [cards.js](cards.js)，擴充籤卡在 [card-library.js](card-library.js)。編輯後執行 `node scripts/export-deck.mjs` 重新產生 JSON。執行 `node scripts/export-deck.mjs --check` 可檢查雙語欄位、ID、分類覆蓋率及 JSON 是否與來源一致。

歡迎協助校對翻譯、改善無障礙操作或投稿原創籤卡。 [貢獻指南](CONTRIBUTING.md)

## English

Draw an original fortune poem, read a plain-language interpretation, and leave with one small action you can take today. Draw right away or write down what is on your mind and filter by topic and the kind of guidance you want. The site is available in Traditional Chinese and English with no sign-in required.

**[Play now](https://evancwchang.github.io/online-fortune-sticks/)** · [Open a sample slip](https://evancwchang.github.io/online-fortune-sticks/?slip=door&lang=en) · [Download the complete deck JSON](https://evancwchang.github.io/online-fortune-sticks/deck.json)

### How to draw a slip

1. Choose “A moment of calm,” “A little momentum,” or “A fresh perspective.” To draw from the whole deck, keep “Surprise me” and “Any topic.”
2. Choose the topic closest to what is on your mind. You can leave the question blank. If the page detects multiple questions, choose one and it will switch to the matching topic.
3. Read the poem and interpretation, then open “One thing you can do today.” Save one action to revisit later, or draw another slip.
4. To send a slip to a friend, copy the link to that same card or preview and download a PNG. Switching languages keeps the current slip in place. The English interface also lets you expand the original Chinese poem.

### How the draw works

1. **Filter the deck first.** The selected topic and direction determine which cards can be drawn. Leave both filters open and all 100 cards are eligible.
2. **Draw unseen cards first.** The browser remembers which card IDs you have drawn and picks randomly from the unseen cards in the current pool. Your draw history carries over when you change topics or directions.
3. **Reshuffle when the pool is empty.** Only draw history for the current pool is reset. If another candidate is available, the last card is excluded. Repeating the same question still starts a new draw.

### 100 original bilingual fortune cards

Each card has a stable ID, a title, an original poem, an interpretation, and a practical action. For example, *Light Under the Door* uses a sliver of light to explore hesitation. It invites you to write one item under “What I want to leave” and one under “What I want to move toward,” leaving the decision to you.

| Topic | Cards | Focus |
| --- | ---: | --- |
| General guidance | 23 | Making choices, starting again, and clarifying the next step |
| Love | 15 | Communication, boundaries, and understanding each other’s feelings |
| Work and study | 18 | Getting unstuck, practicing, comparing job options, and reaching the next milestone |
| Relationships | 14 | Friendship, cooperation, misunderstandings, and asking for help |
| Finances | 13 | Tracking expenses, comparing costs, and reviewing your needs |
| Wellbeing | 17 | Rest, self-care, and finding a sustainable pace |

Every card also has one direction tag: calm, momentum, or fresh perspective.

### Readings, AI, and privacy

- The cards encourage reflection and leave decisions to you. When the site recognizes a crisis-related or medication question, it first shows a check-in or a supportive message.
- The site displays built-in bilingual interpretations. For an AI follow-up, you can copy an interpretation prompt to a service of your choice. The prompt includes the original text you entered, so you can review it before pasting.
- Questions and draws are processed in the browser. Your browser stores language preference, draw progress, and the slip you choose to save. Share links contain only the card ID and language, and PNGs use the card’s own poem and action.

### Run and develop locally

Clone the repository and open [index.html](index.html) in a browser. The site uses HTML, CSS, and JavaScript. GitHub Pages publishes from the root of the `main` branch.

The downloadable [deck.json](deck.json) contains a schema version and a list of cards. Each card has a stable `id`, a `topic`, a direction in `mood`, and `zh-Hant` and `en` records with `title`, `poem`, `reflection`, and `action`.

```js
const url = 'https://evancwchang.github.io/online-fortune-sticks/deck.json';
const { cards } = await fetch(url).then(response => response.json());
const sample = cards.find(card => card.id === 'door');
console.log(sample.en.title, sample.en.action);
```

The original cards live in [cards.js](cards.js), and the expanded collection lives in [card-library.js](card-library.js). After editing, run `node scripts/export-deck.mjs` to regenerate the JSON. Run `node scripts/export-deck.mjs --check` to check bilingual fields, IDs, category coverage, and whether the JSON matches the source.

Translation review, accessibility improvements, and original card submissions are welcome. [Contribution guide](CONTRIBUTING.md)

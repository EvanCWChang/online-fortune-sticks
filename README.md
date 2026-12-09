# 心誠解籤亭 · Online Fortune Sticks

抽一首原創籤詩，讀一段白話解讀，帶走一個今天做得到的小行動。可以直接抽，也可以寫下心事，按主題和當下需要的方向選籤。網頁提供繁體中文與英文，免登入即可試玩。

**[立即試玩 · Play now](https://evancwchang.github.io/online-fortune-sticks/)** · [看一張範例籤 · Sample slip](https://evancwchang.github.io/online-fortune-sticks/?slip=door&lang=en) · [下載完整牌組 · Deck JSON](https://evancwchang.github.io/online-fortune-sticks/deck.json)

[![線上抽籤與原創雙語籤卡預覽](preview.png)](https://evancwchang.github.io/online-fortune-sticks/)

## 怎麼抽籤

1. 選「想安心一下」、「想開始行動」或「想換個角度」。想從整副牌抽取時，保留預設的「讓籤給我驚喜」與「不限主題」。
2. 選擇和心事最接近的主題。想寫就寫，也可以留空。若辨識出多個問題，先選要問的那一件，再從對應主題抽籤。
3. 閱讀籤詩與籤意，展開「今天能做的一步」。可以保存一個行動供下次回看，也可以再抽一支。
4. 想送給朋友時，可複製同一張籤的連結，或預覽並下載 PNG。切換語言會保留當前的籤卡，英文版可以展開中文原詩。

## 100 張原創雙語籤卡

每張籤有固定 ID，包含籤名、原創籤詩、解讀與一個可執行的小行動。例如〈門縫有光〉用門縫透進的光來談猶豫，邀請你各寫一項「我想離開什麼」和「我想走向什麼」，把決定留給自己。

| 主題 | 張數 | 內容方向 |
| --- | ---: | --- |
| 整體方向 | 23 | 選擇、重新開始與釐清下一步 |
| 感情 | 15 | 溝通、界線與對彼此感受的理解 |
| 工作與學業 | 18 | 卡關、練習、工作選項與下一個里程碑 |
| 人際關係 | 14 | 友誼、合作、誤會與求助 |
| 財務 | 13 | 記帳、比較費用與檢視自己的需要 |
| 身心 | 17 | 休息、照顧自己與調整步調 |

每張籤同時屬於安心、行動或換個角度。選定的範圍會優先抽未出現的籤，抽完後重新洗籤，兩次連抽會避開同一張。

## 內容、AI 與隱私

- 籤卡鼓勵反思和自主行動。遇到可辨識的危機或用藥問題，會先顯示確認或支持訊息。
- 網頁解籤由內建的雙語文案呈現。若想再問 AI，可自行複製解籤提示詞到選擇的服務。提示詞會帶有你在本站輸入的原文，貼上前可以先檢查。
- 問事與抽籤在瀏覽器處理。瀏覽器儲存語言、抽籤進度，以及你主動保存的籤卡。分享連結只帶籤卡 ID 與語言，PNG 採用牌卡本身的詩文和行動。

## English overview

**Online Fortune Sticks** is a browser-based experience with 100 original fortune cards in Traditional Chinese and English. Choose a topic and a direction, add a question if you like, then draw a poem with a reflection and one practical next step. The six topics are general guidance, love, work and study, relationships, finances, and wellbeing. The three directions are calm, momentum, and perspective.

You can switch languages mid-reading, view the original Chinese poem, save one next step in your browser, share a link to the same card, or download a PNG. The site uses built-in readings. An optional AI interpretation prompt can be copied to a service you choose.

## 本機試玩與開發 · Run and develop locally

Clone the repository and open [index.html](index.html) in a browser. The site uses HTML, CSS and JavaScript. GitHub Pages publishes from the root of the main branch.

The downloadable [deck.json](deck.json) has a schema version and an array of cards. Each card includes a stable `id`, a `topic`, a `mood`, and `zh-Hant` and `en` records with `title`, `poem`, `reflection`, and `action`.

```js
const url = 'https://evancwchang.github.io/online-fortune-sticks/deck.json';
const { cards } = await fetch(url).then(response => response.json());
const sample = cards.find(card => card.id === 'door');
console.log(sample.en.title, sample['zh-Hant'].action);
```

The original cards live in [cards.js](cards.js), and the expanded collection lives in [card-library.js](card-library.js). After editing a card, regenerate the export with `node scripts/export-deck.mjs`. Run `node scripts/export-deck.mjs --check` to check the bilingual fields, stable IDs, topic and direction coverage, and JSON synchronization.

See [CONTRIBUTING.md](CONTRIBUTING.md) for translation, accessibility and original card contributions.

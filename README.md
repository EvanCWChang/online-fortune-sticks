# 心誠解籤亭 Xin Qian · Online Fortune Sticks

**Draw an original Chinese fortune slip. Leave with one small step you can take today.**

線上抽籤、求籤與解籤。可直接抽籤，或選一個方向、寫下心事，再帶走一個今天做得到的小行動。

**[立即試玩 · Play now](https://evancwchang.github.io/online-fortune-sticks/)** · [看一張範例籤 · Open a sample](https://evancwchang.github.io/online-fortune-sticks/?slip=door&lang=en) · [下載雙語牌組 · Download deck](https://evancwchang.github.io/online-fortune-sticks/deck.json)

[![Xin Qian with a sample fortune slip titled Light Under the Door](preview.png)](https://evancwchang.github.io/online-fortune-sticks/)

100 original bilingual cards · Runs in your browser · Optional AI interpretation prompts
## 設計理念

- **繁體中文／English**：用頁首的語言選單切換。切換時保留心事原文、目前的操作步驟與已抽到的籤。英文籤卡也可展開中文原詩。
- **每次新抽都換籤**：100 張雙語籤卡依安心、行動與換個角度三種方向，以及整體方向、感情、工作與學業、人際、財務和身心六個主題分類。所選方向與主題會先抽完未見過的籤，再重新洗籤，兩次連抽不會出現同一張。
- **從一件心事開始**：選整體方向、感情、工作與學業、人際、財務或身心。辨識到多件事時，可先選其中一件。
- **解籤方式**：揭籤後可展開一個今天做得到的小行動，或把它留在這個瀏覽器，日後回看。今日開運提示亦可展開。籤卡可以下載圖片或複製連結，分享內容不含心事原文。可另行複製目前語系的 AI 解籤提示詞，貼到自己選擇的 AI 服務。
- **本機處理**：頁面在瀏覽器內處理問題，並在本機保存語言偏好與抽籤進度。碰到可辨識的危機或用藥疑問時，先顯示確認或支持訊息。

## English overview

**Xin Qian is a browser-based fortune stick drawing experience in Traditional Chinese and English.** Pick a topic, optionally describe what is on your mind, and draw an original Chinese fortune poem. Read a reflection, one practical next step, and a daily fortune hint.

Use the language menu at any stage. Switching languages keeps your current question and slip in place. The English reading includes an option to view the original Chinese poem.

There are 100 bilingual slips, organized into three directions and six topics. You see each slip matching your chosen direction and topic before it reshuffles, with no immediate repeats. Reveal one practical action and save it in this browser to revisit later. The site provides built-in readings and an optional AI prompt you can copy to a service of your choice.

## 本機試玩 · Run locally

Clone the repository and open [index.html](index.html) in a browser. The project uses HTML, CSS and JavaScript. GitHub Pages publishes from the root of the main branch.

## 使用牌組 · Use the deck

[deck.json](deck.json) contains a schema version and a list of cards. Each card has a stable `id`, a `mood` (`calm`, `action`, or `perspective`), a `topic` (`general`, `love`, `work`, `people`, `finance`, or `wellbeing`), and `zh-Hant` and `en` objects with `title`, `poem`, `reflection`, and `action`.

```js
const url = 'https://evancwchang.github.io/online-fortune-sticks/deck.json';
const { cards } = await fetch(url).then(response => response.json());
const sample = cards.find(card => card.id === 'door');
console.log(sample.en.title, sample['zh-Hant'].action);
```

Read [CONTRIBUTING.md](CONTRIBUTING.md) for translation, accessibility, and original slip contributions.

# 貢獻指南 · Contributing

歡迎回報英文籤詩不自然的地方、手機或鍵盤操作問題，以及投稿原創籤卡。回報時請使用虛構心事。

1. For a first contribution, proofread one English card, reproduce a keyboard issue, or propose one original bilingual card.
2. Fork the repo and open `index.html` locally to try changes.
3. Edit the original cards in `cards.js` and the expanded collection in `card-library.js`. Tag each card with one topic and one direction. Keep existing IDs stable. Run `node scripts/export-deck.mjs` and commit the updated `deck.json`.
4. Use `node scripts/export-deck.mjs --check` before filing a PR. Include reproduction steps or a screenshot when relevant.

A useful card has a concrete image, a grounded reflection, and an action that a reader can start within ten minutes.

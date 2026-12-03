# Tiny Spreadsheet Formula Engine

A tiny spreadsheet evaluator in TypeScript: formulas, ranges, dates and errors per the make.fun spec. 801/801 cells on the practice set.

## Buy it as a Skill

This engine is also packaged as a paid Skill on Alipay SkillPay — **Spreadsheet 公式引擎**: batch-compute spreadsheet formulas without an Excel environment. Feed it a TSV cell table or a CSV grid, get back the computed value of every formula cell (17 functions: SUM, AVERAGE, MIN, MAX, COUNT, IF, VLOOKUP, INDEX, MATCH, CONCAT, LEFT, RIGHT, LEN, DATE, YEAR, MONTH, DAY).

- Product page: https://skillpay.alipay.com/shelf/product?productId=P0806000216815990&merchantId=2088032313799395
- Subscription ¥9.9/month with 5 free trial uses. Works with Cursor, Codex, Claude, WorkBuddy, Qoder, Trae, Kimi Code, Hermes, OpenClaw.

## Code

`main.ts` is the engine (TypeScript, no dependencies). It reads `/input` and writes `/output` per the make.fun bounty spec.

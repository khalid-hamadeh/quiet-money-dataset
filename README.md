# The Quiet Money Report — US Small-Business Funding Dataset 2026

**484 US small-business funding programs, each with a Quiet Money Score measuring realistic reward vs. effort and competition. Released under CC BY 4.0.**

Homepage: https://grantcompass.co/quiet-money-report
Free funding matcher: https://grantcompass.co/match

---

## What this dataset is

GrantCompass mapped 484 federal, state, and private US funding programs available to small businesses — grants, tax credits, forgivable loans, CDFIs, SBA programs, and accelerators. For each program we collected core directory fields plus GrantCompass's own per-program ratings (competition level, estimated application hours, accessibility score) drawn from official federal, state, and agency documentation — all included in this release.

We then computed a **Quiet Money Score** for the 309 active programs with sufficient data, ranking them by how well they balance a realistic reward against the effort and competition required to obtain it. **The score is fully reproducible from this dataset** — we publish all four inputs (realistic reward, competition, effort, accessibility) alongside the open formula documented below.

Catalog generated: 2026-06-09  
Active programs: 458 of 484  
Scored programs (Quiet Money Score): 309

---

## Quiet Money Score — formula

```
Quiet Money Score = 100 × (
  0.40 × reward_percentile     +
  0.25 × competition_percentile +
  0.20 × effort_percentile     +
  0.15 × accessibility_percentile
)
```

All four sub-scores are **percentile ranks** computed across the 309 scorable active programs, so the score is always 0–100 (higher = better).

### Sub-score definitions

| Sub-score | Source field | Direction |
|---|---|---|
| `reward_percentile` | `log(realisticAmountMax)` — log of the realistic max award | Higher reward → higher percentile |
| `competition_percentile` | `competitiveness` (integer 1–5, 5 = most competitive) | Lower competition → higher percentile |
| `effort_percentile` | `estimatedApplicationHours` | Fewer hours → higher percentile |
| `accessibility_percentile` | `accessibilityScore` (0–10) | More accessible → higher percentile |

> **Note:** all four inputs — `realisticAmountMax`, `competitiveness`, `estimatedApplicationHours`, and `accessibilityScore` — are **included** in this dataset, so you can recompute every `quietMoneyScore` yourself. What's withheld is the *product*: approval-odds detail, application playbooks, eligible-expense breakdowns, insider tips, and the matching engine.

### Eligibility for scoring

A program is scorable if **all four** of the following are present and non-null:
- `realisticAmountMax` (or `amountMax`) ≥ $25,000
- `competitiveness` (integer)
- `estimatedApplicationHours` (number)
- `accessibilityScore` (number)

Programs below the $25,000 reward floor are excluded to avoid inflating the score with micro-grants that represent very little absolute value.

### Interpreting the score

- **Score 80–100**: High realistic reward, low competition, relatively quick to apply, and broadly accessible. These are the "quiet money" programs the report is named for.
- **Score 50–79**: Good value but some friction — either more competitive, more hours, or narrower eligibility.
- **Score 0–49**: Below-median on multiple dimensions; not necessarily bad, but requires significant effort or faces stiff competition.

---

## Field dictionary

| Field | Type | Description |
|---|---|---|
| `id` | integer | GrantCompass internal program ID (stable; use for cross-referencing) |
| `title` | string | Official program name |
| `organization` | string | Administering agency or funder |
| `level` | string | `federal`, `state`, `municipal`, `private`, or `foundation` |
| `states` | string | Pipe-separated state abbreviations, or `all` for nationwide programs |
| `fundingType` | string | `grant`, `tax-credit`, `loan`, `forgivable-loan`, `program`, or `award` |
| `industries` | string | Pipe-separated eligible industries (e.g. `technology\|manufacturing`) |
| `amountDisplay` | string | Human-readable funding range or description |
| `amountMin` | number | Minimum funding amount in USD (empty if not specified) |
| `amountMax` | number | Maximum funding amount in USD (empty if not specified) |
| `shortSummary` | string | One-sentence program summary |
| `url` | string | Official program or application page URL |
| `deadline` | string | Deadline description (often "Rolling" or cycle description) |
| `programStatus` | string | `active`, `between-intakes`, `upcoming`, `paused`, or `closed` |
| `sourceUrl` | string | Canonical GrantCompass program page with full eligibility and how-to-apply detail |
| `realisticAmountMax` | number | Realistic upper-end award for a typical small business — the reward input to the score (empty if unknown) |
| `competitiveness` | integer | Competition rating 1–5 (5 = most competitive) — a Quiet Money Score input |
| `estimatedApplicationHours` | number | Estimated hours to prepare a typical application — a score input (occasionally a string range like "200-350", treated as missing for scoring) |
| `accessibilityScore` | integer | How broadly accessible the program is, 0–10 (10 = most accessible) — a score input |
| `quietMoneyScore` | number | 0–100 Quiet Money Score (empty if the program is not scorable — e.g. closed programs, or active programs missing a required input — see formula above) |
| `license` | string | Always `CC BY 4.0 — grantcompass.co` |

---

## Provenance

This dataset is produced from the GrantCompass US catalog, an independently maintained database of US small-business funding programs verified from official federal, state, and agency sources. GrantCompass is independent and not affiliated with any government agency or funding program.

Analysis date: 2026-06-09  
Source: https://grantcompass.co  
Reproducible scoring: the open formula ships in this repository as `quiet-money-score.js`. Run `node reproduce.js` to recompute every published `quietMoneyScore` from the four input fields in this dataset and verify they match (309/309).

Funding amounts, deadlines, and program status change. Always verify current details on the official program page linked in `sourceUrl` and `url` before applying.

---

## License

This dataset is released under the **Creative Commons Attribution 4.0 International (CC BY 4.0)** license.

You are free to:
- **Share** — copy and redistribute in any medium or format
- **Adapt** — remix, transform, and build upon the material for any purpose, including commercially

Under the following terms:
- **Attribution** — You must give appropriate credit, provide a link to the license, and indicate if changes were made. Credit format: "GrantCompass US Quiet Money Dataset, grantcompass.co, CC BY 4.0"

Full license text: https://creativecommons.org/licenses/by/4.0/legalcode

---

## Citation

If you use this dataset in research, journalism, or a data product, please cite:

> GrantCompass. *The Quiet Money Report: US Small-Business Funding Dataset 2026.* grantcompass.co. June 2026. CC BY 4.0. https://grantcompass.co/quiet-money-report

---

## Files

| File | Description |
|---|---|
| `quiet-money-dataset.csv` | Full dataset in CSV format |
| `quiet-money-dataset.json` | Full dataset in JSON format |
| `quiet-money-score.js` | The open Quiet Money Score formula (CommonJS module) |
| `reproduce.js` | Recomputes every published score from the open data — `node reproduce.js` |
| `README.md` | This file |
| `LICENSE` | CC BY 4.0 license |

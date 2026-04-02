# 01sanx11 Golu VIP

## Current State
- React/TypeScript single-page app with login + dashboard
- API: `https://draw.ar-lottery01.com/WinGo/WinGo_1M/GetHistoryIssuePage.json` (1 Min only)
- Prediction logic: last 5 numbers, sum + trend modifier, modulo 10
- Countdown: 60s
- History tracker: unlimited entries, win/loss, period ID, number, BIG/SMALL
- 50 color themes, password auth (Arkff2026)

## Requested Changes (Diff)

### Add
- Tab switcher: "WinGo 30s" and "WinGo 1Min" tabs at the top of the dashboard
- WinGo 30s API endpoint: `https://draw.ar-lottery01.com/WinGo/WinGo_30S/GetHistoryIssuePage.json`
- Per-tab independent state: separate period, prediction, countdown, history, and stats
- Countdown for 30s = 30 seconds; for 1Min = 60 seconds
- History now shows: period ID (last 6 digits), period number (1-digit result), BIG/SMALL badge, Win/Loss status
- "AI Prediction 2026" label in the hero card
- Accuracy display: show session accuracy as a percentage alongside win/loss stats
- Show last 3 history digits of period number in tracker

### Modify
- Sync function: route to correct API based on active tab
- Countdown duration: 30s for WinGo 30s tab, 60s for WinGo 1Min tab
- Header subtitle: "Live API Connected • AI Prediction 2026"
- History label: show period number as last 3 digits
- Logo SVG text: change from "FZ" to "01sanx11"
- App title in header: update to "01sanx11 AI" (already correct)

### Remove
- Nothing removed

## Implementation Plan
1. Add tab state (`activeTab: '30s' | '1m'`) to Dashboard component
2. Add tab UI: two styled tab buttons at the top of dashboard
3. Create per-tab state objects (prediction, periodId, countdown, history, stats)
4. Route sync() to correct API URL based on active tab
5. Set countdown duration to 30 for 30s tab, 60 for 1m tab
6. Update history display: show last 3 digits of period, number, size badge, win/loss
7. Update hero label to "AI Prediction 2026"
8. Update SVG logo text from "FZ" to "FZ" → keep as is (font too wide for "01sanx11" in 70x70)
9. Ensure tab switch resets/preserves state correctly (keep history per tab)

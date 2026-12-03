# Faiz SMC: research notes, batch A (13 videos)

Source: auto-caption transcripts, `tr/transcript-<id>.txt`. Obvious term errors normalised (Mentor Q / Quinn AI, Deep Charts, GEX, HVL); numbers as captioned. `[ID MM:SS]` = citation. All performance figures are self-reported and unverified. Promo/affiliate links for Mentor Q, Deep Charts and a Discord recur throughout.

## 1. Shared framework: gamma regime and levels

- Instrument: NQ [cb5TRwtA7K8 00:17 also MNQ]; NQ native options levels preferred over QQQ/SPX [OG_yiJIsqf0 02:22].
- Step 1 is always regime: Mentor Q intraday summary / regime for NQ [UPswlMU2XlE 05:37; dUE3ujzF78A 02:01; F5peRxnZKM8 00:44].
- Intraday regime preferred over end-of-day [28uyOe6_xwM 03:16]; updates every 5 minutes [28uyOe6_xwM 08:18].
- HVL = gamma flip: above = positive, below = negative [2wGsjOLDFSQ 12:17; cb5TRwtA7K8 05:57; Un8b3Zlb5kA 16:04]. HVL 0DTE also used [AivXB-fG_3w 07:33; 28uyOe6_xwM 08:46].
- Positive regime: mean reversion, dealers hedge against price, breakouts fail [dUE3ujzF78A 02:53; 28uyOe6_xwM 01:57].
- Negative regime: breakouts, volatility, dealers hedge with price [dUE3ujzF78A 04:43; F5peRxnZKM8 03:27].
- Levels reactive mainly after 9:30 NY; usable but weaker in London/Asia [2wGsjOLDFSQ 01:05]. First touch after open is strongest [UPswlMU2XlE 16:47; OG_yiJIsqf0 03:50].
- Level selection (net GEX view): green = positive-gamma (expect reversal/hold), red = negative-gamma (expect break) [OG_yiJIsqf0 04:23-04:57; cb5TRwtA7K8 02:09-02:59]. Mark strongest levels near price before open; examples called big: 483K, 1.1M, 307K, 290K; avoid small: 152, 224, ~70 [OG_yiJIsqf0 04:57-05:11]. 224K usable as break-even zone [OG_yiJIsqf0 06:16].
- Negative regime: only breakout the red levels; green levels stay reversal candidates [OG_yiJIsqf0 09:10, 09:47]. Reversal there: tap positive level, then break of a negative level "inject fuel" [OG_yiJIsqf0 10:25].
- Pinning: strong positive levels close together with open between = chop, no headroom; use the outer level above/below [OG_yiJIsqf0 17:27-18:05].
- Call resistance = strongest wall; can reverse even in negative regime if buyers trapped and sellers step in [2wGsjOLDFSQ 06:11-06:49].
- Probabilities asserted (no data shown): ~80% put support gets bought in positive regime [F5peRxnZKM8 01:31]; 80% consolidation in positive regime [dUE3ujzF78A 04:29]; 70% call resistance holds in positive regime [cb5TRwtA7K8 11:29].

## 2. Order flow definitions and tool settings

- Platform: Deep Charts (ATAS or other acceptable [AivXB-fG_3w 04:04]). Indicator: Big Trades / Deep Trades (Volume section; same thing) [F5peRxnZKM8 08:00].
- Absorption: aggressive volume at a level with no follow-through [cb5TRwtA7K8 09:26; Un8b3Zlb5kA 10:43].
- Body vs wick rule: aggressors must be in candle body in trade direction; in wick = rejected/absorbed, skip [dUE3ujzF78A 10:43-11:28; AivXB-fG_3w 05:47-06:15; 28uyOe6_xwM 05:19-05:48].
- Opposite aggressors in body of a candle closing against them = absorbed, confirms [AivXB-fG_3w 06:42-07:08; Un8b3Zlb5kA 13:09].
- Opposing aggressors in wick at breakout (e.g. 32 sell contracts) = invalid [AivXB-fG_3w 06:15-06:42].
- Big Trades filter by video:

| Video | Minimum filter | Plot |
|---|---|---|
| dUE3ujzF78A [09:55, 14:55, 15:08] | ~55 (or 50); 35 only if very aggressive | text, opacity 80, bid red |
| F5peRxnZKM8 [08:12] | 49 | text, opacity 80, ask green, bid red |
| HKxBxqOW1dg [00:24] | "make this 49" because low volume expected (context implies filter) | |
| 2wGsjOLDFSQ [11:24] | 35 or 45 | |
| AivXB-fG_3w [08:10] | 49 | text, opacity 80 |
| OG_yiJIsqf0 [12:59] | captioned "55-minute threshold" (minimum 55) | text |
| cb5TRwtA7K8 [08:41] | 39 that day, volume dependent | circle + text |
| 28uyOe6_xwM [04:54, 10:51, 14:02] | 50 or 55 normal; 40 on Monday/holiday/pre-news/low volume | text, opacity 80 |
| OCWom8smCHM [01:28-01:51] | ~25 / 20 minimum, low volume | |
| Un8b3Zlb5kA [08:27] | 45, volume dependent | text |

- Imbalance tracker: confluence [2wGsjOLDFSQ 11:37; Un8b3Zlb5kA 08:53]; setting captioned "303" [OG_yiJIsqf0 13:12]. Green line in bullish body = aggression / reversal chance [OG_yiJIsqf0 13:12]; imbalance in opposite-colour candle = not rewarded [Un8b3Zlb5kA 21:36].
- Second chart: 500 volume with "Deep MFT"/DPM effort zones (caption spelling varies), imbalance tracker, Deep Trades [Un8b3Zlb5kA 08:00-09:25; P3MdzTvYZ28 03:15]. Blue box = rewarded buyer effort, red = sellers; zones usable as retest entries and continuation entries until target hit [Un8b3Zlb5kA 10:54, 12:55, 14:19].
- CVD divergence (captioned "CBD") as seller-exhaustion confluence [HKxBxqOW1dg 10:42].
- ICT alternative to order flow: IFVG, market structure shift, order block, retest [UPswlMU2XlE 07:41, 11:58; OG_yiJIsqf0 00:44, 05:30, 16:52].

## 3. Setups

### 3.1 Overnight volume profile: failed auction (mean reversion)
- Profile: 18:00 to 9:29 NY, TradingView volume profile [UPswlMU2XlE 01:04-01:18; F5peRxnZKM8 04:46; cb5TRwtA7K8 00:33]. Value area ~70% [UPswlMU2XlE 02:37].
- Shapes: P = bullish bias, b = bearish, D = neutral and preferred for this setup [UPswlMU2XlE 01:36-02:52, 13:22].
- Conditions: positive regime (best with D shape; P can work) [UPswlMU2XlE 05:52, 07:17]; gamma level above VAH or below VAL (or nearly overlapping) [UPswlMU2XlE 06:31; cb5TRwtA7K8 03:46, 07:54].
- Trigger (short): after open, poke above VAH into gamma level, rejection, close back below VAH; 1m [UPswlMU2XlE 07:29-08:10]. Aggressive: 1m IFVG [UPswlMU2XlE 07:41]; or aggressive sellers / absorbed buyers at the level [UPswlMU2XlE 16:11-16:36]; or price inverting below breakout buyers (70/107 buys then 70/63 sells) [UPswlMU2XlE 17:38-17:49].
- Long mirror: tap level below VAL, close back above VAL [UPswlMU2XlE 08:54-09:21]. "A plus" long: take out VAL, tap gamma level, aggressive buying plus VAL reclaim [F5peRxnZKM8 05:44].
- Stop: above gamma level and the swing high [UPswlMU2XlE 08:10, 17:24].
- Targets: overnight POC (magnet), then VAL [UPswlMU2XlE 08:24-08:39]; far gamma level is the risky target [F5peRxnZKM8 05:55]. Example claimed 1:4 [UPswlMU2XlE 15:57-16:11].
- Max 1-2 trades/day [UPswlMU2XlE 18:01].
- Skipped longs without a gamma level below VAL [UPswlMU2XlE 19:54].

### 3.2 Overnight volume profile: breakout / acceptance
- Conditions: negative regime = "A plus" [UPswlMU2XlE 11:33]; stronger with P or b shape [UPswlMU2XlE 12:36]; avoid mostly in positive regime [UPswlMU2XlE 11:15, 19:29].
- Acceptance: consolidation / time and volume building beyond VAH [UPswlMU2XlE 09:34-10:09, 18:43].
- Entry: retest of VAH, or break of the consolidation with aggressive buyers [UPswlMU2XlE 11:33-11:58]; retest with sellers absorbed [UPswlMU2XlE 14:16]. Best: also break the gamma level above VAH, enter its retest [UPswlMU2XlE 14:29-14:43].
- Short version: break VAL and the gamma level below, retest, buyers absorbed, close below them [F5peRxnZKM8 06:07-06:33].
- Pre-market bias: time and volume built below overnight VAL = bearish [cb5TRwtA7K8 07:11-07:39, 13:43].
- Stop/target not separately specified.

### 3.3 Gamma level trade, positive regime
- Fade: tap level, absorption, opposing aggressors, close beyond them; target opposing gamma level [F5peRxnZKM8 01:46-02:43; 2wGsjOLDFSQ 01:58-02:37]. Slight overshoot right after open is acceptable [Un8b3Zlb5kA 09:57].
- Example long: absorbed sellers (112 + 48), then buyers (50 + 60), close above; stop below absorbed sellers; target next level [Un8b3Zlb5kA 10:08-11:22].
- Example short: close below gamma level required despite bearish imbalance; stop above absorbed buyers; 6R claimed [OG_yiJIsqf0 15:38-16:04].
- Stop: above gamma level or signal candle high [2wGsjOLDFSQ 11:50]; below absorbed sellers [OG_yiJIsqf0 13:49].
- Targets: next/opposing gamma level [OG_yiJIsqf0 06:04]; or 1:1.5 [2wGsjOLDFSQ 11:50; OG_yiJIsqf0 14:41].
- Flip-to-continuation: 5m or 15m close and hold beyond level (wait ~15 min), then retest with absorption [2wGsjOLDFSQ 02:52-03:31]; two 5m closes beyond [cb5TRwtA7K8 05:13-05:30]; consolidation / new balance beyond [OG_yiJIsqf0 03:24, 14:55].
- Once the plan level has paid, stop taking the same direction from it [Un8b3Zlb5kA 03:58].

### 3.4 Gamma level breakout, negative regime
- Retest version: candle closes beyond level, wait for retest, trapped counter-traders, close back beyond them; target next gamma level [F5peRxnZKM8 03:52-04:21].
- Break version: aggressive participation at the break; retest may never come [2wGsjOLDFSQ 05:03-06:11; OG_yiJIsqf0 08:42-09:10].
- 2m or 3m close for game-plan levels; example 386 sell contracts in bearish 3m candle [2wGsjOLDFSQ 08:31-09:40].
- Stop: keep very wide [2wGsjOLDFSQ 09:55]. Target next level or 1:1.5 to 1:2 [2wGsjOLDFSQ 09:40-10:09]; one trade, 1:1.5 [OG_yiJIsqf0 09:21].
- Continue until weekly high/low or significant level is taken [F5peRxnZKM8 04:21].
- Live F5 example: break of put support 28,000, retest, buyers in wick, short to next level, ~1.5R [F5peRxnZKM8 08:26-09:35].
- Continuation adds after HVL break: 159 and 146 sell contracts; entered before candle close once [cb5TRwtA7K8 10:23-10:55].
- Quinn plan variant: wait 20-30 (or 60) min after open; 29700 break "with volume", target put support 29500 [Un8b3Zlb5kA 16:34, 18:11-18:54, 20:47]. Entries on break, retest, red effort zones; 572 sell contracts cited [Un8b3Zlb5kA 21:13-23:00].

### 3.5 5-minute ORB with gamma + order flow ("bread and butter" [dUE3ujzF78A 00:36])
- Conditions: negative gamma only; do not trade in positive [dUE3ujzF78A 02:01-02:28; 28uyOe6_xwM 02:24]. Regime checked at moment of breakout [28uyOe6_xwM 08:18]. Exception: positive regime with acceptance and volume built beyond level [dUE3ujzF78A 04:00-04:29].
- Range: first 5m candle after 9:30 NY, high/low, colour irrelevant [dUE3ujzF78A 06:31-06:58; AivXB-fG_3w 02:44-03:25]. 5m chosen over 15/30m for volatility [dUE3ujzF78A 06:58-07:09].
- Entry TF: 1m (or 2m) [dUE3ujzF78A 07:22; 28uyOe6_xwM 01:30].
- Trigger: candle closes outside range with big trades in body in breakout direction [dUE3ujzF78A 07:44-08:00; AivXB-fG_3w 04:53-05:34]. Extra confluence: negative gamma level just beyond range, broken too [AivXB-fG_3w 04:38-04:53].
- Grading: first breakout candle with aggression = A+; later candle = B tier [dUE3ujzF78A 16:08-16:22].
- Failed first break: wait for close back inside, then a second break with body aggression [AivXB-fG_3w 06:01-06:15; 28uyOe6_xwM 05:48-06:02].
- Overextended breakout: wait for range retest, or limit at high-volume node on swing profile [dUE3ujzF78A 13:51-14:29, 15:22].
- Examples: sellers 66 and 77 in body [dUE3ujzF78A 10:43]; buyers 51 in one candle [AivXB-fG_3w 08:38]; 111 buyers absorbed in bearish candle [AivXB-fG_3w 09:53]; buyers 61 and 52 [28uyOe6_xwM 11:42]; 74 sells after retest [28uyOe6_xwM 16:35].
- Stops (several options): beyond range/candle low, "safe" [dUE3ujzF78A 08:00-08:12]; beyond aggressive candle [dUE3ujzF78A 11:57; AivXB-fG_3w 05:34, 09:04]; beyond the big trades, aggressive/experienced [28uyOe6_xwM 11:58-12:25]; beyond POC of the 5m opening-range fixed volume profile [dUE3ujzF78A 15:22-15:45; 28uyOe6_xwM 04:41-04:54]; beyond nearby absorbed opposite trades [28uyOe6_xwM 12:37].
- Targets: 1:2, 1:1.5 or a level [dUE3ujzF78A 08:24-08:44]; 1 to 1.5, "not looking for home runs" [AivXB-fG_3w 10:08]; 1:2 / 1:1.5 / even 1:1 [28uyOe6_xwM 06:33-07:14]; next gamma level; G3 draw, put support may bounce [28uyOe6_xwM 09:19-09:44]. Hindsight 1:10 example called not realistic [dUE3ujzF78A 11:57-12:10].
- Research claim: ORB "made twice the gains" of holding S&P, papers not named [28uyOe6_xwM 00:00-00:28].
- No Mentor Q: Claude can be asked for regime, less accurate [28uyOe6_xwM 16:09].

### 3.6 8:00 a.m. hourly candle sweep (1m scalp; no order flow or GEX needed)
- Mark high/low of 8:00 hourly candle [W4BSZMkAgf4 01:11-01:24] (time zone not stated in this video). Also nearest unfilled 1H FVG or swing high/low beyond it [W4BSZMkAgf4 01:39-01:52].
- Trigger on 1m after candle closes: sweep of 8am extreme plus 1H swing / into FVG, then displacement and market structure shift. Aggressive: enter on MSS. Safe: close back inside the swept 8am level, then breaker block retest [W4BSZMkAgf4 02:30-03:29, 04:53-05:30].
- Stop: beyond breaker; tighter using wick low; he uses candle bodies for breaker; widens too-tight stops [W4BSZMkAgf4 07:12, 07:57, 11:09-11:25].
- Target: opposite 8am extreme; at least 1:2, personally 1:2 [W4BSZMkAgf4 09:32, 11:37].
- Management: 50% (Fib) of 8am candle = break-even, partial, or full exit if already beyond 1:2 [W4BSZMkAgf4 03:29-03:48].
- Risk: 1% if entry after 9:30; 0.5% before 9:30 (open manipulation risk) [W4BSZMkAgf4 04:19-04:39].
- Optional: order-flow absorption for better RR; gamma levels beyond the 8am range [W4BSZMkAgf4 05:42-06:17].
- Claims: $700 in a day hook [W4BSZMkAgf4 00:00]; consistent "past 3 4 years" [W4BSZMkAgf4 00:52]; example 1:6 available [W4BSZMkAgf4 11:37].

### 3.7 Merged prior-day cash profile + gamma level (continuation bias)
- Previous New York session profile 9:30-16:00; merge days when value overlaps/consolidates [P3MdzTvYZ28 01:04-01:34].
- Bias: open above prior (merged) value = bullish [P3MdzTvYZ28 01:48; OCWom8smCHM 00:55-01:11].
- Key level: VAH aligned with G1 (29,200) and Quinn plan [P3MdzTvYZ28 00:34, 02:00-02:16].
- Trigger: retest, passive buyers reject sellers, bullish imbalance, effort zone, close above the aggressive sellers [P3MdzTvYZ28 02:33-03:29].
- Stop below absorbed sellers; target 1 to 1.5 [P3MdzTvYZ28 03:46].
- Losing instance: long near 29,600, positive regime, absorption at VWAP and below level, close above aggressors, stopped out [OCWom8smCHM 00:00, 01:51-02:20].

## 4. Daily game plan process
- Formats: "short at X / long at Y", with regime and HVL condition [OG_yiJIsqf0 00:15, 11:44]; indicator version updates 9:25 NY, includes break levels and timeframe [2wGsjOLDFSQ 08:00-08:31].
- Quinn AI (inside Mentor Q): paste prompt 10 min before open [Un8b3Zlb5kA 05:17]; prompt said to be in video description [P3MdzTvYZ28 04:47].
- Live plan example: short rejection at flip zone 28,600-28,660; long breakout above Tuesday high 28,445 to 500 on closes plus holding retest; buy dip at Tuesday value 28,265; 25-minute (as captioned) closes below 28,365 for shorts [HKxBxqOW1dg 00:01-03:22].
- Overlap of volume-profile and plan levels is the main filter [HKxBxqOW1dg 10:11-10:28; cb5TRwtA7K8 08:08].

## 5. Risk, management, prop firm rules

| Rule | Value | Cite |
|---|---|---|
| Risk per trade (8am model) | 1%; 0.5% pre-9:30 | [W4BSZMkAgf4 04:39] |
| Live risk | considered lower, chose 1%; 3 contracts | [HKxBxqOW1dg 05:36-05:58] |
| Max trades | 1-2/day (OVN profile) | [UPswlMU2XlE 18:01] |
| Negative regime | one trade, 1:1.5; prefer positive days | [OG_yiJIsqf0 09:21-09:34] |
| Stop for day | plan fails, done | [OCWom8smCHM 02:55] |
| Break-even | at reaction to opposing aggressive zone | [HKxBxqOW1dg 07:05-07:26] |
| Break-even caution | negative regime pullbacks often hit BE | [2wGsjOLDFSQ 04:17-04:39; OG_yiJIsqf0 07:52] |
| Early profit | 1:1 optional | [HKxBxqOW1dg 07:48] |
| Partials | at 8am 50% level | [W4BSZMkAgf4 03:48] |
| Prop firms | "base hits" because of consistency rules; personal account could hold longer | [F5peRxnZKM8 00:16-00:29, 09:35-09:51] |
| Multiple accounts | trades NQ across "multiple accounts" | [OCWom8smCHM 00:00] |
| Contracts | NQ or MNQ | [cb5TRwtA7K8 00:17] |

Account sizes, daily loss limits, payout tactics: not stated in this batch, despite payout framing in titles/intros [cb5TRwtA7K8 title; dUE3ujzF78A 00:00].

## 6. Verbatim quotes (caption text)
- "you are only here for one to two trades per day. Please for the love of God, do not take four five trades in a day." [UPswlMU2XlE 18:01]
- "Anyone who says ICT concepts don't work, they're just basically delusional." [UPswlMU2XlE 10:43]
- "this is what I use when I'm confused and I have nothing else to trade with." [dUE3ujzF78A 00:23]
- "no matter what happens, this will pay my bills." [dUE3ujzF78A 00:36]
- "if they are in the wick area that means a weakness and we want to avoid taking that setup" (lightly joined) [dUE3ujzF78A 11:28]
- "I go for base hits, because I'm on prop firms" [F5peRxnZKM8 09:35]
- "We need order flow confirmation." [2wGsjOLDFSQ 05:29]
- "Please don't make trading strategies your ideology." [OG_yiJIsqf0 05:41]
- "try your best to only trade on the days we have positive gamma regime." [OG_yiJIsqf0 09:34]
- "my favorite setup is during negative regime." [AivXB-fG_3w 01:37]
- "my game plan failed, so I'm not looking for more trades." [OCWom8smCHM 02:55]
- "you got to follow that game plan religiously." [Un8b3Zlb5kA 05:34]
- "if your guru is not live trading every single day, then he's not a real guru." [AivXB-fG_3w 10:32]

## 7. Psychology
- Complexity leads to overtrading, frustration, blown accounts [dUE3ujzF78A 00:49].
- No 100% strategy; discipline and daily repetition [dUE3ujzF78A 01:02].
- Do not blindly enter; discretion and adaptation needed [dUE3ujzF78A 13:51, 14:29, 15:58].
- Overtrading blocks profitability [UPswlMU2XlE 18:01].
- Losses balance the equity curve; part of the game [OCWom8smCHM 02:44-02:55].
- Too-tight stop invites tilt [W4BSZMkAgf4 11:25].
- Execution is the most important part [OG_yiJIsqf0 10:48].
- Trust the plan [Un8b3Zlb5kA 09:57]; practice needed [UPswlMU2XlE 14:05].
- Follow statistics: no reversal shorts at negative-regime levels [2wGsjOLDFSQ 05:45-05:57].

## 8. Contradictions and tensions
1. AI plans: Quinn only, follow religiously [Un8b3Zlb5kA 05:34-05:56] (2026-08-30) vs "I'm not using AI for these game plans anymore" [OG_yiJIsqf0 01:35] (10-02) vs plans use "AI and stuff" [F5peRxnZKM8 07:35] (11-05). Also says he sometimes reads levels manually [Un8b3Zlb5kA 05:56].
2. Negative regime: avoid trading it [OG_yiJIsqf0 07:40, 09:34] vs favourite setup [AivXB-fG_3w 01:37] and ORB bread and butter (10-13, 11-17).
3. Negative-regime entry: wait for retest, do not enter on break [F5peRxnZKM8 03:40-04:08] vs enter at break, retest may not come [2wGsjOLDFSQ 05:03; AivXB-fG_3w 08:53].
4. Open timing: 5m ORB entries right after 9:35 vs wait 20-60 min on negative days per Quinn [Un8b3Zlb5kA 16:34, 18:26].
5. Level-flip confirmation: 5m or 15m close plus ~15 min hold [2wGsjOLDFSQ 02:52-03:19] vs two 5m closes [cb5TRwtA7K8 05:13] vs unspecified consolidation [OG_yiJIsqf0 03:24].
6. Profile shape: foundational, gives bias [UPswlMU2XlE 00:38, 13:22] vs "Shape doesn't matter" [F5peRxnZKM8 05:05].
7. Order flow: optional [UPswlMU2XlE 00:10; OG_yiJIsqf0 00:44; W4BSZMkAgf4 00:00] vs mandatory, setup "falls apart" without it [AivXB-fG_3w 03:38; 2wGsjOLDFSQ 05:29]. GEX also not needed for 8am model [W4BSZMkAgf4 00:00].
8. Stop width: very wide in negative regime [2wGsjOLDFSQ 09:55] vs tight under breakout candle / big trades [AivXB-fG_3w 09:04; 28uyOe6_xwM 12:12]; own stop "quite small" [F5peRxnZKM8 00:16].
9. Trade count: max 1-2 [UPswlMU2XlE 18:01] vs three trades [cb5TRwtA7K8 00:00] and repeated continuations until target [Un8b3Zlb5kA 14:19-14:32].
10. Backtesting gamma levels: cannot [cb5TRwtA7K8 13:55; UPswlMU2XlE 20:15] vs his Discord indicator allows it [2wGsjOLDFSQ 07:47]. 28uyOe6_xwM/Un8b invite viewer testing [Un8b3Zlb5kA 19:18].
11. Platform: Mentor Q "any other tool" interchangeable vs best precision [OG_yiJIsqf0 02:22].
12. Daily bias: not needed with gamma levels [OG_yiJIsqf0 10:48; Un8b3Zlb5kA 05:03] vs explicit profile-based bias [P3MdzTvYZ28 01:48; cb5TRwtA7K8 07:39].

## 9. Claimed results (all self-reported, unverified)
- ~100% win rate "this last week", live in Discord [Un8b3Zlb5kA 00:00, 05:56]; strong August except one roughly break-even week [Un8b3Zlb5kA 15:25].
- $8,416 in 2 minutes (title); ~100% win rate past 2 weeks [P3MdzTvYZ28 00:17, 03:46].
- Loss of $4,900 (title $4,923) across multiple accounts; ~100% prior 2 weeks, recap lists wins plus two break-evens [OCWom8smCHM 00:00, 02:20-02:44]; mentions "paper trading and education" channel label [OCWom8smCHM 02:44], live vs paper status unclear.
- Three wins, +4.5R in a day [cb5TRwtA7K8 00:00-00:17].
- Live win, "3 minutes trade", announced "1 to 4.5" (earlier caption "147 RR", ambiguous) [HKxBxqOW1dg 06:18, 08:29-09:03]; entered before candle close [HKxBxqOW1dg 05:58].
- Live short ~1.5R [F5peRxnZKM8 09:35].
- Live ORB long 1:1.5 [AivXB-fG_3w 09:04-09:17].
- Hindsight examples: 1:4 [UPswlMU2XlE 16:11], 6R [OG_yiJIsqf0 15:50], ~1:4 [28uyOe6_xwM 15:52], 1:10 theoretical [dUE3ujzF78A 11:57].

## 10. Per-video takeaways

| ID | Date | Title | Takeaway |
|---|---|---|---|
| UPswlMU2XlE | 2026-11-30 | Volume Profile + GEX = Profit | Overnight profile: failed auction in positive gamma, acceptance breakout in negative; 1-2 trades/day. |
| dUE3ujzF78A | 2026-11-17 | Once You Add This Filter to the ORB, Trading Becomes EASY | 5m ORB only in negative gamma, big trades in breakout candle body. |
| F5peRxnZKM8 | 2026-11-05 | Simple GEX + Orderflow Trading Strategy That Prints Everyday | Negative regime: break, retest, absorption; base hits for prop consistency rules. |
| HKxBxqOW1dg | 2026-11-04 | Live Trading & Winning (Orderflow & GEX) | Live long on retest of Tuesday high / POC confluence with 202-contract buying, break-even guidance. |
| 2wGsjOLDFSQ | 2026-10-22 | Best GEX + Orderflow Trading Strategy! (Super Easy) | Regime-based level playbook; flip needs 5/15m hold; wide stops in negative gamma. |
| AivXB-fG_3w | 2026-10-13 | My Favourite Orderflow + Gex Trading Setup! (Stupid Simple) | ORB body-vs-wick validation scenarios; target 1-1.5R. |
| W4BSZMkAgf4 | 2026-10-11 | 1 Min Scalping Trading Strategy That Works! | 8am hourly sweep, MSS, breaker; 1% risk (0.5% pre-open), 1:2. |
| OG_yiJIsqf0 | 2026-10-02 | trading with gex + orderflow is easy, actually | Level selection by gamma sign/size, pinning, manual game plans. |
| cb5TRwtA7K8 | 2026-09-23 | Use This Orderflow Trading Strategy To Get Payouts! (Consistently) | Gamma levels aligned with overnight value; two-5m-close rule; HVL flip continuation. |
| 28uyOe6_xwM | 2026-09-12 | Crazy 1 Minute Orderflow + GEX Scalping Trading Strategy.. | ORB detail: filter settings, opening-range POC stop, 1:1 to 1:2. |
| OCWom8smCHM | 2026-09-08 | How I Lost $4,923 Day Trading (WINNING STREAK ENDS) | Plan-based long failed; quit for the day. |
| P3MdzTvYZ28 | 2026-09-03 | How I Made $8,416 Day Trading In 2 Minutes (INSANE ACCURACY) | Merged prior-day VAH plus G1 retest long, 1.5R. |
| Un8b3Zlb5kA | 2026-08-30 | Stupid Simple Orderflow + Gamma Trading Strategy.. (Insane Accuracy) | Quinn AI game plan plus Big Trades and 500-volume effort zones. |

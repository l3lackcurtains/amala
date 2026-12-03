# Faiz SMC - research notes, batch 2 (13 videos, 2026-05-26 to 2026-08-16)

Source: YouTube auto-captions (recognition errors likely). Cites are `ID [MM:SS]`. All P&L, win-rate and accuracy figures are SELF-REPORTED and unverified. Trading-term caption errors corrected (GEX, HVL, put support, CISD, IFVG, Deep Charts, Menthor Q); numbers left as captioned. Instrument: NQ / MNQ.

## 0. Framework and shared definitions

- Three-part core: daily bias, key levels, order-flow execution. MtnnBFnyK-k [00:00], [22:39]; A4pI4ZWT5vM [00:00]-[00:27].
- Full stack: gamma regime (bias / trend vs chop) + GEX levels (key levels) + overnight volume profile (context) + order flow (entry). I81JTRDOR5M [00:48]-[01:14].
- Order flow optional; ICT confirmations (CASD/CISD, MSS, inversion FVG, breaker, order block) can substitute. b8fnK6I6S2Q [00:14], [18:59]-[19:59]; MtnnBFnyK-k [13:21]; 3nTwXVjkS30 [06:32]; XFzBj-39aGo [02:26], [03:36]; I81JTRDOR5M [40:44].

### Volume profiles
| Profile | Timing (New York) | Cite |
|---|---|---|
| Previous-day cash session | 9:30-16:00 | MtnnBFnyK-k [00:40]; KqE5FGPwuMQ [00:31]; k60IqKRh7Hc [01:05] |
| Overnight | 18:00-9:29/9:30 | MtnnBFnyK-k [05:40]; k60IqKRh7Hc [00:25]-[00:38]; 3nTwXVjkS30 [02:51] |
| Developing (from 18:00, extends all day) | 18:00 onward | XFzBj-39aGo [00:57]-[01:13]; Ygf5wceK8H0 [01:04]; A4pI4ZWT5vM [18:28]; I81JTRDOR5M [36:33] |
| Previous week VAH/VAL ("strongest level") | whole week | k60IqKRh7Hc [01:21]-[01:38] |
| Other options: prior full day, current week developing, London (his gold strategy) | - | eap7vH0zOQ8 [01:21], [26:35] |

- TradingView fixed range VP settings: row size 200, VA 70, box width 70 (b8fnK6I6S2Q [03:26]); row size 300, VA 70 (3nTwXVjkS30 [01:13]); "extend right" unchecked for overnight (3nTwXVjkS30 [03:13]).
- 70% of volume inside VAH-VAL. b8fnK6I6S2Q [01:53].
- Deep Charts clock shows 1 hour behind (8:30 = 9:30, 17:00 = 18:00). 7HkuwkPpeps [07:32]; k60IqKRh7Hc [23:41]; Ygf5wceK8H0 [01:47].
- Deep Charts template: "Fabio NQ and ETH profile" (prior cash-session profiles). KqE5FGPwuMQ [08:35]; A4pI4ZWT5vM [01:14]; I81JTRDOR5M [25:01]. Merge consolidating days ("merge plus"). A4pI4ZWT5vM [19:53]-[20:08]; I81JTRDOR5M [27:49].

### Gamma (Menthor Q; captions say "Mentor Q")
- Positive regime: dealers hedge against price; balance, chop, failed auctions, levels hold. b8fnK6I6S2Q [05:00]-[05:34]; I81JTRDOR5M [02:21]-[03:13].
- Negative regime: dealers hedge with price; breakouts, volatility, trend. b8fnK6I6S2Q [06:04]-[06:31]; 7HkuwkPpeps [02:15]-[02:45].
- Above HVL 0DTE = positive; below (accepting lower) = negative. MtnnBFnyK-k [11:48]-[12:05]; b8fnK6I6S2Q [13:00]-[13:16]; I81JTRDOR5M [06:49]-[07:57].
- Do not flip bias instantly on HVL break; wait for hold, then break of next level (GEX1 in example). b8fnK6I6S2Q [34:57]-[35:27].
- Levels used: call resistance 0DTE, put support 0DTE, HVL 0DTE, 1D min, 1D max, gamma wall, GEX1-3 (to GEX5). b8fnK6I6S2Q [11:49]; I81JTRDOR5M [04:21]-[05:25]; MtnnBFnyK-k [12:21].
- Strength: GEX1 strongest > GEX2 > GEX3; GEX4/5 weaker. I81JTRDOR5M [11:51]-[12:15]. Call resistance "strongest" (I81JTRDOR5M [05:25]; b8fnK6I6S2Q [24:43]).
- 1D min/max = range extremes, likely reversal zones (b8fnK6I6S2Q [12:05]-[12:18]); 1D max reversal "with 80% accuracy" (I81JTRDOR5M [09:32]-[09:48], self-reported).
- Both call resistance and put support below price = very sharp uptrend. I81JTRDOR5M [09:17].
- Level conversion: SPX -> MNQ/NQ "show converted levels only" (MtnnBFnyK-k [10:28]-[10:43]); QQQ -> NQ (b8fnK6I6S2Q [10:20]-[11:13]; I81JTRDOR5M [17:17]-[17:31]).
- Intraday levels/regime update every 5 minutes. b8fnK6I6S2Q [08:37]; 7HkuwkPpeps [03:24]-[03:38].
- Menthor Q AI prompt (pre-open): "ask NQ1 intraday 0 DT and net GEX breakdown. What are the key support and resistance zones and GS regime for today?" plus current time and price; use "bottom line" and "0 DT watch points". KqE5FGPwuMQ [05:16]-[05:55].

### Absorption / follow-through rules ("AF")
- Aggressive orders in the wick (bullish-candle top wick buyers; sellers in wick) = absorbed. Orders inside the body in candle direction = follow-through. MtnnBFnyK-k [15:56]-[16:11]; k60IqKRh7Hc [12:55]-[13:42]; eap7vH0zOQ8 [07:56]-[08:15].
- Opposite-colour candle containing the aggression (buyers in bearish candle, sellers in bullish) = absorbed. A4pI4ZWT5vM [22:03]; Ygf5wceK8H0 [05:48]-[06:05].
- Both body and wick bubbles: prioritise the largest order. k60IqKRh7Hc [13:58]-[14:35], [17:51]. In eap7vH0zOQ8 [11:06]-[11:24] body (follow-through) prioritised.
- "Reload absorption": initially absorbed side's cluster later reclaimed adds momentum. 3nTwXVjkS30 [16:31]-[17:06], [21:50]-[22:15].
- Two levels of absorption: (1) wick orders; (2) aggression pierces the level then immediate reclaim. eap7vH0zOQ8 [08:35]-[08:51], [14:49]-[15:33].
- Box the cluster of opposing aggressive orders nearest ("close proximity") that drove price into the level; mark from printed prices, not bubble edges. k60IqKRh7Hc [25:33]; eap7vH0zOQ8 [09:56]-[10:29].
- Only at key levels: "Other than that, it's just noise". k60IqKRh7Hc [02:19]. Avoid around POC. Ygf5wceK8H0 [02:34]-[02:49].

### Deep Trades (big trades) settings by video
| Min filter | Context / display | Cite |
|---|---|---|
| 45 | text, opacity 80/80; plus imbalance tracker | MtnnBFnyK-k [14:34]-[14:50] |
| 60 | text, 80/80 (ORB) | 7HkuwkPpeps [04:50] |
| 20 | London and Asia; circle + text, size 5-35, opacity 10/50; sometimes Daily Delta Profile | k60IqKRh7Hc [15:57]-[16:54] |
| 80 changed to 55 | example | b8fnK6I6S2Q [36:15] |
| 25 | circle + text, opacity 10/40, size 5-40 | I81JTRDOR5M [20:36] |
| 60 | text squares | 3nTwXVjkS30 [09:17], [16:03] |
| 60 (50 briefly) | text | Ygf5wceK8H0 [02:49], [03:51]-[04:08] |
| 60 | small rectangles | yvcqeXnghDc [01:46], [03:48]-[04:03] |
| 50-60 NY; 30-35 PM | text, opacity 80/80; VP data setting "manual" | eap7vH0zOQ8 [04:42]-[05:46], [06:15], [19:44] |

## 1. Setups

### 1A. Open-vs-previous-value directional model (cash-session bias)
- Bias conditions: 9:30 open above prior cash VAH = bullish; below VAL = bearish; inside value = neutral. MtnnBFnyK-k [02:30]-[03:12], [08:02]; KqE5FGPwuMQ [01:34]-[02:10].
- Second confluence: value/POC shifting higher or lower over prior 2-3 days. KqE5FGPwuMQ [02:58]-[03:37]; A4pI4ZWT5vM [02:10]-[02:58]; I81JTRDOR5M [22:58]-[23:34].
- Conflict rule: open against the multi-day shift -> open is newer information, ignore the shift. KqE5FGPwuMQ [11:47]-[12:01].
- Extra bias reads: rejection above prior value (grey area) = bearish (A4pI4ZWT5vM [03:29]-[04:02]); P-shaped profile = bullish (I81JTRDOR5M [23:52]); B-shape noted on bearish day (KqE5FGPwuMQ [09:18]); bank holiday = consolidation (A4pI4ZWT5vM [04:42]; I81JTRDOR5M [21:30]).
- Levels: bearish -> retest of prior cash VAL, then POC, extreme case VAH; no longs (KqE5FGPwuMQ [02:10]-[02:58]). Bullish -> prior VAH/POC/VAL (MtnnBFnyK-k [20:00]); I81 ranks prior VAL strongest for longs, prior VAH strongest for shorts (I81JTRDOR5M [24:46], [28:03]-[28:22]).
- Open far from level: use gamma levels nearer price (put support, GEX1). MtnnBFnyK-k [06:42]-[07:11].
- Entry (1m): at level, opposing side absorbed; with-bias aggressor steps in; candle closes beyond opposing cluster ("inversion"); enter at close, imbalance, or retest. MtnnBFnyK-k [04:14]-[05:40], [17:14]-[17:38], [21:50]-[22:22]; A4pI4ZWT5vM [08:20]-[08:54]. Longs wanted 2 bullish imbalances at candle close in one example: MtnnBFnyK-k [21:50]-[22:07].
- Aggressive variant: enter on first aggressive selling at retest of broken level. KqE5FGPwuMQ [10:31]-[10:56].
- Stop: beyond the absorbed aggressive cluster. A4pI4ZWT5vM [08:54]-[09:06]; MtnnBFnyK-k [22:22].
- Targets: overnight VA/POC (first target or partial), then far VA edge; equal highs/lows; VWAP. MtnnBFnyK-k [05:54]-[06:30], [17:38]-[17:54], [22:22]; A4pI4ZWT5vM [09:18].
- Management: "take one partial here and go break even, and then you can hold other two" to POC/VAH if bias strong. MtnnBFnyK-k [06:17]-[06:30].
- Session: NY after 9:30; chart 1m (A4/Mtnn), also 1-2m (k60IqKRh7Hc [03:50]).
- Examples (self-reported/hindsight): 1:8 "with the benefit of hindsight" MtnnBFnyK-k [18:53]; 5.95 RR A4pI4ZWT5vM [17:13]; 8.24 A4pI4ZWT5vM [18:41]; re-entry/add-on after retest of VAH A4pI4ZWT5vM [18:41]-[19:28]; long RR 1:2-1:3 A4pI4ZWT5vM [21:33], [22:59].

### 1B. Neutral-day edge fade (open inside prior value)
- Conditions: open inside prior cash value, ideally positive gamma. MtnnBFnyK-k [08:02]-[08:15], [11:16]-[11:31].
- Entry: at VAH, absorbed buyers above + aggressive sellers closing below them (mirror at VAL). MtnnBFnyK-k [08:15]-[08:59].
- Stop: above absorbed buyers; target POC or opposite VA edge. MtnnBFnyK-k [08:32]-[08:46].
- If prior-day VA edges too far, use overnight VAH/VAL; best setups remain beyond prior cash VA. MtnnBFnyK-k [09:29]-[09:58].
- In the example he skipped until a GEX level beyond VAH was tagged. MtnnBFnyK-k [12:48]-[13:09].

### 1C. Positive-gamma failed auction at GEX level (overnight VP) - his stated top setup
- Conditions: positive regime (above HVL 0DTE); after 9:30; price outside overnight value AND tapping a GEX/call-resistance/put-support level. b8fnK6I6S2Q [14:35]-[15:18]; I81JTRDOR5M [14:37]-[15:39].
- 3-step trigger: (1) aggressive buyers absorbed, no follow-through; (2) aggressive sellers get follow-through; (3) close below the buyer cluster that drove price up (mirror long). b8fnK6I6S2Q [16:22]-[18:05].
- Entry: at close, or retest of aggressive orders / GEX level. I81JTRDOR5M [15:12]; A4pI4ZWT5vM [08:54].
- Stop: above GEX level (b8fnK6I6S2Q [18:05]) or above absorbed participants (I81JTRDOR5M [34:10]).
- Targets: VAH = break-even/partial, POC = final TP (b8fnK6I6S2Q [18:21]-[18:39]); "during the positive gamma regime, you should always take your profits at the point of control" (b8fnK6I6S2Q [09:07]-[09:22]); VA far edge or 1:2 (I81JTRDOR5M [33:10], [34:10]).
- ICT version (2m): MSS, IFVG, or breaker. b8fnK6I6S2Q [19:22]-[19:59].
- No setup at first level but still positive: wait for next level (call resistance). b8fnK6I6S2Q [20:37]-[20:56].
- Regime-flip rule: trade cannot be in negative regime until price crosses below HVL 0DTE; a short breaking below HVL gets a boost, also caution. b8fnK6I6S2Q [26:12]-[27:08].
- Level source: use intraday QQQ->NQ if EOD levels far from overnight VA. I81JTRDOR5M [17:52]-[18:20], [30:46]-[31:01].
- PM session: developing profile usable. I81JTRDOR5M [36:33]-[36:48].

### 1D. Negative-gamma GEX breakout
- Conditions: negative regime (intraday and HVL agree = more conviction); after 9:30 break above VAH and GEX level; no reversals ("if there's no breakout we are not looking for a trade"). b8fnK6I6S2Q [21:39]-[22:52].
- Trigger (1m): close beyond level with aggressive orders in candle body; else wait retest, absorption of counter side, then aggression or structure break. b8fnK6I6S2Q [22:52]-[24:29]; I81JTRDOR5M [10:18].
- Targets: next level (GEX2), then call resistance; 1D max as ceiling. b8fnK6I6S2Q [24:29]-[25:09]. Beyond call resistance/put support in negative regime = extra powerful, toward 1D min. I81JTRDOR5M [10:31]-[11:05].
- Stop: example "right up here" above broken level for short. b8fnK6I6S2Q [37:05].
- ICT version: 5m FVG in the break leg, or 1m structure: aggressive entry on first break, safe entry on higher break. b8fnK6I6S2Q [25:24]-[25:56].
- Counter-level variant: bearish bias, price taps GEX1 above overnight VAH, buyer absorption + sellers -> short, target VAL. I81JTRDOR5M [38:10]-[39:52]. Bias "important" in negative regime. I81JTRDOR5M [39:25]-[39:41].
- AI-level variant: clean break of Menthor Q inflection (28,500), retest "to the tick", aggressive sellers -> short; stop above sellers (actual stop wider); target next level 28,000. KqE5FGPwuMQ [13:40]-[15:22].
- Negative-regime acceptance rule: break above VAH on 3/4/5m with aggressive buyers -> expect run to POC/VAH. KqE5FGPwuMQ [04:45].

### 1E. 15-minute ORB + order flow + gamma
- Conditions: ONLY negative gamma (check real-time just before). 7HkuwkPpeps [02:15]-[02:29], [03:38], [04:09].
- Range: high/low of 9:30 15-min candle. 7HkuwkPpeps [00:14]-[00:28].
- Trigger: 1m/2m break with aggressive orders in breakout direction, in body not wick; no aggression = no entry. 7HkuwkPpeps [05:07]-[05:38], [12:50]-[13:31].
- Only breakout direction, no reversal/mean reversion. 7HkuwkPpeps [13:18]-[13:31].
- Entry: breakout close, or better on retest of range edge (absorption then reload). 7HkuwkPpeps [09:29], [11:07]-[11:48], [14:22].
- Stop: wider than normal; below VWAP or POC of first-15-min profile, or about range midpoint (captioned "0.5% ... 0.75 to 0.5"); or beyond nearby aggressive participants / VA edge of the leg profile. 7HkuwkPpeps [06:16]-[06:45], [14:34]-[14:47].
- Targets: gamma levels, buy/sell-side liquidity; 1:1.5 to 1:2 (example "1 to 2 1 to 2.5"). 7HkuwkPpeps [03:52]-[04:09], [06:57], [09:29]-[09:55].
- Low-risk first take: 1:1, or break even at 1:1. 7HkuwkPpeps [11:22]-[11:35].
- Usable without order flow (Menthor Q only). 7HkuwkPpeps [10:11]-[10:26].
- Related: 5-minute opening range breakout mentioned for negative regime. I81JTRDOR5M [38:57]; ORB pairing A4pI4ZWT5vM [10:08].
- Claim: opening range strategy backed by papers/years of data, beats holding S&P (no figures). 7HkuwkPpeps [00:56]-[01:16].

### 1F. Overnight-profile failed auction (no daily bias, "almost mechanical")
- Conditions: overnight VP 18:00-9:30; after open, push/wick beyond VA edge then immediate close back inside. 3nTwXVjkS30 [00:00], [02:51]-[03:13], [04:03]-[04:38].
- ICT trigger: close back below VAH (required) + inversion/CISD/breaker on 2/3/4/5m, not 1m. 3nTwXVjkS30 [06:48]-[08:45].
- ICT stop: above candle bodies / above inversion; target VAL at 1:2. 3nTwXVjkS30 [08:03]-[08:18].
- Order-flow trigger (1m): absorption beyond VA edge + opposite follow-through + close beyond nearby cluster. 3nTwXVjkS30 [10:05]-[11:14].
- OF stop: beyond the failed aggressive participants. 3nTwXVjkS30 [11:27]-[11:41], [12:44]-[13:00].
- Targets: POC first (safe), then VAL, and further. 3nTwXVjkS30 [04:38]-[04:55]. POC = break-even/profit zone; too little room to POC -> go break even there. 3nTwXVjkS30 [21:15]-[21:32].
- Claim: ICT entry about 3 RR vs order flow 1:9 on same move (hindsight; he exited about 1:1.5). 3nTwXVjkS30 [11:27], [12:12]-[12:44].
- Overnight-only failed-auction version with same AF steps: eap7vH0zOQ8 [05:46]-[06:15], [19:58]-[21:38] (stop above zone, target VWAP, fixed, or equal lows; "3.5 RR" example); targets VAL "or at least 1 to 1.5" [24:50]; long reclaim of nearest box, at least 1:2 [25:54]-[26:10]. No-trade example: no close back through VAH [23:45]-[24:04]; no green boxes and no close above cluster [25:06]-[25:37].

### 1G. Overnight-profile breakout (consolidation outside value)
- Conditions: price holds/consolidates outside VA (new balance), no instant failed auction. 3nTwXVjkS30 [05:25]-[06:01], [13:43]-[15:16].
- Entry: retest of VA edge (ICT inversion 2-5m), or safest: strong break of pre-9:30 extreme with big aggression in body. 3nTwXVjkS30 [14:13]-[14:50], [17:06]-[17:55].
- Stop: beyond the aggressive cluster in the break candle (or bodies); ICT target 1:2. 3nTwXVjkS30 [15:46], [17:55]-[18:10].
- Breakout of consolidation high: market buy on body aggression, stop below participants, 1:2 or 1:3. A4pI4ZWT5vM [23:44]-[24:45]. Or retest of broken VAH + seller absorption (called highest probability). A4pI4ZWT5vM [13:28]-[13:57].
- Value-area breakout confirmation: first close above VAH has buyers in body, sellers absorbed en route, negative gamma. k60IqKRh7Hc [29:59]-[30:14].

### 1H. Absorption at ICT levels
- Levels: 5m/15m FVG, 5m/15m buy/sell-side liquidity, Asia/London high/low; gamma overlap = high conviction. k60IqKRh7Hc [00:14]-[00:25], [01:51]-[02:05].
- Needs ICT bias and draw on liquidity (e.g. tap 4H FVG, displace, form 15m FVG). k60IqKRh7Hc [03:25]-[03:38].
- Trigger (1-2m): absorption, aggressor flips, close below buyer cluster / level where aggression began. k60IqKRh7Hc [03:50]-[05:47].
- Stop: beyond the flipping side's aggression origin. Targets: equal highs/lows, session H/L, previous day H/L. k60IqKRh7Hc [05:47]-[06:15].
- Regime: positive -> FVGs respected; negative -> trade inversions (IFVG), all FVGs in the leg inverted, inverting candle with aggression in body; best after 15m sweep + GEX1 tap. k60IqKRh7Hc [06:48]-[07:18], [08:32]-[09:52].
- Examples: sweep long at sell-side liquidity (PO3) k60IqKRh7Hc [17:22]-[19:08]; 5m bearish FVG short [20:50]-[22:30]; GEX/put-support long 1:2 to 1:4 [27:16]-[27:58].

### 1I. Developing-profile (from 18:00) absorption scalp
- Conditions: developing VP (VA, POC, VWAP) from 18:00; absorption below VAL (longs) / above VAH; ignore POC area. Ygf5wceK8H0 [01:04]-[01:34], [02:34]-[02:49].
- Trigger: close above all nearby aggressive sellers, retest of box, buyer reload. Ygf5wceK8H0 [03:51]-[05:18]. Target 1:1.5 [05:18].
- VWAP absorption short; secured at low for 1:1.5. Ygf5wceK8H0 [05:33]-[06:45].
- yvc trade 1: VWAP+POC buyer absorption, close below cluster, short at close, target VAL 1:1. yvcqeXnghDc [02:14]-[03:23].
- yvc trade 2 ("A+"): sellers 114/337/256/70/178 below VAL fail, enter long on forming candle with aggression, about 30318, all out at 1:2; no daily bias used. yvcqeXnghDc [03:36]-[06:28].
- Time: about 9:05 on one trade (pre-open) Ygf5wceK8H0 [02:02]; "few minutes after the market open" yvcqeXnghDc [01:11].

### 1J. Value-area continuation, Asia session (TradingView + ICT)
- Conditions: developing VP from new daily candle; 1m; price accepted below VAL; retest fails to close above. XFzBj-39aGo [01:13]-[02:13].
- Trigger: CISD and/or IFVG or order block at retest; order-flow sellers = A+. XFzBj-39aGo [02:26]-[02:57], [03:36]-[03:49].
- Invalidation: close back above VAL -> no short; look long on retest/inversion. XFzBj-39aGo [02:13], [05:19]-[05:32].
- Trade 1: short 30267, TP 30242, stop above IFVG, 1:2. XFzBj-39aGo [00:31], [02:57]-[03:15].
- Trade 2: break of structure + sellers, toward HTF order block; short 30225, TP 30175, 1:2, stop above aggressive participants. XFzBj-39aGo [03:49]-[05:19].
- Chosen because of NFP; avoided NY. XFzBj-39aGo [00:00]-[00:16].

### 1K. Live scalp (34HguydD2-M, 6/30)
- Bias bullish: value building higher, rejection from 3 merged profiles, POC above, P-shape, untapped target. 34HguydD2-M [00:00]-[00:29].
- Entry long after sellers absorbed in bullish candle + close above VWAP, coming from GEX2; target toward VAH; "go break even right now". 34HguydD2-M [01:07]-[01:58], [02:21]-[02:39]. Stop not stated.

## 2. Explicit rules and parameters

- Risk per trade ($ or %): NOT STATED in any of the 13 videos. Max trades per day: NOT STATED. Daily loss limit: NOT STATED. Contract size: NOT STATED.
- RR used/suggested: 1:1 (yvcqeXnghDc [03:10]); 1:1.5 (Ygf5wceK8H0 [05:18]; 3nTwXVjkS30 [11:27]); 1:2 (XFzBj-39aGo [00:31]; yvcqeXnghDc [06:14]; I81JTRDOR5M [34:10]); 1:2 to 1:3 (A4pI4ZWT5vM [24:45]); 1:2 to 1:4 (k60IqKRh7Hc [27:58]); runners 1:7-1:8 in negative regime (KqE5FGPwuMQ [12:42]).
- Partials / BE: partial at overnight level + BE, hold rest (MtnnBFnyK-k [06:17]); VAH as BE/partial, POC final (b8fnK6I6S2Q [18:21]); BE at 1:1 (7HkuwkPpeps [11:35]); BE at POC (3nTwXVjkS30 [21:32]); BE at overnight VAH (MtnnBFnyK-k [21:05]); all out at 1:2 (yvcqeXnghDc [06:14]).
- Re-entry after break-even stop at same level allowed if absorption repeats (MtnnBFnyK-k [17:54]-[18:39]).
- Wider stops in negative gamma (7HkuwkPpeps [06:16]).
- Time frames: execution 1m (1-2m k60IqKRh7Hc [03:50]); ICT entries 2m+ (3nTwXVjkS30 [14:50]).
- Location: no trades without VA context; shorts above VAH, longs below VAL (I81JTRDOR5M [15:25]-[15:39]; eap7vH0zOQ8 [09:27]-[09:44]).
- Prop firm: Apex, six accounts, same trade across all (Ygf5wceK8H0 [00:00]-[00:12]; XFzBj-39aGo [00:31]-[00:44] says six accounts, firm not named there). "funded accounts", balance almost $63,000 (yvcqeXnghDc [00:15]); about $65,000 on shown account (XFzBj-39aGo [00:31]).
- Prop tactic: cut at lower RR to hit daily profit target and consistency rule: "I just wanted to go for 1 to 1.5 because I want to hit my daily profit target and also consistency rule." (3nTwXVjkS30 [11:27]). No firm rules, eval sizes or payout schedules detailed (despite "payouts" titles).
- Tools: Deep Charts (Deep Trades, imbalance tracker, DOM; MtnnBFnyK-k [19:08]), Menthor Q (EOD + intraday, TradingView indicator, AI), TradingView.
- Community: Discord live streams (MtnnBFnyK-k [18:53]); live trading Tue and Thu, education Wed and Fri (KqE5FGPwuMQ [15:46]-[16:12]).

## 3. Verbatim quotes (auto-caption text)

- "Think of it as like effort, but no reward, right?" MtnnBFnyK-k [05:01]
- "High effort, no reward at a key level above the value area high in a positive gamma regime. This is literally the best structured way of trading." b8fnK6I6S2Q [16:45]
- "context really matters. We really need to see absorption at our key levels. Other than that, it's just noise" k60IqKRh7Hc [02:19]
- "A lot of people make this mistake, and they take a short position right away." k60IqKRh7Hc [05:20]-[05:32]
- "we only take opening range breakouts during the negative gamma regime." 7HkuwkPpeps [04:09]
- "I avoid taking long setups when we open below the previous day cash session value" KqE5FGPwuMQ [02:42]-[02:58]
- "So, you got to be patient for this setup." A4pI4ZWT5vM [15:11]
- "we need to simplify everything. We need key levels." I81JTRDOR5M [18:46]-[19:01]
- "You cannot be at like, \"Okay, we have a level here, so let's sell from here.\" We need context" I81JTRDOR5M [15:39]
- "Never take your entries on the 1-minute time frame, okay?" 3nTwXVjkS30 [14:50]
- "Don't make one concept your ideology, because that's going to hurt you in the long run." yvcqeXnghDc [00:30]
- "if we are truly bullish from here, I want to see price moving away from this absorbed buyers level aggressively." Ygf5wceK8H0 [04:08] (lightly trimmed)
- "At the retest, if price fails to close above the value area high, you take you look for confirmations" XFzBj-39aGo [03:15]-[03:36] (caption says "value area high"; context is VAL)
- "it's simply just having a key level and seeing who's winning the battle." eap7vH0zOQ8 [17:45]
- "It literally just changed my trading from like 60% to like 80%." b8fnK6I6S2Q [04:25]-[04:42]

## 4. Psychology / process

- Patience: wait for level approach after open (A4pI4ZWT5vM [15:11]); passed first tap, took retest (I81JTRDOR5M [21:15]-[21:45]); skipped trade with no level tag (MtnnBFnyK-k [13:09]).
- Conservative on holiday/chop: modest target (I81JTRDOR5M [21:30]).
- Passes marginal entries: little room to POC (3nTwXVjkS30 [20:39]-[21:32]); opposing 331-lot seller overhead, no long unless cleared, though scalp possible with discretion (k60IqKRh7Hc [27:13]-[27:41]).
- Discretion and adaptation over single model (yvcqeXnghDc [06:57]; Ygf5wceK8H0 [06:45]; KqE5FGPwuMQ [15:46]); versus "mechanical" framing elsewhere.
- Admits aggression: "I tend to also enter aggressively" (Ygf5wceK8H0 [06:19]); "willing to take the risk" with tighter box (eap7vH0zOQ8 [26:02]).
- Pledges to post losing trades too (Ygf5wceK8H0 [00:00]-[00:12], [07:14]-[07:27]). All trade recaps in this batch are wins.
- Bias not certain: "no like a magic ball" (MtnnBFnyK-k [00:12]-[00:24]).
- Don't over-study gamma theory: "It's time waste" (I81JTRDOR5M [19:01]).
- Learn by rewatching (eap7vH0zOQ8 [06:15]; A4pI4ZWT5vM [22:59]).

## 5. Contradictions / inconsistencies

1. Daily bias: core step (MtnnBFnyK-k [00:00]; A4pI4ZWT5vM [00:27]) vs "requires no daily bias" (3nTwXVjkS30 [00:00]) and "I didn't look at context ... daily bias" (yvcqeXnghDc [03:48]).
2. Bias method: open vs prior value (MtnnBFnyK-k [02:30]) vs POC/value shift only (A4pI4ZWT5vM [02:10]; I81JTRDOR5M [23:17]) vs both with open taking priority (KqE5FGPwuMQ [11:47]) vs gamma regime as "bias" (I81JTRDOR5M [00:48]).
3. 1m entries: "Never take your entries on the 1-minute" / no 1m with ICT (3nTwXVjkS30 [06:48], [14:50]) vs 1m ICT IFVG/CISD entries (MtnnBFnyK-k [20:47]; k60IqKRh7Hc [08:32]; XFzBj-39aGo [01:42]-[02:57]). The 3nT rule appears ICT-specific; its order-flow entries are 1m [10:05].
4. EOD vs intraday levels: "stick to end of day levels" (I81JTRDOR5M [17:52]-[18:20]) vs mainly intraday (k60IqKRh7Hc [26:37]-[26:56]) and EOD only for swing (b8fnK6I6S2Q [07:55]-[08:15]). MtnnBFnyK-k [10:13] uses EOD.
5. Gamma source: SPX converted (MtnnBFnyK-k [10:28]) vs QQQ converted (b8fnK6I6S2Q [10:20]; I81JTRDOR5M [17:17]) vs NQ native.
6. ORB length 15m (7HkuwkPpeps [00:14]) vs 5m example (I81JTRDOR5M [38:57]). ORB video says no reversals in negative gamma [13:18] yet notes failed-break short "could also been your entry" [08:39].
7. Negative gamma = no reversals (b8fnK6I6S2Q [22:52]) vs price can reverse at levels, use order flow for mean reversion too (b8fnK6I6S2Q [35:41]-[35:52]).
8. Trades only outside overnight VA (I81JTRDOR5M [15:25]) vs long at GEX3 below VAH "because the range is so big" (k60IqKRh7Hc [28:30]-[28:49]) and VWAP/POC short (yvcqeXnghDc [02:14]); Ygf avoids POC area [02:34] while yvc trades VWAP+POC.
9. "Value area high is where the least amount of volume was transacted" (3nTwXVjkS30 [01:58]-[02:15]) vs standard 70%-area boundary (b8fnK6I6S2Q [01:53]).
10. Big-trade filter varies 20-60+ (table above); no single rule except session volume (k60IqKRh7Hc [16:36]; eap7vH0zOQ8 [04:42]-[05:46]).
11. Affiliation: "not affiliated" with Deep Charts (A4pI4ZWT5vM [00:58]; I81JTRDOR5M [19:52]; yvcqeXnghDc [00:56]; Ygf5wceK8H0 [00:39]) vs affiliate partnership (k60IqKRh7Hc [07:40], [02:45]; b8fnK6I6S2Q [15:37]-[15:52]).
12. Discounts: Menthor Q 30% (most) vs "25%, 20%" (I81JTRDOR5M [01:14]); Deep Charts 30% (MtnnBFnyK-k [19:08]; KqE5FGPwuMQ [15:34]) vs 25% (7HkuwkPpeps [07:59]; k60IqKRh7Hc [02:45]; b8fnK6I6S2Q [15:37]).
13. Order flow unnecessary in Asia (XFzBj-39aGo [00:44]-[00:57]) but he watched it on that trade [03:36] and used it for stop [05:05]; k60 gives Asia/London filter settings [16:36].
14. P&L arithmetic: "around $800 across six accounts" yet "roughly ... around $6,000" / "Almost ... 5K" (Ygf5wceK8H0 [00:12], [07:14]); "$15,000 ... $14,000 $15,000" vs title $14,068 (yvcqeXnghDc [06:28]).
15. Bias accuracy "70 to 75%" then "75 to even like 80%" (MtnnBFnyK-k [00:24], [03:30]).

## 6. Claimed results (ALL SELF-REPORTED)

- About $10,000 in a day (KqE5FGPwuMQ [00:00]).
- Title: $5,629 in 45 seconds, 6/30 (34HguydD2-M; figure from title, not spoken).
- About $9,000: about $1,500 per account x six; two 1:2 trades; "winning streak" (XFzBj-39aGo [00:00], [00:44]).
- About $6,000 across Apex accounts (title $6,024) (Ygf5wceK8H0 [00:00]-[00:12]); see contradiction 14.
- Over $14,000 on funded accounts, 1:1 + 1:2 (yvcqeXnghDc [00:00], [06:28]).
- Bias accuracy 70-80% (MtnnBFnyK-k [00:24], [03:30]); gamma moved trading "60% to 80%" (b8fnK6I6S2Q [04:25]); 1D max 80% (I81JTRDOR5M [09:48]). No sample or definition given.
- Trading over 10 years; many students funded (eap7vH0zOQ8 [00:28]-[00:41]).
- Many chart examples are hindsight, some using historical EOD/screenshot levels in place of live intraday (b8fnK6I6S2Q [27:23]-[27:36]; I81JTRDOR5M [30:13]-[30:29]; MtnnBFnyK-k [18:53], [20:00]).

## 7. Per-video takeaways (ID | date | title | takeaway)

- MtnnBFnyK-k | 2026-08-16 | Best Orderflow + Volume Profile Strategy To Get Payouts! (Consistently) | Open vs prior cash value sets bias; absorption then inversion at levels; GEX overlay.
- KqE5FGPwuMQ | 2026-07-28 | Easy Trading System I Use Every Day To Get Payouts (Consistently) | Open location + value shift + Menthor Q AI levels/regime; short retest in negative gamma.
- 7HkuwkPpeps | 2026-07-20 | 15-Min ORB Strategy + Orderflow + Gamma = Profit | ORB only in negative gamma with body aggression; wider stop.
- k60IqKRh7Hc | 2026-07-13 | How I Trade Orderflow Absorption at Key Levels (Full Process) | Wick/body absorption rules applied to ICT, VP and gamma levels.
- b8fnK6I6S2Q | 2026-07-09 | Orderflow + ICT + Gamma GEX = Profits | Positive gamma fade vs negative gamma breakout at GEX levels beyond overnight value.
- 34HguydD2-M | 2026-06-30 | Making $5,629 Day Trading In 45 Seconds Using Orderflow (6/30/2026) | Live long: seller absorption, VWAP reclaim off GEX2, fast BE.
- A4pI4ZWT5vM | 2026-06-28 | The 3-Step A+ Volume Profile & Orderflow Strategy (that actually works) | POC-shift bias, key levels, absorption and follow-through.
- I81JTRDOR5M | 2026-06-21 | My Complete Gamma GEX + Orderflow Trading Strategy (FULL COURSE) | Regime, GEX levels, overnight VP, order flow; level hierarchy.
- 3nTwXVjkS30 | 2026-06-09 | My Simple Orderflow + Volume Profile Trading Strategy (Full Guide) | Bias-free overnight failed auction/breakout; trims RR for consistency rule.
- XFzBj-39aGo | 2026-06-05 | How I Made $9,016 Day Trading With ICT + Volume Profile | Asia NFP-day VAL-retest continuation shorts, two 1:2.
- Ygf5wceK8H0 | 2026-06-04 | How I Made $6,024 Day Trading With Orderflow | Developing-profile absorption at VAL/VWAP, 1:1.5, Apex accounts.
- yvcqeXnghDc | 2026-06-01 | How I Made $14,068 Day Trading With Orderflow | Developing-profile absorption: 1:1 short then 1:2 long.
- eap7vH0zOQ8 | 2026-05-26 | Volume Profile + Orderflow = Profit | Foundational overnight-VA failed auction with two absorption levels and cluster close.

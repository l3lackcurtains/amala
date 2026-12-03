# Faiz SMC - research notes, batch 4 (batch D)

Source: YouTube auto-captions (`tr/transcript-<id>.txt`), list in `batch-4.txt`. Citations: `ID [MM:SS]` (line start stamp). Captions contain recognition errors; trading terms normalised (e.g. "autoblock" = order block, "S&P/senate/sand deviation" = SMT/standard deviation, "product three" = power of three), numbers not guessed. All performance claims self-reported and unverified. Times New York unless stated.

Upload dates in this batch: 2025-09-01 to 2026-01-24 (26 videos, all read in full).

## 1. Setups / models

### A. 1H candle Power of 3 (gold, also NQ) - f7UXeZ1AZtA (2026-01-24), W6Cd0yiOTtc (2026-01-19)
- Instruments: gold (XAUUSD CFD shown), says works with gold futures, NQ. f7UXeZ1AZtA [07:14]; W6Cd0yiOTtc [01:41]
- Frequency: one 1H candle per session (Asia, London, NY), max 3 trades/day. f7UXeZ1AZtA [00:42]; W6Cd0yiOTtc [00:41]
- Preferred candles: Asia 8:00 p.m.; London 4:00 a.m.; NY "8:00 a.m." (corrects himself from 7). f7UXeZ1AZtA [06:56]. Examples also study 8am, "2:00 a.m." (called Asia), 6am, 5am. f7UXeZ1AZtA [10:00]; W6Cd0yiOTtc [06:40] [08:45]
- No daily bias needed. f7UXeZ1AZtA [02:43]
- Step 1: mark 1H open as candle opens. f7UXeZ1AZtA [01:42]
- Step 2: on 5m, mark most recent unswept 5m high and low left of the open; level swept before the open is invalid. f7UXeZ1AZtA [02:10] [13:51]
- Step 3: wait for sweep of one; drop to 1m. f7UXeZ1AZtA [02:30]; W6Cd0yiOTtc [03:23]
- Optional confluence (he says improves win rate): fib std-dev projection from the prominent market structure shift (MSS) leg before the open, to bodies; manipulation "usually" ends at -2 / -2.5, sometimes -4. Swept 5m level should lie around/beyond -2. Adjust wick vs body so -2/-2.5 align with liquidity. f7UXeZ1AZtA [03:30] [03:59] [08:48] [11:30] [12:12]; W6Cd0yiOTtc [04:50] [05:05]
- Projections far from price = lower grade (A, not A+). f7UXeZ1AZtA [04:38] [12:42]
- Extra optional: SMT. f7UXeZ1AZtA [13:24]; W6Cd0yiOTtc [08:32]
- Entry (1m): MSS / inversion FVG / breaker, enter retest of breaker, order block or FVG. Gold often does not retrace, so he sometimes enters directly at MSS; CISD entry "a bit risky". f7UXeZ1AZtA [05:06]; W6Cd0yiOTtc [04:06] [07:40] [13:12]
- Stop: beyond swept extreme (below low / above high). f7UXeZ1AZtA [05:42] [09:42]
- Target: 1:2 fixed, or opposing liquidity, or -2 projection of the post-sweep MSS leg. f7UXeZ1AZtA [05:42] [10:59]; W6Cd0yiOTtc [06:14] [10:25]
- Time stop: if the 1H candle closes and new one opens, best to exit; if near profit, go break even and let run. W6Cd0yiOTtc [10:59]
- 4H variant: mark 15m high/low, enter on 5m or 3m, not 1m. f7UXeZ1AZtA [06:27] (contradicts 10am-model videos below, which use 1m)

### B. 10:00 a.m. 4H candle Power of 3 ("one setup for life")
Videos: nV9gknhy2Ew (12-28-2025), a5nZhjyCCJo (12-20), exkANBItgUc (12-08), lN7oMZ_S8xI (01-06-2026), ehV08YNaNAc (01-13-2026).
- Instruments: NQ and gold futures, not CFDs (timing differs). nV9gknhy2Ew [02:49]; a5nZhjyCCJo [01:01]. Also ES, Dow; primarily NQ. ehV08YNaNAc [01:31]. SMT pairs: NQ vs ES (or Dow), gold vs silver. a5nZhjyCCJo [03:24]
- Session: 10:00 a.m. 4H candle; any 4H candle possible but best results with 10am. nV9gknhy2Ew [09:27]
- Daily bias not required. ehV08YNaNAc [01:42]; lN7oMZ_S8xI [01:56]; a5nZhjyCCJo [02:53]; exkANBItgUc [01:11]
- Mark 10am open. Longs preferably below open (discount), shorts above (premium). ehV08YNaNAc [05:37]; a5nZhjyCCJo [04:48]
- HTF PD array (A+): bullish 5m/15m FVG or order block below open, bearish above; price taps it. lN7oMZ_S8xI [02:08] [03:04]; a5nZhjyCCJo [02:22]. Optional/bonus in nV9gknhy2Ew [12:24] and ehV08YNaNAc [04:04]. 4H FVG context used once. a5nZhjyCCJo [12:59]
- Manipulation measure: first fractal MSS after open (LL, LH, LL, then break of LH); fib on that leg (before the MSS); manipulation ends "most of the time" at -2 / -2.5; price should be at/beyond -2. nV9gknhy2Ew [03:05] [04:02] [04:32]; ehV08YNaNAc [02:06] [03:14]. -4 also possible. nV9gknhy2Ew [06:14]; ehV08YNaNAc [15:52]
- If already manipulating before 10am: use pre-open MSS leg. ehV08YNaNAc [09:02] [09:46]. If no valid MSS / price far beyond, use a break-of-structure leg. nV9gknhy2Ew [13:30]
- Wick bigger than body: anchor fib at body. ehV08YNaNAc [13:07]; nV9gknhy2Ew [17:08]; lN7oMZ_S8xI [17:49]; a5nZhjyCCJo [15:05]
- SMT at -2/-2.5 (or PD array): "most important" step. ehV08YNaNAc [04:04]; lN7oMZ_S8xI [03:46]; nV9gknhy2Ew [04:32]. 1m or 5m SMT. nV9gknhy2Ew [17:32]
- MSS chart: 1m or 5m; 1m default / high volatility, 5m when choppy. nV9gknhy2Ew [05:08]
- Confirmation: CISD (close beyond the bodies of the consecutive opposite candles that swept liquidity; a run must have swept something to be valid) or MSS. He mostly uses CISD. ehV08YNaNAc [05:09] [10:40]; lN7oMZ_S8xI [14:30] [15:04]; nV9gknhy2Ew [06:52] [07:35]; a5nZhjyCCJo [04:18]
- CISD run boundary: if a swing high forms inside the run, start from there. lN7oMZ_S8xI [16:27]. Aggressive = close past single sweeping candle; usual = whole run. lN7oMZ_S8xI [13:14]
- Entry: retest after CISD; or immediately if close only slightly past. nV9gknhy2Ew [07:35]; a5nZhjyCCJo [09:56]. MSS route (safer, he doesn't use): FVG / breaker. nV9gknhy2Ew [07:47]. Optional second entry if still beyond -2. a5nZhjyCCJo [07:58]; scale in. a5nZhjyCCJo [06:18]
- Stop: beyond sweep high/low (SMT leg); sometimes below candle bodies to tighten. lN7oMZ_S8xI [10:59] [17:06]; nV9gknhy2Ew [08:44]
- Target: fib on post-sweep pre-MSS leg; -2 / -2.5 aligned with liquidity; -4 if obvious equal highs/lows there. "Safe" = -2. ehV08YNaNAc [06:04] [06:33]; lN7oMZ_S8xI [06:48] [07:02]; nV9gknhy2Ew [08:27] [09:27]. Full exit at -2. a5nZhjyCCJo [06:18]. Alternative: 1:2 fixed, or the 10am open as magnet. ehV08YNaNAc [14:14]; a5nZhjyCCJo [12:26]
- Grades: A+ = with 5m/15m PDA; A = SMT above/below open + CISD without PDA (may be catching manipulation leg itself). Third variant: no PDA, std-dev + SMT + CISD. lN7oMZ_S8xI [07:36] [08:57] [09:08] [09:46]
- Silver bullet re-entry (ehV version): after missed first entry, price in -1 to -1.5 of expansion projection (not beyond -1.5), nearest FVG, target -2/-2.5. ehV08YNaNAc [06:47] [06:58]

#### B2. "Power of three silver bullet" variant (-1 close confirmation) - exkANBItgUc (2025-12-08)
- 1m only; only needs 10am open; no daily bias or HTF analysis. exkANBItgUc [01:11] [06:08]
- Price dips below open (long) -> fractal MSS -> fib on last LL to last LH before MSS -> wait for CLOSE beyond -1. Do not enter on MSS alone. exkANBItgUc [04:32] [05:38] [05:55]
- Entry: PD array that caused the -1 break (FVG / volume imbalance; "very first" closest one). exkANBItgUc [06:50] [11:04] [15:19]
- Stop: beyond TWO PD arrays (entry PDA + the next one). exkANBItgUc [07:28] [08:45]
- Target -2 or -2.5; minimum 2R or skip. exkANBItgUc [07:42]
- Invalid if no entry before -2 is tapped. exkANBItgUc [13:56]
- Second silver bullet: close beyond -1.5, while -2 unhit. exkANBItgUc [16:03] [16:16]
- Break even: only if price hits "like -2" in a 3R example ("not going to go break even before that") exkANBItgUc [11:50]; elsewhere with target beyond, at 2.57R "very logical to go break even". exkANBItgUc [15:48]
- Claim: 80% of time close beyond -1 = distribution. exkANBItgUc [08:17]
- No SMT / CISD mentioned in this variant (conflicts with "SMT most important" above).

### C. 9:30 5m/15m FVG + 1m inversion ("IFVG model") - CLDEIsNpVRc (12-16-2025), 7rpncfx75HY (12-10), live LO5xTXRYN8Y (12-09)
- Window: 09:30-11:30 NY. CLDEIsNpVRc [01:28]. 7rpncfx75HY says after 9:30; London/Asia tend to chop. 7rpncfx75HY [00:57] [01:22]
- Bias: 1H order flow before 9:30 (which PDAs respected / disrespected). 7rpncfx75HY [01:38] [02:23]
- Draw: Asia / London / previous day high-low, equal highs/lows, 1H/4H swings; after one side taken, draw is opposite side. CLDEIsNpVRc [01:55] [02:29]; 7rpncfx75HY [02:08] [14:52]. Draw "not extremely important". CLDEIsNpVRc [07:55]
- Setup: after 9:30 first 5m FVG (else 15m) toward the draw; first presented FVG = highest probability; later ones ok if draw still there. CLDEIsNpVRc [03:20]; 7rpncfx75HY [17:33]
- Price taps it; 1m: liquidity swept before/into tap; inverse the FVG(s) of the manipulation leg (all of them if multiple), candle close beyond. CLDEIsNpVRc [04:16] [06:29]; 7rpncfx75HY [04:14] [06:29]
- Multi-TF inversion rule: check 1m,2m,3m,4m,5m in the leg; use highest consecutive timeframe that has an FVG; claims big win-rate boost. 7rpncfx75HY [07:53]-[09:29]
- Require displacement / V-shape; consolidation before inversion = low probability. CLDEIsNpVRc [08:40]; 7rpncfx75HY [07:09] [07:24]
- Optional SMT. 7rpncfx75HY [07:39]
- Entry: on inversion close. CLDEIsNpVRc [05:02]; 7rpncfx75HY [05:37]
- Stop: above high / below low; examples below bodies, or above inversion and big candle. CLDEIsNpVRc [10:18]; 7rpncfx75HY [13:05] [18:51]
- Target: 1:2 fixed (more success than draw), or draw; partial at nearest minor liquidity; 1:1.5 when draw is closer. CLDEIsNpVRc [05:02]; 7rpncfx75HY [05:50] [13:19] [13:35]
- Break even: when closest liquidity after entry is taken. CLDEIsNpVRc [05:21]; 7rpncfx75HY [09:43] [10:12]
- Live LO5xTXRYN8Y (12-09-2025): bearish hourly PDAs + hourly SMT vs ES, 1 contract, inversion entry, 1:1.5 target, stop to BE, won. LO5xTXRYN8Y [00:00] [01:54] [02:15] (self-reported)

### D. HTF IRL -> LTF confirmation
- CLDEIsNpVRc frames model C as: HTF IRL (FVG), LTF confirmation, draw on liquidity (item 4 "later"). CLDEIsNpVRc [00:00]-[00:37]

#### B3. Earlier 10am version with mechanical 2am/6am bias - kz2rw7VWpMM (2025-11-12)
- Futures only (NQ, gold); CFD/forex 4H candle opens 9am so don't trade it. kz2rw7VWpMM [01:34] [01:49]
- Bias: 6am 4H closes above 2am high = bullish; closes below 2am low = bearish; wick above 2am high and close back = bearish; wick both sides = no trade that day. kz2rw7VWpMM [03:30]-[06:16] (at [04:54] he mis-speaks "closed below the low" case; consistently says bearish). The wick-below-rejection case (bullish) only implied by "vice versa".
- After 10am open: 15m unmitigated FVG on discount/premium side of open (5m fallback; if none, key liquidity e.g. Asia/London low plus -2.5). kz2rw7VWpMM [07:50] [10:33] [10:58] [16:33]
- 1m: inversion (all gaps in leg) or MSS + FVG/breaker/order block ("2022 model"). kz2rw7VWpMM [08:35]; prefers inversion when cleaner [18:44]
- Std-dev from accumulation-phase MSS leg; -2/-2.5; not necessary if FVG tapped. kz2rw7VWpMM [09:30] [12:44] [14:43]
- Stop beyond high/low; target 1:2 ("1 to2 is minimum") or -2. kz2rw7VWpMM [13:36] [18:44] [19:00]
- Claim: 1:2, 1:3, "even 1 to four". kz2rw7VWpMM [00:26] [01:22]
- Later 10am videos (Dec 2025-Jan 2026) drop this bias: "do not need daily bias".

#### C2. IFVG model, additional version - KBGaDKKtUMo (2025-12-06), "my live trading model" [00:00]
- Draw on 1H/4H; after 09:30 FVG on 15m (preferred) or 5m toward draw; only post-9:30 gaps; may keep using later ones until draw hit. KBGaDKKtUMo [00:37] [01:30] [07:17] [08:40]. (Differs: 7rpncfx75HY / CLDEIsNpVRc say 5m first.)
- News: no high impact news ~10 min away; prefer trading after it. KBGaDKKtUMo [02:29]
- Tap must sweep some 1m liquidity. KBGaDKKtUMo [14:40]
- All 1m FVGs in leg must invert; highest TF inversion 1m-5m; ignore a TF where the dealing range no longer exists. KBGaDKKtUMo [03:10] [04:45]-[06:38] [12:10]-[12:32]
- Enter on close through gap (or retest on higher-TF inversion); stop below low / below candle bodies; target 1:2 or 1:1.5; HTF draw is reference only. KBGaDKKtUMo [03:37] [03:52] [10:20] [12:46]
- BE at closest liquidity after entry. KBGaDKKtUMo [04:17]

### E. TBV / TBE "time-based volume" sweep candle (his own name)
Videos: PGK_wp_H_8U (2025-11-08), wpvzFFN3pDo (11-19), 6HMG-NO2h_A (11-27). Captions render "TBE/TBV/TBWe".
Core: FIRST candle that sweeps a swing low must close bullish (above its open) -> long; mirror short. Rationale: sellers absorbed by passive limit orders. PGK_wp_H_8U [01:59] [04:26]; wpvzFFN3pDo [02:09] [02:30]; 6HMG-NO2h_A [01:30] [02:28]
- E1 first version (11-08): 15m or higher only, never below; liquidity formed same day, oldest allowed = since 12 a.m. (previous day 12:00 a.m.; wording muddled, includes PM and overnight); closer liquidity better; no HTF/bias; no FVG required; all sessions, all assets. PGK_wp_H_8U [00:37] [01:21] [07:54] [08:19]
  - Entry market at close; stop below candle low/high; BE at 1:1 + partial; full exit 1:2 (or draw). He personally often skips partial, just BE. PGK_wp_H_8U [03:33] [12:29]
  - Reversal rule: if in trade and opposite swept level gives opposite close, close (small loss/at ~entry) and reverse, target 1:2. PGK_wp_H_8U [05:32]-[06:53]
  - Max 3 trades/day; he takes 2 max and suggests 2. PGK_wp_H_8U [06:53] [07:05]
  - Claim 70%+ win rate; 1:3-1:10 sometimes. PGK_wp_H_8U [07:17]
- E2 (11-19): 5m or above; adds mandatory FVG (same TF; mitigation irrelevant; sweep candle must tap it; sweeping candle must not go beyond first candle of FVG); only FVGs count, no order blocks. wpvzFFN3pDo [00:49] [01:16] [03:07]-[03:55] [13:12]
  - Entries: aggressive at close; 50% of sweep candle (0.5 fib) retrace (about 1:5, misses trades); or retest of candle open. wpvzFFN3pDo [04:10] [04:45] [07:12]
  - Target 1:2 or -2 std dev of the sweep candle low-high; partial e.g. at Asia high; draw (session/PDH/PDL) optional, raises win rate. wpvzFFN3pDo [04:27] [07:47] [10:30]
  - Claim 70-75% win rate (title says 80%). wpvzFFN3pDo [05:20]
- E3 (11-27): 3m and above (not 1m/2m); 3-candle swing; FVG same TF required, mitigated ok; stop beyond candle; 1:2 or 1:3; optional BE at 1:1; no HTF bias; all sessions/assets; sweep the highest high near FVG. 6HMG-NO2h_A [00:21] [00:47] [02:03] [05:14] [07:27] [08:19]
  - Claims: 80% win rate; 10 funded accounts passed, 500K with Apex (caption "epics"). 6HMG-NO2h_A [00:00] [02:40] [06:34] (self-reported)

### F. 8 p.m. Asia range gold model - Yinhff6uLyw (2025-10-31)
- Gold only. One trade per day. Yinhff6uLyw [00:27] [00:40]
- Range: most recent fully formed 15m high and low before 8:00 p.m. open, formed after previous day's NY session; if nearest already swept pre-open use next unswept; if only one side exists, trade only that sweep. Yinhff6uLyw [01:44] [06:20] [06:54] [09:56]
- After 8pm sweep: 1m MSS with candle close (not wick) AND close back inside range. Yinhff6uLyw [02:42] [03:01]
- Entry: if price ran far, breaker retest only; otherwise unmitigated FVG / order block (sample also market/limit at FVG). Yinhff6uLyw [03:30]-[04:10] [09:18]
- Stop: just beyond swept extreme, "always". Optional conservative: above breaker only (he uses the high). Yinhff6uLyw [05:13] [12:01]
- Target 1:2 fixed; with strong bias, opposite low/draw. BE at 1:1 plus one partial. Yinhff6uLyw [04:21] [04:35]
- Cutoff: entry before 12 a.m. Invalid if opposite range side taken before entry. Yinhff6uLyw [05:26] [12:14]
- BE is personal preference. Yinhff6uLyw [13:04]
- Claim: private Discord member big payout with it (screenshot); students trading it "so many months". Yinhff6uLyw [00:00] [13:59]

### G. ICT + order-flow footprint absorption - Ocu8vSvOGCU (2025-10-28), "part one"
- Tool: MotiveWave, Volume Imprint (col 1 delta, col 2 profile), Rithmic data / Apex login; also 30,000 tick chart; 30s for trigger. Ocu8vSvOGCU [01:26] [02:52] [09:19] [10:14] [13:14]
- Context: clear bias + draw (8:30 news "data high/low"); after 9:30 sweep of sellside. Ocu8vSvOGCU [01:55] [14:41]
- Absorption (long): large negative delta + big volume (ideally point of control) in the WICK of the sweep candle, candle closes bullish; exhaustion print (last price level ~1 contract). Ocu8vSvOGCU [06:30] [08:50] [11:16] [11:45]
- Trigger: bullish candle with strong positive delta on 30s; no MSS/inversion wait. Target 1:1.5; draw = data high. Ocu8vSvOGCU [09:39] [09:58]
- Not every absorption; need context. Ocu8vSvOGCU [14:28]
- Taken live with Discord (self-reported). Ocu8vSvOGCU [00:16]

### H. 8 a.m. 1H range model, NQ (09-01 and 10-22-2025)
- H1 Mk5DKZo9_-Q (2025-09-01): NQ futures only ("doesn't work with anything else"). Mk5DKZo9_-Q [04:38]
  - Mark 8am 1H high/low; wait for sweep; entries after 09:30 (pre-9:30 MSS fakes out; if pre-9:30 sweep+MSS, wait for new post-open sweep + MSS). Mk5DKZo9_-Q [01:49] [02:06] [03:40]
  - 1m MSS + close back inside range; entry any PDA (breaker favoured, "unicorn" = FVG + breaker; order block). Mk5DKZo9_-Q [02:56] [05:30] [09:54]; aggressive market entry if no unfilled PDA left. [07:07]
  - Stop beyond swept extreme. Mk5DKZo9_-Q [05:46] [08:36]
  - 1:2 partial 40-50% then BE; final = opposite side of 8am range; 1:2 minimum. Mk5DKZo9_-Q [03:09] [05:46]
  - Claim: equity curve 60% win rate, >1:2, "around 90%" in a few months, tested to July plus 2022-2024. Mk5DKZo9_-Q [00:00] [00:12]
- H2 dyGl-XkMUwQ (2025-10-22): NQ futures only. Wait for 8am candle close; 1m sweep after next candle opens; MSS with body close AND close back inside range; entry retest of 8am level or breaker (favourite); stop above breaker or swept high; target opposite 8am side (claims 1:7, 1:8). dyGl-XkMUwQ [02:53]-[05:29]
  - BE: optional; he does NOT use BE, no partials; if wanted, BE at unfilled 5m FVG in range but only if >=1:1, recommended 1:1.5. If opposite side gives <1:2, move to BE there and hold to 1:2 minimum. dyGl-XkMUwQ [06:26]-[07:20] [09:44] [11:36] [14:38]-[14:53]
  - Optional SMT with ES. dyGl-XkMUwQ [07:50]
  - No explicit 9:30 requirement here.

### I. 7 a.m. (gold) / 8 a.m. (NQ) one-candle model, 2m entry - osc_hFXmQZA (2025-10-06)
- 1H 7am candle high/low (gold); NQ 8am. osc_hFXmQZA [02:32]
- Next candle sweeps; drop to 2m (1m too volatile on gold); CISD (preferred) or MSS/inversion; THEN close back inside range. osc_hFXmQZA [04:53]-[06:36] [11:05]
- Entry: immediately if barely past CISD, else retest; far past range -> 50% fib. osc_hFXmQZA [07:59] [11:48]
- Stop beyond extreme "always"; if wick huge, at 50% of wick. osc_hFXmQZA [07:22] [15:55]
- Target opposite range end (about 4.3R example); minimum 1:2; if opposite end <1:2, BE there, hold to 2R. osc_hFXmQZA [07:22] [12:01]-[12:17]
- BE: usually none; optional partial + BE at 1:2. osc_hFXmQZA [08:24] [08:39]
- A = plain; A+ = also taps unmitigated 1H order block (last candle) / FVG beyond range level. osc_hFXmQZA [09:18]-[10:24]
- Both sides swept examples still traded. osc_hFXmQZA [10:51] [12:43]
- Optional HTF order flow filter. osc_hFXmQZA [12:43]
- News helps (purge then original direction). osc_hFXmQZA [14:33]
- Claims: win rate A ~55-60%, A+ ~60-65%; says consistent 70-80% at 1:2 claims are lies, 45-55% enough. osc_hFXmQZA [03:18]-[03:47] [14:07]. Mentions prior video with NQ tested results. [08:50]

### J. Gold 4H FVG + 15m SMT/CISD - ugsA3FHiF0I (2025-09-30)
- Bias: 4H order flow (respect/disrespect PDAs). "3-second rule": unclear trend, don't trade. ugsA3FHiF0I [02:01] [14:56]
- Nearest 4H FVG; tap; 15m SMT vs silver (EURUSD vs GBPUSD/DXY, BTC/ETH, NQ/ES); "most important". ugsA3FHiF0I [03:13] [04:14] [12:40]
- CISD: close past body of the candle that swept; bullish sweeping candle = lower probability. ugsA3FHiF0I [05:22] [16:46] [17:17]
- Entry retest (direct if close); alt: swing low formation or 50% of 4H FVG. ugsA3FHiF0I [06:33] [13:45] [17:46]
- Stop below low. Target liquidity or fixed 1:2. ugsA3FHiF0I [06:47]
- BE at 1:1; funded account: must take partial at 1:1; challenge: no partial, hold to 1:2. ugsA3FHiF0I [07:15] [07:29]
- Sessions: London 03:00-05:00; NY (gold/FX) after 07:00 to 11:00; "avoid 6:00 till 7:00" (calls it lunch hour; garbled/inconsistent). News: avoid ~5 min before high impact, wait then sweep + MSS/CISD. ugsA3FHiF0I [08:11]-[09:13]
- Draws: session H/L, PDH/PDL, PWH/PWL, first high/low formed in FVG (intermediate term). ugsA3FHiF0I [14:14]
- Live: Discord trade, limit entry about 8 a.m., BE before 10 a.m. news, 1:2 hit (self-reported). ugsA3FHiF0I [10:59]-[11:59]. Title claims 73% win rate (title only).

### K. Daily 2-candle bias + 15m PO3 (09-16 and 09-23-2025)
Bias: two consecutive same-direction daily candles, 2nd closing beyond 1st's high/low -> trade 3rd day that way. bUKt8df141U [00:33]-[02:13]; CD041rzY67Y [02:29]
- CD041rzY67Y adds: 2nd candle wicks above 1st high and closes below = bearish day, first target 0.79 fib (OTE). CD041rzY67Y [04:03]-[04:50]
- 15m: unswept liquidity left of daily open; sweep; MSS / CISD (preferred) / inversion; entry FVG, order block, breaker or retest. bUKt8df141U [03:41]-[04:43]; CD041rzY67Y [06:13]-[07:11]
- Stop below low (example: below bodies). Target day-2 high/low if unswept else 1:2 (CD: -2 std dev, 1:2-1:4). bUKt8df141U [04:43] [11:34]; CD041rzY67Y [09:15] [12:24]
- Session: bUKt8df141U [09:44] allows Asia/London/NY; CD041rzY67Y [07:11] London/NY kill zones only, avoid Asia.
- Std dev (CD): fib on last MSS pre-sweep; -2/-2.5 manipulation, -4 rare; liquidity near level strengthens; optional SMT / 15m FVG. CD041rzY67Y [07:44]-[09:31]
- Instruments: gold (and NQ); FX consolidates on daily. bUKt8df141U [02:58]; CD041rzY67Y [12:37]
- bUKt8df141U claims above 70% win rate, up to 1:5-1:10; shows a bias failure. bUKt8df141U [00:00] [08:52]

### L. Daily bias (EL narrative) + 15m FVG + 1m inversion, NQ - YKbkZ4eRd04 (2025-09-11)
- Daily: where delivering from / where going; ERL<->IRL. 1H must respect PDAs (wants two respects); choppy = skip. YKbkZ4eRd04 [00:13]-[01:46] [11:16] [12:56]
- Without daily FVG: draw = opposite low; entries in premium of range (above 0.5 for shorts) better. YKbkZ4eRd04 [03:11]-[04:27]
- After 9:30 only; 15m FVG (or 5m; "mostly 15"); Judas swing. YKbkZ4eRd04 [06:06]-[07:07] [09:13]
- 1m inversion with volume/displacement; all gaps; highest TF 1m-5m inversion. YKbkZ4eRd04 [07:54]-[08:20] [09:28] [16:46]-[19:27]
- A = FVG + inversion; A+ = also SMT with ES (gold: silver). Takes both, A+ best. YKbkZ4eRd04 [07:37] [08:57] [10:38]
- Invalid if closest liquidity taken before entry close. YKbkZ4eRd04 [10:10]-[10:38] [17:15]
- Stop below bodies; BE at closest liquidity ("according to the data that I have collected"); target 1m equal highs or usually 1:2. YKbkZ4eRd04 [08:20] [09:45]-[10:10] [14:18]
- Claim: daily bias right "80 and 90%". YKbkZ4eRd04 [16:00]
- Earliest IFVG-model version in this batch.

### M. 10am 4H PO3, Oct version - fAkQOcbChV4 (2025-10-10), "one setup for life"
- Gold/NQ futures (CFD gold 9am). fAkQOcbChV4 [02:28]-[02:45]
- Bias (intraday, required): 6am 4H closes above 2am high = bullish; wicks above and closes below = bearish; both sides of 2am swept = skip; neither swept = skip. fAkQOcbChV4 [06:48]-[09:09]
- On 5m: liquidity left of 10am open; sweep; 5m CISD or inversion of first presented FVG of the leg. fAkQOcbChV4 [03:41] [05:04]-[05:29]
- FVG beyond open = optional confluence. [09:38]
- Entry retest, but "most of the time" direct. fAkQOcbChV4 [14:14]
- Stop below low "always"; target default 1:2; std dev optional. fAkQOcbChV4 [10:36]-[11:17] [12:44]
- BE at 1:1 or 1:1.5; at 1:1.5 partial ~30%; rest to 1:2/2.5. fAkQOcbChV4 [11:17]-[11:32]
- Full TP once hit next day's Asia (held overnight). fAkQOcbChV4 [12:58]

### N. Mindset video - 1Y19QjyLt6M (2026-01-17): no setup.

## 2. Risk / trade management parameters
- No position size, % risk, contract count rule or daily loss limit stated in this batch, except live trade with 1 NQ contract. LO5xTXRYN8Y [01:54]
- Max trades: 1H PO3 3/day (one per session); TBV 3 max, 2 preferred; gold 8pm 1/day. W6Cd0yiOTtc [00:41]; PGK_wp_H_8U [06:53]; Yinhff6uLyw [00:40]
- RR: default 1:2; 1:1.5 on IFVG model when draw close; 2R minimum for B2, H, I.
- BE by model: IFVG = closest liquidity (CLDEIsNpVRc [05:21]); TBV = 1:1 (PGK [03:33]), 6HMG optional 1:1; 8pm gold = 1:1 + partial; 4H gold = 1:1; 10am Oct = 1:1-1:1.5; 8am Sep = 1:2 after 40-50% partial; 8am Oct and 7am gold = mostly none; B2 = mostly none until -2.
- Partials: funded = partial, challenge = none (ugsA3FHiF0I [07:29]). Others: PGK 1:1 optional (he skips [12:29]); 10am Oct 30% at 1:1.5; 8am Sep 40-50% at 1:2.
- Scale-in allowed in PO3. a5nZhjyCCJo [06:18]; exkANBItgUc [17:26]
- News: avoid setups just before high impact (~10 min KBGaDKKtUMo [02:29]; ~5 min ugsA3FHiF0I [09:00]); CPI day he cut target to 1-1.5R (ehV08YNaNAc [10:57] [11:27]).
- Intraday exit: 1H PO3 exit at candle close. W6Cd0yiOTtc [10:59]

## 3. Prop firms / accounts / results (ALL SELF-REPORTED, UNVERIFIED)
- "over eight years" trading: KBGaDKKtUMo [00:11], dyGl [01:31]; "almost 8" fAkQOcbChV4 [00:13]; "over nine years" a5nZhjyCCJo [00:00]; "over 8" osc [00:00].
- "currently I am funded with over $1 million collectively including Apex, top(step, likely) FTMO and funded next". KBGaDKKtUMo [00:23]
- "10 funded accounts ... 500K with Apex". 6HMG-NO2h_A [00:00] [02:40]; "my 10 [funded] accounts" [09:34]
- "currently funded with five props". dyGl-XkMUwQ [01:43]
- "six-figure funded trader managing multiple [prop] accounts ... multiple payouts". CLDEIsNpVRc [01:02]
- Students: "more than 100 funded" fAk [00:13], dyGl [01:43]; "hundreds" KBGa [00:11], CLDE [01:02], osc [00:00].
- Live trades claimed: 10am long on first trade of year (lN7oMZ_S8xI [11:28], exit -2); CPI day 1-1.5R (ehV [08:50]); 1:2 with Discord (CLDE [09:27]); 1:1.5 (KBGa [07:44]); 1 contract 1:1.5 (LO5x); footprint long (Ocu [00:16]); TBV trade (wpvz [05:04]); 5.38RR in replay example (nV9 [12:24], example not stated as taken).
- Win-rate claims: >75% 10am (nV9 [00:26]); 10am A 55-65%/70, A+ 65-70%+ (lN7 [20:57]); -1 close 80% distribution (exk [08:17]); TBV 70% (PGK [07:17]), 70-75% (wpvz [05:20]), 80% (6HMG title/[00:00]); 8am NQ 60% (Mk5 [00:00]); 7am gold 55-65% (osc [14:07]); daily-bias gold >70% (bUK [00:00]); titles: CLDE "80%", ugsA "73%".
- Platforms/promos: FX Replay (code) wpvz [05:20]; MotiveWave Ocu [01:26]; TradingView indicator "HTF bar" for 4H candle overlay (caption "HTF bar of three by 2 degrees", name garbled) nV9 [10:06]; Discord/VIP link throughout.

## 4. Verbatim quotes (caption text, lightly punctuated)
- "I am a six-figure funded trader managing multiple profit accounts." CLDEIsNpVRc [01:02] ("profit" = prop)
- "Whenever this setup is presented to me, I'm going to take it with my eyes closed. And it has over 75% win rate." nV9gknhy2Ew [00:26]
- "I only trade three setups. One is the IFG model. One is the Midas model which happens during Asia for gold. And the third one which is my favorite is one setup for life." exkANBItgUc [00:00]
- "I need minimum 2 RR. If I'm not getting two RR till -2 or -2.5 that power of three setup in my eyes is not good" exkANBItgUc [07:42]
- "in trading, your main goal should be to protect your capital rather than hitting home runs" 7rpncfx75HY [09:58]
- "I've gotten more success when I go for a fixed risk-to-reward ratio." CLDEIsNpVRc [05:21]
- "it shouldn't be a choppy price action like this and then we get inversion. That is a low probability inversion" CLDEIsNpVRc [08:57]
- "whoever like says that they have a strategy which has like 70 80% win rate a consistent win rate... they're just lying to you and they're selling you a fake dream." osc_hFXmQZA [03:33]
- "As long as you have a 50 55% win rate or even 45% win rate with one to two risk reward consistently, you are going to make money" osc_hFXmQZA [03:47]
- "If you have a funded account then you have to take a partial... if you are in a challenge phase... I would not take a partial here." ugsA3FHiF0I [07:29]
- "The only reason why personally uh me myself I go break even because I have this weakness where if I see the price going down..." Yinhff6uLyw [13:26]
- "If I'm risking the amount that I'm comfortable losing, then it shouldn't matter." dyGl-XkMUwQ [11:48]
- "now says there's no buying and selling pressure I disagree with that... I trade whatever works for me" PGK_wp_H_8U [04:15]
- "So basically absorption is this we have negative delta when we sweep the liquidity inside the wick area not the body" Ocu8vSvOGCU [11:45]
- "Profitable traders are not special. They just stop using trading to fix their emotions." 1Y19QjyLt6M [04:50]

## 5. Psychology
- Identity framing: behaviour is goal-driven (boredom, dopamine, ego); anti-vision / minimum viable vision / 1-year, 1-month, daily actions; gamify. 1Y19QjyLt6M [00:20]-[04:50]
- Over-complication, no rules, multiple strategies -> dopamine trades, blown accounts. a5nZhjyCCJo [00:25]; 7rpncfx75HY [00:00]; dyGl [00:00]
- Realistic expectations; no holy grail; anti-Lambo/course sellers. osc [03:18]-[04:21] [16:47]
- Don't take every candle (overtrading). f7UXeZ1AZtA [00:42]
- Demo first then live. ugsA3FHiF0I [00:42]; build confidence by own backtest. Yinhff6uLyw [14:11]
- BE is psychological: use if reversal near TP hurts. Yinhff [13:04]; dyGl [09:56]
- Skip days without clear bias. kz2 [06:03]; fAk [08:55]

## 6. Era comparison (within this batch, by upload date; other batches not read)
- Sep 2025: daily-bias driven (K, L), 15m PO3, London/NY kill zones, SMT optional; 8am NQ range model with 1:2 partial + BE.
- Oct: range-candle models (7am gold 2m, 8am NQ, 8pm gold) emphasising "no bias"; 10am PO3 with 2am/6am bias, 5m entries; footprint absorption.
- Nov: 10am PO3 with 2am/6am bias, 15m FVG, 1m entry; TBV sweep-candle family appears, rules shift (15m+ -> 5m+ -> 3m+; FVG not required -> required).
- Dec: IFVG model (post-9:30, 1m-5m highest inversion, BE at closest liquidity) as "live" model; 10am PO3 drops 2am/6am bias, SMT becomes "most important", -1 close "silver bullet" variant.
- Jan 2026: 10am PO3 + SMT + CISD with A/A+ grading; 1H candle PO3 with 5m sweep (scalps, 3/day); mindset content.
- "Only/one setup" claim attaches to different models: 10am PO3 (fAk, kz2, nV9, exk), 9:30 IFVG "only strategy I'll be using in 2026" (CLDE [00:00]), "only trading strategy you need in 2026" = 10am PO3 (lN7 [00:00]), "only GOLD strategy" = 1H PO3 (W6C title).

## 7. Internal contradictions / caveats
- Daily bias "needed" (CD041rzY67Y [01:17]) vs "no bias needed" (most later videos).
- SMT: "most important, won't work without" (ehV [04:04]; lN7 [03:46]) vs absent in B2 and kz2/fAk; optional in 1H PO3 and IFVG.
- 5m vs 15m priority after 9:30: 5m first (CLDE [03:20], 7rpn [03:20]) vs 15m preferred (KBGa [01:30], YKbk [09:13]).
- CFD: 10am model "not for CFDs" yet gold CFD (XAUUSD) shown in 1H PO3 and forex in TBV.
- -1 silver bullet defined two ways: close beyond -1 as confirmation (exk) vs pullback entry between -1 and -1.5 after missed entry (ehV).
- Entry after CISD: mostly retest (ehV, lN7) vs mostly direct (fAk [14:14]).
- Caption quality: numbers like "121" = 1:1, "1 to2" = 1:2; "50-minute" = 15-minute in context; "epics" = Apex.
- Many examples are chart replays; outcomes sometimes unverified by speaker ("I'm not sure if it hit").

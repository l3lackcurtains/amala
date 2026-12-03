# Faiz SMC: research notes, batch F (46 videos, 2022-11 to 2023-11)

Source: auto-caption transcripts, `tr/transcript-<id>.txt`; read oldest to newest. Obvious term errors normalised (order block, fair value gap/FVG, MSS, BOS, ChoCh); numbers as captioned. `[ID MM:SS]` = citation (timestamps are start of ~1-minute passage). All performance figures self-reported, unverified. Channel host calls himself "Faz/Fez". Course/Discord/mentorship promos recur.

Section A: chronological per-video log (models + rules). Section B onward: synthesis.

## A. Chronological log

### 2022-11

**PcmNVXHdiCo (20221105) "ABC pattern" model**, one of "nine trading strategies" [00:00]
- No daily bias needed; follow rules strictly [00:00].
- 15m ABC liquidity sweep in London or NY session: A leg, small B counter-leg, C leg sweeps A extreme [01:06].
- First candle that sweeps must be the extreme; no later candle wicks/closes beyond it; price returns into range [02:11, 03:23].
- 1m MSS inside range, on structure created BEFORE the sweep; structure formed after touching range line invalid; body close, wicks don't count [04:37, 06:01, 13:53].
- Entry: sell/buy limit at extreme FVG or OB; will miss some trades [07:13].
- Stop above first FVG candle. Target: B leg low. Setup invalid if target hit before entry [08:19, 16:35].
- "risk management is totally up to you I'm not going to teach you risk management"; go breakeven after a structure breaks in-trade; optional partials/trail [08:19].
- Example claimed ~1:8 [12:24]; "found out these things... back testing like for months" [11:02].

**vH00g-eVLO8 (20221107) 9:30 AM indices model** (NAS100, S&P500) [00:00]
- NY time. Window 9:30-11:59 only [01:14].
- Mark high/low formed from 00:00 NY open to 9:30; wait sweep of either (or other liquidity) after 9:30; 1m MSS (body); enter extreme (last) FVG [01:14-04:29].
- Stop above body of candle (or swing high for safety); target clear swing low; BE once structure breaks; partials at FVGs; trail above lower high [05:40].
- Examples claimed 1:10, ~1:2.1, 9.79R; admits hindsight, "I did not take this trade" [05:40, 07:10, 12:58].
- Adding daily bias raises win rate [12:58].

**jMb6JvVLJ6k (20221109) HTF ABC** ("made me a lot of money" [00:00])
- 4H ABC; bigger pullback = better; sweep may extend some candles but not a real breakout [00:00-01:09].
- 15m MSS; entry extreme ORDER BLOCK (not FVG here); closest FVG only if FOMO [02:21-03:41].
- Stop beyond the high/low (not just under OB) [08:26]; target B leg extreme; partials along way [12:13].
- Hindsight examples claimed 6.28R, 16R, 44R (to full target) [08:26, 12:13, 13:39].

**jiMOiTTpQgk (20221113) ABC, 3 rules, 5m/1m, single TF**
- "follow those rules like a robot" [00:00].
- ABC sweep; MSS inside range (body close); extreme FVG; target B extreme, don't chase [03:34, 09:13].
- Large FVG: fib 50% of gap for entry, stop below candle body [10:27].
- Partial 1 at first structure break + stop to BE; partials at FVG; small partial; runner to significant low ("90 percent chance") [12:57-14:03].
- Optional filter: 4H trend + premium/discount 0.5 fib, then 5m ABC; claims +5-10% win rate or more [15:03-17:15].

**a8ccJTZlQyA (20221118) daily bias, 5 rules**
- 1) recent liquidity sweep; 2) resting liquidity opposite; 3) FVG/OB near price; 4) premium/discount (EQ 0.5): longs only discount, shorts premium; 5) (optional) market structure [00:00-08:06].
- Expectation: "you're going to be right only 40 to 50% of the time" [09:14]. Shorted bias on EURUSD [11:27].

**9p_k4r68Ewo (20221121) "live" trade, NAS100, DEMO**
- "of course this is demo trading" [00:00]. 5m under-over pattern (taught in mentorship), 1m MSS, extreme FVG, stop below candle body, ~1:2 to relative equal highs [00:00-02:47].
- Said already took 3 trades that day on "main account", lost one, two ~1:2 wins; "very small because I do not usually trade on Monday" [04:36].
- Used 9:30 strategy [04:36].

**13iZ-FDGbSw (20221124) inside-candle fakeout** (4H/Daily preferred; 1H only after mastery)
- Second candle fully inside prior (wicks included); mark its high/low [00:00].
- Drop to 5m (from 4H) or 1H (from daily); fakeout one side, body close back with momentum (want 1-2 momentum candles); enter retest; stop beyond fakeout; target opposite side liquidity [01:00-02:08, 06:13-07:18].
- Examples: 5.2 pip stop, 6.47R; 2.76R; 5.5R (hindsight) [05:02, 08:18, 09:16]. "back tested this like hundreds of times" [05:02]. Jokes sharing may stop it working [10:19].

**kcIm2C6mSpM (20221128) SMC 4-rule** (1H POI / 15m refine / 5m entry; alt 15/5/1 or 30/5/1 [18:50])
- HTF OB (preferred over FVG); refine; ABC/"turtle soup" into POI (mandatory; "ICT calls it turtle soup I call it ABC"); ChoCh AND BOS; entry extreme OB with FVG [00:00-04:27].
- Stop below level; targets highs/FVG; London or NY; if on gold example entries until 4pm NY [10:08, 17:21].
- If BOS entry zone is filled early, wait next HH and use OB below new higher low [12:16-14:50].
- "you're going to make um a lot of money of course in demo trading I'm not a financial adviser and I'm not telling you to use this in real markets" [11:09]. Examples 6R, 5.29R, 5.73R (hindsight).

### 2022-12

**Sg3UjRiBsCw (20221205) Forex midnight-open model** (EURUSD favourite, GBPUSD)
- NY midnight open: shorts above (premium), longs below [00:00-01:00].
- Mark high/low midnight to 8:29; after 8:30 wait sweep; 1m MSS with displacement; extreme FVG [01:00-04:13].
- Window to 12:00 NY; close open trades before 12 [04:13].
- Stop at body top of first FVG candle or at high/low; large wick: mid-wick [06:47-07:55]. Target nearest liquidity ("low hanging fruit").
- One loss = done for day; "you're only going to take one trade per [day]" [11:35-12:41].
- Claimed win rate 55-60% without bias, ~70-75% with bias on EURUSD [09:11].

**u487jXtL0h0 (20221219) ABC + POI (with trend)**
- BOS then supply/demand/OB/FVG at extreme; ABC with C leg into POI (not piercing through); MSS on structure below range line; extreme FVG/OB; stop at high or above OB; target prior low/high; kill zones only [01:15-06:07].
- Promo: course with ~9 strategies, 40% off, Discord [14:22-15:41].

### 2023-01

**1BVod-dVBnM (20230111) Power of 3 / AMD**
- "for me SMC is ICT" [00:00]. HTF D/4H trend; execute 1H/30m/15m; accumulation, manipulation into OB, distribution; also OTE second entry [00:00-04:19]; longs below 0.5 [08:56].
- RR shift: "a lot of ... SMC Traders ... keep their stop loss to ... two Pips one pip that is absolutely wrong ... I could be happy with one to two ... nowadays I'm only targeting one to two because I'm in and out of a trade immediately" [07:47].
- London/NY only; "time is the most important element" [08:56].

**FmfjzDFOmHo (20230115) 1H SMC (one TF; 4H ok)** (422k views)
- Trade trend only; after BOS require clear liquidity/consolidation (equal lows, S/R, trendline) before price returns to OB; OB with no liquidity build in front = skip [00:00-06:20]; OB below 0.5 fib [08:45]. Admits a probable loser example [11:11].

**NfdwgiEoeLc (20230125) SMT + order flow + killzone** (S&P/NAS)
- 15m order flow; SMT divergence; trade the instrument that swept; 1m MSS; setup void if the other index also sweeps before MSS [00:00-04:51].
- Entry window: indices 9:30 to "11 5"/11:15 captioned, close by 11:30; forex from 8:30 [04:51-06:16].
- Example ~1:5; "even with like a 40 win rate you can become profitable" [10:11].

**DAkmVugVvpE (20230130) valid order block** (175k views)
- Valid OB must sweep liquidity before BOS/MSS; OB = whole group of consecutive opposite candles that swept; use bodies (open/close) not wicks [01:14-04:58].
- Refine: 2nd/last candle, or LTF extreme FVG first candle [03:50].
- London/NY kill zone; premium/discount + HTF order flow plus [04:58-06:23].

### 2023-02 to 2023-04

**Y3LyMAP_Ab4 (20230215) valid liquidity sweep**
- Sweep/entry must be in kill zones: London 03:00-06:00, NY 08:30-11:15 NY [01:00].
- Model 1 (stronger): 3-candle; candle 2 is the extreme; candle 3 does not break that extreme, closes beyond candle 2 opposite end; enter retest or LTF FVG [01:58-04:43].
- Model 2: 2-candle; sweep candle, next candle must not exceed it; then LTF MSS [06:14].
- Pattern TF 15m minimum [07:33]. If TF candle closes beyond sweep before MSS = invalid [14:19].
- "live" trade shown with executions, ~1:2.4 [16:37]; examples 2.38R, 5R.

**CMRNPmy09hA (20230222) ABC/ABCD + confirmation**
- 1H ABC + 1H MSS; 15m extreme FVG first candle; require BOS after ChoCh (inducement); risk entry at POI or 1m confirmation MSS in kill zone [02:31-05:35, 09:01]. Breaker with FVG preferred to avoid missed fills [11:18].
- Partials: "two partials and one final TP" with BE after level break [13:28].
- Examples 5.19R/4.1R/10R (replay, "cherry picked") [09:01, 12:21]. Course $97, community ~500 [13:28-14:36]. "Live trade" at end is music, no explanation.

**4x9Mq2SE5-8 (20230317) high-probability MSS**
- Trend first; HTF (daily; scalpers 1H) liquidity taken before LTF (4H; 5/15m) MSS [01:08-03:42].
- HP MSS = break of the swing that mitigated an FVG before the last BOS/sweep [04:43]. Alt (ICT 2022): sweep, reaction FVG, retrace, BOS leaving FVG; he says "I don't trade this method" [07:34-08:48].
- Discord shares "basically ... signals from me" [16:11].

**iz4SpwRdEx8 (20230326) crypto range fakeout** (BTC, sometimes ETH; no alts)
- After pump/dump, range with ~3 touches/reactions each side; wicks ignored, body close defines; fake one side, close back in, enter retest (or MSS+FVG/OB); stop beyond fake low/high; target opposite side; partials/1:2 optional [01:08-10:55].
- TF 15m minimum; 1H, 4H, daily [05:36-06:46]. Mentions recent LASIK, upload gaps [14:30].

**YUkqtzilGTs (20230404) ICT AM silver-bullet-type** (from ICT Twitter space; he repeats ICT "quit your job within 90 days")
- NY: 9:50 (or 9:55) mark recent 5m high/low; entry only 10:00-11:00; skip if no entry before ~10:50 [00:00-03:39].
- Sweep, 1m MSS + FVG (OB if range small); stop above first FVG candle/high; target opposite liquidity; partial 1:2 at FVG optional; "I would at least go for one to five" captioned in one example (likely mis-caption; he then targets the level, 1.47R case) [07:09].
- Indices preferred; claims "up to 65 win rate" backtested "last couple of days" [07:09].

**_ZxhbBOV5Gc (20230416) on-camera replay backtest of 4H/15m OB model** (USDCAD, Sep-Nov)
- Rules: 4H order flow, 4H OB mitigation, 15m MSS AND entry in kill zones, fixed 1:2; in live account would move BE (not applied in backtest) [00:00-01:13, 06:27, 09:10, 19:37].
- Skips: MSS outside KZ, violated OB, equal lows beneath, consolidation, "fishy" setups; setup unfilled in same session is deleted [05:06, 11:55-13:09].
- Takes one trade that "follows the rules of the strategy but not my trading rules" which loses [15:39-16:55].
- Self-reported tally: first trade loss, then wins; captioned +1, +3, +5, +6, one more loss to +5, ends "five wins ... up by seven percent" in ~2 months on one pair [04:03, 10:33, 19:37, 23:41, 26:13]. (1% risk per trade implied: loss = -1, 1:2 win = +2.) Extrapolates to 5-6 pairs [21:07].
- "you get like three to four eight plus setups per week" [07:52]. "higher time frame is really good for a psychology" [26:13].

**_n1WriZLkIU (20230425) 4H/15m OB model, "pass FTMO"**
- 4H order flow; mark all OBs (bodies, single last candle on 4H; consecutive candles on 15m); mitigation; 15m MSS inside unviolated OB during KZ (captioned "2 am 6 am and seven and 11:30"); "go for one to two risk to reward every single time" [01:23-05:06, 13:21].
- OB valid on body engulf without BOS, re-usable after multiple mitigation (this strategy) [10:04-11:05].
- Stop below OB/low; if huge, deeper entry [12:08]. BE at 1:1 or significant high break [08:37].
- "I do not care about the stop loss I don't care how big it is" [07:33]. Claims 7-8 high-quality setups a week [12:08]. Course update 3.0 [16:32].

### 2023-05 to 2023-06

**UToNfykZgaA (20230506) 5-rule POI + ABC** (ex: 15m/1-2m; also 4H HTF)
- HTF order flow; POI (OB preferred); approach as ABC/turtle soup (inducement); LTF MSS (high-prob = below A-leg level with FVG); MSS and entry in KZ [00:00-05:53].
- "Secret tip": MSS then extra BOS before return = inverse turtle soup, higher probability [10:36-12:46].
- "quit your job ... within like 30 days" if somewhat profitable; beginner 60-90 days [05:53]. $97 one-time; course update 10 May [12:46]. 50k subs [00:00].

**f7QijG1P-nM (20230512) Judas swing**
- 15m order flow (respect of PD arrays); liquidity marked on 15m before 8:30 (forex) / 9:30 (indices); window forex 8:30-11:30; sweep against bias; 1/2/3m MSS with displacement (want 3-4 candles) + FVG; target low-hanging fruit [01:02-08:06]. 4H liquidity as flip filter [04:53].

**oPxktw8-NM4 (20230523) turtle soup / ABCD into POI**
- 4H order flow + 15m; don't enter from first leg's OB (it is liquidity); LTF reversal turtle soup into 4H POI; MSS in KZ 02:00-06:00, 07:00-11:30 NY; no lower than 1H/5m pairing recommended (also 15m/1m) [02:19-12:08].
- Stop at body or high; "in real scenario I put it [at high]" [09:42-10:56]. "turtle soup" = his earlier ABC [10:56].

**rxjgWH_1xVM (20230610) "bread and butter" 4H/15m OB**
- KZ: London 2-5 am ("till six but I prefer five"); NY entries after 8:30 to 11:30 [02:25-03:49].
- 1:2 "maximum"; BE at 1:1 "optional but I always do it"; "I prefer not to lose the capital" [04:56-06:03].
- Only 4H+15m; 1m/5m gets faked out [06:03].
- Claim: Discord signals "over 70 percent win rate" [07:01]. Stop 20 pips ok; rejects 1-2 pip stops [15:29].
- $97 community: signals, course, Q&A; challenge-pass screenshots [12:18-13:23]. Says face reveal coming [16:43].

**QM-NwvlBsTg (20230618) bias: external/internal liquidity**
- External = swing high/low; internal = unfilled FVG in discount/premium (touched = invalid) [00:00-02:19].
- Monthly -> daily MSS; weekly -> 4H MSS; daily -> 1H MSS; external-to-internal higher probability than reverse [03:23-07:40].
- Promises weekly Sunday uploads [15:09].

### 2023-06 late to 2023-08

**Kym3FOwHz_g (20230625) Daily/15m OB** ("best strategy out of all of the other strategies")
- Daily order flow; daily OB (last candle, body) + price below 0.5 fib; 15m MSS inside unviolated OB in KZ (02:00-06:00, 07:00-11:30 NY); entry 15m full OB; target 1:2-1:3 (up to 1:4) [01:08-05:41].
- MSS outside KZ: wait for that low to be taken, fresh MSS in KZ [03:26].
- Reversal: significant weekly swing taken [06:40]. Fractals indicator (Rachel T) [08:42].
- "sometimes you are only going to find two to three setups per week ... all the pairs" ; "the less you trade the more you make" [09:45-10:55].
- $97, going to $150; challenge-pass screenshots [11:59-12:59].

**UkOjZyFmayg (20230710) valid OB guide**
- OB at key level; must sweep liquidity before MSS; KZ-formed stronger; consecutive candles (or single last if interrupted); bodies only; optional last candle/0.5 of single candle (more missed fills) [00:00-12:29].
- Warns BE moves get hit by body-level retest [05:59].
- First sponsor read in batch: Funded Next (no time limit, 15% challenge-phase profit share, balance-based daily drawdown, code FASTSMC 5%) [06:59].

**gs1pu7oStEI (20230716) Daily/1H "mechanical"**
- Daily order flow; daily OB (last candle); 1H MSS (fractal indicator); entry whole 1H OB; stop beyond; 1:2 or 1:3 [00:00-02:17, 09:30-12:06].
- No BE: "You do not go break even, you do not move your stop loss" [07:29] (reverses rxjgWH BE habit).
- Personal change: "before the strategy I would take like three to four trades per day ... now ... two to three trades per week ... in a month ... five to six trades or seven"; good for psychology [03:24].
- "that is what ICT says and I just teach what he teaches ... whatever he says he is absolutely right" [08:32].

**DRDJshaDpV8 (20230723) 5m turtle soup scalp** (core late-2023 model)
- EURUSD/GBPUSD only; 5m; London/NY KZ; whole ABC must form inside one session (A leg not from Asia) [00:00, 03:36].
- C leg 5m BODY close beyond A extreme, then 5m body close back inside; limit on retest of A extreme; stop beyond C extreme; fixed 1:2 only [01:19-04:48].
- Max 2 trades/day; first loses = stop; first wins = may take second [00:00-01:19].
- Avoid red-folder news; invalid if B extreme taken before entry; breakout >~3 candles/big displacement skip; bigger waves better [04:48-05:57, 15:52].
- Window: after 3 am to 11:30/11:55 (entry inside KZ) [07:59].
- Risk 1% [10:38]. Win rate "around 55 to 60 percent ... sometimes ... around 50 to 48" ; bad weeks/months, losing streaks expected [12:37-13:40].
- Face reveal promised next video [16:57].

**iPWBKsiDka4 (20230802) 7 tips (face reveal)** : psychology/personal, see section D.

**pm4CVTeArq8 (20230806) same 5m scalp, "passed my challenge"**
- Self-reported: passed challenge, ~60% win rate (captioned "window"), 11 days; bought specifically to pass with this strategy and film [00:01].
- Rules as DRDJ; BE at 1:1 optional "but I normally let the trade run" [02:23]; trade only 15-20 min after high-impact news [04:42]; no new trade while prior-day trade open [13:19]; skip tiny/huge legs.
- Replay backtest on EURUSD: ends 6 wins 4 losses, +8% (1% risk, 1:2: arithmetic consistent) [20:05]. Includes disputable judgement: one stop-touch counted as win with "3 pips buffer" [17:17]; some trades scored retroactively [09:29, 17:17].
- Community now $150 one-time [20:05].


### 2023-08 to 2023-11

**9OBfmC7-RU8 (20230811) MMXM**
- HTF PD array (daily->1H; weekly->4H); original consolidation, distribution 1 (2 optional, unlimited), MSS in PD array; low-risk entry; add via mitigation blocks only below 0.5; target consolidation extreme [00:00-04:22, 08:24, 13:10].
- Advises exit at 1:2-1:3, one position only: "bad for your psychology" to hold [05:21, 10:32, 11:32]. Examples 2.63R, 6.65R (swing).

**YmOrNIX2B78 (20230813) Silver Bullet** (title "79% WINRATE"; 296k views). Transcript states no 79% figure.
- Windows 03:00-04:00 and 10:00-11:00 NY [00:59]. 1H->5m (or 15m->1m) [01:57, 08:45].
- 1H external liquidity taken (any time), 5m MSS confirms bias, draw = unmitigated 1H FVG in discount/premium [02:56-03:59].
- Entry first/any FVG formed after window opens (pre-existing allowed); extreme FVG for stop [04:53, 13:34]. Fixed 1:2 "you have to stick to this rule" [03:59]. External->internal only. Prefers NY session [11:36].

**kQ0Lzcu4794 (20230820) daily bias, 3 methods**
- 1 turtle soup: daily close beyond high/low, close back, retest flips bias; invalid if opposite swing taken before retest [00:00-04:08].
- 2 external->internal: daily sweep, 1H MSS, target discount/premium FVG (unfilled) [06:59-09:54].
- 3 three-candle swing: draw = third candle high/low; after 00:00 NY open buy below it (sell above) after 15m purge + MSS; invalid if target violated first; target prev day high/low; example 6.52R [14:45-22:36].
- $97; proof on site/Instagram; goal 100k subs by year end [12:50-13:46, 23:36].

**VWFjCYli4-Q (20230827) weekly PO3 + news** ("brand new", "known since 2021" [00:00])
- Self-reported backtest: ~$48,000 total on $100k, 63% win, 2RR, 50 trades, Jan-Aug 25/26 2023, 2 pairs + 1 asset (screen wrongly shows 348) [01:02].
- Trade only high-impact-news days (ForexFactory); weekly open; 4H pre-open highs/lows; sweep on news day (75% of time Tue/Wed); 15m MSS; entry in KZ; 1:2/1:3/nearest liquidity; missed entry -> next day needs fresh continuation purge [02:11-07:41]. After news 80-90% of time [08:33].
- Instruments EURUSD, NAS100/S&P500/US30, GBPUSD, gold optional [04:20].
- Community $200 here [16:52]. "I love to teach ... I do not want to forget these concepts" [20:42].

**e4xUgW0yAGM (20230905) 5m turtle soup + invalidations** (76k views)
- Self-reported: bought challenge for strategy; phase 1 in 11 days, phase 2 in 7 days, live +2%, withdrawal pending 9 Sep [00:00].
- Max 2/day; stop after first loss; fixed 1:2; BE at 1:1 [01:00]. London 03:00-06:00; NY structure fresh after 08:00 (not from break) [02:08, 04:40].
- 5m body close beyond A extreme then back; entry retest [03:26].
- NEW invalidations: C leg reaches -0.5 fib extension of B-to-A (true breakout); price taps 0.705 OTE (stricter 0.618) before entry [05:49-08:31].
- 1:3/1:4 only if can tolerate losing streaks [12:44]. Avoid news; trade 10-15 min after [15:09]. Community $200, code 25% off -> $150 [10:39-11:33]. Sick after 12h flight [15:09].

**mnnQNarw3jg (20230910) weekly PO3 mechanical (news filter REMOVED)**
- Weekly open; nearest 4H high/low left of it (after first 4H candle closes); raid; 15m MSS; entry OB/breaker/FVG in KZ; min 1:2 or fixed 1:3; JPY pairs may use Asia [00:59-04:00, 07:17-10:31]. Favourite asset NAS100 [04:00]. Hindsight examples admitted [06:11].
- Price back to $97 "couple of weeks" since people could not afford $200 [00:00].

**crwkFC51Azk (20230920) "ICT's son" model** (title "81% WINRATE")
- 1H draw; 1H external taken, 5m MSS, 5m swing formed then taken, 30s FVG entry (needs paid TradingView); killzones incl PM [01:07-07:20, 13:49].
- ICT version: 12 handle stop, 10 target, claimed >80% strike [07:20-08:35]. Faiz: 10/10 handles, 1:1; reduce stop if draw closer [08:35, 18:48]. Alt 15m/1m/15s [23:23].
- Self-admits "I'm actually new to this strategy as well" [21:53]. "81%" not stated in transcript as his result.
- $97 (49% off $200); "funded Trader multiple accounts holder" [20:02-20:56].

**55R9F_wABnY (20231008) passed another FundedNext challenge**
- Self-reported: ~70% win, ~13 trades; says withdrawal secured (shown later, not captured in captions) [00:00].
- 4H order flow + OB (last candle) or sweep of lower-high/higher-low; 15m MSS; KZ MSS improves; 1:2 or 1:3 [00:57-05:45].
- "every single strategy out there works it's all about your psychology" [06:42].

**SZ1A2mC-7PI (20231016) top-down, personal process** ("six-figure funded Trader managing multiple accounts")
- Daily bias (weekly if unclear = swing) via external/internal; news calendar (high/medium), trade 15-30 min after; Monday consolidation [00:00-02:06].
- Alignment D->1H->5m or W->4H->15m; entry at PD array after 5m MSS; target 1H low rather than far draw; inducement or ABC entries preferred [03:00-07:17].
- Risk: BE at 1:1, exit 1:2/1:3; very clean (80-90% confidence) give room to 1.5R-2R before BE [07:17-08:20].
- Wicks allowed as MSS in an example [10:28] (earlier: bodies only). Once traded a pair, moves to next [15:05]. Example "sent out in my Discord" [08:20].

**UtnMXJM_OLI (20231020) quit full-time** : section D.

**8hMVwi_WJww (20231025) prop firm ugly truth** : section C.

**Gq2iiRkT0ao (20231031) trading vs gambling**
- Risk 1-2% per trade, expect 3-4% per trade (i.e. ~1:2) [01:48]. Rejects full-margin; emotional discipline vs overtrading/overleveraging [02:40]. Generic content.

**mOuoSpirk2s (20231102) ICT "personal" MMXM**
- HTF FVG above buy-side liquidity; HTF last low; 1H (min 30m) original consolidation; entries: breakout retest, accumulation legs (not preferred), smart-money reversal, second distribution (best, "Silver Bullet of MMM"); D->1H->5m optional [01:05-09:06]. Fractal to 30s [08:08].
- Example 2.5R without BE; "trading is not supposed to be perfect" [11:52]. Urges watching ICT original [14:24]. Sick, no camera [09:06]. $97 [15:48].

**Rm1nulsCEdQ (20231108) consistency steps** ("currently managing four funded accounts" [00:00]) : sections C, D.

## B. Recurring models (synthesis)

| Model | Conditions | Entry | Stop | Target | TF / session |
|---|---|---|---|---|---|
| ABC / turtle soup + MSS (Nov 2022 core) | sweep of A extreme; MSS on pre-sweep structure | extreme FVG/OB | beyond FVG candle or sweep extreme | B extreme | 15m/1m; 4H/15m; London/NY [PcmNVXHdiCo, jMb6JvVLJ6k, jiMOiTTpQgk] |
| 9:30 indices daily H/L | sweep of 00:00-09:30 range | extreme FVG after 1m MSS | above FVG candle | swing low, partials | 9:30-11:59 [vH00g-eVLO8] |
| Midnight-open forex | sweep of 00:00-08:29 range; premium/discount to 00:00 open | 1m MSS displacement FVG | FVG candle/high | nearest liquidity | 8:30-12:00; 1 trade [Sg3UjRiBsCw] |
| Inside-candle fakeout / range fakeout | inside candle or 3-touch range; fake + body close back | retest | beyond fake | opposite side | D/1H, 4H/5m; crypto 15m+ [13iZ-FDGbSw, iz4SpwRdEx8] |
| HTF OB + LTF MSS (spring-summer 2023 "bread and butter") | HTF order flow; OB mitigated, not violated; MSS in KZ | LTF OB (consecutive bodies) | beyond low/high | fixed 1:2 (1:3) | 4H/15m, D/15m, D/1H [_n1WriZLkIU, rxjgWH_1xVM, Kym3FOwHz_g, gs1pu7oStEI, 55R9F_wABnY] |
| 5m turtle soup scalp (Jul-Sep 2023, challenge model) | 5m body close out then back in, fresh in-session ABC | limit on retest of A extreme | beyond C | 1:2 fixed | EURUSD/GBPUSD, London 3-6, NY [DRDJshaDpV8, pm4CVTeArq8, e4xUgW0yAGM] |
| ICT 9:50-11:00 | 5m H/L at 9:50; sweep; 1m MSS FVG after 10:00 | FVG/OB | above | opposite liquidity, partial 1:2 | indices [YUkqtzilGTs] |
| Silver Bullet | 1H external taken; 5m MSS | FVG in 3-4 / 10-11 | above extreme FVG | 1:2 | [YmOrNIX2B78] |
| Weekly PO3 | weekly open; 4H raid; (news day, Aug version only) | 15m MSS then OB/FVG in KZ | beyond OB | 1:2-1:3 | [VWFjCYli4-Q, mnnQNarw3jg] |
| MMXM | HTF PD array; consolidation + legs; MSS / second distribution | FVG/mitigation block | beyond low | consolidation extreme, or 1:2-1:3 | D/1H/5m, W/4H [9OBfmC7-RU8, mOuoSpirk2s] |
| 30s "son" model | 5m MSS, 5m swing purge | 30s FVG | 10 handles | 10 handles | indices KZ [crwkFC51Azk] |

Common: sweep -> MSS/displacement -> FVG/OB; HTF order flow ("autoflow"); premium/discount 0.5; kill-zone time; entry void if target taken first.

Kill-zone definitions drift (NY time): London 3-6 / NY 8:30-11:15 [Y3LyMAP_Ab4 01:00]; 2-6 / 7-11:30 [_n1WriZLkIU 03:43 (caption garbled), oPxktw8-NM4 07:09, Kym3FOwHz_g 03:26]; London 2-5, NY after 8:30 [rxjgWH_1xVM 02:25]; London 3-6, NY after 8 [e4xUgW0yAGM 02:08]; 2-5 and 7-11:30 [Rm1nulsCEdQ 02:31]. Forex window 8:30-11:30 [f7QijG1P-nM], indices 9:30-11:15 [NfdwgiEoeLc].

## C. Rules with parameters

Risk per trade
- 1% implied/stated in backtests [DRDJshaDpV8 10:38, pm4CVTeArq8 11:50].
- Challenge: 1%, "or if you want to go a bit aggressive ... two percent", never vary [iPWBKsiDka4 02:32-03:23]. Exception: near target with days running out, risk 4-5% for a retry [iPWBKsiDka4 03:23-04:19].
- Gambling video: 1-2% [Gq2iiRkT0ao 01:48].
- Latest: personal up to 3%; funded fixed e.g. 1%; challenges 1-2% max, "I would never risk 2% on my funded account or challenge account" [Rm1nulsCEdQ 04:19-05:12]. Never escalate after loss.

RR / management
- 2022: structural targets (B leg), 5-44R examples, partials + BE [jMb6JvVLJ6k, jiMOiTTpQgk].
- 2023: 1:2 standard; 1:2-1:3; 1:1 (30s model); rejects 1-2 pip stops [1BVod-dVBnM 07:47, rxjgWH_1xVM 15:29].
- Partials: two partials + final [CMRNPmy09hA 13:28]; partial at 1:2 [YUkqtzilGTs 02:30].
- Breakeven: after structure break [PcmNVXHdiCo 08:19]; 1:1 [_n1WriZLkIU 08:37; rxjgWH_1xVM 04:56; iPWBKsiDka4 04:19; e4xUgW0yAGM 01:00; SZ1A2mC-7PI 07:17]; NO BE [gs1pu7oStEI 07:29]; optional, usually lets run [pm4CVTeArq8 02:23].

Frequency / daily stop
- One loss = done [Sg3UjRiBsCw 11:35].
- Max 2/day; second only after win [DRDJshaDpV8, pm4CVTeArq8, e4xUgW0yAGM].
- 1-2 max/day [iPWBKsiDka4 00:47; Rm1nulsCEdQ 06:00].
- HTF model: 2-3/week, 5-7/month [gs1pu7oStEI 03:24]; vs 7-8 setups/week claimed [_n1WriZLkIU 12:08].

News: avoid red folder, 15-20 min after [DRDJshaDpV8 04:48; pm4CVTeArq8 04:42]; 10-15 [e4xUgW0yAGM 15:09]; trade ONLY news days [VWFjCYli4-Q 02:11], dropped [mnnQNarw3jg]; 15-30 min after [SZ1A2mC-7PI 00:57]; 5-10 min [Rm1nulsCEdQ 02:31].

Validation: min two years backtest data; back test 4-5 h/day if able [iPWBKsiDka4 01:40-02:32]; back+forward test, journal one model [Rm1nulsCEdQ 03:27, 07:38].

Prop firms / accounts
- Challenge models: 4H/15m [_n1WriZLkIU], 5m scalp [pm4CVTeArq8], FundedNext [55R9F_wABnY].
- Funded Next sponsor/affiliate: no time limit, 15% challenge-phase profit share, balance-based daily DD, raw spreads, $3/lot FX/commodities, $0 indices [UkOjZyFmayg 05:59-06:59; DRDJshaDpV8 05:57-07:01]; code FASTSMC 5% then 10% [8hMVwi_WJww 03:13].
- Critique: demo accounts, payouts funded by failed fees; expect 80-90% fail; allege random slippage, "suspicious strategy" denials, cross-firm bans; names FundedNext (affiliated), FTMO, MyFundedFX [8hMVwi_WJww 00:00-04:06].
- "don't spend your savings on prop accounts if you're not a good Trader" [UtnMXJM_OLI 07:19].

Instruments: NAS100/S&P/US30, EURUSD, GBPUSD, AUD/crosses, gold, BTC/ETH.

## D. Psychology and personal history
- Pre-HTF strategy took 3-4 trades/day; switched to 2-3/week [gs1pu7oStEI 03:24].
- "the less you trade the more you make ... speaking from my experience" [Kym3FOwHz_g 10:55; UtnMXJM_OLI 03:07].
- Revenge trading/dopamine -> blow-up; stay off charts live [iPWBKsiDka4 00:00-00:47]; ego [Rm1nulsCEdQ 06:51].
- Was ~93 kg; gym (3x/week starting), diet, 5-10 min dot meditation, written gratitude (2-3 weeks to effect); credits these for becoming six-figure funded trader [iPWBKsiDka4 04:19-07:08].
- Face reveal 2023-08-02 [iPWBKsiDka4 00:00]. LASIK ~March 2023 [iz4SpwRdEx8 14:30]. Non-native English [a8ccJTZlQyA 03:47]. 12h flight illness [e4xUgW0yAGM 15:09].
- Income streams (4): real estate, trading, course, YouTube automation (multiple channels, passive) [UtnMXJM_OLI 01:31].
- Part-time stance: 2-3 years to learn; good trader 4-5% max/month, normal 2-3% [UtnMXJM_OLI 00:00, 05:39]; "many successful traders ... either have a course ... a mentorship ... selling something" [UtnMXJM_OLI 04:51]; "win rate will be very low" full-time [06:33].
- Teaches to retain concepts [VWFjCYli4-Q 20:42; mnnQNarw3jg 07:17].
- ICT dependence: "whatever he says he is absolutely right" [gs1pu7oStEI 08:32]; "for me SMC is ICT" [1BVod-dVBnM 00:00].
- Honesty moments: shows losers [DRDJshaDpV8 12:37; pm4CVTeArq8 11:50]; "cherry picked"/hindsight admissions [CMRNPmy09hA 09:01; vH00g-eVLO8 05:40; mnnQNarw3jg 06:11].

## E. Verbatim quotes (auto-caption text)
- "your strategy should be simple okay it should not be complex ... you should follow those rules like a robot" [jiMOiTTpQgk 00:00]
- "you're going to be right only 40 to 50% of the time" [a8ccJTZlQyA 09:14]
- "if you lose one trade just call it a day and just come back the next day" [Sg3UjRiBsCw 12:41]
- "I'm only targeting one to two because I'm in and out of a trade immediately right I don't have to stress about holding my trades" [1BVod-dVBnM 07:47]
- "without time price doesn't matter" [Y3LyMAP_Ab4 01:00]
- "all the market needs from you is patience" [CMRNPmy09hA 07:59]
- "higher time frame is really good for a psychology" [_ZxhbBOV5Gc 26:13]
- "I prefer not to lose the capital I try to protect my capital" [rxjgWH_1xVM 06:03]
- "you took your trade you just just disappear from the charts you don't even look back" [gs1pu7oStEI 07:29]
- "you're gonna have a bad week and a bad month ... it is part of this game" [DRDJshaDpV8 13:40]
- "I want you to stick with one strategy and master it" [pm4CVTeArq8 00:01]
- "always use the same amount of risk whether it's a challenge phase or whether it's your personal account" [iPWBKsiDka4 03:23]
- "I just want to make more money than I lose in order to be profitable in the long run" [SZ1A2mC-7PI 08:20]
- "your goal should be to have multiple sources of income" [UtnMXJM_OLI 01:31]
- "trading does generate income but realistically speaking it's going to only generate to 4 to 5% Max per month if you are a good Trader" [UtnMXJM_OLI 05:39]
- "they will pay out your profits with the money they make with the traders who failed the challenge" [8hMVwi_WJww 00:00]
- "I don't care if I lose the account or lose the challenge I will stick to that risk percentage" [Rm1nulsCEdQ 04:19]

## F. How views changed (by upload date)
1. 2022-11/12: ABC sweep models, no bias needed, structural targets, huge R showcased; "9 strategies" course.
2. 2023-01: move to fixed 1:2, against tiny stops [1BVod-dVBnM]; consolidation/OB validity, SMT, kill zones.
3. 2023-02/04: confirmation (BOS after ChoCh), liquidity-sweep patterns; explicit "without time" rule; first on-camera backtest.
4. 2023-04/07: HTF 4H/D OB models, low frequency, fixed R; BE habit then no-BE (07-16).
5. 2023-07/09: returns to 5m scalp with max-2 rule and challenge proof; adds fib invalidations (09-05); contradicts earlier "5m/1m gets faked out" [rxjgWH_1xVM 06:03] and "HTF good for psychology".
6. 2023-08/09: weekly PO3 news-only -> news filter removed two weeks later; adopts ICT 30s 1:1 model (new to it).
7. 2023-10/11: career/risk-realism content: part-time, 4-5% monthly ceiling, prop critique, BE at 1:1 back, 1% fixed.
- Earnings expectations: "quit your job in 30 days" titles/claim [UToNfykZgaA 05:53] vs 2-3 years [UtnMXJM_OLI 00:00] and 10-15% monthly "not possible" [Rm1nulsCEdQ 05:12].
- Course price: $97 [CMRNPmy09hA 13:28 Feb; UToNfykZgaA May] -> announced $150 [Kym3FOwHz_g] -> $150 [pm4CVTeArq8] -> $200 [VWFjCYli4-Q, e4xUgW0yAGM] -> $97 [mnnQNarw3jg onward].
- "Best/only strategy you need" claimed repeatedly for different models [UToNfykZgaA, Kym3FOwHz_g, VWFjCYli4-Q, mnnQNarw3jg]; he says most are variations [f7QijG1P-nM 00:00].
- Discord: "signals" [4x9Mq2SE5-8 16:11]; disclaimers "demo only / not financial advisor" common early 2023.

## G. Self-reported results (all unverified)
| Claim | Cite |
|---|---|
| Hindsight R examples up to 1:8, ~10R, 16R, 44R | PcmNVXHdiCo 12:24; vH00g-eVLO8 12:58; jMb6JvVLJ6k 12:13-13:39 |
| ABC liquidity strategy "made me a lot of money" | jMb6JvVLJ6k 00:00 |
| Demo "live" trade ~1:2 TP; other trades same day 2W 1L | 9p_k4r68Ewo |
| Midnight model 55-60% win; 70-75% with bias | Sg3UjRiBsCw 09:11 |
| Inside-candle backtested "hundreds of times" | 13iZ-FDGbSw 05:02 |
| Live trade ~1:2.4; 5R replay | Y3LyMAP_Ab4 15:32-16:37 |
| ICT 9:50 model up to 65% (days of backtest) | YUkqtzilGTs 07:09 |
| Replay: +7% in ~2 months USDCAD | _ZxhbBOV5Gc 26:13-27:22 |
| Discord signals >70% win | rxjgWH_1xVM 07:01 |
| 5m scalp 55-60% (48-50% some periods) | DRDJshaDpV8 12:37 |
| Six-figure funded trader (earliest) | iPWBKsiDka4 07:08 |
| Challenge passed 11 days, ~60% win; replay 6W/4L +8% | pm4CVTeArq8 00:01, 20:05 |
| Weekly PO3 backtest ~$48k on $100k, 63%, 50 trades | VWFjCYli4-Q 01:02 |
| Phase1 11d, phase2 7d, live +2%, payout pending 9 Sep | e4xUgW0yAGM 00:00 |
| Passed couple more challenges (Instagram) | kQ0Lzcu4794 13:46; crwkFC51Azk 20:56 |
| FundedNext pass ~70% win, ~13 trades, withdrawal | 55R9F_wABnY 00:00 |
| Six-figure funded, multiple accounts, monthly profits | SZ1A2mC-7PI 00:00; UtnMXJM_OLI 00:00 |
| Four funded accounts, consistent monthly profits | Rm1nulsCEdQ 00:00 |
| Course students passed challenges (website screenshots) | rxjgWH_1xVM 13:23 |
| Community ~500 | CMRNPmy09hA 14:36 |

Title-only claims: "81% winrate" (crwkFC51Azk; transcript gives ICT's >80% for 12/10-handle version), "79% winrate" (YmOrNIX2B78; not in transcript).

## H. Coverage
- All 46 batch-6 transcripts read through (re-chunked, ~1-minute timestamp granularity; citations point to passage start). None skimmed only.
- Repeated concept walk-throughs and chart examples summarised briefly. On-screen content (charts, stats screens, payout proof) not available from captions. Final "live trade" in CMRNPmy09hA is music only.
- `batch-6.txt` disappeared from the directory mid-task (not by this agent); ID list taken from its earlier read.

---
title: Strategy Playbook
trader: faizsmc
topics:
  - setups
  - entries
  - indicators
  - market-regime
  - sessions
---

## Who Faiz Is

Faiz (channel **Faiz SMC**, community **Smart Money Cartel**) is a YouTube educator with about ten years in forex, gold and now Nasdaq futures, by his own account. He built the channel on **ICT / smart-money concepts**, then moved to **orderflow plus options gamma exposure**:

> "I found my first real consistency with ICT concepts. Then I learned orderflow and options flow, and that's where the real edge was."

This page leads with the **current method** (NQ / MNQ, gamma + volume profile + orderflow). Older ICT models he taught are summarised at the end. He still uses ICT patterns as an alternative trigger:

> "Please don't make trading strategies your ideology."

## The Stack — Regime, Level, Profile, Trigger

1. **Gamma regime** decides trend versus chop.
2. **Gamma (GEX) levels** decide where to look.
3. **Volume profile** gives context: where value is and whether price is accepted outside it.
4. **Orderflow** times the entry.

> "It's simply just having a key level and seeing who's winning the battle."

## Gamma Regime

| | Positive gamma | Negative gamma |
|---|---|---|
| Position of price | Above the 0DTE HVL (gamma flip) | Below the HVL, accepting lower |
| Dealer behaviour (as he explains it) | Hedge against price | Hedge with price |
| Market | Balance, mean reversion, failed breakouts | Breakouts, volatility, trend |
| Playbook | Fade value edges and levels | Trade breaks and retests, ORB |

- Check the **intraday** regime; levels and regime refresh every few minutes.
- Do not flip bias the instant the HVL breaks. Wait for price to hold beyond it, then break the next level.

## Gamma Levels

- Levels used: **call resistance, put support, HVL (0DTE), GEX1–GEX5, 1-day min and max, gamma wall**.
- Strength ranks GEX1 above GEX2 above GEX3; the outer ones are weaker. Call resistance and put support are the strongest walls.
- Positive-gamma strikes tend to hold; negative-gamma strikes tend to break. Skip small strikes.
- **Pinning:** two strong positive levels close together with the open between them means chop. Use the outer levels.
- Levels react best **after the 9:30 New York open**, and the first touch is the strongest.
- Data source is Menthor Q (native NQ, or converted index/ETF levels). He is not consistent about end-of-day versus intraday levels; most recent teaching leans intraday.

## Volume Profile

| Profile | Window (New York) | Use |
|---|---|---|
| Overnight | 6:00 PM to 9:30 AM | Main context for the open |
| Previous cash session | 9:30 AM to 4:00 PM | Daily bias, key levels; merge overlapping days |
| Developing | From 6:00 PM, extending | Asia, PM session |
| Previous week | Full week | Strongest levels |

- Value area is about 70% of volume. **VAH, VAL and POC** are the levels.
- Shapes: **P** leans bullish, **b/B** bearish, **D** neutral and best for failed auctions.
- **Open versus prior cash value:** above VAH is bullish, below VAL is bearish, inside is neutral. A shift of value over the prior two or three days is the second vote; if they disagree, the open wins.

## Orderflow Trigger

- Platform **Deep Charts** with the big-trades indicator and imbalance tracker; a high-volume chart for effort zones.
- **Absorption:** aggressive orders at a level with no follow-through. Aggressors left in a **wick** were rejected. Aggressors inside the **body**, in the candle's direction, are follow-through.
- Aggressors inside a candle that closed against them are also absorbed.
- Three steps: (1) one side is absorbed, (2) the other side gets follow-through, (3) the candle **closes beyond the absorbed cluster**.
- Big-trade filter depends on session volume: roughly **45–60 in New York**, lower (about 20–35) in Asia, London, afternoons and holidays.
- Only at key levels: *"Other than that, it's just noise."*

## Model 1 — Positive-Gamma Failed Auction

- **Conditions:** positive regime, after 9:30, price pushes outside overnight value into a gamma level above VAH or below VAL. D-shaped profile preferred.
- **Trigger (1-min):** absorption at the level, opposite aggression, close back inside value. ICT alternative: inversion FVG, change in state of delivery, breaker (he prefers 2–5 min for these).
- **Entry:** on the close, or on a retest of the level or absorbed cluster.
- **Stop:** beyond the gamma level and swing, or beyond the absorbed participants.
- **Targets:** **POC** first (partial, breakeven, or full exit), then the far value edge.

## Model 2 — Negative-Gamma Breakout

- **Conditions:** negative regime; price breaks value and a gamma level. No fading by default.
- **Acceptance:** time and volume building beyond the edge.
- **Entry:** a close beyond the level with aggression in the body, or the retest where counter-traders are absorbed.
- **Stop:** wider than usual, beyond the aggressive cluster or broken level.
- **Targets:** next gamma level, with the 1-day min/max as a likely ceiling or floor; or a fixed 1:1.5 to 1:2.

## Model 3 — Opening Range Breakout

He calls the 5-minute version his bread and butter: *"this is what I use when I'm confused."*

- **Regime filter:** negative gamma only (exception: clear acceptance and volume built beyond a level).
- **Range:** first 5-minute candle after 9:30; a 15-minute variant also exists.
- **Trigger (1–2 min):** close outside the range with big trades **in the body**. Aggression in the wick means skip.
- **Grades:** first breakout candle with aggression is A+; a later one is B.
- **Failed first break:** wait for a close back inside, then a second break.
- **Stop:** beyond the range or breakout candle, beyond the big trades, or beyond the opening-range POC.
- **Targets:** 1:1 to 1:2, or the next gamma level. *"Not looking for home runs."*

## Model 4 — Level Fade and Level Flip

- Positive regime: tap a level, see absorption and opposing aggression, close back, target the next level or 1:1.5.
- A level flips to continuation only after price **closes and holds beyond it** (5 or 15-minute closes, or a new balance), then retests.
- Once a planned level has paid, stop taking the same trade from it.

## Model 5 — 8 AM Hourly Candle Sweep

Needs no gamma or orderflow.

- Mark the high and low of the **8:00 AM one-hour candle** plus the nearest 1-hour swing or unfilled gap beyond it.
- After it closes, wait for a sweep, then a 1-minute market structure shift. Safer version also needs a close back inside, then a breaker retest.
- **Stop:** beyond the breaker or sweep.
- **Target:** opposite side of the 8 AM range, minimum 1:2. The 50% of the candle is the breakeven or partial point.
- Entries after 9:30 grade higher than pre-open entries.

## Gold Volume-Profile Variant

- Fixed profile from **3:00 to 7:00 AM** New York, **5-minute** chart.
- **Failed auction:** after 7:00, a 5-minute close outside value, then back inside. Invalid if POC trades first.
- **Breakout:** no quick reclaim, long consolidation outside value, then break of that consolidation.
- Targets POC then the opposite edge; one trade per direction.

## Older ICT Models (Earlier Era)

Taught before the gamma/orderflow shift. Rules changed often between versions.

| Model | Core |
|---|---|
| 9:30 FVG + 1-min inversion | First 5/15-min gap after the open toward the draw; invert every gap in the pullback leg; breakeven at closest liquidity; 1:1.5–1:2 |
| 10 AM four-hour Power of 3 | Sweep after the 10:00 open, SMT with ES, CISD; standard-deviation targets |
| Gold "Midas" Asia model | Mark 15-min high/low before 8 PM; sweep, 1-min structure shift; 1:2 |
| 8 PM / midnight / Asia range sweeps | Sweep one side of a session range, close back, target the other |
| Higher-timeframe order block + lower-timeframe structure shift | 4H or daily order flow, entry in a kill zone, 1:2–1:3 |
| Five-minute turtle soup scalp | Body close out then back in; limit on retest; 1:2; challenge-passing model |
| Silver Bullet, MMXM, weekly Power of 3 | Standard ICT templates |
| ABC liquidity sweep | Earliest channel model: sweep, structure shift, extreme gap |

## Session Plan

1. Before the open: regime, strongest gamma levels, overnight profile and shape, prior cash value.
2. Write the two-sided plan: where to short, where to long, and what would flip it.
3. After 9:30, wait for price to reach a level.
4. Demand absorption plus follow-through.
5. Take one or two trades, then stop.

## What The Public Record Does Not Settle

- No fixed dollar risk, contract sizing or daily loss limit in the recent videos.
- Stop placement offers several options with no rule for choosing.
- Some videos call orderflow optional; others say the setup falls apart without it.
- His full course, indicators and live sessions sit behind a paid community and were not reviewed.

---
title: Strategy Playbook
trader: pavlovic
topics:
  - setups
  - entries
  - indicators
  - market-regime
  - sessions
---

## Who Pavlovic Is

Pavlovic is a Swedish order-flow trader and the founder of **Trading Nomads**, a community built around volume and auction theory. He describes himself as a **student of Fabio Valentini**, whose mentorship shaped his method, and he also credits **Tom Hougaard** for his risk psychology. He trades **NQ futures** on prop-firm funded accounts, streams live on YouTube almost every day around the New York open, and charts on **Deepcharts** (with ATAS as the volume-profile alternative).

His stated mission is to document the journey honestly: "I'm treating YouTube as a diary more than as something that I can earn money from" — he posts losses as freely as wins and repeatedly warns that he is still learning.

## The Auction-Market Lens

Everything he does sits on **auction market theory**:

- The market is either **balanced** (a range where buyers and sellers agree on fair value) or **imbalanced** (discovery, searching for the next fair value).
- Price moves **from one balance area to another**. A previous point of control is the magnet while price is inside that balance, and becomes a **rejector** once price has left it, because the participants who pushed out now defend it.
- The big players move the market through order-flow pressure, fundamentals and options pressure; retail is a few percent. He draws the conclusion: nobody is hunting your stop loss, so stop trading like a victim.

## Reading and Plotting the Volume Profile

- The volume profile shows **volume per price level**. VAH, POC and VAL bound the **value area** — the ~68% band of the normal distribution around the most-traded price.
- **Plot for information, never for time.** If you want swing information, anchor the profile on the swing, not on a clock boundary. "Screw time. Think about zones."
- **Extend the profile to the right** so it keeps updating with new price.
- **The PB framework**: anchor at where the move started, plot to the swing extreme, extend right. An up move prints a **P shape**; a down move prints a **B shape**. You get both the swing and the range information in one profile.
- Scalpers should plot intermediate swings; swing traders the big ones.

## The Delta Profile: Refining a Level

The **delta profile** shows where buyers and sellers stepped in and how much. Sellers turn it red/negative, buyers green/positive; it is a running sum per price.

- Use it to narrow a wide value area edge to the **single most significant aggression level outside the value area**.
- Inside value is chop: "Do you want to trade in the value area? No. That's where they found balance."
- Those levels are checkmarks. If price revisits a big seller level after accepting lower, the sellers reload and defend it. The biggest levels are the **last line of defense** and the **sniper levels**.
- In a balanced area, mark only the levels outside value (the edges you fade); in a swing, mark the strongest level even inside value.

## Daily Bias From Value Shifts

- Read **RTH daily profiles** with a two-day lag: to bias Wednesday, compare Tuesday with Monday.
- **Value shifting higher = bullish; value shifting lower = bearish.**
- One shift against the long-term auction is a retracement, not a flip. Confirm with the **composition profile** (a three-month volume profile): the long-term auction.
- Overlapping profiles mean balance: merge them and keep playing the range.
- Flip only when a shift happens at composition-profile VAH/VAL, not in the middle of it.
- The composition POC is the weekly magnet: big players take profits there, often on Fridays.

## Premarket Profiles and Their Models

Classify the premarket profile as **balanced**, **P-shaped** or **B-shaped**:

- **Balanced**: mark VAH/VAL and the most significant delta level on each side. Fade the edges with POC as the first target; move to breakeven at POC. Acceptance beyond a delta level with aggressive flow warns of a squeeze.
- **P-shaped** (pressure in the upper half): expect continuation up; the classic play is to fade the value area low and then trade the continuation. Acceptance below VAL with aggressive sellers opens the fast move down through low-volume nodes.
- **B-shaped**: the mirror image.

## The IVB Model

**IVB** = initial balance with volume:

1. At 9:30, wait for the opening range (30 minutes in his own model, 15 in the original).
2. Wait for a **real breakout** with aggressive participation, not a failed one.
3. Wait for the **retest** of the breakout point.
4. Enter on **absorption** at the retest, stop beyond it.
5. Target the **protection level**: the 62% projection of the opening range.

He says the model has been validated by a five-year algorithmic backtest of a simplified version, his own multi-year manual backtest, a public backtest year, and academic research. Treat those as his claims, not verified results.

## Entry Confirmation: Absorption and CVD

This is the engine under every model:

- **React, don't predict.** Ask how price reached your zone: did it struggle (sellers still there) or explode (nobody defends)?
- **Battle of orders**: watch big buyers and sellers and ask who is getting paid. Aggression with no result is **absorption**; the absorbed side is trapped and becomes the fuel when it covers.
- **CVD divergence** confirms: volume makes a new extreme, price doesn't. Pair it with VWAP, yesterday's value edges or a delta level; never use it alone.
- Enter with the big trades, stop just beyond them. "One side needs to lose, one side needs to win."

## Intraday Models

- **Range**: fade VAH/VAL with absorption, target the opposite edge or POC.
- **Double distribution**: two high-volume nodes with a low-volume node between. Trade the breakout of one HVN, the retest, then continuation to the other HVN.
- **Momentum**: the candle must close below the seller aggression in its body; enter on the retrace into the body; stop above; 1:1, then breakeven and let it ride. He quotes a ~75% win rate.
- **Reload**: after a missed reversal, enter on the retest of the big trade or delta level.
- **Gap**: a stop-limit at the gap-fill price catches the continuation after a momentum gap.
- **Stair**: big order, retouch, push: enter with stop under the order.
- **Locked value**: 5-minute chart, 60–75 contract big-trade filter, bias + zone + one side losing on the close.
- **Trap participants**: a failed auction above a high (or delta aggression that failed) becomes a rejection zone on revisit.
- **Retreat / passover zones**: after a lost battle, price retraces to the last zone of control; breaking back through a passover zone squeezes the losers.
- **Stacked profiles**: the more overlapping value areas, the bigger the expected breakout; POC migration inside the stack shows which side pressures.

## The Pav Milker Model 2.0

His own named model, built on the bootcamp framework:

- Wait for an **IVB breakout** first.
- Look for a pullback into one of three zones, in order: **IVB edge → first standard deviation band → VWAP**. It is essentially a systematic pullback model for trend days.
- Entry only on **exhaustion/absorption with CVD divergence** on the **22-range chart**.
- Maximum **two attempts per zone**.
- Target **1:1**; stops around 15–20 NQ points. Built for funded accounts.

## Tools

- **Deepcharts** for order-flow charting and delta profile.
- **ATAS** for volume profile.
- Big-trade filter on the 5-minute: **60–75 contracts** on NQ; if more than three big trades print in one candle, scale the contract filter up.
- Trading Nomads publishes his **Pavlovic Playbook** and an order-flow beginner guide for free on tradingnomads.store.

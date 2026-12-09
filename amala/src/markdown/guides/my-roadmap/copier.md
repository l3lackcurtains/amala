---
title: MotiveWave Copier Practice
topics:
  - tools
  - prop-firm
---

## Create sim accounts

- File > New > Simulated Account, once per account, balance 50000.
- In Configure > Settings > General > Simulated Account: Enabled, Sim Trade Only, Include Commission on; Fill Immediate off.

## Create the copier

- File > New > Trade Copier Account.
- Pick one lead, add the followers, multiplier 1.0.
- Select the copier account in the DOM or Trade Panel.
- Not confirmed that the copier accepts sim accounts; the documentation says brokerage accounts.

## Test with 1 MNQ

- Market entry, then limit entry and cancel.
- Bracket from an exit strategy.
- Drag the stop and the target.
- Flatten, then check no orders or positions remain on any account.

## Known problems (user reports)

- Followers not moving when a stop is dragged.
- Orders left behind after flatten.
- Not usable with automated strategies.

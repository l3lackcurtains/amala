# Pavlovic — Sources

Researched **2026-12-08**. Every URL fetched, with outcome.

## YouTube

| URL | Result |
|---|---|
| https://www.youtube.com/@PavlovicNomad | OK — channel "Pavlovic", ID `UCpj6ByB5NCdArGtEq41czVA`, description: "Student of Fabio Valentini / Free discord community" |
| https://www.youtube.com/@PavlovicNomad/videos | OK — 30 long-form videos |
| https://www.youtube.com/@PavlovicNomad/shorts | OK — 48 shorts |
| https://www.youtube.com/@PavlovicNomad/streams | OK — 30 live streams |
| https://www.youtube.com/feeds/videos.xml?channel_id=UCpj6ByB5NCdArGtEq41czVA | OK — RSS, latest 13 entries with full descriptions |
| https://www.youtube.com/watch?v=<id> (34 videos) | OK — titles, dates, lengths, descriptions saved in `raw/videos-meta.json` |

Watch-page IDs fetched: ImcjtOrQ-tA, lNJaZZ6qViw, OHRtvwtW-UE, P8PnqlhsaV4, qJSQCwR5Iuc, lOlSJ7WfHEU, 3bT4zpns0gc, kUVOEGJlpJ4, g4hi8lp7ppA, 3TXLB7nnPSY, Cyj4_mXDgjQ, nsCrsRsW1XI, DRIivo9cehc, 9xkYHixQbm0, _xsw7lqqvB0, Qx680vjf9P4, Im-DXc7nIGU, gz6jAD1nBKM, 2Ok-3N_4kIQ, aArwr4nfXuQ, z2EDAVlqV4o, zve2y-OTI-0, 9WbL-c-6cIY, wAQzaM8Wxfc, JSlTG5sT4SE, huKdTbVAHT8, cP7bj7nRcnU, kW_SdKNCYFI, lrWBpmOq6-c, tajrAgHGM5Y, DGSsTXKiggw, BqUjBAAbG5Q, r7TJqCildZE, 0_hHWS4FeRc.

## Transcripts

- `tools/yt-transcript.cjs` was attempted first on 7 teaching videos (OHRtvwtW-UE, Cyj4_mXDgjQ, g4hi8lp7ppA, lOlSJ7WfHEU, kUVOEGJlpJ4, 3bT4zpns0gc, qJSQCwR5Iuc): **failed** with "caption url returned empty" (timedtext blocked / empty from this IP). No retry loop beyond the documented fallback.
- Fallback used: `yt-dlp --write-auto-subs --sub-langs en-orig` (installed locally). **48 transcripts** downloaded successfully and converted to `[MM:SS]` text:
  - Long-form (24): OHRtvwtW-UE, Cyj4_mXDgjQ, g4hi8lp7ppA, lOlSJ7WfHEU, kUVOEGJlpJ4, 3bT4zpns0gc, qJSQCwR5Iuc, 3TXLB7nnPSY, tajrAgHGM5Y, 2Ok-3N_4kIQ, gz6jAD1nBKM, Im-DXc7nIGU, Qx680vjf9P4, _xsw7lqqvB0, 9xkYHixQbm0, DRIivo9cehc, nsCrsRsW1XI, wAQzaM8Wxfc, JSlTG5sT4SE, aArwr4nfXuQ, z2EDAVlqV4o, BqUjBAAbG5Q, DGSsTXKiggw, r7TJqCildZE.
  - Shorts (24): MRhFSGIZG5c, kTrfKgtTWuE, GPxDmWeNdxA, Ab2dx67sQKw, UzuQpEcSqFQ, D3Db2j8EJQE, YU8ssYQIuRY, ONKXpsIBTAI, edtpymPtvmc, QpN7JdP47FY, IUS3EoRvFxw, MfqBfmeiT_U, f2-JICncVpU, vUMRkgwOOew, 7TScUSa_fFk, 5QaXbyyxQXk, k0G0fa5NpO4, JhLPiIhFSqY, qGDlF_gSOn8, UekE4sycRw0, BwaUZ721niY, h1Brx4VaUfU, 7-AoJrnWNS0, yqWVbUUgmUM.
- Not transcribed: remaining shorts/streams (first-page lists plus continuations were not exhausted). The live-stream transcript was sampled, not fully read.

## Website

| URL | Result |
|---|---|
| https://tradingnomads.store | OK — store home, links, tagline, contact |
| https://tradingnomads.store/learn | OK — free PDF guides (TN Orderflow Beginner Guide, Pavlovic Playbook) behind signup |

Not fetched: /terminal, /community, /merch, /terms, /privacy (product pages, not research material).

## Search gaps

- `websearch` was not needed: the channel + store + transcripts supplied enough material.
- His name, age, location beyond Sweden, and prop-firm account list are not publicly documented in the sources fetched and are left out rather than guessed.

## Log

- 2026-12-08: channel pages, RSS, 34 watch pages, 2 store pages fetched; 48 transcripts downloaded and converted.

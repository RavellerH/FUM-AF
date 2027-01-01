# FUM-AF — Memory

The only cross-session memory. Edit in place; keep each line self-contained. Merchant →
category rules live in `data/rules.md`, accounting rules in `CLAUDE.md`, totals come from
`python3 scripts/audit.py` — don't copy them here.

## People
| In statement | Who | Categorize as |
|---|---|---|
| NINA SITI AMINAH | Bu Nina, distributes the user's salary from LGU (Lab) | 6,000,000/month = salary → `Salary`. Other amounts repay Lab work → `Reimbursement` |
| AULIA HANIFA BUDIMAN | family | Repays Claude subscription and fronted costs (e.g. servis motor) → `Reimbursement`. Sent `Family` support in Jan–May 2026 |
| MAMAN BUDIMAN | ayah (father) | Help / pass-through → `Third-Party Transfer` unless the user says otherwise |
| PATIMAH AHMAD | istri (wife) | Transfers to her (BSI or Flip) = kebutuhan rumah → `Household` |
| FAZA HAFIYAN MASJHUR | side-income source | Money from Faza → `Side Income`, also when it arrives via the user's BCA |
| SALMA RUFAIDA BUDIMAN (SMBC) | family | Oct 2026: 2,500,000 help for the mother-in-law's funeral → `Reimbursement` |
| PUSPITA YANTI HJ. | pass-through sender | `Third-Party Transfer` (Jul 2026: 2,000,000 passed on to Faza) |
| MUHAMAD FARHAN BUDIMAN | the user's own BCA | Depends on whose money it is — ask. Nov 2026: BCA → Mandiri transfers were Stockbit withdrawals (RDN goes via BCA) → `Investment` |
| Kavi | anak (child) | Khitan Jun 2026; dirawat di RSIA Limijati Aug 2026 |

## Merchant notes and exceptions
- Nov 2026: Flip 860,325 (16 Nov) = villa dues paid from Maman's 1,000,000 (15 Nov) → both `Third-Party Transfer`; the
  ~139,675 left over is the user's (not counted as income — the rows can't be split). ShopeePay 350K (22 Nov) =
  shopping for the 40-day memorial → `Duka & Keluarga`. "MANDIRI LESTARI SENTOS…" = meals at rest area KM 97 (rule added).
- 2026-12-03: Stockbit is EMPTY (total 0) — all Indonesian stocks sold and cash withdrawn (TMPO/DEWA final
  sale prices unknown; ask if a full-year stock P&L is needed). Portfolio snapshot 2026-12-03: no stocks, no RDN
  cash; crypto values carried from 24 Nov.
  Final Stockbit withdrawal 878,000 on 2026-12-03 (taken because the December salary from Bu Nina/LGU had not
  arrived). Since 3 Nov: Stockbit equity 2,479,223 → total withdrawn ≈2,461,000 (267.5K + 1,198K + 117.5K + 878K),
  i.e. roughly break-even over that period (TMPO gains ≈ offset SINI's further fall). In the December statement this
  878K will arrive via the user's BCA → tag `Investment`.
- 2026-12-03: December salary NOT yet received (Nov came 3 Nov, Oct 6 Oct). Cash ≈ Mandiri ~735K (30 Nov) + 878K.
- 2026-12-03: The SINI proceeds were NOT put into HYPE (Stockbit cash went to living costs). User now plans to buy HYPE
  when the December salary arrives. At BTC ~$56K (~Rp5.4M held) and HYPE ~$64 (undated quote), 1.722 HYPE ≈ Rp2.0M →
  ~27% of BTC+HYPE; gap to 30% ≈ Rp0.3M. Advised: December budget and a 7–10 day buffer first, then HYPE ≤ ~300K.
- 2026-12-05: user deposited 500,000 to Indodax for BTC (DCA). Salary arrival not confirmed at that moment (asked).
  Mandiri was ~1M on 3 Dec before the weekly groceries. Advised: if salary not in yet, keep it as IDR at Indodax
  (or buy and do NOT sell) — November's buy-then-market-sell cost fees.
  User confirmed 2026-12-05: December salary (6M, Bu Nina/LGU) HAS arrived (by ~5 Dec). Salary dates: 1 Sep,
  6 Oct, 3 Nov, ~5 Dec. The 500K BTC DCA used December's surplus → no more HYPE/BTC buys this month; aim for
  December spending ≤ ~5M to start a cash buffer.
- 2026-12-05 market: BTC crashed to ~$44.2K (4 Dec close $45.5K, from $58.9K on 2 Dec; −65% from ATH; below average
  holder cost $52.3K; CryptoWatch posture WAIT, LTH selling at a loss, vol index 104). HYPE ~$59–62 (ATH $97.94; Fidelity
  S-1 for an HYPE fund; ~$578M Dec unlock flagged). User's BTC avg cost ≈Rp1.31B vs ~Rp0.80B now (−39%). With the
  5 Dec 500K BTC buy, HYPE ≈28% of BTC+HYPE (gap to 30% ≈Rp0.15M). User asked about re-entering HYPE; advised
  waiting / at most a small buy from what's left after the December budget + buffer.
  User: Mandiri balance 1,000,000 on 3 Dec (after the 878K came in). Weekly groceries usually 320–370K
  (Sep–Nov). Plan given for the week: groceries ≤350K, ~600K for fuel/meals/buffer, no eating out.
- Nov 2026 Bogor trip (22–24 Nov, 40-day memorial of the mother-in-law) → `Reimbursable` (user is claiming it):
  lodging 350,000 (DP 50K 22 Nov + 300K 23 Nov via Flip; Flip fees 720), fuel 400,000 (SPBU Purwakarta 23 Nov,
  SPBU Karawang 24 Nov), e-toll 450,000 (100K 23 Nov, 200K + 150K 24 Nov) = 1,200,000. Reimbursement list PDF +
  proof PNG were sent 2026-11-24; who repays is not stated yet.
- 2026-11-23: user withdrew ~1,000,000 from Indodax ("tabungan BTC") during the Bogor trip — Mandiri got 490,277 +
  498,560 from PT Sinar Digital Terdepan (`Investment`, neutral). User-confirmed 2026-12-03: the early-Nov 498.5K
  deposit WAS used to buy BTC (DCA), then BTC was market-sold → the whole ~989K came from selling BTC (gross);
  net of that month's DCA, the BTC savings shrank by ~490K / −0.00033207 BTC vs 28 Oct. Indodax 2026-11-24: BTC 0.00536239 = Rp6,060,085 (avg cost ≈Rp1.312B/BTC, −14.2%
  unrealized), IDR 0. Since 28 Oct: −0.00033207 BTC (−5.8%, sold for the trip) while the BTC price fell −24.8%
  (1.504B → 1.130B IDR); of the −2.50M value drop, −2.00M is price and −0.50M is units sold. Portfolio snapshot
  2026-11-24 updates Indodax only (other values carried from 3 Nov).
- Proof crops from a statement: decrypt the xlsx, re-save it with openpyxl (LibreOffice can't open the raw
  decrypted file), set landscape + fit-to-width, `soffice --headless --convert-to pdf`, then crop rows by the
  statement "No" with pdfplumber/pypdfium2; hide the account number and the Saldo column. System python's
  cryptography is broken in these containers — use a venv (`python3 -m venv`) for msoffcrypto/reportlab.
- `FLIPTECH LENTERA INS` (Flip) is a generic transfer service: the note decides the category
  (BTC INVEST → Investment, patimah → Household, beli ikan MPASI → Household, kelas →
  Education, Lab / "by pass dari Bu nina" → Reimbursable, Air Almandzar → Home Maintenance).
- Danatopup ~388–400K on the 2nd–3rd = Claude subscription, always repaid by Aulia →
  `Reimbursable`. Other Danatopup amounts follow the rule (Utilities).
- WijayaPay / Wijaya Sentra Digital / Kedai Store = crypto top-up kiosks (fiat → web3 on-ramp), user-confirmed
  2026-12-15 (rules added). Uncategorized Sep/Nov ones moved to `Investment`; Aug/Oct ones are still `Household`
  (locked/reviewed — ask before changing). Dec 2026: 570K topped up and lost in a leveraged crypto trade
  (liquidated) — the money is gone even though `Investment` keeps it out of the Expense KPI.
- Telkomsel Postpaid (MyTelkomsel "Postpaid In…") ~285,825 = home internet since Dec 2026 (was Xendit 88908).
- Xendit 88908 = IndiHome internet. SSB / Soto SSB = Soto Sedap Boyolali. TAUFIQ SUMPENO = obat herbal.
- GNHK CELL: Sep 2026 100K was bensin (Transport); other months vary — ask.
- BPJS Kesehatan unpaid since Jul 2026 **by choice** (money goes to direct doctor visits,
  e.g. Limijati). Don't flag it as a missed bill.
- Fuel is higher since the user drives his father's Innova.
- Aug 2026 Limijati: 4,000,000 DP paid in cash from Deviota savings (not in the statement);
  686,330 returned 26 Aug → `Refund`. Maman: 4,000,000 on 7 Aug withdrawn the same day
  (pass-through); 5,000,000 on 29 Aug = help for Kavi's care (`Third-Party Transfer`).

## Current situation (updated 2026-11-03)
- November salary (Bu Nina / LGU, 6,000,000) arrived on 2026-11-03 — later than October (6 Oct).
- 2026-11-03 Stockbit: sold 1 SINI lot at a loss and bought TMPO 34 lots (avg 212.31, momentum after a
  finfluencer took 1.26%) + DEWA 2 lots (avg 234.35); SINI 2 lots left (avg 12,610.55, price 8,000);
  RDN cash 39,223. Portfolio snapshot updated (stocks/RDN only; crypto values carried from 28 Oct,
  Indodax IDR ~498.5K added). TMPO fundamentals: revenue falling (2025 Rp211B −17%, H1 2026 −4%),
  H1 2026 net loss Rp6.6B, no dividend — a speculative trade, not a fundamental buy.
  User's stated reason: followed finfluencer Timothy Ronald's entry; may add more TMPO on 2026-11-04.
  Advised: cap new money at the November surplus (~450K), total TMPO ≤ ~1.25M, stop-loss at the new average.
  User-confirmed 2026-11-03: TMPO is a TACTICAL TRADE, not an investment — judge it by its trade plan
  (stop at entry ~212, scale out ~+25% ≈ 264, trailing stop, 3–5 day time stop), not by fundamentals.
- Stock plan (user, 2026-11-03): one more TMPO buy on 4 Nov (wants a market order — advised a limit order);
  take profit around +20–25%, then rotate the Stockbit money into dividend/defensive banks, mostly BBCA
  plus some BMRI. Keep SINI (at least 1 lot) and exit it only if it falls below 7,000. Advised: build the
  bank position gradually from trade proceeds (not new salary money) — the MSCI overhang until Jun 2027
  hits big banks hardest, which is why they were sold in October.
- 2026-11-06: User says SINI is sold (all 3 lots by now, apparently — confirm). Realized loss ≈ Rp1.4–1.7M on
  cost 3,783,166 (avg 12,610.55), depending on sale prices (≈1.38M if all at 8,000, ≈1.53M at 7,500).
  Exact figure needs Stockbit History sale prices. Supersedes the "hold SINI as takeover bet" note.
  User: remaining 2 lots sold at 7,300 (corrected from 7,100; cut-loss rule "7,000s" executed). First lot
  sold 3 Nov at ~8,000 (assumed, not confirmed). Total realized SINI loss ≈ Rp1.52M (1.59M if all three
  were at 7,300). Proceeds of the 2 lots ≈ 1,456,000 net in Stockbit.
- 2026-11-06: User changed plan: put the SINI proceeds (~1.46M) into HYPE instead of BBCA/BMRI ("not that
  painful"). With BTC ~9.06M (incl. the 498K Indodax buy) and HYPE ~2.53M (28 Oct prices), +1.46M puts
  HYPE at ~30.6% of BTC+HYPE ≈ the 70:30 target. Advised: keep a 7–10 day cash buffer first, buy in
  2–3 tranches via FLOQ, and stop adding HYPE once it is ≥30%.
- 2026-11-07 HYPE chart (Hyperliquid spot screenshot): 77.23 (−7.6% 24h), below EMA7 81.35 / EMA21 82.38,
  above MA200 67.79; Stoch RSI ~26/41 falling; repeated rejection near 100. User's Hyperliquid spot
  balance is only 0.09 USDC + 0.0067 HYPE (the 1.05 HYPE is elsewhere, likely staked). Strategy given:
  ~$80 (1.46M) in 3 limit tranches (~77, ~72, ~68 MA200), or buy the rest on a daily close back above
  ~82; spot only, maker orders; stop adding at 30% allocation.
- 2026-11-06: TMPO suspended by BEI from the 5 Nov pre-opening (Peng-SPT-00224/BEI.WAS/11-2026), no
  reopening date; last trade ~Rp292 (+24.79% on 4 Nov). Previous halt (27 Aug) reopened with −14.29% on
  day one. Plan: treat the position as locked (not cash); on reopening, sell part at pre-opening if
  price ≥ the +20–25% target. Need the user's current TMPO lots/avg (did they add on 4 Nov?).
- New sessions start from the repo DEFAULT branch, which is still the old `claude/keen-heisenberg-qtPhp`
  (2026-11-03 session began with August memory). If CLAUDE.md mentions Supabase, run
  `git fetch origin && git checkout -B claude/adoring-euler-Xt0Pb origin/claude/adoring-euler-Xt0Pb`
  (or origin/main) before anything else. Only the user can switch the default branch (proxy refuses).
- Salary from the user's job is not paid yet; the user must live on the Mandiri balance
  (last known 1,808,694 on 2026-09-30). Spending runs ~1.9M/month above income at the Sept
  pattern. Proposed survival budget 5,550,000/month (pause BTC DCA, cut eating out and cash).
- Report: https://claude.ai/artifact/UF5czDyVaCk2cm28njveEo (v2 updated 2026-10-29 with Oct 1–28 data;
  update again when the full October/November statements or salary news arrive).
- 2026-10-29 analysis: routine spending ~7.4–7.7M/month for Jul–Oct vs routine income ~6.2M → structural
  gap ~1.2–1.6M/month, covered so far by family help. Stable cash on 28 Oct: Mandiri 1,018,152 +
  Stockbit RDN 915,936 ≈ 1.93M (≈1.5 months at the Oct pattern). Advised: cut to the 5.55M survival
  budget (Household, eating out, wisata), postpone the HYPE DCA until spending < income or salary is
  paid, sell BTC before HYPE if cash < ~2M.
- 2026-10-19: Bu Nina's October 6,000,000 arrived. IHSG crash (MSCI consultation to move Indonesia
  to Standalone; decision end of Jun 2027): the user decided to EXIT all stocks. Stock equity was
  4,100,000 on 2026-10-19 and ~3.x million on 2026-10-20 (vs 5,446,500 on 2026-09-01). By 2026-10-20 the big banks
  (BBCA, BBRI, BMRI) were sold. Snapshot 2026-10-28 (screenshots, in data/portfolio.md): only SINI
  3 lots left (avg 12,610.55 — 2 lots bought after 1 Sep; price 9,575; −910,666 unrealized),
  Stockbit RDN cash 915,936. BEI ARB is 7%/day until 31 Dec 2026, minimum price Rp1.
  SINI context: rallied on news that CUAN (Petrindo) is negotiating to take SINI over (~18,300 on
  23 Sep); pre-rally level ~7,350 (24 Aug snapshot); foreign net buy Rp26bn on 27 Oct. Event-driven:
  can fall back toward the pre-rumour level or jump on a takeover/tender offer.
  Fundamentals (press, 2026-10-29): 481M shares (mcap ≈4.6T at 9,575); FY2025 revenue 534B, loss ~42B,
  equity −763B; H1 2026 "profit" ~680B is a one-off negative-goodwill gain from buying PT Kemilau Mulia
  Sakti (Rp1.73T, Jun 2026), equity still −125B, related-party debt 1.52T. CUAN holds 27.78%, no binding
  deal as of 30 Sep (Dec 2025 attempt was halted); a completed takeover would trigger a tender offer.
- 2026-10-29: User DECIDED TO HOLD all 3 SINI lots as a deliberate bet on the CUAN takeover, accepting
  the risk (supersedes "exit all stocks" for SINI). Don't push them to sell again; treat SINI as ~0 in
  survival planning, and flag only real news (deal signed/cancelled, tender offer price).
- 2026-10-30: User withdrew ALL Stockbit trading balance (≈915,936 per the 28 Oct snapshot; amount and
  destination to confirm) because Indonesian stocks kept falling. Exit rule set by the user: if SINI
  falls to the 7,000s, cut loss 1 lot (keep 2 as the takeover bet). data/portfolio.md still lists the
  RDN cash under savings until the next snapshot.
- 2026-11-01: Mandiri balance ~400,000. User plans to DCA BTC on 1 Nov (not HYPE, since HYPE rose; believes
  BTC is bottoming per their own ~517-day cycle count) and to sell SINI if the salary is still not paid
  on 2 Nov. Advised: skip the November buy until Bu Nina's 6M arrives and a month's survival budget is
  covered; don't buy new risk assets while selling others to fund living costs.
  Clarified 2026-11-01: the ~900K Stockbit withdrawal was spent on living costs; 500,000 deposited to
  Indodax (2,000 fee → ~498K IDR there, for the BTC DCA); Mandiri ~400,000. data/portfolio.md (28 Oct)
  still shows Stockbit RDN cash 915,936 and no Indodax IDR — fix at the next screenshot snapshot.
- 2026-10-28: User plans to start a HYPE DCA from November, Rp600,000 (asked Rabby/Hyperliquid vs
  FLOQ; FLOQ lists HYPE/IDR with a claimed zero fee). Last recorded BTC: 0.0049615 on Indodax
  (1 Sep 2026 snapshot); 2026-10-28: BTC 0.00569446 = 8,563,169 (+15% unrealized) and the user
  holds 1.722 HYPE (1.05 on Hyperliquid + 0.672 in Rabby, per Nansen) ≈ $140.60 ≈ 2,530,800 at
  Rp18,000/USD → HYPE is ~22.8% of BTC+HYPE; gap to the 30% target ≈ 1.14M. There is NO USDC on
  Hyperliquid (the earlier "$86 USDC" was the 1.05 HYPE), so Hyperliquid is not a stable cash reserve;
  the survival report's "sell Hyperliquid stablecoin first" advice is outdated. Also: NEAR 1.08, SOL
  0.00495, ETH ~0.000224, PUMP 1,302.25 (Nansen covers Rabby + Phantom).
- Crypto allocation target (user-confirmed 2026-10-28): **70% BTC : 30% HYPE**, measured on BTC + HYPE
  only, counting HYPE in every wallet. HYPE target = BTC value × 30/70.
  DCA rules: Rp500–600K/month (start ~450K = monthly surplus until salary is paid), bought after
  Bu Nina's transfer, skipped in an emergency month. All DCA goes to HYPE until it reaches 30%;
  afterwards each month buy whichever asset is below its target weight (no selling to rebalance).
  HYPE (and new BTC) via FLOQ; existing BTC stays on Indodax.
- 2026-10-28: Stock loss estimate (Stockbit): equity ≈5,612,678 on 1 Sep (stocks 5,446,500 + ~166K cash)
  → 3,788,436 on 28 Oct (−1.82M, −32.5%); vs cost ≈5,888,248 → −2.10M (−35.7%), assuming no RDN
  withdrawals since 1 Sep. Exact lifetime loss needs Stockbit realized P&L / deposit history.
- 2026-10-28: User wants to try Variational Omni (omni.variational.io, zero-fee RFQ perps on Arbitrum)
  to learn and farm points (VAR TGE expected Q4 2026). Advised: small capped "tuition" amount, ≤2x, not
  from the survival budget. Proceeds (T+2 to RDN) become the first
  survival reserve. Waiting for the actual sale amounts to record the snapshot/realized loss.
- Oct 2026 one-off: trip to Bogor (14–16 Oct) for the funeral of the user's mother-in-law (wife
  Patimah's mother). User-confirmed: all trip/funeral rows → new category `Duka & Keluarga` (counted in
  Expenses, shown separately; 3,571,266 incl. 2M cash withdrawn); Salma 2.5M + Aulia 2M = help for the
  funeral → `Reimbursement` (aid offsets Expenses in Net).
  Also: 300K from the user's own DANA (25 Oct) = funeral help → `Reimbursement`. Wife's class: paid Dita
  469K (5 Oct), refunded (15 Oct) → both `Third-Party Transfer`; re-paid via Flip for November.
  Buminioka / Absolute Drink / Jendela Alam = wisata → `Entertainment`; IKEA + Klik Indomaret → `Household`.
- Mandiri balance 2,500,000 on 2026-10-19 (≈5.3M spent Oct 1–19 incl. the funeral trip).

## Month status
| Month | Status |
|---|---|
| 2026-01 … 2026-07 | locked |
| 2026-08 | locked (2026-10-03) |
| 2026-09 | reviewed 2026-10-03; lock once the open questions below are answered |
| 2026-10 | 1–28 Oct imported and reviewed with the user on 2026-10-29 (4 tiny rows left: M.Amud Royal Jaya ×2, Midtrans 20K, 6A6V Pancawarna). When the full statement arrives, import it to a temp copy and carry categories over by matching date+amount+description — don't `--force` over reviewed rows |
| 2026-11 | full statement (1–30 Nov) imported 2026-12-03; all 145 reviewed rows carried over by date+amount+description, 27 new rows categorized; 10 small rows still Uncategorized (Wijaya ×3 → Investment on 2026-12-15). Lock once answered |
| 2026-12 | full statement (1–31 Dec) imported 2027-01-01 (closing 916,975); all 77 reviewed rows carried over, 1 row still Uncategorized (Utama mandiri 30K). Lock once answered |

## Open questions (ask, then move the answer above and delete the line)
- Dec 2026 Uncategorized: Utama mandiri 30K (21 Dec).
- 2026-11-24: Bogor-trip reimbursement APPROVED ONLY 1,000,000 of 1,200,000 (rows debited 1,200,720 incl. Flip fees).
  Not itemised by the approver → the 24 Nov 12:59 e-toll top-up 200,000 moved to `Duka & Keluarga`; the other trip
  rows stay `Reimbursable` (1,000,720; the 720 Flip fees will stay as a tiny unmatched gap). The 1M was RECEIVED after
  24 Nov — RESOLVED 2026-12-03: Aulia's 1,000,000 on 25 Nov tagged `Reimbursement`.
- URGENT (survival plan):
  salary amount and expected date; will Bu Nina keep sending 6M/month; other money (BCA, cash,
  ShopeePay/GoPay); big bills due Oct–Dec (rent — Apr 25M was recorded as titipan, who pays and
  when next?, Innova tax/service, classes); can father help with Innova fuel; what the ~850K/month
  cash withdrawals are for; OK to pause BTC DCA; which assets may be sold and minimum balance.
- Sep 2026 Uncategorized: Flip without note ×3 (161K), GoPay Customer
  081322808849 ×2 (120K), Midtrans 95K (by pass dari Salma?), Finpay 76K, IDM QRIS LIVIN 33K,
  M.Amud Royal Jaya 10K.
- Aug 2026: ShopeePay ×6 are `Third-Party Transfer` (hidden from KPI) — titipan or own spending?
- Indomaret: `Food & Dining` (Jan–Jul) vs `Household` (Aug–Sep) — pick one, then add a rule.
- Jan 2026 Faza 285,000 is `Freelance` (not in Income KPI) — make it `Side Income`?
- Tech debt: `src/` hardcodes "Hyperliquid" labels (Investment, Analysis) — derive from portfolio data.

## Decision log (newest first, one line each)
- 2027-01-01: User: INDOKIDS EVENT = Kavi's activity → `Entertainment`; IKANINBANDUNG = fish for home → `Household`; Dec GoPay 50K ×2 = work travel → `Transport` (not stated as repaid); Dec Shopee unusual VAs → `Household`.
- 2027-01-01: Full December merged (77/77 carried over). From precedent: RSIA Limijati 357,286 ↔ Aulia "kavi dokter" (18 Dec) → Reimbursable/Reimbursement; barber → Services. Repo default branch is now `main`; repo still public.
- 2026-12-15: User: Tokopedia WD 2,216,320 (14 Dec) = `Side Income`; Flip 900,351 (14 Dec) = repaying the wife's money spent
  on the mother-in-law's funeral → `Duka & Keluarga`; Flip 94,351 + Duitku 39K → `Household`.
- 2026-12-15: Dec 1–14 imported. Guessed from precedent: Xendit 85181 506,000 = Indodax deposit → Investment; RS Mata Cicendo Paviliun 323,100 repaid same day by Aulia → Reimbursable/Reimbursement; Flip "kabel nanti di reimb" 860,351 ↔ Nina 860,000 (14 Dec) → Reimbursable/Reimbursement; Fadlurrahman 200K in/out "kas Lab" → Reimbursement/Reimbursable.
- 2026-12-03: Stockbit emptied; portfolio snapshot 2026-12-03 (stocks removed), 24 Nov snapshot moved to history.
- 2026-12-03: Full November statement merged (carry-over by date+amount+description worked: 145/145 matched). Rule SSB SETIA BUDI → Food & Dining.
- 2026-11-24: Nov answers applied (villa pass-through, memorial shopping, Stockbit withdrawals, KM 97 meals); 12 rows left Uncategorized.
- 2026-11-24: Bogor reimbursement: 1M approved and received; unapproved 200K (e-toll 24 Nov) → Duka & Keluarga.
- 2026-11-24: Portfolio snapshot 2026-11-24 (Indodax BTC/XEC/USDT updated, IDR entry removed); 3 Nov snapshot moved to history.
- 2026-11-24: Nov 1–24 imported; Bogor trip rows → Reimbursable; reimbursement PDF/PNG with statement crops delivered.
- 2026-11-03: Salary 6M received; Stockbit rotated 1 SINI lot → TMPO/DEWA; portfolio snapshot 2026-11-03 (28 Oct moved to history).
- 2026-11-01: User confirmed Bu Nina's 6M is the user's salary from LGU (Nina distributes it) → all Nina 6M rows `Family` → `Salary`. Nov salary late; cash ~898K (Mandiri 400K + Indodax IDR ~498K).
- 2026-10-29: Oct 1–28 merged to main (PR #35); survival report v2 published.
- 2026-10-29: Added category `Duka & Keluarga` (user-approved) for funeral/family-emergency costs.
- 2026-10-29: Oct 1–28 imported. Maman 3.8M + 1.1M (10 Oct) = same-day pass-through for Lab payments (Deni Hamdani, Hendri Haryono RAM) → Reimbursement/Reimbursable.
- 2026-10-29: User holds SINI (3 lots) as a takeover bet; stock exit otherwise complete.
- 2026-10-28: Nansen screenshot: Hyperliquid balance is 1.05 HYPE (not USDC) — recorded as `crypto_investing`, `crypto_trading` set to 0; added SOL, precise ETH.
- 2026-10-28: Investment page: allocation donut (`AllocationPie.tsx`, top 5 + Lainnya). Rabby NEAR/ETH/USDT recorded as `crypto_investing` with token amounts; Hyperliquid remainder $86.44.
- 2026-10-28: Portfolio snapshot updated from screenshots (Stockbit, Indodax, Rabby, Phantom); 1 Sep moved to history. USD/IDR 18,000 assumed (app FX API unreachable from the sandbox).
- 2026-10-19: User exiting all stocks after the MSCI-driven IHSG crash; Bu Nina Oct 6M received.
- 2026-10-05: Sep missing in the live app: repo default branch is `claude/keen-heisenberg-qtPhp`
  (old), and the Contents API (month list, app writes) used the default branch. `src/lib/github.ts`
  now pins `ref`/`branch` to `main`. Default branch should be switched back to `main` in GitHub settings.
- 2026-10-04: Memory rewrite, scripts, Aug/Sep fixes and README cleanup merged to main (PR #31).
- 2026-10-03: Survival report published (link above).
- 2026-10-03: Memory simplified to this file + `data/rules.md` + `scripts/` (audit, import);
  Supabase memory retired (project unreachable). Fixed rules (FLIPTECH→Healthcare removed,
  YOMART→Housing → Household; fees first). Aug/Sep Claude guesses aligned to user rules:
  Shopee/ShopeePay → Household, PLN/Xendit → Utilities, Patimah → Household.
- 2026-10-03: Sep imported and reviewed with the user. Added `Side Income`; Net no longer
  double-counts Reimbursement; Claude subscription → Reimbursable for Mar–Sep.
- 2026-08-13: Aug imported. User: Maman 4M + ATM 4M = bypass; FLIPTECH 42,331 water bill =
  Housing; Air Almandzar is not water → Home Maintenance; OVO → Food & Dining; GoPay 20K GO-SEND → Transport.
- 2026-08-02: Jul imported. Fixed live "Failed to fetch" (no custom headers on
  raw.githubusercontent fetches — preflight gets 403). Nina's 29 Jul 6M counted in August.

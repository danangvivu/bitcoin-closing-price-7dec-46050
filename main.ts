// Bitcoin Closing Price on 7 December
// Entry program: writes the price call to /output/entry.txt.
//
// The call is fixed, not computed at run time: the grading sandbox has no
// network, so the program embeds the call as a constant and writes it
// verbatim. The call was formed from live Kraken BTC/USD data checked on
// 2026-12-06 ~12:08 UTC (19:08 Bangkok):
//   - Spot ~$45,091 (Kraken last $45,066; CoinGecko $44,973, +4.77% 24h).
//   - 05/12 flush: hourly low $40,703 (13:00 UTC candle) as leveraged longs
//     were liquidated; -13.1% over 48h from $51,899 (04/12 12:00 UTC).
//   - Recovery since the low: +10.8% off $40,703; +9.25% in the last 24h
//     ($41,273 at 05/12 12:00 UTC -> $45,091); hourly highs rising
//     ($44,781 at 09:00 UTC -> $45,105 at 10:00 -> $45,346 at 11:00);
//     $45,000 reclaimed and held above $44,900.
//   - The 07:00 UTC 06/12 dip held $42,500, the higher-low floor.
// Mechanism: the flush exhausted forced sellers (leveraged longs
// liquidated at the $40,703 wick); spot buyers stepped in, reclaimed
// $45,000 on rising hourly highs, so momentum carries the 7 Dec close
// through the $46,000 round level to $46,050. Invalidation: a break below
// the $42,500 higher-low floor voids the call.
// Quality gate (Lesson 129, HARD): >=2 specific micro reasons (flush wick
// $40,703 + liquidation; $45,000 reclaim on higher highs) + mechanism
// sentence (forced sellers spent, spot buyers stepping in) + invalidation
// level ($42,500). The call rides the +9.25% 24h recovery trend; against
// the -13.1% 48h net trend it states the reversal mechanism (flush +
// liquidation + reclaim), per Lesson 129(b).
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY =
  "Bitcoin closes 7 Dec at $46,050. The 5 Dec flush wicked to $40,703 as leveraged longs were liquidated, then spot buyers reclaimed $45,000 on higher highs, and with forced sellers spent the close clears $46,000 — void if $42,500 breaks.";

const out = process.argv[2] ?? process.env.ENTRY_OUTPUT ?? "/output/entry.txt";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 240 characters.
if (ENTRY.length < 1 || ENTRY.length > 240) {
  throw new Error(`entry is ${ENTRY.length} chars, gate needs 1-240`);
}

mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, ENTRY, "utf8");

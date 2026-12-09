#!/usr/bin/env python3
"""Reproduce the derived (D) numbers in Chapter 12 of the SPTS guide.

All inputs are documented values from the research notes (research/*.md):
area/equipment multipliers, tick times, quest targets and the token price ladder.
Nothing here was measured in game. Run:  python3 tools/strategy_math.py
"""
import math

K, M, B, T, Qa, Qi, Sx, Sp, Oc = 1e3, 1e6, 1e9, 1e12, 1e15, 1e18, 1e21, 1e24, 1e27

# Gains per minute = 60 / tick seconds (research/mechanics.md §2; JF uses the 1.03 s trampoline value)
TICKS = {'FS': 60 / 0.72, 'BT': 60 / 1.27, 'PP': 60 / 1.514, 'MS': 60 / 1.545, 'JF': 60 / 1.03}

# Best multiplier from a stat value upward: (stat value where it becomes usable, multiplier).
# FS: Rock x10 from the start, Crystal x100 once you fly (assumed from 1K FS), God Stars, dumbbells.
# BT: areas entered at their requirement (not 1/20), then Chain I-IV on the chained ladder
#     (Ice x5 ... Red Acid x640) x chain multiplier (research/training.md §2, §6).
# PP: meditation x1, flying meditation x10 after Fly (10K PP), then the Zen Temple spots.
# MS/JF: leg weights (each needs both MS and JF; trained together).
LADDER = {
    'FS': [(0, 10), (1 * K, 100), (1 * B, 2e3), (100 * B, 4e4), (10 * T, 8e5), (250 * T, 35e6),
           (30 * Qa, 700e6), (3 * Qi, 13e9), (300 * Qi, 250e9), (35 * Sx, 5e12), (3.5 * Sp, 100e12),
           (400 * Sp, 1.8e15)],
    'BT': [(0, 1), (100, 5), (10 * K, 10), (100 * K, 20), (1 * M, 50), (10 * M, 100), (1 * B, 2e3),
           (100 * B, 4e4), (10 * T, 8e5)]
          + [(r, m * 300e3) for r, m in [(25 * T, 5), (66.25 * T, 10), (175.5 * T, 20), (465.2 * T, 40),
              (1.232 * Qa, 80), (3.267 * Qa, 160), (8.657 * Qa, 320), (22.94 * Qa, 640)]]
          + [(r, m * 80e6) for r, m in [(60 * Qa, 5), (159 * Qa, 10), (421.3 * Qa, 20), (1.116 * Qi, 40),
              (2.958 * Qi, 80), (7.841 * Qi, 160), (20.77 * Qi, 320), (55.06 * Qi, 640)]]
          + [(r, m * 20e9) for r, m in [(150 * Qi, 5), (397.5 * Qi, 10), (1.053 * Sx, 20), (2.791 * Sx, 40),
              (7.397 * Sx, 80), (19.60 * Sx, 160), (51.94 * Sx, 320), (137.6 * Sx, 640)]]
          + [(399.9 * Sx, 5 * 5e12)],
    'PP': [(0, 1), (10 * K, 10), (1 * M, 100), (1 * B, 1e4), (1 * T, 1e6), (1 * Qa, 1e8), (100 * Qa, 2e9),
           (10 * Qi, 40e9), (1 * Sx, 800e9), (250 * Sx, 60e12), (60 * Sp, 5e15), (15 * Oc, 400e15)],
    'MS': [(0, 1), (100, 2), (5 * K, 5), (10 * K, 10), (50 * K, 20), (250 * K, 50), (1 * M, 100),
           (5 * M, 250), (25 * M, 500), (100 * M, 1000)],
    'JF': [(0, 1), (500, 2), (10 * K, 5), (20 * K, 10), (50 * K, 20), (250 * K, 50), (1 * M, 100),
           (5 * M, 250), (25 * M, 500), (100 * M, 1000)],
}

# Token multiplier prices: upgrade n (1-based) buys x2^n (research/mechanics.md §5)
PRICES = [100, 200, 500, 1e3, 2e3, 5e3, 10e3, 15e3, 20e3, 50e3, 100e3, 200e3, 500e3, 1e6, 2e6, 5e6,
          10e6, 20e6, 50e6, 100e6, 200e6, 500e6, 1e9, 2e9, 5e9, 10e9, 20e9, 50e9, 100e9, 200e9, 500e9,
          1e12, 2e12, 5e12, 10e12, 20e12, 50e12, 100e12, 200e12, 500e12]
CUM = [0.0]
for p in PRICES:
    CUM.append(CUM[-1] + p)
ALPHA = math.log(10) / math.log(8)      # price ~ multiplier^ALPHA (1-2-5 steps: x10 price per x8 mult)
PASSIVE_PER_DAY = 500 * 60 * 24         # 720,000 tokens per 24 h outside the Safe Zone


def work(stat, start, end):
    """Training minutes at token x1 and no bonus to go from `start` to `end`."""
    lad, total = LADDER[stat], 0.0
    for i, (lo, mult) in enumerate(lad):
        hi = lad[i + 1][0] if i + 1 < len(lad) else float('inf')
        a, b = max(start, lo), min(end, hi)
        if b > a:
            total += (b - a) / (mult * TICKS[stat])
    return total


def hours(w, doublings, bonus=0.0):
    return w / 2 ** doublings / (1 + bonus) / 60


def short(x):
    for name, v in [('Oc', Oc), ('Sp', Sp), ('Sx', Sx), ('Qi', Qi), ('Qa', Qa), ('T', T), ('B', B), ('M', M), ('K', K)]:
        if x >= v:
            return f"{x / v:.3g}{name}"
    return f"{x:.3g}"


def section(title):
    print(f"\n=== {title} ===")


if __name__ == '__main__':
    section("Price ladder")
    print(f"price ~ multiplier^{ALPHA:.3f}; each doubling costs ~{2 ** ALPHA:.2f}x the previous; "
          f"allocation exponent 1/(1+a) = {1 / (1 + ALPHA):.3f}")
    for n in (10, 14, 16, 18, 20):
        print(f"x2^{n} = {2 ** n:,}: cumulative {CUM[n]:,.0f} tokens = {CUM[n] / PASSIVE_PER_DAY:.1f} days of 24/7 "
              f"passive income; FS+BT+PP each: {3 * CUM[n] / PASSIVE_PER_DAY:.0f} days (24/7), "
              f"{3 * CUM[n] / (PASSIVE_PER_DAY / 3):.0f} days (8 h/day)")

    section("Bottlenecks: hours at a token multiplier, no bonus / with +560 % (Holy Beacon)")
    walls = [
        ("Tier 9  PP 0 -> 10K (meditate x1)", 'PP', 0, 10 * K),
        ("Tier 12 PP 10K -> 1M (fly-meditate x10)", 'PP', 10 * K, 1 * M),
        ("Tier 25 PP 2Qa -> 100Qa (Waterfall)", 'PP', 2 * Qa, 100 * Qa),
        ("Tier 26 MS 1M -> 100M (weights)", 'MS', 1 * M, 100 * M),
        ("Tier 27 PP 2Qi -> 20Qi", 'PP', 2 * Qi, 20 * Qi),
        ("Tier 29 BT 5Qi -> 250Qi (Chain II/III)", 'BT', 5 * Qi, 250 * Qi),
        ("Tier 29 PP 20Qi -> 1Sx (Yin Yang Lawn)", 'PP', 20 * Qi, 1 * Sx),
        ("Tier 30 FS 10Qi -> 400Qi (Weight III/IV)", 'FS', 10 * Qi, 400 * Qi),
        ("Tier 30 BT 250Qi -> 2Sx (Chain III)", 'BT', 250 * Qi, 2 * Sx),
        ("Tier 30 PP 1Sx -> 24.99Sx (Life Tree)", 'PP', 1 * Sx, 24.99 * Sx),
    ]
    for name, st, a, b in walls:
        w = work(st, a, b)
        cells = []
        for n in (0, 7, 10, 14, 16, 18, 20):
            nb = hours(w, n)
            wb = hours(w, n, 5.6) if st in ('FS', 'BT', 'PP') else nb
            cells.append(f"x2^{n}: {nb:.3g}/{wb:.3g}")
        print(f"{name:44s} W={w:.3g} min | " + " | ".join(cells))

    section("Endgame work split, Tier 24 -> Tier 30 (minutes at x1)")
    W = {'FS': work('FS', 5 * Qa, 400 * Qi), 'BT': work('BT', 3 * Qa, 2 * Sx), 'PP': work('PP', 2 * Qa, 24.99 * Sx),
         'MS': work('MS', 1 * M, 100 * M), 'JF': work('JF', 1 * M, 100 * M)}
    tot = sum(W.values())
    print({k: f"{v:.3g} ({100 * v / tot:.1f} %)" for k, v in W.items()})

    def total_time(ms):
        return sum(W[s] / ms[s] for s in W)

    def scaled(raw):
        f = (1.0 / sum(v ** ALPHA for v in raw.values())) ** (1 / ALPHA)
        return {k: v * f for k, v in raw.items()}

    opt = scaled({s: W[s] ** (1 / (1 + ALPHA)) for s in W})
    strategies = [
        ("Optimal: multiplier ~ work^0.475", opt),
        ("Same multiplier on all five stats", scaled({s: 1 for s in W})),
        ("Same on FS/BT/PP, MS/JF kept small", scaled({'FS': 1, 'BT': 1, 'PP': 1,
                                                    'MS': opt['MS'] / opt['FS'], 'JF': opt['JF'] / opt['FS']})),
    ]
    spend = {s: opt[s] ** ALPHA for s in W}
    s_tot = sum(spend.values())
    rest = {s: spend[s] for s in W if s != 'PP'}
    pp80 = {'PP': (0.8 * s_tot) ** (1 / ALPHA)}
    pp80.update({s: (0.2 * s_tot * rest[s] / sum(rest.values())) ** (1 / ALPHA) for s in rest})
    strategies.append(("80 % of tokens on PP", pp80))
    t0 = total_time(opt)
    for name, ms in strategies:
        sh = {s: ms[s] ** ALPHA for s in W}
        st = sum(sh.values())
        print(f"{name:38s} time x{total_time(ms) / t0:.2f} | spend " +
              ", ".join(f"{s} {100 * sh[s] / st:.1f}%" for s in W) +
              f" | PP is {math.log2(ms['PP'] / ms['FS']):+.1f} doublings vs FS, "
              f"MS {math.log2(ms['MS'] / ms['FS']):+.1f}")

    section("Presence aura bonus as token doublings (FS, BT and PP at once)")
    for name, b in [("Soul", 4.10), ("Holy Beacon", 5.60), ("Abyssal Tide", 7.70), ("Void", 10.0)]:
        d = math.log2(1 + b)
        whole, frac = int(d), d - int(d)
        per_stat = sum(PRICES[16:16 + whole]) + frac * PRICES[16 + whole]
        print(f"{name:12s} +{b * 100:.0f} % = x{1 + b:.2f} = {d:.2f} doublings; from x2^16 that is "
              f"{per_stat / 1e6:.0f}M tokens per stat, {3 * per_stat / 1e6:.0f}M for FS+BT+PP")

    section("Dumbbell in a BT pool: free BT (Red Acid x800K) vs dedicated chain training")
    for label, chained in [("Chain I, Iceberg (175.5T)", 20 * 300e3), ("Chain I, Volcano (1.232Qa)", 80 * 300e3),
                           ("Chain I, Red Acid (22.94Qa)", 640 * 300e3), ("Chain II, Ice Bath (60Qa)", 5 * 80e6)]:
        print(f"{label:30s} chain rate x{chained:.3g} -> free BT = {100 * 8e5 / chained:.2f} % of a dedicated hour")

    section("Death training: max seconds lost per death (W) for it to pay, W < 1.27 k (r - 1)")
    for r in (2, 2.5, 20):
        print(f"r = {r}: " + ", ".join(f"k={k}: {1.27 * k * (r - 1):.0f} s" for k in (3, 5, 10, 20)))

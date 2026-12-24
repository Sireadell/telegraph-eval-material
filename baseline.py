"""Two simple tricks and one learned one, run on a file of questions. Python 3.9 or newer, nothing to install.

Usage: python baseline.py questions.jsonl
Each line needs: chosen (better answer), rejected (worse answer), truth (reference). task_type is optional.

word_match    picks the answer that shares more words with the reference. Ties count half.
longer        picks the longer answer. Ties count half.
answers_only  learns which words the better answers use, never sees the question or the reference (needs 20 rows).
A score near 0.5 means the trick does not help. Near 1.0 means it can guess the better answer.
"""
import collections, json, math, random, re, sys

def word_match(rows):
    words = lambda s: set(re.findall(r"\w+", s.lower()))
    def overlap(a, t):
        a, t = words(a), words(t)
        return len(a & t) / max(1, len(a | t))
    pairs = [(overlap(r["chosen"], r["truth"]), overlap(r["rejected"], r["truth"])) for r in rows]
    return sum(1 if a > b else .5 if a == b else 0 for a, b in pairs) / len(pairs)

def longer(rows):
    pairs = [(len(r["chosen"]), len(r["rejected"])) for r in rows]
    return sum(1 if a > b else .5 if a == b else 0 for a, b in pairs) / len(pairs)

def answers_only(rows, limit=1500):
    if len(rows) < 20:
        return None
    tokens = lambda s: set(re.findall(r"[a-z]+|\d|[^\sa-z0-9]", s.lower()))
    data = [(tokens(r["chosen"]), tokens(r["rejected"])) for r in rows[:limit]]
    seeds = 8 if len(data) < 600 else 3
    return sum(split_test(data[:], seed) for seed in range(seeds)) / seeds

def split_test(data, seed):
    random.Random(seed).shuffle(data)
    right = 0
    for part in range(5):
        count = collections.Counter()
        for i, (good, bad) in enumerate(data):
            if i % 5 != part:
                count.update(good)
                count.subtract(bad)
        n = len(data) * .8
        weight = {t: math.log((n + v + 1) / (n - v + 1)) for t, v in count.items() if abs(v) < n + 1}
        for i, (good, bad) in enumerate(data):
            if i % 5 == part:
                a, b = (round(math.fsum(weight.get(t, 0) for t in s), 9) for s in (good, bad))
                right += 1 if a > b else .5 if a == b else 0
    return right / len(data)

if __name__ == "__main__":
    groups = collections.defaultdict(list)
    with open(sys.argv[1], encoding="utf-8") as f:
        for line in f:
            if line.strip():
                r = json.loads(line)
                groups["ALL"].append(r)
                if r.get("task_type"):
                    groups[r["task_type"]].append(r)
    print("task_type,questions,word_match,longer,answers_only")
    for name, rows in sorted(groups.items(), key=lambda g: (g[0] != "ALL", g[0])):
        learned = answers_only(rows)
        print(f"{name},{len(rows)},{word_match(rows):.3f},{longer(rows):.3f},{'' if learned is None else format(learned, '.3f')}")

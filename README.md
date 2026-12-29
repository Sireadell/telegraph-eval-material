# Evaluation pool material from wallet 0xb3FB…2B53

Test questions with reference answers that I sent to Telegraph's evaluation pool during Season II Part 2, and a command that checks this page against Telegraph's own records.

**I claim 21,801 questions across 111 task types.** On 27 December 2026, 38,230 of my questions counted, across 131 of the 136 types. I claim fewer than count because I left out every question that fails one of the rules below.

## Check it yourself

You need Node 18 or newer. There is nothing to install and no key.

```
node check.mjs
```

It reads every record from my wallet, recomputes the fingerprint of each batch and looks up each claimed question. On 27 December 2026 it took under a minute and printed:

```
Batches that match the live records: 896 of 896
Records sent since 17 December 2026: 56867
Counting now: 38236 (inventory: 38230)
Task types with a counting record: 131, with 10 or more: 125
Claimed questions that count now: 21801 of 21801
Questions asked through Telegraph's MCP server: 123 on 7 dates, 103 with a receipt. Agreed 43, partly 13, no 42, refused 25
```

The counting number moves because Telegraph is still reading some of the questions.

## Where to find each judging point

| Judging point | Look here | File to open |
|---|---|---|
| Valid measurements, quality discrimination, baseline | Section 1 | `BASELINES.csv`, `baseline.py` |
| Integrity | Section 2 | `CLAIMED.csv`, `BATCHES.csv` |
| Repeatability and protocol compatibility | Sections 3 and 5 | `check.mjs`, `MCP_CALLS.csv` |
| Useful coverage and improvement | Section 4 and the missions table | `INVENTORY.csv`, `MISSIONS.csv` |
| Documentation and integration | This page and `MCP.md` | `MCP_TRANSCRIPTS.jsonl` |

## 1. Valid measurements, quality discrimination and baselines

### What I left out of the claim

| Reason | Counting questions left out |
|---|---|
| Same wording as three others with only names or figures changed | 10,628 |
| Source terms do not clearly allow this use | 2,540 |
| The answer is a label nobody could work out from the question | 2,359 |
| Asks for the latest or current value without a date | 710 |
| The better reply is a matter of taste | 70 |
| Book review filed under the book's title, or the answer is "unknown" | 7 |

Some questions fail more than one rule. None was left out or kept because of a baseline score.

To test the rules, I drew random samples of 100 from the questions that passed them. An AI assistant working for me read each one. The first sample had about 8 bad questions, so I tightened the rules. The next two had 4 bad questions each, and I tightened the rules again after each one. I have not drawn a new sample since the last change.

### Can a simple trick guess the better answer?

A score of 50% means the trick does not help.

| Set | Questions | More words shared with the reference | Longer answer | Learned from the answers alone |
|---|---|---|---|---|
| All counting | 38,115 | 88.5% | 53.0% | 55.9% |
| Claimed | 21,801 | 88.4% | 52.6% | 65.0% |
| Harder set | 2,591 | 50.7% | 50.6% | 51.6% |

Word matching does well on most of my questions, because the better answer often repeats the reference. That is the biggest weakness of the whole set, so I built a harder one. In the harder set, about half of the right answers use different words from the reference, and the matching wrong answers borrow its words.

`BASELINES.csv` has these scores for each task type, including the ones that do badly. `baseline.py` is the script. It runs on any file of questions in the pool's format.

### Can the questions tell a strong AI from a weak one?

I gave a stronger and a weaker AI model the same questions with the labels hidden.

| Test | Stronger | Weaker |
|---|---|---|
| 240 questions from 80 task types | 212 (88%) | 197 (82%) |
| 300 questions from 15 thin task types | 300 | 297 |
| 140 early harder questions, reference shown | 140 | 140 |
| 120 early harder worked cases, reference hidden | 120 | 118 |

The first set separates them a little. The others do not. The harder set defeats word matching, but it does not separate two capable AI models.

## 2. Integrity

- Each claimed question is in `CLAIMED.csv` with its record fingerprint and source.
- Sample data is marked synthetic. It makes up 5,022 of the claimed questions.
- In the harder set, picking by word overlap or by length does no better than a coin toss overall. The exceptions are under known limits.
- The questions and answers are not published here, because Telegraph uses them as hidden test material.

| State on 27 December 2026 | Records |
|---|---|
| Count (admitted or eligible) | 38,230 |
| Waiting for Telegraph's check or a pool limit | 3,691 |
| Held for a person to review | 11,287 |
| Rejected | 3,644 |
| Replaced by a newer record | 15 |
| Sent since 17 December 2026 | 56,867 |

The rejections were 2,257 questions off the subject, 772 answers under the minimum length, 508 too close to a question already in the pool, 87 answers in the wrong form and 20 sources Telegraph could not read. I also sent 9,885 records in November. They are not in any number here.

## 3. Repeatability

| Check | Result |
|---|---|
| Questions matched by fingerprint to the file they were sent from | 56,718 of 56,867. The other 149 are live price, rate, certificate and temperature questions |
| Answers worked out again by separate checking code, sent 23 and 24 December | 8,064 of 8,064 match |
| Harder questions worked out again by separate checking code before sending | 5,282 checked. One was wrong and was removed |
| CVE scores worked out again from the published CVSS formula | 72 of 72 match |
| NFL answers compared with a second data file | 1,112 of 1,112 match |
| Company, paper and purchase order answers looked up again at the source | 100 of 100 match |
| Code answers run against their tests | 103 pass, 3 skipped |
| Random questions read one by one on 21 and 22 December | 4 wrong of 246, about 14 more debatable or missing a date |

An AI assistant did the reading, working for me, so it is not an independent review.

## 4. Coverage and improvement

- 131 of 136 task types have a counting question, and 125 have ten or more. In the claimed set it is 111 types, and 103 have ten or more.
- The harder set has 2,591 counting questions over 33 task types. 2,174 of them, over 29 types, are in the claim.
- Word matching is right 88.5% of the time across everything and 50.7% in the harder set.

| Kind of source | Counting questions |
|---|---|
| Public datasets | 16,619 |
| Public records and live APIs | 15,455 |
| Sample data written for the question, marked synthetic | 5,971 |
| Datasets of human conversations | 70 |
| Live data sources for prices, rates and temperatures | 115 |

`SOURCES.csv` names all 144 sources with the licence each one states. The biggest are the Open-Meteo weather archive, the GLEIF company register, US government purchase orders and SEC filings.

## Missions these questions serve

Each of Telegraph's 18 mission briefs names the task types it needs. I matched my claimed questions to those lists. 14,533 of them, over 69 task types, belong to at least one mission, and every mission has some. The other 6,368, over 42 task types, are in no mission list. A question can serve more than one mission, so the rows below add up to more than the claim.

| Mission | Task types | Claimed questions | In the harder set |
|---|---|---|---|
| [1 Exchange](https://github.com/telegraphprotocol/bounties/issues/189) | 10 | 1,272 | 241 |
| [2 Stablecoin](https://github.com/telegraphprotocol/bounties/issues/190) | 12 | 2,212 | 465 |
| [3 Institutional Markets](https://github.com/telegraphprotocol/bounties/issues/191) | 10 | 4,482 | 637 |
| [4 Legal](https://github.com/telegraphprotocol/bounties/issues/192) | 11 | 4,960 | 451 |
| [5 Conflict Intelligence](https://github.com/telegraphprotocol/bounties/issues/193) | 9 | 3,853 | 561 |
| [6 Resources & Agriculture](https://github.com/telegraphprotocol/bounties/issues/194) | 11 | 1,936 | 627 |
| [7 Consumer Platform](https://github.com/telegraphprotocol/bounties/issues/195) | 11 | 2,614 | 0 |
| [8 Commodities](https://github.com/telegraphprotocol/bounties/issues/196) | 9 | 3,794 | 567 |
| [9 Personal Agent](https://github.com/telegraphprotocol/bounties/issues/197) | 9 | 2,028 | 2 |
| [10 Model Economy](https://github.com/telegraphprotocol/bounties/issues/198) | 11 | 3,006 | 28 |
| [11 Autonomous Systems](https://github.com/telegraphprotocol/bounties/issues/199) | 9 | 2,482 | 570 |
| [12 Mining & Power](https://github.com/telegraphprotocol/bounties/issues/200) | 13 | 4,052 | 677 |
| [13 Asset Management](https://github.com/telegraphprotocol/bounties/issues/201) | 10 | 3,516 | 441 |
| [14 Web3 Native & DeFi](https://github.com/telegraphprotocol/bounties/issues/202) | 7 | 1,051 | 76 |
| [15 Consumer Automation](https://github.com/telegraphprotocol/bounties/issues/203) | 10 | 877 | 24 |
| [16 Business & Commerce](https://github.com/telegraphprotocol/bounties/issues/266) | 23 | 6,451 | 575 |
| [17 Healthcare & Life Sciences](https://github.com/telegraphprotocol/bounties/issues/267) | 7 | 4,171 | 155 |
| [18 Science & Engineering](https://github.com/telegraphprotocol/bounties/issues/268) | 14 | 4,995 | 317 |

Mission 7 has no harder questions yet. `MISSIONS.csv` lists the task types behind each row.

## 5. Use through Telegraph's MCP server

On 7 dates an AI agent put 123 of my questions to the live network through telegraph-protocol-mcp 2.4.4. 43 replies agreed with my reference, 13 partly did, 42 did not or gave nothing usable, and 25 were refused. `MCP_CALLS.csv` lists every call with its receipt, `MCP_TRANSCRIPTS.jsonl` has full requests and replies, and `MCP.md` explains the results and costs.

## Known limits

- In 9 task types a simple word or length trick picks the better answer more often than it should. They hold 4,671 counting questions. The largest are IP reputation, smart contract audits and purchase orders.
- In the harder set, the DNS and CVE questions are weak: a program that sees only the answers can guess about 87% and 68% of them. Several types in the harder set have fewer than 20 counting questions, so their own scores say little.
- The harder set does not separate two capable AI models.
- 2,540 counting questions come from sources whose terms are not clear: XSum, MRPC, DefiLlama, football-data.co.uk, Inspec and Bitstamp. Some other datasets state no licence or list it as unknown, and `SOURCES.csv` marks each one.
- In the weather verification questions the readings are real archive data, but the forecast being judged is a test case I wrote. Only the reference answer says so in the earlier ones.
- Most of the fact checks use VitaminC, which edits its evidence on purpose. Those verdicts hold only for the source text given.
- 990 sample data questions written on 23 and 24 December were mostly only reread, not worked out again by separate code.
- Five task types have no counting question. All five need real photos, faces or video. Six more have fewer than ten.

## Files

| File | What is in it |
|---|---|
| `CLAIMED.csv` | Each claimed question: task type, record fingerprint, source, and whether it is in the harder set |
| `BASELINES.csv` | Baseline scores for each task type |
| `baseline.py` | The script behind those scores |
| `INVENTORY.csv` | Each task type with its counts by state and kind of source |
| `BATCHES.csv` | Each batch with its time, size and SHA-256 fingerprint |
| `SOURCES.csv` | Each source, how many counting questions use it, and its licence |
| `MISSIONS.csv` | The 18 missions with their task types and claimed questions |
| `demo.mp4` | A video of 3 minutes 20 seconds that walks through the claim, the checks, the live calls and what is still weak |
| `check.mjs` | The check above |
| `MCP.md` | How an AI agent used my questions through Telegraph's MCP server |
| `MCP_CALLS.csv` | Every one of those calls: time, task type, result, cost and receipt |
| `MCP_TRANSCRIPTS.jsonl` | Full requests and replies for questions that are not in the pool |

The batch numbers are mine. Telegraph does not issue any.

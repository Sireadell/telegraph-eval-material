# Evaluation pool material from wallet 0xb3FB…2B53

This is a list of the questions I sent to Telegraph's evaluation pool during Season II Part 2, with a command that checks it against Telegraph's own records.

On 24 December 2026, 31,257 of them counted, across 130 of the 136 task types.

## Check it yourself

You need Node 18 or newer. There is nothing to install and no key.

```
node check.mjs
```

It asks Telegraph for every record from my wallet, recomputes the fingerprint of each batch and compares. On 24 December it took under a minute and printed:

```
Batches that match the live records: 738 of 738
Records sent since 17 December 2026: 51535
Counting now: 31257 (inventory: 31257)
Task types with a counting record: 130, with 10 or more: 122
```

The counting number moves because Telegraph is still reading some of the questions. If I send more later, the totals go up and the batches listed here still match.

## Where the 51,535 records stand

| State | Records |
|---|---|
| Count (admitted or eligible) | 31,257 |
| Waiting for Telegraph's check or a pool limit | 8,782 |
| Held for a person to review | 8,375 |
| Rejected | 3,106 |
| Replaced by a newer record | 15 |

The rejections were 1,854 questions off the subject, 772 answers under the minimum length, 460 too close to a question already in the pool and 20 data sources Telegraph could not read.

I also sent 8,086 records in November. They are not in any number here, because Part 2 started on 17 December.

## Where the questions come from

| Kind | Counting records |
|---|---|
| Public datasets | 15,604 |
| Public records and live APIs | 10,515 |
| Sample data written for the question, marked synthetic | 4,965 |
| Datasets of human conversations | 58 |
| Live data sources for prices, rates and temperatures | 115 |

`SOURCES.csv` names all of them with the licence each one states. The biggest are NFL game records (1,689), the Open-Meteo weather archive (1,687), the GLEIF company register (1,499) and US government purchase orders (1,389).

## How the answers were checked

| Check | Result |
|---|---|
| Questions matched by fingerprint to the file they were sent from | 51,386 of 51,535. The other 149 are live price, rate, certificate and temperature questions |
| Company, paper and purchase order answers looked up again at the source | 100 of 100 match |
| SEC filing answers looked up again | 22 match, 3 could not be read by the checker |
| NFL answers compared with nflverse-data, 22 December | 1,112 of 1,112 match |
| Code answers run against their tests | 103 pass, 3 skipped |
| 400 questions built on 22 December, answers recomputed by a second program | 400 match |
| 5,255 questions sent on 23 December, answers worked out again by separate checking code from the source file or the figures in the question | 5,255 match |
| 1,456 more questions sent on 24 December, checked the same way (football results, driving routes, hotels, satellite images, service levels, fares, returns, trade routes, data centers, general knowledge) | 1,456 match |
| 1,353 weather forecast questions sent later on 24 December, checked the same way against the weather archive | 1,353 match |
| Random questions read one by one, 155 on 21 December and 91 on 22 December | 4 wrong of 246, about 14 more debatable or missing a date |

An AI assistant did the reading, working for me, so it is not an independent review.

## Can the questions tell a strong AI from a weak one?

I gave a stronger and a weaker AI model the same questions with the answer labels hidden.

| Test | Stronger | Weaker |
|---|---|---|
| 240 questions from 80 task types, pick the better answer | 212 (88%) | 197 (82%) |
| The same test without the 56 the stronger model said it guessed | 175 of 184 | 165 of 184 |
| 300 newer questions from 15 thin task types | 300 | 297 |

The first set separates them a little. The newer set does not. It fills gaps in coverage, and it is easy.

## Known limits

- 2,083 counting questions come from sources whose terms do not clearly allow this use: XSum (732), MRPC (435), DefiLlama (348), Inspec (263), Bitstamp (185) and football-data.co.uk (120). They are in the inventory, and I leave them out of my claim. That leaves 29,174.
- Some other datasets state no licence or list it as unknown. `SOURCES.csv` marks each one.
- On 24 December I tested the 113 task types that were large enough. In 10 of them a simple word or length trick picks the better answer more often than it should. Those 10 hold 4,517 counting questions. The largest are IP reputation (807), smart contract audits (710) and purchase orders (628). I also sent questions where the opposite answer is right. Some of those passed the check but do not count yet, because one wallet can hold at most half of a task type.
- 990 of the sample data questions, written on 23 and 24 December, were mostly only reread by the AI assistant that wrote them. The arithmetic in some was computed by code.
- Many of the newer questions share a pattern: the same kind of situation with other names and figures. Where the case is invented, it is marked synthetic.
- In the weather verification questions the observed readings are real archive data, but the forecast being judged is a test case I wrote. Only the reference answer says so.
- 672 SEC filing questions ask for the latest filing without giving a date, so their answers can go out of date.
- Most of the fact checks use VitaminC, which edits its evidence on purpose. Those verdicts hold only for the source text given.
- 41 driving time questions compare with OpenStreetMap routing times without saying so. Those times can run slower than other map services.
- 8 task types have 1 to 9 counting questions. Six have none, and all six need real photos or video.

## Files

| File | What is in it |
|---|---|
| `INVENTORY.csv` | Each task type with its counts by state and kind of source |
| `BATCHES.csv` | Each batch with its time, size and SHA-256 fingerprint |
| `SOURCES.csv` | Each source, how many counting questions use it, and its licence |
| `check.mjs` | The check above |
| `MCP.md` | How an AI agent used my questions through Telegraph's MCP server, and what came back |

The questions and answers are left out because Telegraph uses them as hidden test material. The batch numbers are mine. Telegraph does not issue any.

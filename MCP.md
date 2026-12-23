# Using the questions through Telegraph's MCP server

On 21 December 2026 I had an AI agent put some of my own pool questions to Telegraph through its MCP server, then compared each reply with my reference answer. I wanted to know whether the questions work on the live network.

| Item | Value |
|---|---|
| Server | telegraph-protocol-mcp 2.4.4 |
| Client | A small script of mine, pool-proof-client 1.0.0, on Node 22.23.2 |
| Network | devnode.telegraphprotocol.com, test money |
| Tools used | `tools/list`, `telegraph_account`, `telegraph_find_intents`, `telegraph_intent`, `telegraph_ask` |
| Cost | About 0.01 USD in test money for each question |

## What came back

| Run | Questions | Agreed with my reference | Partly | Did not agree, or no usable answer | Refused |
|---|---|---|---|---|---|
| First look | 3 | 1 | 0 | 2 | 0 |
| Agent run on business questions | 3 | 0 | 2 | 1 | 0 |
| Batch over 11 task types | 22 | 9 | 2 | 10 | 1 |
| Total | 28 | 10 | 4 | 13 | 1 |

The batch covered academic search, business identity, document authenticity, entity extraction, fact checking, game results, spelling, AI text detection, sports scores, content verification and code generation.

## What I learned

- Fewer than half of the live replies agreed with my reference, so these questions are not all easy for the network.
- In the agent run both filing dates were right, but the same replies said the number of filings was 0. I counted those two as partly right.
- One of my references was wrong: a source dataset labels a country as an organisation. That row is mine to fix, not the network's.
- One filing question was refused until the period was added.

## Limits

- 28 questions were picked by hand. This says nothing about how good any one miner is.
- The AI text detection references are the source dataset's own labels. I did not check them separately.
- Question text, answers and miner names are left out because the questions are hidden test material.

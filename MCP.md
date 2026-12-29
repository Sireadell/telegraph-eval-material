# Using the questions through Telegraph's MCP server

I had an AI agent put some of my own pool questions to Telegraph through its MCP server, then compared each reply with my reference answer. I wanted to know whether the questions work on the live network.

| Item | Value |
|---|---|
| Server | telegraph-protocol-mcp 2.4.4 |
| Client | A small script of mine, pool-proof-client 1.0.0, on Node 22.23.2 |
| Network | devnode.telegraphprotocol.com, test money |
| Tools used | `tools/list`, `telegraph_account`, `telegraph_find_intents`, `telegraph_intent`, `telegraph_ask` |
| Cost | About 0.01 USD in test money for each answered question, 1.19 USD in all by 29 December 2026 |

## What came back

| Date | Questions | Agreed with my reference | Partly | Did not agree, or no usable answer | Refused |
|---|---|---|---|---|---|
| 21 December 2026 | 28 | 10 | 4 | 13 | 1 |
| 24 December 2026 | 30 | 11 | 2 | 10 | 7 |
| 25 December 2026 | 13 | 6 | 2 | 3 | 2 |
| 26 December 2026 | 13 | 5 | 1 | 3 | 4 |
| 27 December 2026 | 13 | 4 | 2 | 3 | 4 |
| 28 December 2026 | 13 | 5 | 1 | 5 | 2 |
| 29 December 2026 | 13 | 2 | 1 | 5 | 5 |
| Total | 123 | 43 | 13 | 42 | 25 |

On 21 December I picked the questions by hand. On 24 December a script picked 30 task types at random and one question from each, and on 25, 26, 27, 28 and 29 December it picked 13 each day the same way.

Every call is in `MCP_CALLS.csv`: the time, the task type, my reading of the reply, the cost, and the receipt and signal codes Telegraph returned. `node check.mjs` adds the calls up again. Refused calls usually have no receipt, because nothing was charged. A few have a receipt: a general model was paid and said it could not answer.

I also run a service on this network. It answered 12 of the 123 questions, and 3 of those agreed with my reference. The column `answered_by_my_own_service` marks them.

## Full requests and replies

`MCP_TRANSCRIPTS.jsonl` has 24 exchanges with questions that are not in the pool, so I can show them. 15 replies were right, 2 partly, 4 wrong and 3 gave no answer. Each has a note on how I checked it. They are not in the table above. I left out one question on each of 24 and 25 December, because they turned out to be close to ones in the pool. The file leaves out service names and account details, and shortens nothing else in the answer. This is one of them.

Request:

```json
{"name": "telegraph_ask", "arguments": {"question": "Is Allianz SE, a company in Germany, still active, and what is its LEI?", "intent": "CORPORATE_REGISTRY_LOOKUP_GENERAL", "max_budget_usd": 0.02}}
```

Reply, 24 December 2026, 14:11 UTC, shortened, with the service's name left out:

```json
{
  "answer": {
    "legal_name": "Allianz SE",
    "registration_id": "HRB 164232",
    "active": true,
    "jurisdiction": "DE",
    "incorporated": "2006-10-12"
  },
  "intent": "CORPORATE_REGISTRY_LOOKUP_GENERAL",
  "cost_usd": 0.01,
  "payments": [{
    "receipt_hash": "0x904a62084c154766448993a59503ce9aa7a5ea1797abcedfad837c29ac9bb0e6",
    "signal_hash": "0xc03ca5ee33cf4d905f124e1368bf91cc95319ede767e5914bc468885c7c5e612",
    "raw_result": {"lei": "529900K9B0N5BT694847", "lookup_status": "found"}
  }]
}
```

I looked the company up at GLEIF the same day. The LEI, the register number and the active status match.

## What I learned

- **A weather warning question can be answered for the wrong place.** On 27 December a reply used a town that shares its name with a state, in a different part of the country, and reported low risk with no warning that it had guessed the place.
- **A real citation can be called forged.** On 28 December a reply said a National Bureau of Standards report was likely forged because Crossref held no record of its DOI. Crossref does hold one.
- **A yes or no market can come back as yes when the answer is no.** On 26 December I asked a yes or no question about a past sports event, where the right answer was no. Two services answered inside one reply. One said it could not resolve it. The other stated a result that did not happen. The reply read `outcome: unresolved` and `resolved_yes: true` at the same time. An app that reads only the second field would pay out the wrong side.
- A return-policy reply can say "ineligible" for a return that is inside the time limit. I saw it on a made-up shop: 12 days used of 14. The main answer gave the right window but no yes or no.
- **A question about Base can come back with an answer about another chain.** `ONCHAIN_METRIC_VERIFY_GENERAL` lists three chains: Ethereum, Polygon and Arbitrum. I asked three new questions about Base. Two replies were for Arbitrum and one was for Ethereum, and none had a warning. When I sent the chain separately as `base`, the network gave no answer, which is safer. All five exchanges are in `MCP_TRANSCRIPTS.jsonl`. I claim no Base or Optimism questions for this task type.
- My reading goes by the main answer in the reply. In at least one case the right value was only in the detail below it, and I counted that as no.
- Fewer than half of the live replies agreed with my reference, so these questions are not all easy for the network.
- In one run both filing dates were right, but the same replies said the number of filings was 0. I counted those two as partly right.
- One of my references was wrong: a source dataset labels a country as an organisation. That is my mistake, not the network's. A contract-clause label from another source dataset also looks doubtful to me.
- Most refusals asked for an extra input, such as a period, that the question did not give in the form the service wanted.

## Limits

- 123 questions are too few to say how good any one service is.
- The AI text detection references are the source dataset's own labels. I did not check them separately, and I leave that task type out of my claim.
- The results in `MCP_CALLS.csv` are my own reading of each reply.
- Pool questions, their answers and service names are left out because the questions are hidden test material.

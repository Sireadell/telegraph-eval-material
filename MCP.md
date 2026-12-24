# Using the questions through Telegraph's MCP server

I had an AI agent put some of my own pool questions to Telegraph through its MCP server, then compared each reply with my reference answer. I wanted to know whether the questions work on the live network.

| Item | Value |
|---|---|
| Server | telegraph-protocol-mcp 2.4.4 |
| Client | A small script of mine, pool-proof-client 1.0.0, on Node 22.23.2 |
| Network | devnode.telegraphprotocol.com, test money |
| Tools used | `tools/list`, `telegraph_account`, `telegraph_find_intents`, `telegraph_intent`, `telegraph_ask` |
| Cost | About 0.01 USD in test money for each answered question, 0.41 USD in all by 24 December 2026 |

## What came back

| Date | Questions | Agreed with my reference | Partly | Did not agree, or no usable answer | Refused |
|---|---|---|---|---|---|
| 21 December 2026 | 28 | 10 | 4 | 13 | 1 |
| 24 December 2026 | 30 | 11 | 2 | 10 | 7 |
| Total | 58 | 21 | 6 | 23 | 8 |

On 21 December I picked the questions by hand. On 24 December a script picked 30 task types at random and one question from each.

## One full request and reply

This question is not in the pool, so I can show it.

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

- Fewer than half of the live replies agreed with my reference, so these questions are not all easy for the network.
- In one run both filing dates were right, but the same replies said the number of filings was 0. I counted those two as partly right.
- One of my references was wrong: a source dataset labels a country as an organisation. That is my mistake, not the network's.
- The refusals asked for an extra input, such as a period, that the question did not give in the form the service wanted.

## Limits

- 58 questions are too few to say how good any one service is.
- The AI text detection references are the source dataset's own labels. I did not check them separately, and I leave that task type out of my claim.
- Pool questions, their answers and service names are left out because the questions are hidden test material.

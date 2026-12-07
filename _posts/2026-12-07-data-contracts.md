---
title: "Your pipeline needs a data contract, not another retry"
tag: Data engineering
dek: "Most broken pipelines are not broken by code. They are broken by an upstream team changing a column. Here is how a small contract stops that."
---

Every data team has the 7 a.m. message: the dashboard is empty. Nine times out of ten the pipeline ran fine. Someone upstream renamed a field, changed a type, or started sending nulls where there never were any.

Retries do not fix that. A contract does.

## What a contract is

A data contract is an agreement, written down and checked by machines, between the team that produces data and the team that consumes it. It names the fields, their types, what may be null, and who to call when it changes.

```yaml
dataset: orders
owner: checkout-team
fields:
  order_id:   {type: string, nullable: false, unique: true}
  amount_eur: {type: decimal(12,2), nullable: false}
  created_at: {type: timestamp, nullable: false}
```

## Where to enforce it

- At the producer, in CI, so a breaking change fails their build, not your dashboard.
- At ingest, so bad batches land in quarantine instead of the warehouse.
- In the transform layer, as tests on the models that matter.

## Start small

Pick the one source that breaks most often. Write its contract with the producing team in an afternoon. Measure how many incidents it prevents over a month, then decide whether to do the next one.

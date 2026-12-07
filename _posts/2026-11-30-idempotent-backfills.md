---
title: "Idempotent backfills: run it twice, get the same answer"
tag: Data engineering
dek: "If re-running last Tuesday doubles your revenue, your pipeline is not idempotent. A practical pattern for fixing it."
---

A backfill should be boring. You point the job at a date range, it runs, and the numbers come out the same as if it had run on the day. When they don't, it is almost always because the job appends instead of replacing.

## The pattern

Partition by the date you process, and make each run own its partition completely: delete or overwrite it, then write. Running the same day twice then leaves exactly one copy.

```sql
DELETE FROM fact_orders WHERE order_date = :run_date;
INSERT INTO fact_orders
SELECT ... FROM staging_orders WHERE order_date = :run_date;
```

## Watch out for

- Late data: decide how many days back each run reprocesses.
- Non-deterministic logic such as `now()` or random ids inside the transform.
- Downstream tables that read before the partition is rewritten.

Make the run date a parameter, never the wall clock, and backfills stop being scary.

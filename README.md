# Checkpoint Data Reliability Platform

A verification dashboard drops from 252 attempts to 156. Did traffic fall? Two lanes at fictional airport VLA missed a delivery. The platform follows the incident from a failed dbt check through a targeted backfill and a replay that adds zero events.

![Checkpoint showing two missing VLA lanes and 156 observed attempts](docs/desktop.png)

[Mobile view](docs/mobile.png) · [Contract, metrics and runbook](docs/operations.md) · [Snowflake smoke test](snowflake/README.md)

### Try it locally

Open **web/index.html** directly for the saved interactive report. All inputs are synthetic, including the three airport codes and every event ID. No personal or biometric data, external services or credentials are needed.

To rebuild from source on Python 3.12, run from the project root in a POSIX shell. The demo resets its own tables in lab.duckdb. Use a dedicated working directory.

```sh
python -m venv .venv
source .venv/bin/activate
python -m pip install -r requirements.txt
python demo.py
python -m unittest -v
python -m http.server 8000 --bind 127.0.0.1 --directory web
```

Open [localhost:8000](http://127.0.0.1:8000). The loader and dbt run four times. **Run 2 must fail freshness on exactly two lanes.** The harness stops on unexpected results and writes the dashboard data only after verifying recovery.

| Run | Received | Inserted | Duplicate | Rejected | Unique to date | Verified / observed | Checks |
|---|---:|---:|---:|---:|---:|---:|---|
| Baseline |253|252|0|1|252|230 / 252|7 pass|
| Late batch |157|156|1|0|408|142 / 156|6 pass, 1 fail|
| Recovered |96|96|0|0|504|230 / 252|7 pass|
| Replay |96|0|96|0|504|230 / 252|7 pass|

### How it works

```text
Python fixtures → contract validation → quarantine
                         ↓ accepted, keyed by event_id
                    raw_events → stg_events ─┐
                    runs × lanes ────────────┴→ lane_report
                                                    ↓
                             dbt test results + model rows → web/data.js
```

Choose a replay stage and filter by airport. The table and summary follow the filter. The network totals cover all airports. Missing attempts stay out of the verification rate.

### Three-minute walkthrough

- **0:00–0:40** Choose Baseline. Point out six fresh lanes and one bad outcome caught before loading. Explain why a count of attempts measures events, not people.
- **0:40–1:30** Choose Late batch, then VLA. The last event was at 23:59 UTC. At the 00:15 cutoff both lanes are 16 minutes old. Missing means no delivery. The verification rate is unknown. The other four lanes account for all 156 observed attempts.
- **1:30–2:20** Choose Recovered. The same reporting window now includes 96 VLA events loaded at 00:16. Clear the filter to see the full 252. Show the event-time predicate in models/lane_report.sql.
- **2:20–3:00** Choose Replay. All 96 rows match existing keys. Show the assertion in demo.py comparing every lane field after excluding run ID. Explain why identical totals alone could hide a lane swap.

### Verification

- **Local rebuild** — DuckDB and dbt Core reproduced the four runs above. Four Python tests passed. Chromium checked the timeline, filters and horizontal overflow at 320, 390, 820 and 1440 pixels.
- **GitHub Actions** - [Check the current revision](https://github.com/Ahmed-Choudhry/checkpoint-data-reliability-lab/actions/workflows/check.yml) for hosted replay and preview consistency.
- **Snowflake** — A live, read-only SQL query using in-query synthetic fixtures matched all four runs for unique counts, observed and verified attempts, stale and missing lanes, and duplicates. The Snowflake profile passed offline parsing. Python ingestion and dbt builds on Snowflake remain unverified.
- **Looker** — Proposed metric mapping only.

For the optional UI test, keep the server running and run these in a second activated shell. The test refreshes both screenshots.

```sh
pip install playwright
python -m playwright install chromium
python browser_check.py
```

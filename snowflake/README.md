# Optional trial smoke test

Offline adapter parsing passed. A separate read-only Snowflake SQL check using synthetic fixtures matched the local reporting totals for all four runs. Authentication through the Python adapter, sandbox setup and full dbt execution remain unverified. The default DuckDB route needs no account.

Use only a confirmed no-cost trial and a dedicated non-production role with existing creation privileges and browser SSO. Stop if funding, ownership, names or scope are unclear. Each warehouse resume may consume trial credits. No grants or account settings are needed from this project.

1. In a trial worksheet under that role, execute setup.sql once, one statement at a time. Stop on collision. The single XS warehouse starts suspended and auto-suspends after 60 seconds idle. The demo replaces the four landing tables and two dbt views in CHECKPOINT_LAB.DEMO on each full execution. Reserve that namespace exclusively for this lab.
2. From the repository root in a dedicated Python 3.12 environment set SF_ACCOUNT, SF_USER and SF_ROLE locally to the trial identifiers. Authenticate via browser prompts. Never put secrets in the project.

```sh
pip install -r requirements-snowflake.txt
dbt debug --profiles-dir snowflake
python demo.py --reset-trial-sandbox
```

3. Require the same four-run counts as the README, two expected stale rows on run 2 only and identical replay metrics. Inspect target/snowflake.json. The local dashboard stays on DuckDB. For independent confirmation in the same trial session run

```sql
use warehouse CHECKPOINT_XS;
select run_id, sum(attempts), sum(verified), sum(unique_events),
       sum(case when health='stale' then 1 else 0 end) as stale
from CHECKPOINT_LAB.DEMO.lane_report group by run_id order by run_id;
alter warehouse CHECKPOINT_XS suspend;
```

Expect the final two rows to each show 252, 230, 504 and 0. Suspend the dedicated warehouse even on failure if running. Remove only the dedicated database and warehouse after reviewing ownership and retention needs.

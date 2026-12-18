# Analytics contract and recovery

## Inputs and ownership

The synthetic producer emits one final outcome per attempt. Exactly five strings are accepted. An event ID matches D[01]-[0-5]-[0-9]{3} and is globally immutable. Airport is NTH, VLA or WST. Lane is 01 or 02 within airport. Outcome is verified or review. Event time is an offset-aware ISO timestamp on a minute boundary before receipt. Python normalizes it to UTC. The producer controls this tiny fixture namespace.

A single writer compares normalized payloads by event_id across and within deliveries. An exact repeat increments duplicates. Conflicts and invalid rows go to quarantine by run ID and one-based input position with a reason. The deterministic fixture reconstructs rejected rows. Accepted rows, reject records and the run ledger commit together. Database keys alone are insufficient for concurrent writers. A larger implementation would stage files, serialize merges and retain source manifests.

## Model semantics

- **raw_events** retains first_run and loaded_time with each accepted event. **stg_events** types the UTC timestamps. Storage strings omit the offset after normalization.
- **runs** holds one ledger row per delivery with received = inserted + duplicates + rejected. **lanes** is the expected six-row schedule. Joining them before events preserves silent lanes.
- **lane_report** has one row per run, airport and lane. Only events accepted by that run and strictly before its cutoff qualify. Baseline ends April 1, 2026 at 00:00 UTC. Runs 2–4 share 00:15. The backfill arrives at 00:16 and the retry at 00:17. A retry leaves last accepted load unchanged.
- **Attempts** count qualifying events in [cutoff minus 15 minutes, cutoff). Verified counts the verified subset. Review remains in the denominator. An empty window returns null for both measures because this feed has no explicit zero-volume heartbeat. Partial deliveries can still appear fresh.
- **Verification rate** equals sum(verified) divided by sum(attempts), rounded to one decimal percent. Missing lanes contribute to neither sum. The network rate on a partial delivery is provisional. **Fresh lanes** counts selected lanes whose latest event is at most five minutes old, inclusive. No history means stale. **Unique events to date** spans all windows and lanes for a single run.

## Incident 001

1. Reproduce with `python demo.py`. Inspect **web/data.js** for each run's ledger, dbt outcomes and lane values. dbt overwrites target/run_results.json each build. A bare dbt test includes historical failures by design.
2. From the activated environment run `dbt test --profiles-dir . --select freshness --vars '{"run_id":2}'`. Expect exit 1. Inspect the slice with `dbt show --profiles-dir . --inline "select * from {{ ref('lane_report') }} where run_id=2 and health='stale'"`.
3. Compare the expected schedule with the delivery split in ingest.deliveries. Both VLA lanes are absent. The received duplicate belongs to NTH and cannot explain this gap. Tell analytics to hold the network KPI and label the 156 attempts as partial.
4. Run 3 in the harness replays only VLA's 00:00–00:15 batch. Confirm 52 + 44 inserts and six fresh lanes with the same test using run_id 3. Run 4 resends the identical slice. Compare all modeled values, including last_load, and require 504 distinct keys. If counts differ, keep the report on hold and inspect quarantine before retrying.
5. Release the corrected window to analytics with its cutoff, revision and coverage. If recurring, add a delivery manifest and a source-side batch arrival alert.

## Proposed LookML mapping

Expose lane_report as an Explore. Require a single run_id filter to avoid summing revisions. Use airport, lane, as_of and health as dimensions, SUM for attempts and verified, and a number measure for verified / NULLIF(attempts, 0). Include stale-lane count beside the rate. Confirm the five-minute threshold, review denominator and missing-data policy with analytics before adoption. No live Looker connection.

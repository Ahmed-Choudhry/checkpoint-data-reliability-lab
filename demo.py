"""Build four evidence snapshots. Run from the repository root."""
import argparse
import json
import os
from pathlib import Path
import subprocess
from ingest import create, deliveries, load


def connect(remote):
    if remote:
        import snowflake.connector
        return snowflake.connector.connect(
            account=os.environ['SF_ACCOUNT'], user=os.environ['SF_USER'],
            role=os.environ['SF_ROLE'], authenticator='externalbrowser',
            warehouse='CHECKPOINT_XS', database='CHECKPOINT_LAB', schema='DEMO',
            paramstyle='qmark', session_parameters={'STATEMENT_TIMEOUT_IN_SECONDS':60})
    import duckdb
    return duckdb.connect('lab.duckdb')


def build(remote, run):
    result = Path('target/run_results.json')
    result.unlink(missing_ok=True)
    process = subprocess.run(['dbt','build','--profiles-dir','snowflake' if remote else '.',
                              '--vars',json.dumps({'run_id':run})],
                             env=dict(os.environ, DBT_SEND_ANONYMOUS_USAGE_STATS='false'))
    results = json.loads(result.read_text())['results']
    tests = [r for r in results if r['unique_id'].startswith('test.')]
    failures = [(r['unique_id'].split('.')[2], r['failures']) for r in results
                if r['status'] not in ('success','pass')]
    assert len(tests)==7 and process.returncode == int(run==2), results
    assert failures == ([('freshness',2)] if run==2 else []), failures
    return {r['unique_id'].split('.')[2]:r['status'] for r in tests}


def main(remote):
    evidence = []
    for run, (now, rows) in enumerate(deliveries(), 1):
        con = connect(remote)
        try:
            cur = con.cursor()
            if run == 1:
                create(cur)
            counts = load(cur, run, now, rows)
            assert counts == [(253,252,0,1),(157,156,1,0),(96,96,0,0),(96,0,96,0)][run-1]
        finally:
            cur.close()
            con.close()
        tests = build(remote, run)
        con = connect(remote)
        try:
            cur = con.cursor()
            cur.execute(f'select * from lane_report where run_id={run} order by airport,lane')
            names = [x[0].lower() for x in cur.description]
            lanes = [dict(zip(names,row)) for row in cur.fetchall()]
            total = cur.execute('select count(distinct event_id) from raw_events').fetchone()[0]
        finally:
            cur.close()
            con.close()
        assert len(lanes)==6 and total==[252,408,504,504][run-1]
        assert sum(r['unique_events'] for r in lanes)==total
        assert sum(r['attempts'] or 0 for r in lanes)==(156 if run==2 else 252)
        assert sum(r["verified"] or 0 for r in lanes)==(142 if run==2 else 230)
        for lane in lanes:
            del lane['run_id']
            missing = run==2 and lane['airport']=='VLA'
            assert lane['age_min']==(16 if missing else 1)
            assert (lane['attempts'] is None)==missing
            assert lane['health']==('stale' if missing else 'fresh')
        evidence.append(dict(run=run, counts=counts, tests=tests, lanes=lanes, total=total,
                             status='failed' if 'fail' in tests.values() else 'passed'))
    assert evidence[2]['lanes']==evidence[3]['lanes']
    dest = Path('target/snowflake.json' if remote else 'web/data.js')
    data = json.dumps(evidence, default=str, indent=2, sort_keys=True)
    dest.write_text(data if remote else 'const runs = '+data+';\n')
    print('Verified 252 → 408 → 504 → 504. Replay identical.',dest)


if __name__=='__main__':
    parser = argparse.ArgumentParser()
    parser.add_argument('--reset-trial-sandbox', action='store_true')
    main(parser.parse_args().reset_trial_sandbox)

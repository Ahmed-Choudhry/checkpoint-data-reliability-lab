"""Single-writer fixture loader. All persisted times are UTC."""
from datetime import datetime, timedelta, timezone
import re

START = datetime(2026, 4, 1, tzinfo=timezone.utc)
LANES = [(a, l) for a in ('NTH', 'VLA', 'WST') for l in ('01', '02')]
VOLUMES = [48, 36, 52, 44, 32, 40]
FIELDS = {'event_id', 'airport', 'lane', 'event_time', 'outcome'}


def stamp(dt):
    return dt.strftime('%Y-%m-%d %H:%M:%S')


def fixture(batch):
    for i, ((airport, lane), n) in enumerate(zip(LANES, VOLUMES)):
        for j in range(n):
            moment = START + timedelta(minutes=15*(batch-1) + j*15//n)
            yield dict(event_id=f'D{batch}-{i}-{j:03}', airport=airport, lane=lane,
                       event_time=moment.isoformat(), outcome='review' if j % (11+i)==0 else 'verified')


def validate(row, now):
    if set(row) != FIELDS or not all(isinstance(v, str) for v in row.values()):
        raise ValueError('schema')
    if not re.fullmatch(r'D[01]-[0-5]-\d{3}', row['event_id']):
        raise ValueError('id')
    if (row['airport'], row['lane']) not in LANES or row['outcome'] not in ('verified','review'):
        raise ValueError('domain')
    dt = datetime.fromisoformat(row['event_time'])
    if dt.tzinfo is None or dt >= now or dt.second or dt.microsecond:
        raise ValueError('clock')
    return row['airport'], row['lane'], stamp(dt.astimezone(timezone.utc)), row['outcome']


def create(cur):
    for name, spec in {
        'raw_events': 'event_id varchar primary key, airport varchar, lane varchar, event_time varchar, outcome varchar, first_run int, loaded_time varchar',
        'runs': 'run_id int primary key, cutoff varchar, received int, inserted int, duplicates int, rejected int',
        'lanes': 'airport varchar, lane varchar',
        'quarantine': 'run_id int, row_num int, reason varchar'
    }.items():
        cur.execute(f'create or replace table {name} ({spec})')
    cur.executemany('insert into lanes values (?,?)', LANES)


def load(cur, run, now, rows):
    seen = {key: tuple(body) for key,*body in cur.execute(
        'select event_id, airport, lane, event_time, outcome from raw_events').fetchall()}
    good, bad = [], []
    for index, row in enumerate(rows, 1):
        try:
            body = validate(row, now)
            key = row['event_id']
            if key in seen:
                if seen[key] != body:
                    raise ValueError('key conflict')
                continue
            seen[key] = body
            good.append((key, *body, run, stamp(now)))
        except ValueError as error:
            bad.append((run, index, str(error)))
    counts = (len(rows), len(good), len(rows)-len(good)-len(bad), len(bad))
    cur.execute('begin')
    try:
        if good:
            cur.executemany('insert into raw_events values (?,?,?,?,?,?,?)', good)
        if bad:
            cur.executemany('insert into quarantine values (?,?,?)', bad)
        cur.execute('insert into runs values (?,?,?,?,?,?)', (run, stamp(min(now, START + timedelta(minutes=15))), *counts))
        cur.execute('commit')
    except Exception:
        cur.execute('rollback')
        raise
    print(run, 'received, inserted, duplicates, rejected', counts, flush=True)
    return counts


def deliveries():
    initial, current = list(fixture(0)), list(fixture(1))
    late = [r for r in current if r['airport']=='VLA']
    rest = [r for r in current if r['airport']!='VLA']
    yield START, initial + [dict(initial[0], outcome='invalid')]
    yield START + timedelta(minutes=15), rest + rest[:1]
    yield START + timedelta(minutes=16), late
    yield START + timedelta(minutes=17), late

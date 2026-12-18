import unittest
import duckdb
from ingest import START, create, deliveries, fixture, load, validate


class Contract(unittest.TestCase):
    def test_utc_and_bounds(self):
        row = next(fixture(0))
        self.assertEqual(validate(dict(row,event_time='2026-04-01T01:45:00+02:00'),START)[2],
                         '2026-03-31 23:45:00')
        for invalid in [dict(row,event_time=START.isoformat()),dict(row,event_time='2026-03-31'),
                        dict(row,extra='oops'),dict(row,lane='03'),dict(row,event_id='bad')]:
            with self.assertRaises(ValueError):
                validate(invalid,START)

    def test_conflict(self):
        with duckdb.connect() as cur:
            create(cur)
            row = next(fixture(0))
            self.assertEqual(load(cur,1,START,[row,row,dict(row,outcome='verified')]),(3,1,1,1))
            self.assertEqual(cur.execute('select reason from quarantine').fetchone(),('key conflict',))

    def test_scope(self):
        _,_,repair,replay = list(deliveries())
        self.assertEqual(repair[1],replay[1])
        self.assertEqual({r['airport'] for r in repair[1]}, {'VLA'})

    def test_actual_view_boundaries(self):
        with duckdb.connect('lab.duckdb') as con:
            con.execute('begin')
            try:
                con.execute("delete from raw_events")
                for i,minute in enumerate([44,45,55,60]):
                    when = f'2026-03-31 23:{minute}:00' if minute<60 else '2026-04-01 00:00:00'
                    con.execute("insert into raw_events values (?, 'NTH','01',?,'verified',1,?)",
                                [str(i),when,when])
                query = "select attempts,health from lane_report where run_id=1 and airport='NTH' and lane='01'"
                self.assertEqual(con.execute(query).fetchone(),(2,'fresh'))
                con.execute("update raw_events set event_time='2026-03-31 23:54:00' where event_id='2'")
                self.assertEqual(con.execute(query).fetchone(),(2,'stale'))
            finally:
                con.execute('rollback')

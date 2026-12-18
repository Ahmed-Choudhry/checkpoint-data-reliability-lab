const runs = [
  {
    "counts": [
      253,
      252,
      0,
      1
    ],
    "lanes": [
      {
        "age_min": 1,
        "airport": "NTH",
        "as_of": "2026-04-01 00:00:00",
        "attempts": 48,
        "health": "fresh",
        "lane": "01",
        "last_load": "2026-04-01 00:00:00",
        "latest": "2026-03-31 23:59:00",
        "unique_events": 48,
        "verified": 43
      },
      {
        "age_min": 1,
        "airport": "NTH",
        "as_of": "2026-04-01 00:00:00",
        "attempts": 36,
        "health": "fresh",
        "lane": "02",
        "last_load": "2026-04-01 00:00:00",
        "latest": "2026-03-31 23:59:00",
        "unique_events": 36,
        "verified": 33
      },
      {
        "age_min": 1,
        "airport": "VLA",
        "as_of": "2026-04-01 00:00:00",
        "attempts": 52,
        "health": "fresh",
        "lane": "01",
        "last_load": "2026-04-01 00:00:00",
        "latest": "2026-03-31 23:59:00",
        "unique_events": 52,
        "verified": 48
      },
      {
        "age_min": 1,
        "airport": "VLA",
        "as_of": "2026-04-01 00:00:00",
        "attempts": 44,
        "health": "fresh",
        "lane": "02",
        "last_load": "2026-04-01 00:00:00",
        "latest": "2026-03-31 23:59:00",
        "unique_events": 44,
        "verified": 40
      },
      {
        "age_min": 1,
        "airport": "WST",
        "as_of": "2026-04-01 00:00:00",
        "attempts": 32,
        "health": "fresh",
        "lane": "01",
        "last_load": "2026-04-01 00:00:00",
        "latest": "2026-03-31 23:59:00",
        "unique_events": 32,
        "verified": 29
      },
      {
        "age_min": 1,
        "airport": "WST",
        "as_of": "2026-04-01 00:00:00",
        "attempts": 40,
        "health": "fresh",
        "lane": "02",
        "last_load": "2026-04-01 00:00:00",
        "latest": "2026-03-31 23:59:00",
        "unique_events": 40,
        "verified": 37
      }
    ],
    "run": 1,
    "status": "passed",
    "tests": {
      "accepted_values_stg_events_outcome__verified__review": "pass",
      "freshness": "pass",
      "not_null_lane_report_lane": "pass",
      "not_null_lane_report_run_id": "pass",
      "not_null_stg_events_event_id": "pass",
      "report_contract": "pass",
      "unique_stg_events_event_id": "pass"
    },
    "total": 252
  },
  {
    "counts": [
      157,
      156,
      1,
      0
    ],
    "lanes": [
      {
        "age_min": 1,
        "airport": "NTH",
        "as_of": "2026-04-01 00:15:00",
        "attempts": 48,
        "health": "fresh",
        "lane": "01",
        "last_load": "2026-04-01 00:15:00",
        "latest": "2026-04-01 00:14:00",
        "unique_events": 96,
        "verified": 43
      },
      {
        "age_min": 1,
        "airport": "NTH",
        "as_of": "2026-04-01 00:15:00",
        "attempts": 36,
        "health": "fresh",
        "lane": "02",
        "last_load": "2026-04-01 00:15:00",
        "latest": "2026-04-01 00:14:00",
        "unique_events": 72,
        "verified": 33
      },
      {
        "age_min": 16,
        "airport": "VLA",
        "as_of": "2026-04-01 00:15:00",
        "attempts": null,
        "health": "stale",
        "lane": "01",
        "last_load": "2026-04-01 00:00:00",
        "latest": "2026-03-31 23:59:00",
        "unique_events": 52,
        "verified": null
      },
      {
        "age_min": 16,
        "airport": "VLA",
        "as_of": "2026-04-01 00:15:00",
        "attempts": null,
        "health": "stale",
        "lane": "02",
        "last_load": "2026-04-01 00:00:00",
        "latest": "2026-03-31 23:59:00",
        "unique_events": 44,
        "verified": null
      },
      {
        "age_min": 1,
        "airport": "WST",
        "as_of": "2026-04-01 00:15:00",
        "attempts": 32,
        "health": "fresh",
        "lane": "01",
        "last_load": "2026-04-01 00:15:00",
        "latest": "2026-04-01 00:14:00",
        "unique_events": 64,
        "verified": 29
      },
      {
        "age_min": 1,
        "airport": "WST",
        "as_of": "2026-04-01 00:15:00",
        "attempts": 40,
        "health": "fresh",
        "lane": "02",
        "last_load": "2026-04-01 00:15:00",
        "latest": "2026-04-01 00:14:00",
        "unique_events": 80,
        "verified": 37
      }
    ],
    "run": 2,
    "status": "failed",
    "tests": {
      "accepted_values_stg_events_outcome__verified__review": "pass",
      "freshness": "fail",
      "not_null_lane_report_lane": "pass",
      "not_null_lane_report_run_id": "pass",
      "not_null_stg_events_event_id": "pass",
      "report_contract": "pass",
      "unique_stg_events_event_id": "pass"
    },
    "total": 408
  },
  {
    "counts": [
      96,
      96,
      0,
      0
    ],
    "lanes": [
      {
        "age_min": 1,
        "airport": "NTH",
        "as_of": "2026-04-01 00:15:00",
        "attempts": 48,
        "health": "fresh",
        "lane": "01",
        "last_load": "2026-04-01 00:15:00",
        "latest": "2026-04-01 00:14:00",
        "unique_events": 96,
        "verified": 43
      },
      {
        "age_min": 1,
        "airport": "NTH",
        "as_of": "2026-04-01 00:15:00",
        "attempts": 36,
        "health": "fresh",
        "lane": "02",
        "last_load": "2026-04-01 00:15:00",
        "latest": "2026-04-01 00:14:00",
        "unique_events": 72,
        "verified": 33
      },
      {
        "age_min": 1,
        "airport": "VLA",
        "as_of": "2026-04-01 00:15:00",
        "attempts": 52,
        "health": "fresh",
        "lane": "01",
        "last_load": "2026-04-01 00:16:00",
        "latest": "2026-04-01 00:14:00",
        "unique_events": 104,
        "verified": 48
      },
      {
        "age_min": 1,
        "airport": "VLA",
        "as_of": "2026-04-01 00:15:00",
        "attempts": 44,
        "health": "fresh",
        "lane": "02",
        "last_load": "2026-04-01 00:16:00",
        "latest": "2026-04-01 00:14:00",
        "unique_events": 88,
        "verified": 40
      },
      {
        "age_min": 1,
        "airport": "WST",
        "as_of": "2026-04-01 00:15:00",
        "attempts": 32,
        "health": "fresh",
        "lane": "01",
        "last_load": "2026-04-01 00:15:00",
        "latest": "2026-04-01 00:14:00",
        "unique_events": 64,
        "verified": 29
      },
      {
        "age_min": 1,
        "airport": "WST",
        "as_of": "2026-04-01 00:15:00",
        "attempts": 40,
        "health": "fresh",
        "lane": "02",
        "last_load": "2026-04-01 00:15:00",
        "latest": "2026-04-01 00:14:00",
        "unique_events": 80,
        "verified": 37
      }
    ],
    "run": 3,
    "status": "passed",
    "tests": {
      "accepted_values_stg_events_outcome__verified__review": "pass",
      "freshness": "pass",
      "not_null_lane_report_lane": "pass",
      "not_null_lane_report_run_id": "pass",
      "not_null_stg_events_event_id": "pass",
      "report_contract": "pass",
      "unique_stg_events_event_id": "pass"
    },
    "total": 504
  },
  {
    "counts": [
      96,
      0,
      96,
      0
    ],
    "lanes": [
      {
        "age_min": 1,
        "airport": "NTH",
        "as_of": "2026-04-01 00:15:00",
        "attempts": 48,
        "health": "fresh",
        "lane": "01",
        "last_load": "2026-04-01 00:15:00",
        "latest": "2026-04-01 00:14:00",
        "unique_events": 96,
        "verified": 43
      },
      {
        "age_min": 1,
        "airport": "NTH",
        "as_of": "2026-04-01 00:15:00",
        "attempts": 36,
        "health": "fresh",
        "lane": "02",
        "last_load": "2026-04-01 00:15:00",
        "latest": "2026-04-01 00:14:00",
        "unique_events": 72,
        "verified": 33
      },
      {
        "age_min": 1,
        "airport": "VLA",
        "as_of": "2026-04-01 00:15:00",
        "attempts": 52,
        "health": "fresh",
        "lane": "01",
        "last_load": "2026-04-01 00:16:00",
        "latest": "2026-04-01 00:14:00",
        "unique_events": 104,
        "verified": 48
      },
      {
        "age_min": 1,
        "airport": "VLA",
        "as_of": "2026-04-01 00:15:00",
        "attempts": 44,
        "health": "fresh",
        "lane": "02",
        "last_load": "2026-04-01 00:16:00",
        "latest": "2026-04-01 00:14:00",
        "unique_events": 88,
        "verified": 40
      },
      {
        "age_min": 1,
        "airport": "WST",
        "as_of": "2026-04-01 00:15:00",
        "attempts": 32,
        "health": "fresh",
        "lane": "01",
        "last_load": "2026-04-01 00:15:00",
        "latest": "2026-04-01 00:14:00",
        "unique_events": 64,
        "verified": 29
      },
      {
        "age_min": 1,
        "airport": "WST",
        "as_of": "2026-04-01 00:15:00",
        "attempts": 40,
        "health": "fresh",
        "lane": "02",
        "last_load": "2026-04-01 00:15:00",
        "latest": "2026-04-01 00:14:00",
        "unique_events": 80,
        "verified": 37
      }
    ],
    "run": 4,
    "status": "passed",
    "tests": {
      "accepted_values_stg_events_outcome__verified__review": "pass",
      "freshness": "pass",
      "not_null_lane_report_lane": "pass",
      "not_null_lane_report_run_id": "pass",
      "not_null_stg_events_event_id": "pass",
      "report_contract": "pass",
      "unique_stg_events_event_id": "pass"
    },
    "total": 504
  }
];

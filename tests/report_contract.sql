select run_id, airport, lane from {{ ref('lane_report') }}
group by run_id, airport, lane
having count(*) <> 1 or min(age_min) < 0 or max(verified-attempts)>0
   or count(verified) <> count(attempts)

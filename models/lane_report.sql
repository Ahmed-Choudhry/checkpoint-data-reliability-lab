-- Reconstruct what was known at each run, including lanes with no deliveries.
with schedule as (
    select r.run_id, l.airport, l.lane, cast(r.cutoff as timestamp) as as_of
    from {{ source('landing','runs') }} r cross join {{ source('landing','lanes') }} l
), observed as (
    select s.*, e.event_at, e.loaded_at,
           case when e.event_at >= {{ dbt.dateadd('minute', -15, 's.as_of') }}
                then e.outcome end as recent
    from schedule s left join {{ ref('stg_events') }} e
      on e.airport=s.airport and e.lane=s.lane
     and e.first_run <= s.run_id and e.event_at < s.as_of
), totals as (
    select run_id, airport, lane, as_of, max(event_at) as latest,
           max(loaded_at) as last_load, count(event_at) as unique_events,
           nullif(count(recent),0) as attempts,
           sum(case when recent='verified' then 1 when recent is not null then 0 end) as verified
    from observed group by run_id, airport, lane, as_of
)
select *, {{ dbt.datediff('latest','as_of','minute') }} as age_min,
       case when latest >= {{ dbt.dateadd('minute', -5, 'as_of') }}
            then 'fresh' else 'stale' end as health
from totals

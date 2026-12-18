select event_id, airport, lane, outcome, first_run,
       cast(event_time as timestamp) as event_at,
       cast(loaded_time as timestamp) as loaded_at
from {{ source('landing','raw_events') }}

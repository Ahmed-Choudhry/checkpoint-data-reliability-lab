select * from {{ ref('lane_report') }}
where health='stale'
{% if var('run_id', 0) %}
  and run_id={{ var('run_id') | int }}
{% endif %}

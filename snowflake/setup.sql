-- Run once with a dedicated trial role. Stop on any name collision.
create warehouse CHECKPOINT_XS warehouse_size='XSMALL' auto_suspend=60
  initially_suspended=true auto_resume=true statement_timeout_in_seconds=60;
create transient database CHECKPOINT_LAB;
create schema CHECKPOINT_LAB.DEMO;

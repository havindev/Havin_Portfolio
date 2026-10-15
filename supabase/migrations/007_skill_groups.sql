-- Extend skill groups while preserving existing records.
alter table public.skills drop constraint if exists skills_category_check;
alter table public.skills add constraint skills_category_check
  check (category in ('design', 'engineering', 'tools', 'workflow', 'soft'));

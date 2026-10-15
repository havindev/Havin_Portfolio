-- Role-specific skills and verified personal contribution fields.
alter table public.skills add column if not exists roles text[] not null default '{design,dev}';
alter table public.projects add column if not exists contributions jsonb not null default '[]';
alter table public.projects add column if not exists team_size integer check (team_size > 0);

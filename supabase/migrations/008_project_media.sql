alter table public.projects add column if not exists cover_url text not null default '';
alter table public.projects add column if not exists video_url text not null default '';
alter table public.projects add column if not exists featured boolean not null default false;
